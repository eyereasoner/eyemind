// SHACL 1.2 inference rules: SPARQL rules, SPARQL rule templates and triple
// rules, executed as the specification's rule set algorithm prescribes.
// Each layer computes its expected derived triples, executes its run-once
// rules once and its iterating rules until an iteration infers nothing new,
// and then deletes the derived triples no rule inferred; the temporary
// triples go at the end. An iteration executes the groups of rules of the
// same sh:order in ascending order. A group is one LS run over the
// evaluation graph as it is when the group starts, the base graph also
// being its named graph urn:graph:base, so neither its rules nor their
// focus nodes see each other's inferences; what the group infers is added
// after it. A blank node a rule constructs is a witness of its solution.
// https://www.w3.org/TR/shacl12-inference-rules/
import { run } from './engine.js';
import { compileRdfLogic } from './rdf-logic.js';
import { DEFAULT_GRAPH } from './rdf.js';
import { readTerm } from './reader.js';
import { executionContext } from './srl.js';
import { EyemindError, Struct } from './terms.js';
import { write } from './writer.js';

const SH = 'http://www.w3.org/ns/shacl#';
const RDF = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
const RDFS = 'http://www.w3.org/2000/01/rdf-schema#';
const XSD = 'http://www.w3.org/2001/XMLSchema#';
const BASE = new Struct('iri', ['urn:graph:base']);
// An iteration bound, beyond which a rule set is reported as not terminating.
const MAX_ITERATIONS = 1000;
const fail = (message) => { throw new EyemindError(`--shacl: ${message}`); };
const isIri = (t) => t instanceof Struct && t.name === 'iri';
const iriOf = (t) => (isIri(t) ? t.args[0] : null);

// The subject index of a graph's default graph.
function graphIndex(quads) {
  const index = new Map(), terms = new Map();
  for (const [s, p, o, g] of quads) {
    if (g !== DEFAULT_GRAPH && write(g) !== write(DEFAULT_GRAPH)) continue;
    const key = write(s);
    if (!index.has(key)) { index.set(key, new Map()); terms.set(key, s); }
    const properties = index.get(key);
    if (!properties.has(p.args[0])) properties.set(p.args[0], []);
    if (!properties.get(p.args[0]).some((v) => write(v) === write(o))) properties.get(p.args[0]).push(o);
  }
  const values = (s, p) => index.get(write(s))?.get(p) ?? [];
  const subjects = (p, o) => [...index].filter(([, m]) => (m.get(p) ?? []).some((v) => write(v) === write(o))).map(([k]) => terms.get(k));
  return { index, terms, values, subjects };
}

// The rule sets sh:entailment names in a shapes graph: { all, sets }, with
// all for sh:RulesEntailment, or null when it names none.
export function shaclEntailment(shapes) {
  const { index } = graphIndex(shapes);
  const named = [...index.values()].flatMap((m) => m.get(SH + 'entailment') ?? []);
  if (!named.length) return null;
  const isSet = (t) => (index.get(write(t))?.get(RDF + 'type') ?? []).some((c) => iriOf(c) === SH + 'RuleSet');
  const all = named.some((t) => iriOf(t) === SH + 'RulesEntailment'), sets = named.filter(isSet);
  return all || sets.length ? { all, sets } : null;
}

// A number of sh:layer or sh:order, compared as a number.
function numberOf(rule, t, property) {
  if (t === undefined) return 0;
  if (typeof t === 'bigint') return Number(t);
  if (t instanceof Struct && t.name === 'literal' && [XSD + 'decimal', XSD + 'integer'].includes(t.args[1]?.args?.[0])) return Number(t.args[0]);
  fail(`${write(rule)} needs an xsd:integer or xsd:decimal sh:${property}`);
}

