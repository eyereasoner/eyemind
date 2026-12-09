// JSON-LD Rules (.jrl): ordered rule and query descriptions in an RDF graph.
// Match against rdf/4. Rules add quads, and queries project their matches
// through result_rdf/4 without adding those quads to the working graph.
import { DEFAULT_GRAPH, parseRdf } from './rdf.js';
import { EyemindError, Struct, Var, identity } from './terms.js';
import { write } from './writer.js';

const RL = 'https://eyereasoner.github.io/eyemind/jsonld-rules#';
const RDF = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
const VARIABLE = `${RL}var/`;
const isIri = (term) => term instanceof Struct && term.name === 'iri';
const isBlank = (term) => term instanceof Struct && term.name === 'bnode';

export function compileJsonLdRules(text, { filename, base, scope, loadDocument }) {
  const error = (message) => { throw new EyemindError(`${filename}: ${message}`); };
  let quads;
  try {
    ({ quads } = parseRdf(text, { format: 'json-ld', base, scope, loadDocument }));
  } catch (cause) {
    error(cause.message);
  }
  const nodes = new Map(), programs = new Map();
  for (const [subject, predicate, object, graph] of quads) {
    if (graph !== DEFAULT_GRAPH) error('put rule descriptions in the default graph');
    const key = identity(subject), property = predicate.args[0];
    if (!nodes.has(key)) nodes.set(key, new Map());
    const fields = nodes.get(key);
    if (!fields.has(property)) fields.set(property, new Map());
    fields.get(property).set(identity(object), object);
    if (property === `${RDF}type` && isIri(object) && object.args[0] === `${RL}Program`) programs.set(key, subject);
  }
  if (programs.size !== 1) error('expected one JSON-LD Rules Program');

  function value(node, property, at, optional = false) {
    const values = nodes.get(identity(node))?.get(property);
    const name = property.slice(property.lastIndexOf('#') + 1);
    if (!values?.size && optional) return DEFAULT_GRAPH;
    if (values?.size !== 1) error(`${at} needs exactly one ${name}`);
    return values.values().next().value;
  }

  function list(node, property, at) {
    let cell = value(node, RL + property, at);
    const items = [], visited = new Set(), location = `${at} ${property}`;
    while (!isIri(cell) || cell.args[0] !== `${RDF}nil`) {
      const key = identity(cell);
      if (visited.has(key)) error(`${location} has a cyclic RDF list`);
      visited.add(key);
      items.push(value(cell, `${RDF}first`, location));
      cell = value(cell, `${RDF}rest`, location);
    }
    if (!items.length) error(`${location} must be a nonempty RDF list`);
    return items;
  }

  function pattern(node, at) {
    return ['subject', 'predicate', 'object', 'graph'].map((property) => {
      const term = value(node, RL + property, at, property === 'graph');
      if (isIri(term) && term.args[0].startsWith(VARIABLE)) {
        const name = term.args[0].slice(VARIABLE.length);
        if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(name)) error(`${at} has an invalid variable name ${JSON.stringify(name)}`);
        return new Var(`V_${name}`);
      }
      if (term === DEFAULT_GRAPH || isIri(term) || (property === 'object' && !isBlank(term))) return term;
      error(`${at} ${property} needs an IRI or variable${property === 'object' ? ', or a literal' : ''}`);
    });
  }

  const [program] = programs.values(), lines = [];
  let queries = false;
  for (const [index, node] of list(program, 'statements', 'Program').entries()) {
    const at = `statement ${index + 1}`;
    const type = value(node, `${RDF}type`, at);
    const query = isIri(type) && type.args[0] === `${RL}Query`;
    if (!query && (!isIri(type) || type.args[0] !== `${RL}Rule`)) error(`${at} must be a Rule or Query`);
    queries ||= query;
    const patterns = (property) => list(node, property, at).map((item, i) => pattern(item, `${at} ${property} pattern ${i + 1}`));
    const premises = patterns('where');
    const bound = new Set(premises.flat().filter((term) => term instanceof Var).map((term) => term.name));
    const goals = premises.map((args) => write(new Struct('rdf', args)));
    for (const head of patterns('then')) {
      for (const term of head) {
        if (term instanceof Var && !bound.has(term.name)) error(`${at} then uses unbound variable ${term.name.slice(2)}`);
      }
      const result = write(new Struct(query ? 'result_rdf' : 'rdf', head));
      const body = `[${[...goals, ...headChecks(head)].join(', ')}]`;
      lines.push(query ? `implied_by(${result}, ${body})` : `implies(${body}, ${result})`);
    }
  }
  return { text: `${lines.join('\n')}\n`, queries };
}

// A variable may move, for example from object to subject. Project only
// bindings that make a valid quad, with a separate guard for each head.
function headChecks([subject, predicate, , graph]) {
  const checks = [];
  if (subject instanceof Var) checks.push(`or(unify(${write(subject)}, iri(_)), unify(${write(subject)}, bnode(_, _)))`);
  if (predicate instanceof Var) checks.push(`unify(${write(predicate)}, iri(_))`);
  if (graph instanceof Var) checks.push(`or(unify(${write(graph)}, iri(_)), unify(${write(graph)}, bnode(_, _)), unify(${write(graph)}, '${DEFAULT_GRAPH}'))`);
  return checks;
}
