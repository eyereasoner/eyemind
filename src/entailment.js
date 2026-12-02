// RDF 1.2 entailment: whether one RDF graph entails another under simple,
// RDF or RDFS entailment, with a set of recognized datatypes, as RDF 1.2
// Semantics defines them. Literals of recognized datatypes are read strictly,
// with no whitespace processing: an ill-typed one makes its graph
// inconsistent, and literals with the same value are one term. The premise is
// closed under the entailment patterns of the regime, with the axiomatic
// triples of the vocabulary it uses, as a Logic Script program; the
// conclusion is then a rule whose blank nodes are variables. An inconsistent
// premise entails every graph.
import { run } from './engine.js';
import { loadText } from './lang.js';
import { EyemindError, Struct } from './terms.js';
import { write } from './writer.js';
import { isXmlContent } from './xml.js';

const XSD = 'http://www.w3.org/2001/XMLSchema#';
const RDF = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
const RDFS = 'http://www.w3.org/2000/01/rdf-schema#';
const st = (name, ...args) => new Struct(name, args);

// The integer datatypes, with their bounds.
const INTEGERS = {
  integer: [null, null], long: [-(2n ** 63n), 2n ** 63n - 1n], int: [-(2n ** 31n), 2n ** 31n - 1n], short: [-32768n, 32767n], byte: [-128n, 127n],
  nonNegativeInteger: [0n, null], positiveInteger: [1n, null], nonPositiveInteger: [null, 0n], negativeInteger: [null, -1n],
  unsignedLong: [0n, 2n ** 64n - 1n], unsignedInt: [0n, 2n ** 32n - 1n], unsignedShort: [0n, 65535n], unsignedByte: [0n, 255n],
};
const BINARY = /^(?:[+-]?(?:(?:[0-9]+(?:\.[0-9]*)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?|INF)|NaN)$/;

// A float or double value, distinguishing -0 and the infinities, as a key.
const floatKey = (n) => (Object.is(n, -0) ? '-0' : String(n));
const binary = (lexical, round) => (lexical.endsWith('NaN') ? NaN : lexical.endsWith('INF') ? (lexical[0] === '-' ? -Infinity : Infinity) : round(Number(lexical)));

// A JSON value as a key: object members sorted, numbers as doubles.
function jsonKey(v) {
  if (typeof v === 'number') return floatKey(v);
  if (Array.isArray(v)) return `[${v.map(jsonKey).join(',')}]`;
  if (v && typeof v === 'object') return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${jsonKey(v[k])}`).join(',')}}`;
  return JSON.stringify(v);
}

// The value of a literal of a recognized datatype: { space, key, integer },
// integer the value of an integral decimal; null when it is ill-typed.
function literalValue(lexical, datatype) {
  const local = datatype.startsWith(XSD) ? datatype.slice(XSD.length) : null;
  if (local in INTEGERS || local === 'decimal') {
    const m = (local === 'decimal' ? /^([+-]?)([0-9]*)(?:\.([0-9]*))?$/ : /^([+-]?)([0-9]+)()$/).exec(lexical);
    if (!m || !(m[2] || m[3])) return null;
    const whole = m[2].replace(/^0+/, '') || '0', fraction = (m[3] ?? '').replace(/0+$/, '');
    const zero = whole === '0' && !fraction;
    const sign = m[1] === '-' && !zero ? '-' : '';
    const integer = fraction ? null : BigInt(sign + whole);
    if (local in INTEGERS) {
      const [min, max] = INTEGERS[local];
      if ((min !== null && integer < min) || (max !== null && integer > max)) return null;
    }
    return { space: 'decimal', key: `${sign}${whole}${fraction ? `.${fraction}` : ''}`, integer };
  }
  if (local === 'float' || local === 'double') {
    if (!BINARY.test(lexical)) return null;
    return { space: local, key: floatKey(binary(lexical, local === 'float' ? Math.fround : (n) => n)) };
  }
  if (local === 'boolean') return /^(?:true|false|1|0)$/.test(lexical) ? { space: 'boolean', key: String(lexical === 'true' || lexical === '1') } : null;
  if (local === 'string') return { space: 'string', key: lexical };
  if (datatype === `${RDF}XMLLiteral`) return isXmlContent(lexical) ? { space: 'XMLLiteral', key: lexical } : null;
  if (datatype === `${RDF}JSON`) {
    try {
      return { space: 'JSON', key: jsonKey(JSON.parse(lexical)) };
    } catch {
      return null;
    }
  }
  throw new EyemindError(`entailment does not recognize the datatype <${datatype}>`);
}

// Whether a value is in the value space of a recognized datatype.
function member(value, datatype) {
  const local = datatype.startsWith(XSD) ? datatype.slice(XSD.length) : null;
  if (local in INTEGERS) {
    const [min, max] = INTEGERS[local];
    return value.space === 'decimal' && value.integer !== null && (min === null || value.integer >= min) && (max === null || value.integer <= max);
  }
  if (local === 'decimal') return value.space === 'decimal';
  if (local === 'float' || local === 'double' || local === 'boolean' || local === 'string') return value.space === local;
  if (datatype === `${RDF}langString`) return value.space === 'lang';
  if (datatype === `${RDF}dirLangString`) return value.space === 'dirLang';
  if (datatype === `${RDF}XMLLiteral`) return value.space === 'XMLLiteral';
  if (datatype === `${RDF}JSON`) return value.space === 'JSON';
  return false;
}

// RDF entailment patterns and axiomatic triples (RDF 1.2 Semantics).
const RDF_RULES = String.raw`
const r = (name) => iri('${RDF}' + name);
const s = (name) => iri('${RDFS}' + name);
implies(t(X, P, Y), t(P, r('type'), r('Property')));
implies(ent_in(L, D), t(L, r('type'), D));
implies([t(L, r('type'), D), ent_out(L, D)], ent_inconsistent);
for (const p of ['type', 'subject', 'predicate', 'object', 'first', 'rest', 'value', 'reifies']) fact(t(r(p), r('type'), r('Property')));
fact(t(r('nil'), r('type'), r('List')));
implies(ent_membership(P), t(P, r('type'), r('Property')));
`;

const RDFS_RULES = String.raw`
implies(t(P, s('domain'), C), t(P, r('type'), r('Property')));
implies([t(P, s('domain'), C), t(X, P, Y)], t(X, r('type'), C));
implies([t(P, s('range'), C), t(X, P, Y)], t(Y, r('type'), C));
implies(t(X, P, Y), [t(X, r('type'), s('Resource')), t(Y, r('type'), s('Resource'))]);
implies([t(P, s('subPropertyOf'), Q), t(Q, s('subPropertyOf'), R)], t(P, s('subPropertyOf'), R));
implies(t(P, r('type'), r('Property')), t(P, s('subPropertyOf'), P));
implies([t(P, s('subPropertyOf'), Q), t(X, P, Y)], t(X, Q, Y));
implies(t(C, r('type'), s('Class')), [t(C, s('subClassOf'), s('Resource')), t(C, s('subClassOf'), C)]);
implies([t(C, s('subClassOf'), D), t(X, r('type'), C)], t(X, r('type'), D));
implies([t(C, s('subClassOf'), D), t(D, s('subClassOf'), E)], t(C, s('subClassOf'), E));
implies(t(P, r('type'), s('ContainerMembershipProperty')), t(P, s('subPropertyOf'), s('member')));
implies(t(D, r('type'), s('Datatype')), t(D, s('subClassOf'), s('Literal')));
implies(ent_datatype(D), t(D, r('type'), s('Datatype')));
implies(ent_literal(L), t(L, r('type'), s('Literal')));
implies(ent_proposition(T), t(T, r('type'), s('Proposition')));
implies(ent_membership(P), [t(P, r('type'), s('ContainerMembershipProperty')), t(P, s('domain'), s('Resource')), t(P, s('range'), s('Resource'))]);
${[
    ['type', 'domain', 'Resource'], ['domain', 'domain', 'Property'], ['range', 'domain', 'Property'], ['subPropertyOf', 'domain', 'Property'],
    ['subClassOf', 'domain', 'Class'], ['subject', 'domain', 'Statement'], ['predicate', 'domain', 'Statement'], ['object', 'domain', 'Statement'],
    ['member', 'domain', 'Resource'], ['first', 'domain', 'List'], ['rest', 'domain', 'List'], ['seeAlso', 'domain', 'Resource'],
    ['isDefinedBy', 'domain', 'Resource'], ['comment', 'domain', 'Resource'], ['label', 'domain', 'Resource'], ['value', 'domain', 'Resource'],
    ['reifies', 'domain', 'Resource'],
    ['type', 'range', 'Class'], ['domain', 'range', 'Class'], ['range', 'range', 'Class'], ['subPropertyOf', 'range', 'Property'],
    ['subClassOf', 'range', 'Class'], ['subject', 'range', 'Resource'], ['predicate', 'range', 'Resource'], ['object', 'range', 'Resource'],
    ['member', 'range', 'Resource'], ['first', 'range', 'Resource'], ['rest', 'range', 'List'], ['seeAlso', 'range', 'Resource'],
    ['isDefinedBy', 'range', 'Resource'], ['comment', 'range', 'Literal'], ['label', 'range', 'Literal'], ['value', 'range', 'Resource'],
    ['reifies', 'range', 'Proposition'],
    ['Alt', 'subClassOf', 'Container'], ['Bag', 'subClassOf', 'Container'], ['Seq', 'subClassOf', 'Container'],
    ['ContainerMembershipProperty', 'subClassOf', 'Property'], ['isDefinedBy', 'subPropertyOf', 'seeAlso'], ['Datatype', 'subClassOf', 'Class'],
  ].map(([a, p, b]) => `fact(t(${term(a)}, s('${p}'), ${term(b)}));`).join('\n')}
`;

// An RDF or RDFS vocabulary term of the axioms, by its local name.
function term(local) {
  const rdf = ['type', 'subject', 'predicate', 'object', 'first', 'rest', 'value', 'reifies', 'Property', 'Statement', 'List', 'Alt', 'Bag', 'Seq'];
  return rdf.includes(local) ? `r('${local}')` : `s('${local}')`;
}

// The premise as a Logic Script program of the regime's entailment patterns:
// { text, normal }. normal normalizes a term of the conclusion.
function entailmentProgram(premise, { regime = 'simple', datatypes = [] }) {
  if (!['simple', 'RDF', 'RDFS'].includes(regime)) throw new EyemindError(`unknown entailment regime ${regime}; use simple, RDF or RDFS`);
  const recognized = new Set(datatypes);
  if (regime !== 'simple') for (const d of [`${XSD}string`, `${RDF}langString`, `${RDF}dirLangString`]) recognized.add(d);
  const facts = new Map(), values = new Map();
  let illTyped = false;
  const fact = (text) => facts.set(text, true);
  // A term with its literals normalized: a language tag in lowercase, a
  // literal of a recognized datatype as its value, ent_value(Space, Key).
  const normal = (t, inPremise = false) => {
    const given = t;
    if (typeof t === 'bigint') t = st('literal', String(t), st('datatype', `${XSD}integer`));
    if (typeof t === 'number') t = st('literal', String(t), st('datatype', `${XSD}double`));
    if (!(t instanceof Struct)) return t;
    if (t.name === 'triple') {
      const triple = st('triple', ...t.args.map((a) => normal(a, inPremise)));
      if (regime === 'RDFS') fact(`ent_proposition(${write(triple)})`);
      return triple;
    }
    if (t.name === 'iri' && /^http:\/\/www\.w3\.org\/1999\/02\/22-rdf-syntax-ns#_[1-9][0-9]*$/.test(t.args[0])) fact(`ent_membership(${write(t)})`);
    if (t.name !== 'literal') return t;
    const [lexical, annotation] = t.args;
    let value;
    if (annotation.name === 'lang') {
      const [tag, dir] = annotation.args;
      const lower = st('lang', ...(dir ? [tag.toLowerCase(), dir] : [tag.toLowerCase()]));
      if (!recognized.has(`${RDF}${dir ? 'dirLangString' : 'langString'}`)) return st('literal', lexical, lower);
      value = { space: dir ? 'dirLang' : 'lang', key: `${lexical}@${write(lower)}` };
    } else {
      const datatype = annotation.args[0];
      if (!recognized.has(datatype)) return given;
      value = literalValue(lexical, datatype);
      if (!value) {
        if (inPremise) illTyped = true;
        // An ill-typed literal of the conclusion denotes nothing it can match.
        return st('ent_ill_typed', lexical, datatype);
      }
    }
    const v = st('ent_value', value.space, value.key);
    const key = write(v);
    if (!values.has(key)) values.set(key, [v, value]);
    return v;
  };
  for (const q of premise) {
    const [s, p, o] = q.slice(0, 3).map((t) => normal(t, true));
    fact(`t(${write(s)}, ${write(p)}, ${write(o)})`);
  }
  // The value facts wait for the conclusion's literals.
  const text = () => {
    if (regime !== 'simple') {
      for (const [v, value] of values.values()) {
        for (const d of recognized) fact(`${member(value, d) ? 'ent_in' : 'ent_out'}(${write(v)}, iri(${JSON.stringify(d)}))`);
        if (regime === 'RDFS') fact(`ent_literal(${write(v)})`);
      }
      if (regime === 'RDFS') for (const d of recognized) fact(`ent_datatype(iri(${JSON.stringify(d)}))`);
    }
    if (illTyped) fact('ent_inconsistent');
    return [...facts.keys()].map((f) => `fact(${f});`).join('\n') + '\n' +
      (regime === 'simple' ? '' : RDF_RULES) + (regime === 'RDFS' ? RDFS_RULES : '') + 'query(ent_inconsistent);\n';
  };
  return { text, normal };
}

// Whether premise entails conclusion, both arrays of quads whose graph is
// ignored: { entailed, inconsistent }. regime is 'simple', 'RDF' or 'RDFS';
// datatypes the IRIs of the recognized datatypes, to which RDF and RDFS add
// xsd:string, rdf:langString and rdf:dirLangString.
export function rdfEntails(premise, conclusion, options = {}) {
  const { text, normal } = entailmentProgram(premise, options);
  // The conclusion's blank nodes are variables.
  const names = new Map();
  const pattern = (t) => {
    if (t instanceof Struct && t.name === 'bnode') {
      const key = write(t);
      if (!names.has(key)) names.set(key, `B${names.size}`);
      return names.get(key);
    }
    if (t instanceof Struct && t.name === 'triple') return `triple(${t.args.map(pattern).join(', ')})`;
    return write(t);
  };
  const goals = conclusion.map((q) => `t(${q.slice(0, 3).map((t) => pattern(normal(t))).join(', ')})`);
  const program = text() + (goals.length ? `implies([${goals.join(', ')}], ent_entailed);\n` : 'fact(ent_entailed);\n') + 'query(ent_entailed);\n';
  const found = new Set(run(loadText(program, 'entailment')).conclusions);
  const inconsistent = found.has('ent_inconsistent');
  return { entailed: inconsistent || found.has('ent_entailed'), inconsistent };
}
