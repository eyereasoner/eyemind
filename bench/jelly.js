// Compare the codecs on in-memory RDF statements and Jelly bytes.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { cpus } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { gunzipSync } from 'node:zlib';
import { readJelly, writeJelly } from '../src/jelly.js';
import { benchCache, RDFJS_ENTRY } from '../tools/sync-bench.js';
import { neutralQuads, parseRdf } from '../src/rdf.js';

const XSD_STRING = 'http://www.w3.org/2001/XMLSchema#string';
const ROOT = new URL('../', import.meta.url);
const CACHE = benchCache();
const USAGE = `Usage: node --expose-gc bench/jelly.js [--rdfjs PATH] [--case NAME ...]
       [--messages FILE.jelly.gz] [--riverbench DIR] [--warmups N] [--iterations N]
PATH is the rdfjs-jelly checkout's built dist/index.mjs, and DIR holds RDF
message fixtures; both default to what npm run sync keeps in .cache/bench-jelly.
The workloads are airports, osm-messages, and one per DIR/NAME.jelly.gz.`;

function neutral(term) {
  switch (term.termType) {
    case 'DefaultGraph': return null;
    case 'NamedNode': return { termType: 'iri', value: term.value };
    case 'BlankNode': return { termType: 'blank', value: term.value };
    case 'Literal': return term.language
      ? { termType: 'literal', value: term.value, language: term.language, direction: term.direction ?? null }
      : { termType: 'literal', value: term.value, datatype: term.datatype.value };
    case 'Quad': return { termType: 'triple', subject: neutral(term.subject), predicate: neutral(term.predicate), object: neutral(term.object) };
    default: throw new Error(`unsupported RDF/JS term ${term.termType}`);
  }
}

const neutralQuad = (q) => [neutral(q.subject), neutral(q.predicate), neutral(q.object), neutral(q.graph)];

const hasTriple = (t) => t?.termType === 'triple';
const hasDirection = (t) => t?.termType === 'literal' ? Boolean(t.direction) : t?.termType === 'triple' ? hasDirection(t.object) : false;

function rdfjsTerm(term, factory) {
  if (!term) return factory.defaultGraph();
  const { termType, value, language, direction, datatype } = term;
  if (termType === 'iri') return factory.namedNode(value);
  if (termType === 'blank') return factory.blankNode(value);
  if (termType === 'literal') return factory.literal(value, direction ? { language, direction }
    : language || (datatype ? factory.namedNode(datatype) : undefined));
  return factory.quad(rdfjsTerm(term.subject, factory), rdfjsTerm(term.predicate, factory), rdfjsTerm(term.object, factory));
}

// Order matters for the benchmark. A decoder may relabel blank nodes,
// provided their identity within a graph or message stays the same.
function verify(actual, expected, adapt) {
  assert.equal(actual.length, expected.length, 'message count');
  for (let i = 0; i < expected.length; i++) {
    const [got, want] = [actual[i], expected[i]];
    assert.equal(got.length, want.length, `statement count of group ${i + 1}`);
    const forward = new Map(), backward = new Map();
    const same = (a, b) => {
      if (!a || !b) return a === b;
      if (a.termType !== b.termType) return false;
      if (a.termType === 'blank') {
        if (!forward.has(a.value) && !backward.has(b.value)) {
          forward.set(a.value, b.value);
          backward.set(b.value, a.value);
        }
        return forward.get(a.value) === b.value && backward.get(b.value) === a.value;
      }
      if (a.termType === 'triple') return same(a.subject, b.subject) && same(a.predicate, b.predicate) && same(a.object, b.object);
      return a.value === b.value && (a.datatype ?? XSD_STRING) === (b.datatype ?? XSD_STRING) &&
        (a.language ?? '') === (b.language ?? '') && (a.direction ?? null) === (b.direction ?? null);
    };
    for (let j = 0; j < want.length; j++) {
      const quad = adapt(got[j]);
      assert.ok(quad.every((term, k) => same(term, want[j][k])), `group ${i + 1}, statement ${j + 1}`);
    }
  }
}

// The median of each phase, by workload, for the summary.
const results = [];