// The rules of a rule set and how to execute them.
function ruleSet(shapes, entailment) {
  const { index, terms, values, subjects } = graphIndex(shapes);
  const types = (s) => values(s, RDF + 'type').map(iriOf);
  const one = (s, p) => {
    const list = values(s, p);
    if (list.length > 1) fail(`${write(s)} has multiple <${p}> values`);
    return list[0];
  };
  // The rule classes: sh:Rule and its subclasses in the shapes graph.
  const classes = new Set([SH + 'Rule', SH + 'SPARQLRule', SH + 'TripleRule']);
  for (let grew = true; grew;) {
    grew = false;
    for (const [key, m] of index) {
      const c = iriOf(terms.get(key));
      if (c && !classes.has(c) && (m.get(RDFS + 'subClassOf') ?? []).some((o) => classes.has(iriOf(o)))) { classes.add(c); grew = true; }
    }
  }
  const templates = new Set([...index].filter(([, m]) => (m.get(RDF + 'type') ?? []).some((t) => iriOf(t) === SH + 'SPARQLRuleTemplate')).map(([k]) => iriOf(terms.get(k))));
  const rules = new Map();
  const add = (t) => rules.set(write(t), t);
  for (const [key, m] of index) {
    if ((m.get(RDF + 'type') ?? []).some((t) => classes.has(iriOf(t)) || templates.has(iriOf(t)))) add(terms.get(key));
    for (const p of [SH + 'rule', SH + 'hasRule']) (m.get(p) ?? []).forEach(add);
  }
  // A rule set's rules and processors include those of the sets it includes.
  const closure = (set, seen = new Set()) => {
    if (seen.has(write(set))) return seen;
    seen.add(write(set));
    values(set, SH + 'includesRuleSet').forEach((s) => closure(s, seen));
    return seen;
  };
  const sets = [...index].filter(([, m]) => (m.get(RDF + 'type') ?? []).some((t) => iriOf(t) === SH + 'RuleSet')).map(([k]) => terms.get(k));
  const members = (set) => [...closure(set)].flatMap((k) => values(terms.get(k), SH + 'hasRule'));
  let selected = [...rules.values()];
  if (entailment && !entailment.all) {
    const chosen = new Set(entailment.sets.flatMap(members).map((t) => write(t)));
    selected = selected.filter((r) => chosen.has(write(r)));
  }
  const keys = new Set(selected.map((r) => write(r)));
  // A processor this engine does not know is a failure: it knows none.
  for (const r of selected) if (values(r, SH + 'ruleProcessor').length) fail(`${write(r)} names the rule processor ${write(values(r, SH + 'ruleProcessor')[0])}, which this rules engine cannot apply`);
  const relevant = entailment && !entailment.all ? entailment.sets : sets.filter((s) => members(s).some((r) => keys.has(write(r))));
  for (const set of relevant) for (const k of closure(set)) {
    const processors = values(terms.get(k), SH + 'ruleProcessor');
    if (processors.length) fail(`${write(terms.get(k))} names the rule processor ${write(processors[0])}, which this rules engine cannot apply`);
  }
  return selected.filter((r) => one(r, SH + 'deactivated')?.args?.[0] !== 'true').map((term, n) => {
    const ts = types(term), template = ts.find((t) => templates.has(t));
    const kind = ts.includes(SH + 'SPARQLRule') ? 'sparql' : ts.includes(SH + 'TripleRule') ? 'triple' : template ? 'template' : null;
    if (!kind) fail(`${write(term)} has no rule type that is supported`);
    const owner = kind === 'template' ? new Struct('iri', [template]) : term;
    const construct = kind === 'triple' ? null : one(owner, SH + 'construct');
    if (kind !== 'triple' && !(construct instanceof Struct && construct.name === 'literal' && construct.args[1]?.args?.[0] === XSD + 'string'))
      fail(`${write(owner)} needs one xsd:string sh:construct`);
    return {
      key: `sh_rule_${n}`, term, kind, construct: construct?.args[0], declaring: owner, template: kind === 'template' ? owner : null,
      // A rule linked only to deactivated shapes is still a shape rule, without focus nodes.
      linked: subjects(SH + 'rule', term),
      conditions: values(term, SH + 'condition'), expected: values(term, SH + 'expectedPredicate').map(iriOf).filter(Boolean),
      layer: numberOf(term, one(term, SH + 'layer'), 'layer'), order: numberOf(term, one(term, SH + 'order'), 'order'),
      once: one(term, SH + 'runOnce')?.args?.[0] === 'true',
    };
  });
}

