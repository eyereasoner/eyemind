// The W3C test suites of the formats eyemind reads: RDF, and SPARQL 1.2 RL.
//
// The W3C RDF test suites eyemind reads RDF by: N-Triples, N-Quads, Turtle
// and TriG, in RDF 1.1 and 1.2, from .cache/w3c/rdf-tests.
//
// A syntax test parses its action, which must succeed or, for a negative
// test, fail; an evaluation test parses its action and its result, and the
// two datasets must be the same up to the renaming of blank nodes. A
// canonicalization test writes its action as N-Triples or N-Quads, keeping
// its blank node labels, and the text must be its result's. An entailment
// test decides whether its action entails its result, or with false for a
// result whether its action is inconsistent, under its regime and recognized
// datatypes: a positive test must, a negative one must not.
import { existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { EyemindError, Struct, write } from '../src/index.js';
import { rdfEntails } from '../src/entailment.js';
import { DEFAULT_GRAPH, parseRdf, rdfFormat, writeRdf } from '../src/rdf.js';
import { compileRuleSet, parseRuleSet, readRuleSet, SrlError } from '../src/srl.js';
import { BASE_GRAPH, translateRuleSet } from '../src/srl-construct.js';
import { main } from '../src/cli.js';
import { SrlWellFormednessError } from '../src/srl-parser.js';
import { SyntaxErrorWithLocation } from '../src/srl-tokenizer.js';
import { manifestEntries, mirroredPath, MF, RDF, uri } from './manifest.js';
import { cachePaths } from '../tools/test-cache.js';

export const W3C_BASE = 'https://w3c.github.io/rdf-tests/';
export const MIRROR = cachePaths().rdf;

export const RDF_MANIFESTS = [
  'rdf/rdf11/rdf-n-triples/manifest.ttl',
  'rdf/rdf12/rdf-n-triples/syntax/manifest.ttl',
  'rdf/rdf12/rdf-n-triples/c14n/manifest.ttl',
  'rdf/rdf11/rdf-n-quads/manifest.ttl',
  'rdf/rdf12/rdf-n-quads/syntax/manifest.ttl',
  'rdf/rdf12/rdf-n-quads/c14n/manifest.ttl',
  'rdf/rdf11/rdf-turtle/manifest.ttl',
  'rdf/rdf12/rdf-turtle/eval/manifest.ttl',
  'rdf/rdf12/rdf-turtle/syntax/manifest.ttl',
  'rdf/rdf11/rdf-trig/manifest.ttl',
  'rdf/rdf12/rdf-trig/eval/manifest.ttl',
  'rdf/rdf12/rdf-trig/syntax/manifest.ttl',
  'rdf/rdf11/rdf-xml/manifest.ttl',
  'rdf/rdf12/rdf-xml/eval/manifest.ttl',
  'rdf/rdf11/rdf-mt/manifest.ttl',
  'rdf/rdf12/rdf-semantics/manifest.ttl',
].map((path) => W3C_BASE + path);

const RDFT = 'http://www.w3.org/ns/rdftest#';
const XSD_BOOLEAN = 'http://www.w3.org/2001/XMLSchema#boolean';
const read = (url) => readFileSync(mirroredPath(MIRROR, W3C_BASE, url), 'utf8');

// The cases of a manifest, in its entry order.
export function manifestCases(root, { mirror = MIRROR } = {}) {
  return manifestEntries([root], (url) => mirroredPath(mirror, W3C_BASE, url)).map(({ entry, manifest, id, objects, one, list }) => {
    const types = objects(entry, RDF + 'type').map(uri);
    const type = types.find((t) => t?.startsWith(RDFT))?.slice(RDFT.length) ?? types.find((t) => t?.startsWith(MF))?.slice(MF.length);
    const name = objects(entry, MF + 'name')[0]?.args[0] ?? id;
    const action = uri(one(entry, MF + 'action'));
    if (!type || !action) throw new Error(`invalid RDF test type or action: ${id}`);
    const result = /EntailmentTest|C14N/.test(type) || (/Eval/.test(type) && !type.includes('Negative'))
      ? one(entry, MF + 'result') : undefined;
    // An entailment test's result false is the inconsistency of its action.
    const inconsistent = result?.name === 'literal' && result.args[1]?.args[0] === XSD_BOOLEAN && ['false', '0'].includes(result.args[0]);
    if (result && !uri(result) && !(type.endsWith('EntailmentTest') && inconsistent)) throw new Error(`invalid RDF test result: ${id}`);
    return {
      id, name, type, manifest, action, result: inconsistent ? false : uri(result) ?? undefined,
      ...(type.endsWith('EntailmentTest') ? {
        regime: one(entry, MF + 'entailmentRegime').args[0],
        datatypes: list(objects(entry, MF + 'recognizedDatatypes')[0] ?? new Struct('iri', [RDF + 'nil'])).map(uri),
      } : {}),
    };
  });
}

// The format a test's type names, as its file extension may not.
function formatOf(type, url) {
  for (const [prefix, format] of [['TestNTriples', 'n-triples'], ['TestNQuads', 'n-quads'], ['TestTurtle', 'turtle'], ['TestTrig', 'trig'], ['TestXML', 'rdf-xml']]) {
    if (type.startsWith(prefix)) return format;
  }
  return rdfFormat(url);
}

const parseUrl = (url, format) => parseRdf(read(url), { format, base: url, scope: url }).quads;

// Run one case; throws when it fails.
export function runCase(c) {
  const format = formatOf(c.type, c.action);
  if (/NegativeSyntax|NegativeEval/.test(c.type)) {
    const source = read(c.action);
    try {
      parseRdf(source, { format, base: c.action, scope: c.action });
    } catch (error) {
      if (error instanceof EyemindError) return;
      throw error;
    }
    throw new Error('accepted, but the test expects a syntax error');
  } else if (/EntailmentTest/.test(c.type)) {
    const action = parseUrl(c.action, rdfFormat(c.action));
    const options = { regime: c.regime, datatypes: c.datatypes };
    const decided = c.result === false ? rdfEntails(action, [], options).inconsistent : rdfEntails(action, parseUrl(c.result, rdfFormat(c.result)), options).entailed;
    if (decided !== (c.type === 'PositiveEntailmentTest')) {
      throw new Error(c.result === false ? `the action is ${decided ? '' : 'not '}inconsistent` : `the action ${decided ? 'entails' : 'does not entail'} the result`);
    }
  } else if (/C14N/.test(c.type)) {
    const actual = writeRdf(parseUrl(c.action, format), { format, blankLabel: (t) => t.args[1] });
    if (actual !== read(c.result)) throw new Error(`the canonical form differs\nexpected:\n${read(c.result)}actual:\n${actual}`);
  } else if (/PositiveSyntax/.test(c.type)) {
    parseUrl(c.action, format);
  } else if (/Eval/.test(c.type)) {
    const actual = parseUrl(c.action, format);
    const expected = parseUrl(c.result, rdfFormat(c.result));
    if (!isomorphic(actual, expected)) {
      const show = (qs) => qs.map((q) => q.map((t) => (t === DEFAULT_GRAPH ? '' : write(t))).join(' ')).sort().join('\n');
      throw new Error(`the dataset differs from the expected one\nexpected:\n${show(expected)}\nactual:\n${show(actual)}`);
    }
  } else {
    throw new Error(`unsupported test type ${c.type}`);
  }
}

// Whether two datasets are the same up to the renaming of blank nodes: the
// quads without blank nodes as sets, the others by backtracking.
export function isomorphic(a, b) {
  const blank = (t) => t instanceof Struct && (t.name === 'bnode' || t.name === 'skolem');
  const hasBlank = (t) => blank(t) || (t instanceof Struct && t.name === 'triple' && t.args.some(hasBlank));
  const keyOf = (q) => q.map((t) => (t === DEFAULT_GRAPH ? '' : write(t))).join(' ');
  const ground = (qs) => [...new Set(qs.filter((q) => !q.some(hasBlank)).map(keyOf))].sort();
  const [ga, gb] = [ground(a), ground(b)];
  if (ga.length !== gb.length || ga.some((k, i) => k !== gb[i])) return false;
  const dedupe = (qs) => [...new Map(qs.filter((q) => q.some(hasBlank)).map((q) => [keyOf(q), q])).values()];
  const actual = dedupe(a);
  const expected = dedupe(b);
  if (actual.length !== expected.length) return false;
  const used = new Array(actual.length).fill(false);
  const unify = (x, y, map) => {
    if (blank(x) || blank(y)) {
      if (!(blank(x) && blank(y))) return null;
      const [kx, ky] = [`x${write(x)}`, `y${write(y)}`];
      if (map.has(kx)) return map.get(kx) === ky ? map : null;
      if (map.has(ky)) return null;
      return new Map(map).set(kx, ky).set(ky, kx);
    }
    if (x instanceof Struct && y instanceof Struct && x.name === 'triple' && y.name === 'triple') {
      let m = map;
      for (let i = 0; i < 3 && m; i++) m = unify(x.args[i], y.args[i], m);
      return m;
    }
    return (x === DEFAULT_GRAPH ? x : write(x)) === (y === DEFAULT_GRAPH ? y : write(y)) ? map : null;
  };
  const match = (i, map) => {
    if (i === expected.length) return true;
    for (let j = 0; j < actual.length; j++) {
      if (used[j]) continue;
      let m = map;
      for (let k = 0; k < 4 && m; k++) m = unify(expected[i][k], actual[j][k], m);
      if (!m) continue;
      used[j] = true;
      if (match(i + 1, m)) return true;
      used[j] = false;
    }
    return false;
  };
  return match(0, new Map());
}

// Every case of the given manifests: { case, ok, message }.
export function runManifests(manifests = RDF_MANIFESTS) {
  const results = [];
  for (const manifest of manifests) {
    for (const c of manifestCases(manifest)) {
      try {
        runCase(c);
        results.push({ case: c, ok: true, message: 'passed' });
      } catch (error) {
        results.push({ case: c, ok: false, message: error?.message ?? String(error) });
      }
    }
  }
  return results;
}

// The W3C SPARQL 1.2 RL test suite, from .cache/w3c/sparql-rl.
// Syntax tests parse a rule set; well-formedness and stratification tests
// also analyze and compile it, and a stratification test loads the compiled
// program, which eyemind stratifies itself; evaluation tests reason over a
// rule set and its data and compare the inference graph with the expected
// one as an RDF graph.
export const SRL_BASE = 'https://w3c.github.io/data-shapes/shacl12-test-suite/tests/sparql-rl/';
const SRL_MIRROR = cachePaths().srl;
const SRLT = 'http://www.w3.org/ns/sparql-rl-tests#';
// The translation examples of the note "Translation of SPARQL-RL to SPARQL"
// are published beside the suite, not in it, and the root manifest does not
// include them; the cache keeps them in translations/. Their tests keep the
// IRIs of where they are published.
export const SRL_TRANSLATIONS_BASE = 'https://w3c.github.io/data-shapes/sparql12-rl/example-translations/';
export const srlLocal = (url) => (url.startsWith(SRL_TRANSLATIONS_BASE) ? `${SRL_BASE}translations/${url.slice(SRL_TRANSLATIONS_BASE.length)}` : url);
const srlPath = (mirror, url) => mirroredPath(mirror, SRL_BASE, srlLocal(url));
const srlRead = (url) => readFileSync(srlPath(SRL_MIRROR, url), 'utf8');
const SRL_PHASES = new Map([
  ['RulesPositiveSyntaxTest', 'syntax'], ['RulesNegativeSyntaxTest', 'syntax'],
  ['RulesPositiveWellFormednessTest', 'well-formedness'], ['RulesNegativeWellFormednessTest', 'well-formedness'],
  ['RulesPositiveStratificationTest', 'stratification'], ['RulesNegativeStratificationTest', 'stratification'],
]);

export function sparqlRlCases({ mirror = SRL_MIRROR } = {}) {
  const roots = [`${SRL_BASE}manifest-sparql-rl.ttl`];
  const translations = `${SRL_TRANSLATIONS_BASE}manifest.ttl`;
  if (existsSync(srlPath(mirror, translations))) roots.push(translations);
  return readSparqlRlCases(roots, (url) => srlPath(mirror, url));
}

export function readSparqlRlCases(roots, local) {
  return manifestEntries(roots, local).map(({ entry, id, manifest, objects, one }) => {
    const types = objects(entry, RDF + 'type').map(uri).filter((t) => t?.startsWith(SRLT));
    if (types.length !== 1) throw new Error(`expected one SPARQL RL test type: ${id}`);
    const type = types[0].slice(SRLT.length);
    const section = manifest === `${SRL_TRANSLATIONS_BASE}manifest.ttl` ? 'translations' : manifest.split('/').slice(-2, -1)[0];
    const c = { section, manifest, id, name: objects(entry, MF + 'name')[0]?.args[0] ?? id, type };
    const action = one(entry, MF + 'action');
    if (type === 'RulesEvalTest' || type === 'RulesNegativeEvalTest') {
      c.ruleset = uri(one(action, SRLT + 'ruleset'));
      c.data = objects(action, SRLT + 'data').map(uri);
      c.result = uri(one(entry, MF + 'result'));
      if (!c.ruleset || c.data.includes(null) || !c.result) throw new Error(`invalid SPARQL RL evaluation fixtures: ${id}`);
    } else {
      c.action = uri(action);
      if (!c.action) throw new Error(`invalid SPARQL RL action: ${id}`);
      if (type === 'RulesPositiveTranslationTest') {
        c.result = uri(one(entry, MF + 'result'));
        if (!c.result) throw new Error(`invalid SPARQL RL translation result: ${id}`);
        // The data to compare the queries over shares the rule file's stem.
        const stem = c.action.replace(/\.srl$/, '');
        c.data = [`${stem}-data.ttl`, `${stem}-data.trig`].filter((url) => existsSync(local(url)));
      } else if (!SRL_PHASES.has(type)) {
        throw new Error(`unsupported SPARQL RL test type ${type}: ${id}`);
      }
    }
    return c;
  });
}

export function runSparqlRlCase(c, { mirror = SRL_MIRROR, local = (url) => srlPath(mirror, url) } = {}) {
  const read = (url) => readFileSync(local(url), 'utf8');
  if (c.type === 'RulesPositiveTranslationTest') {
    // The rule's query gives the graph the published query gives over the
    // example's data; the text of the queries may differ.
    const translated = translateRuleSet(readRuleSet(read(c.action), { base: c.action, filename: c.action }));
    if (translated.length !== 1) throw new Error(`${c.action} holds ${translated.length} rules, not one`);
    if (c.data.length !== 1) throw new Error(`${c.action} has no example data`);
    const files = { [`data.${c.data[0].slice(c.data[0].lastIndexOf('.') + 1)}`]: read(c.data[0]) };
    const expected = construct(read(c.result), files);
    const actual = construct(translated[0], files);
    if (!isomorphic(actual, expected)) throw new Error(`the translated query gives another graph\n${translated[0]}`);
    return;
  }
  if (c.type === 'RulesEvalTest' || c.type === 'RulesNegativeEvalTest') {
    const [ruleset, ...data] = [c.ruleset, ...c.data];
    const files = new Map([ruleset, ...data].map((url) => [url, read(url)]));
    const expected = parseRdf(read(c.result), { format: rdfFormat(c.result) ?? 'turtle', base: c.result, scope: 'expected' }).quads;
    const output = command([...files.keys(), '--to', 'turtle'], (url) => files.get(url) ?? read(url));
    const actual = parseRdf(output, { format: 'turtle', base: c.ruleset, scope: 'actual' }).quads;
    if (c.type === 'RulesNegativeEvalTest') {
      if (isomorphic(actual, expected)) throw new Error('the inference graph is the one the test rules out');
      return;
    }
    if (!isomorphic(actual, expected)) {
      const show = (qs) => qs.map((q) => q.slice(0, 3).map((t) => write(t)).join(' ')).sort().join('\n') || '(empty)';
      throw new Error(`the inference graph differs\nexpected:\n${show(expected)}\nactual:\n${show(actual)}`);
    }
    return;
  }
  const { phase, rejection } = checkSparqlRlStage(c, read);
  if (c.type.includes('Positive')) {
    if (rejection) throw rejection;
  } else if (!rejection) throw new Error(`accepted, but the test expects rejection at ${phase}`);
}

// Run a static stage and distinguish its rejection from an earlier failure.
export function checkSparqlRlStage(c, read) {
  const phase = SRL_PHASES.get(c.type);
  if (!phase) throw new Error(`unsupported SPARQL RL test type ${c.type}`);
  const source = read(c.action);
  const options = { base: c.action, filename: c.action, resolve: read };
  const syntax = () => parseRuleSet(source, { ...options, syntaxOnly: true });
  const wellFormed = () => readRuleSet(source, { ...options, checkStratification: false });
  // A negative case must reach the stage named by its type.
  if (phase !== 'syntax') syntax();
  if (phase === 'stratification') wellFormed();
  const attempt = phase === 'syntax' ? syntax : phase === 'well-formedness' ? wellFormed : () => readRuleSet(source, options);
  try {
    attempt();
  } catch (error) {
    if ((phase === 'syntax' && error instanceof SyntaxErrorWithLocation) ||
        (phase === 'well-formedness' && (error instanceof SrlError || error instanceof SrlWellFormednessError)) ||
        (phase === 'stratification' && error instanceof SrlError)) return { phase, rejection: error };
    throw error;
  }
  return { phase, rejection: null };
}

// Run the CLI over supplied documents without starting a process for each case.
function command(args, readFile) {
  const out = [], err = [];
  const code = main(args, { stdin: () => '', stdout: (text) => out.push(text), stderr: (text) => err.push(text), readFile, fileIri: (name) => URL.canParse(name) ? name : null });
  if (code !== 0) throw new Error(`eyemind exited with code ${code}: ${err.join('').trim()}`);
  return out.join('');
}

// A numeric literal compared by value: 5.0 and 5.00 are one decimal.
const NUMERIC = /^http:\/\/www\.w3\.org\/2001\/XMLSchema#(integer|decimal|double|float)$/;
function byValue(quad) {
  return quad.map((t) => {
    if (!(t instanceof Struct) || t.name !== 'literal' || !(t.args[1] instanceof Struct) || t.args[1].name !== 'datatype') return t;
    const m = NUMERIC.exec(t.args[1].args[0]);
    if (!m) return t;
    if (m[1] === 'integer' && /^[+-]?\d+$/.test(t.args[0])) return BigInt(t.args[0]);
    const n = Number(t.args[0]);
    return Number.isNaN(n) ? t : new Struct('literal', [String(n), t.args[1]]);
  });
}

// A SPARQL query run by the command line over files given as text; the
// RDF answer as quads.
function construct(query, files, scope = 'answer') {
  const answer = command([...Object.keys(files), 'query.rq'], (path) => path === 'query.rq' ? query : files[path]);
  return parseRdf(answer, { format: 'turtle', scope }).quads;
}

// The rules of an evaluation test translated to CONSTRUCT queries, by the
// note "Translation of SPARQL-RL to SPARQL", and run over the dataset of
// the expected closure, the data with the inference graph, and the base
// graph, the data, as the named graph <urn:srl:base-graph>. The blank nodes
// of the closure are written as IRIs, so a blank node of an answer is one
// its query made. The closure is a model of the rules: no query adds a
// triple without blank nodes to it. And the DATA triples with the answers
// that are not data, those of a rule with a blank node in its head made
// once more over the closure, are the inference graph, up to the renaming
// of blank nodes. A rule that makes terms or reads the clock is compared by
// its triples without blank nodes, since its values differ from run to run.
export function runSrlTranslationCase(c) {
  const resolve = (iri) => { try { return srlRead(iri); } catch { return null; } };
  const ruleSet = readRuleSet(srlRead(c.ruleset), { base: c.ruleset, filename: c.ruleset, resolve });
  const data = c.data.flatMap((url) => parseRdf(srlRead(url), { format: 'turtle', base: url, scope: url }).quads);
  const inferred = parseRdf(srlRead(c.result), { format: 'turtle', base: c.result, scope: 'expected' }).quads;
  const SKOLEM = 'urn:skolem:';
  const skolemize = (kind) => (quad) => quad.map(function term(t) {
    if (!(t instanceof Struct)) return t;
    if (t.name === 'bnode') return new Struct('iri', [`${SKOLEM}${kind}:${encodeURIComponent(`${t.args[0]} ${t.args[1]}`)}`]);
    return t.name === 'triple' ? new Struct('triple', t.args.map(term)) : t;
  });
  // An inferred blank node is a blank node again when the graphs are compared.
  const deskolemize = (quad) => quad.map(function term(t) {
    if (t instanceof Struct && t.name === 'iri' && t.args[0].startsWith(`${SKOLEM}i:`)) return new Struct('bnode', ['inferred', t.args[0]]);
    return t instanceof Struct && t.name === 'triple' ? new Struct('triple', t.args.map(term)) : t;
  });
  const hasBlank = (t) => t instanceof Struct && (t.name === 'bnode' || (t.name === 'triple' && t.args.some(hasBlank)));
  const key = (quad) => quad.slice(0, 3).map((t) => write(t)).join(' ');
  const [base, model] = [data.map(skolemize('d')), inferred.map(skolemize('i'))];
  const given = new Set(base.map(key));
  const closure = new Set([...given, ...model.map(key)]);
  const dataset = `${writeRdf([...base, ...model], { format: 'n-triples' })}GRAPH <${BASE_GRAPH}> {\n${writeRdf(base, { format: 'n-triples' })}}\n`;
  const answers = new Map(compileRuleSet(ruleSet).given.map((t) => [key(t.args), [...t.args, DEFAULT_GRAPH]]));
  let exact = true;
  translateRuleSet(ruleSet).forEach((query, i) => {
    const varying = /\b(NOW|UUID|STRUUID|BNODE|RAND)\(/.test(query);
    if (varying) exact = false;
    for (const quad of construct(query, { 'closure.trig': dataset }, `rule${i + 1}`)) {
      if (quad.slice(0, 3).some(hasBlank)) {
        if (!varying) answers.set(`rule${i + 1} ${key(quad)}`, quad);
        continue;
      }
      const k = key(quad);
      if (!closure.has(k)) throw new Error(`the query of rule ${i + 1} adds ${k}\n${query}`);
      if (!given.has(k)) answers.set(k, quad);
    }
  });
  if (exact && !isomorphic([...answers.values()].map(deskolemize).map(byValue), inferred.map(byValue))) {
    const show = (qs) => qs.map((q) => q.slice(0, 3).map((t) => write(t)).join(' ')).sort().join('\n') || '(empty)';
    throw new Error(`the queries do not give the inference graph\nexpected:\n${show(inferred)}\nactual:\n${show([...answers.values()].map(deskolemize))}`);
  }
}

// One test function per section of the suite.
export function runSparqlRl() {
  const sections = {};
  for (const c of sparqlRlCases()) (sections[c.section] ??= []).push(c);
  return Object.fromEntries(Object.entries(sections).map(([section, cases]) => [section, () => {
    const failures = [];
    for (const c of cases) {
      try {
        runSparqlRlCase(c);
      } catch (error) {
        failures.push(`${c.name}: ${error.message.split('\n')[0]}`);
      }
    }
    assert.deepEqual(failures, []);
    assert.ok(cases.length > 0);
  }]));
}