async function compare(workload, api, warmups, iterations) {
  const { name, input, messages, legacy } = workload;
  const expected = messages ? input : [input];
  const statements = expected.reduce((count, group) => count + group.length, 0);
  assert.ok(statements, 'the workload must contain statements');
  console.log(`${name}, ${statements} statements${messages ? ` in ${expected.length} messages` : ''}`);
  const named = expected.some((group) => group.some((q) => q[3]));
  // Both writers declare the lowest RDF version that fits the data.
  const quads = expected.flat();
  const rdfVersion = quads.some((q) => q.some(hasTriple)) ? api.RdfVersion.RDF_1_2
    : quads.some((q) => q.some(hasDirection)) ? api.RdfVersion.RDF_1_2_BASIC : api.RdfVersion.RDF_1_1;
  const rdfjs = expected.map((group) => group.map((q) => api.DataFactory.quad(...q.map((t) => rdfjsTerm(t, api.DataFactory)))));
  const writeOwn = () => writeJelly(input, { messages, maxNameTableSize: 4096, maxPrefixTableSize: 256, maxDatatypeTableSize: 32 });
  const writeOther = () => {
    const writer = new api.Writer({
      version: 3, messageSize: 1024, packMessages: true, persistentLookups: true,
      lookup: { maxNames: 4096, maxPrefixes: 256, maxDatatypes: 32 },
      streamType: messages ? api.RdfStreamType.MESSAGES : api.RdfStreamType.FLAT,
      physicalType: named ? api.PhysicalStreamType.QUADS : api.PhysicalStreamType.TRIPLES,
      rdfVersion,
    });
    if (messages) for (const group of rdfjs) writer.addMessage(group);
    else writer.addQuads(rdfjs[0]);
    return new Promise((resolve, reject) => writer.end((error, bytes) => error ? reject(error) : resolve(bytes)));
  };
  const own = writeOwn(), other = await writeOther();
  const readOwn = (bytes) => {
    const read = readJelly(bytes);
    return messages ? (read.messages ?? read.frames) : [read.statements];
  };
  const readOther = (bytes) => {
    const parser = new api.Parser();
    return messages ? parser.parseMessages(bytes) : [parser.parse(bytes)];
  };
  const checkCount = (groups) => assert.equal(groups.reduce((sum, group) => sum + group.length, 0), statements);
  const checkBytes = (length) => (output) => assert.equal(output.byteLength, length);
  const identity = (x) => x;
  const inputs = [['eyemind 1.2', own], ['rdfjs-jelly 1.2', other], ...(legacy ? [['legacy fixture', legacy]] : [])];
  for (const [encoding, bytes] of inputs) {
    verify(readOwn(bytes), expected, identity);
    verify(readOther(bytes), expected, neutralQuad);
    console.log(`${name} ${encoding}: ${bytes.byteLength} bytes (${(bytes.byteLength / statements).toFixed(2)} bytes/statement)`);
  }
  const pairs = [['write 1.2', writeOwn, writeOther, checkBytes(own.byteLength), checkBytes(other.byteLength)],
    ...inputs.map(([encoding, bytes]) => [`read ${encoding}`, () => readOwn(bytes), () => readOther(bytes), checkCount, checkCount])];
  for (const [phase, a, b, checkA, checkB] of pairs) {
    const times = [[], []];
    for (let i = -warmups; i < iterations; i++) {
      for (const side of (i % 2 === 0 ? [0, 1] : [1, 0])) {
        globalThis.gc?.();
        const start = performance.now();
        const result = await (side ? b() : a());
        const ms = performance.now() - start;
        (side ? checkB : checkA)(result);
        if (i >= 0) times[side].push(ms);
      }
    }
    const sorted = times.map((values) => values.sort((x, y) => x - y));
    const middle = Math.floor(iterations / 2);
    const [ownMs, otherMs] = sorted.map((values) => (values[middle] + values[Math.floor((iterations - 1) / 2)]) / 2);
    console.log(`${name} | ${phase} | ${ownMs.toFixed(2)} ms | ${otherMs.toFixed(2)} ms | ${(otherMs / ownMs).toFixed(2)}×`);
    results.push({ name, phase, ratio: otherMs / ownMs });
  }
}