// Execute the rules of a shapes graph, or of the rule sets entailment
// names, on the data graph quads, the base graph. compile is the RDF logic
// compiler. Returns the inferred triples as default graph quads.
export function executeShaclRules({ quads, shapes, entailment = null, compile, source = '<input>', limits = {} }) {
  const rules = ruleSet(shapes, entailment);
  const context = executionContext(null);
  const base = quads.filter(([, , , g]) => write(g) === write(DEFAULT_GRAPH));
  const key = (s, p, o) => `${write(s)} ${write(p)} ${write(o)}`;
  const asserted = new Set(base.map(([s, p, o]) => key(s, p, o)));
  const named = base.map(([s, p, o]) => [s, p, o, BASE]);
  const inferred = new Map(), byRules = new Set();
  // One execution of a group of rules, and the derived triples of predicates.
  const execute = (group, derive = []) => {
    const evaluation = [...quads, ...named, ...[...inferred.values()].map(([s, p, o]) => [s, p, o, DEFAULT_GRAPH])];
    const loaded = compile({ quads: evaluation, shapes }, { profiles: ['shacl'], source, context, rules: { list: group, derive } });
    const result = run(loaded.program, { maxInferences: 1000000, maxIterations: 10000, ...limits });
    if (result.haltCode !== null) fail('a rule set halted');
    const out = [];
    for (const answer of result.answers) {
      const t = readTerm(answer);
      if (t.name === 'sh_rule_failure') fail(`the rule ${write(group.find((r) => r.key === t.args[0])?.term ?? t.args[0])} reports a failure`);
      if (t.name === 'sh_rule_out') out.push(t.args);
    }
    return out;
  };
  const adopt = (triples, fromRules) => {
    let added = false;
    for (const [, s, p, o] of triples) {
      const k = key(s, p, o);
      if (fromRules) byRules.add(k);
      if (asserted.has(k) || inferred.has(k)) continue;
      inferred.set(k, [s, p, o]);
      added = true;
    }
    return added;
  };
  // One iteration: the groups of the same order, in ascending order.
  const iterate = (layerRules) => {
    let added = false;
    for (const order of [...new Set(layerRules.map((r) => r.order))].sort((a, b) => a - b))
      if (adopt(execute(layerRules.filter((r) => r.order === order)), true)) added = true;
    return added;
  };
  for (const layer of [...new Set(rules.map((r) => r.layer))].sort((a, b) => a - b)) {
    const layerRules = rules.filter((r) => r.layer === layer);
    const expected = [...new Set(layerRules.flatMap((r) => r.expected))];
    const derived = new Set();
    if (expected.length) for (const t of execute([], expected)) {
      const k = key(t[1], t[2], t[3]);
      if (!asserted.has(k) && !inferred.has(k)) derived.add(k);
      adopt([t], false);
    }
    iterate(layerRules.filter((r) => r.once));
    const iterating = layerRules.filter((r) => !r.once);
    for (let n = 0; iterating.length && iterate(iterating); n++) if (n >= MAX_ITERATIONS) fail(`the rules of layer ${layer} infer new triples after ${MAX_ITERATIONS} iterations`);
    for (const k of derived) if (!byRules.has(k)) deleteWithAnnotations(inferred, k);
  }
  // A temporary triple has a reifier with sh:tempTriple true.
  for (const [, [r, p, o]] of [...inferred]) {
    if (iriOf(p) !== RDF + 'reifies' || !(o instanceof Struct && o.name === 'triple')) continue;
    const temporary = inferred.has(key(r, new Struct('iri', [SH + 'tempTriple']), new Struct('literal', ['true', new Struct('datatype', [XSD + 'boolean'])])));
    if (temporary) deleteWithAnnotations(inferred, key(...o.args));
  }
  return [...inferred.values()].map(([s, p, o]) => [s, p, o, DEFAULT_GRAPH]);
}

// The triples the rules of shapes, or of the rule sets entailment names,
// infer from quads, as default graph quads.
export const shaclRules = (quads, shapes = quads, options = {}) => executeShaclRules({ quads, shapes, compile: compileRdfLogic, ...options });

// Delete an inferred triple and the triples of its reifiers.
function deleteWithAnnotations(inferred, k) {
  inferred.delete(k);
  const reifiers = [...inferred.values()].filter(([, p, o]) => iriOf(p) === RDF + 'reifies' && o instanceof Struct && o.name === 'triple' &&
    o.args.map((t) => write(t)).join(' ') === k).map(([r]) => write(r));
  for (const [key2, [s]] of [...inferred]) if (reifiers.includes(write(s))) inferred.delete(key2);
}

// The LS rules of a group of SHACL rules in the shapes compiler: their focus
// nodes, the targets of their linked shapes that conform to their
// conditions, and their triples sh_rule_out(Rule, S, P, O), or
// sh_rule_failure(Rule).
export function compileRules({ lines, rules, shape, conditionsOf, expression, sparql, fresh, error, values }) {
  lines.push(LIBRARY);
  for (const r of rules) {
    const key = `'${r.key}'`, head = (s, p, o) => `sh_rule_out(${key}, ${s}, ${p}, ${o})`;
    const shaped = r.linked.length > 0, premise = [];
    if (shaped) {
      const focus = fresh('rule_focus');
      const conditions = r.conditions.flatMap((c) => conditionsOf(c)).map((node) => `, sh_ok_${node.id}(F)`).join('');
      for (const node of r.linked.map((t) => shape(t)).filter((node) => !node.inactive)) lines.push(`implies([sh_target_${node.id}(F)${conditions}], ${focus}(F));`);
      premise.push(`${focus}(F)`);
    }
    if (r.kind === 'triple') {
      // Absent parts are the focus node; a global rule has none.
      const parts = ['subject', 'predicate', 'object'].map((p) => values(r.term, SH + p));
      if (parts.some((p) => p.length > 1)) error(r.term, 'has multiple sh:subject, sh:predicate or sh:object values');
      const focus = shaped ? 'F' : "'sh_none'", body = [...premise];
      let complete = true;
      parts.forEach(([t], i) => {
        const X = 'SPO'[i];
        if (t === undefined) { if (shaped) body.push(`unify(${X}, F)`); else complete = false; return; }
        // An expression's result is tested after it is computed.
        const e = expression(t);
        lines.push(`implies([${[...premise, `${e}(${focus}, [], R${i})`, `unify(R${i}, failure)`].join(', ')}], sh_rule_failure(${key}));`);
        body.push(`${e}(${focus}, [], R${i})`, `unify(R${i}, nodes(L${i}))`, `ent_member(${X}, L${i})`);
      });
      if (complete) lines.push(`implies([${[...body, 'sh_rule_triple(S, P)'].join(', ')}], ${head('S', 'P', 'O')});`);
      continue;
    }
    const prebound = new Map(shaped ? [['this', 'F']] : []);
    if (r.template) for (const p of sparql.parametersOf(r.template)) {
      const given = values(r.term, p.path.args[0]);
      if (given.length > 1) error(r.term, `has multiple values for the parameter ${p.name}`);
      if (given.length) prebound.set(p.name, write(given[0]));
      else if (!p.optional) error(r.term, `has no value for the parameter ${p.name} of its SPARQL rule template`);
    }
    sparql.construct(r.construct, r.term, prebound, { premise, head, declaring: r.declaring });
  }
}

const LIBRARY = String.raw`
// A triple a triple rule infers has an IRI or blank node subject and an IRI predicate.
fact(sh_rule_subject(iri(_)), sh_rule_subject(bnode(_, _)), sh_rule_subject(skolem(_, _, _)));
implied_by(sh_rule_triple(S, P), [sh_rule_subject(S), unify(P, iri(_))]);`;