// The geometric mean of the throughput ratios of each kind of operation.
function summary() {
  const phases = [...new Set(results.map((r) => r.phase))];
  if (!results.length || new Set(results.map((r) => r.name)).size < 2) return;
  console.log('Operation | workloads | geometric mean of eyemind throughput / rdfjs-jelly');
  for (const phase of phases) {
    const ratios = results.filter((r) => r.phase === phase).map((r) => r.ratio);
    const mean = Math.exp(ratios.reduce((sum, r) => sum + Math.log(r), 0) / ratios.length);
    console.log(`${phase} | ${ratios.length} | ${mean.toFixed(2)}×`);
  }
}

async function main() {
  const { values } = parseArgs({ options: {
    rdfjs: { type: 'string' }, case: { type: 'string', multiple: true }, messages: { type: 'string' }, riverbench: { type: 'string' },
    warmups: { type: 'string', default: '2' }, iterations: { type: 'string', default: '5' }, help: { type: 'boolean' },
  } });
  if (values.help) { console.log(USAGE); return; }
  const rdfjs = values.rdfjs ?? join(CACHE, 'rdfjs-jelly', RDFJS_ENTRY);
  values.riverbench ??= existsSync(join(CACHE, 'riverbench')) ? join(CACHE, 'riverbench') : undefined;
  if (!existsSync(rdfjs)) throw new Error(`there is no rdfjs-jelly at ${rdfjs}; run npm run sync, or give --rdfjs`);
  const iterations = Number(values.iterations), warmups = Number(values.warmups);
  if (!Number.isSafeInteger(iterations) || iterations < 1 || !Number.isSafeInteger(warmups) || warmups < 0) throw new Error(USAGE);
  // RDF message fixtures in Jelly, such as the RiverBench jelly_10K.jelly.gz
  // distributions, each saved as DIR/NAME.jelly.gz.
  const river = values.riverbench ? readdirSync(values.riverbench).filter((f) => f.endsWith('.jelly.gz')).sort()
    .map((f) => [basename(f, '.jelly.gz'), join(values.riverbench, f)]) : [];
  const names = ['airports', 'osm-messages', ...river.map(([name]) => name)];
  const unknown = (values.case ?? []).filter((name) => !names.includes(name));
  if (unknown.length) throw new Error(`unknown workload ${unknown.join(', ')}; the workloads are ${names.join(', ')}`);
  const selected = (name) => !values.case || values.case.includes(name);
  const module = resolve(rdfjs);
  const api = await import(pathToFileURL(module));
  const { version } = JSON.parse(readFileSync(resolve(dirname(module), '../package.json'), 'utf8'));
  console.log(`${process.version} on ${cpus()[0].model}, ${warmups} warmups and ${iterations} measured runs per codec`);
  console.log(`rdfjs-jelly ${version}`);
  console.log('Workload | Operation | eyemind median | rdfjs-jelly median | eyemind throughput / rdfjs-jelly');
  if (selected('airports')) {
    const file = new URL('examples/data/scheduled-airports-rq.ttl', ROOT);
    const input = neutralQuads(parseRdf(readFileSync(file, 'utf8')).quads);
    await compare({ name: 'airports', input, messages: false }, api, warmups, iterations);
  }
  const messageCases = [['osm-messages', values.messages ?? resolve(dirname(module), '../example/osm-dk-10k.jelly.gz')], ...river];
  for (const [name, file] of messageCases) {
    if (!selected(name)) continue;
    const legacy = gunzipSync(readFileSync(file));
    let input;
    try {
      input = new api.Parser().parseMessages(legacy).map((group) => Array.from(group, neutralQuad));
    } catch (error) {
      // A fixture rdfjs-jelly cannot read, such as an RDF-star stream of
      // Jelly-RDF 1.0, is read by eyemind, and only the 1.2 codecs compared.
      console.log(`${name}: rdfjs-jelly cannot read the fixture (${error.message}); comparing Jelly 1.2 only`);
      input = readJelly(legacy).frames;
      await compare({ name, input, messages: true }, api, warmups, iterations);
      continue;
    }
    await compare({ name, input, messages: true, legacy }, api, warmups, iterations);
    globalThis.gc?.();
  }
  summary();
}

main().catch((error) => { console.error(error.message); process.exitCode = 1; });
