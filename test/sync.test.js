// Sync tests use small local Git repositories, never the network or the
// main test cache. Upstream bytes and failures are both significant.
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { checkout, ensureTestCache, recordedRevisions, syncQudtCatalog, syncTestSuites } from '../tools/sync.js';
import { QUDT_UNITS } from '../tools/qudt-catalog.js';
import { readCachedSuites } from '../tools/test-cache.js';
import { syncNotation3Tests } from '../tools/sync-notation3tests.js';
import { benchCache, RDFJS_ENTRY, RDFJS_FIXTURE, syncBenchmarks } from '../tools/sync-bench.js';
import { RDF_MANIFESTS, W3C_BASE } from './w3c.js';
import { SPARQL_MANIFESTS, SPARQL_UPDATE_MANIFESTS } from './sparql.js';
import { scoreSrltestsCase, srltestsCases } from './srltests.js';
import { CDTS_MANIFESTS } from './sparql-cdts.js';
import { ROOT, assert } from './helpers.js';

const raw = 'https://codeberg.org/phochste/notation3tests/raw/branch/main/';
const SRL_PATH = 'shacl12-test-suite/tests/sparql-rl';
const RDFM_SUITES = ['turtle', 'ndjson-ld', 'rdf-xml'];
const text = (path) => readFileSync(path, 'utf8');
function put(path, value) { mkdirSync(dirname(path), { recursive: true }); writeFileSync(path, value); }
function git(path, ...args) { return execFileSync('git', ['-C', path, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim(); }

// A stored (uncompressed) ZIP archive of [name, text] entries.
function zip(entries) {
  const crc = (data) => {
    let c = ~0;
    for (const byte of data) {
      c ^= byte;
      for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
    return ~c >>> 0;
  };
  const locals = [], centrals = [];
  let offset = 0;
  for (const [name, text] of entries) {
    const file = Buffer.from(name), data = Buffer.from(text), sum = crc(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt32LE(sum, 14);
    local.writeUInt32LE(data.length, 18); local.writeUInt32LE(data.length, 22); local.writeUInt16LE(file.length, 26);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0); central.writeUInt16LE(20, 4); central.writeUInt16LE(20, 6); central.writeUInt32LE(sum, 16);
    central.writeUInt32LE(data.length, 20); central.writeUInt32LE(data.length, 24); central.writeUInt16LE(file.length, 28);
    central.writeUInt32LE(offset, 42);
    locals.push(local, file, data);
    centrals.push(central, file);
    offset += 30 + file.length + data.length;
  }
  const directory = Buffer.concat(centrals), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(directory.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, directory, end]);
}

// A project and its upstream repositories, a fresh copy for each test of the
// ones made for the first test.
let made = null;
function fixture() {
  if (made === null) {
    made = makeFixture();
    process.once('exit', () => rmSync(made.temporary, { recursive: true, force: true }));
  }
  const temporary = mkdtempSync(join(tmpdir(), 'eyemind-sync-test-'));
  cpSync(made.temporary, temporary, { recursive: true });
  const checkouts = Object.fromEntries(Object.keys(made.checkouts).map((name) => [name, join(temporary, name)]));
  return { temporary, root: join(temporary, 'project'), checkouts, revisions: { ...made.revisions } };
}

function makeFixture() {
  const temporary = mkdtempSync(join(tmpdir(), 'eyemind-sync-test-'));
  const root = join(temporary, 'project');
  const checkouts = Object.fromEntries(['notation3tests', 'w3c-rdf', 'w3c-sparql-rl', 'mobibench', 'logical-english', 'rdf-messages', 'w3c-json-ld', 'w3c-json-ld-framing', 'jelly', 'srltests', 'sparql-cdts', 'w3c-rdf-canon', 'w3c-yaml-ld'].map((name) => [name, join(temporary, name)]));
  for (const path of Object.values(checkouts)) mkdirSync(path, { recursive: true });
  const n3 = checkouts.notation3tests;
  put(join(n3, 'LICENSE'), 'fixture license\n');
  put(join(n3, 'README.md'), 'upstream N3 readme\n');
  put(join(n3, 'tests/content.n3'), `<${raw}HELLO.txt#part> <http://www.w3.org/2000/10/swap/log#content> ?text.\n`);
  put(join(n3, 'tests/missing.n3'), `<${raw}absent.n3> <http://www.w3.org/2000/10/swap/log#semanticsOrError> ?data.\n`);
  put(join(n3, 'tests/negative.n3'), '@prefix : <unterminated');
  put(join(n3, 'HELLO.txt'), 'raw upstream bytes\r\n');
  const rdf = checkouts['w3c-rdf'];
  put(join(rdf, 'README.md'), 'upstream RDF readme\n');
  put(join(rdf, 'LICENSE.md'), 'RDF license\n');
  for (const manifest of RDF_MANIFESTS) {
    const path = manifest.slice(W3C_BASE.length);
    put(join(rdf, path), `@prefix mf: <http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#>.\n
      <> mf:entries (<#case>).
      <#case> a <http://www.w3.org/ns/rdftest#TestTurtleNegativeSyntax>;
        mf:name "fixture"; mf:action <input.ttl>.\n`);
    put(join(rdf, dirname(path), 'input.ttl'), 'invalid syntax is copied verbatim\r\n');
    put(join(rdf, dirname(path), 'reports/historical.ttl'), 'old implementation report');
    put(join(rdf, dirname(path), 'TESTS.zip'), 'old packaged archive');
  }
  for (const manifest of SPARQL_MANIFESTS) {
    const path = manifest.slice(W3C_BASE.length);
    put(join(rdf, path), `@prefix mf: <http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#>.
      @prefix qt: <http://www.w3.org/2001/sw/DataAccess/tests/test-query#>.
      <> mf:entries (<#case>).
      <#case> a mf:QueryEvaluationTest; mf:name "fixture";
        mf:action [ qt:query <query.rq>; qt:data <data.ttl> ]; mf:result <result.srj>.\n`);
    put(join(rdf, dirname(path), 'query.rq'), 'ASK { ?s ?p ?o }\r\n');
    put(join(rdf, dirname(path), 'data.ttl'), '<a:s> <a:p> <a:o> .\n');
    put(join(rdf, dirname(path), 'result.srj'), '{ "head": {}, "boolean": true }\n');
  }
  for (const manifest of SPARQL_UPDATE_MANIFESTS.filter((iri) => !SPARQL_MANIFESTS.includes(iri))) {
    const path = manifest.slice(W3C_BASE.length);
    put(join(rdf, path), `@prefix mf: <http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#>.
      <> mf:entries (<#case>).
      <#case> a mf:PositiveUpdateSyntaxTest11; mf:name "fixture"; mf:action <request.ru>.\n`);
    put(join(rdf, dirname(path), 'request.ru'), 'CLEAR DEFAULT\r\n');
  }
  const srl = checkouts['w3c-sparql-rl'];
  put(join(srl, 'LICENSE.md'), 'SRL license\n');
  put(join(srl, SRL_PATH, 'README.md'), 'upstream SRL readme\n');
  put(join(srl, SRL_PATH, 'manifest-sparql-rl.ttl'), `@prefix mf: <http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#>.
    <> mf:include (<syntax/manifest.ttl>).`);
  put(join(srl, SRL_PATH, 'syntax/manifest.ttl'), `@prefix mf: <http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#>.
    <> mf:entries (<#case>).
    <#case> a <http://www.w3.org/ns/sparql-rl-tests#RulesPositiveSyntaxTest>;
      mf:name "fixture"; mf:action <input.srl>.`);
  put(join(srl, SRL_PATH, 'syntax/input.srl'), 'DATA {}\n');
  put(join(srl, 'shacl12-test-suite/README.md'), 'upstream SHACL readme\n');
  put(join(srl, 'shacl12-test-suite/tests/manifest.ttl'), `@prefix mf: <http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#>.
    <> mf:include <core/manifest.ttl>.`);
  put(join(srl, 'shacl12-test-suite/tests/core/manifest.ttl'), `@prefix mf: <http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#>.
    @prefix sh: <http://www.w3.org/ns/shacl#>.
    @prefix sht: <http://www.w3.org/ns/shacl-test#>.
    <> mf:entries (<#case>).
    <#case> a sht:Validate; mf:requires sht:Core;
      mf:action [sht:dataGraph <>; sht:shapesGraph <>];
      mf:result [a sh:ValidationReport; sh:conforms true].`);
  const mobibench = checkouts.mobibench, suite = 'testsuite-owl2-rdfbased/subsuites/owl2rl/rdfbased-fixture';
  put(join(mobibench, 'README.md'), 'upstream MobiBench readme\n');
  put(join(mobibench, 'LICENSE'), 'MobiBench license\n');
  mkdirSync(join(mobibench, 'web/res/owl/conf'), { recursive: true });
  writeFileSync(join(mobibench, 'web/res/owl/conf/testsuite-owl2-rdfbased.zip'), zip([
    [`${suite}/rdfbased-fixture.metadata.properties`, '<entry key="testcase.type">POSITIVE_ENTAILMENT</entry><entry key="testcase.description">fixture &amp; case</entry>'],
    [`${suite}/rdfbased-fixture.premisegraph.ttl`, '<urn:a> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <urn:b> .\n'],
    [`${suite}/rdfbased-fixture.conclusiongraph.ttl`, '<urn:a> a <http://www.w3.org/2000/01/rdf-schema#Class> .\n'],
    ['testsuite-owl2-rdfbased/subsuites/other/ignored.ttl', 'outside the OWL 2 RL subsuite'],
  ]));
  const le = checkouts['logical-english'];
  put(join(le, 'README.md'), 'upstream LE readme\n');
  put(join(le, 'LICENSE'), 'LE license\n');
  put(join(le, 'NOTICE'), 'LE notice\n');
  put(join(le, 'examples/moreExamples/socrates.le'), 'the templates are: *a thing* is mortal.\nscenario s is:\n    q expects answers [].\nquery q is: which thing is mortal.\n');
  put(join(le, 'examples/moreExamples/untested.le'), 'the templates are: *a thing* is mortal.\n');
  put(join(le, 'examples/other/ignored.le'), 'q expects answers [].\n');
  const rdfm = checkouts['rdf-messages'];
  put(join(rdfm, 'README.md'), 'upstream RDF Messages readme\n');
  put(join(rdfm, 'LICENSE.md'), 'RDF Messages license\n');
  put(join(rdfm, 'spec/messages-tests.bs'), '# Test suites per serialization # {#test-suites}\n');
  const rdfmCases = [
    ['turtle', 'VERSION "1.2-messages"\nMESSAGE', 'Message 1:\n  empty'],
    ['json', '{}', 'Message 1:\n  empty'],
    ['xml', '<rdfm:MessageLog xmlns:rdfm="https://w3c-cg.github.io/rsp/spec/messages#"/>', 'No messages.'],
  ];
  for (const [i, suite] of RDFM_SUITES.entries()) {
    const [format, input, expected] = rdfmCases[i];
    put(join(rdfm, `spec/serializations/${suite}-tests.bs`),
      `# Introduction # {#introduction}\n\nAbout the suite.\n\n# Parsing Tests # {#parsing-tests}\n\n` +
      '## Empty Log or Message ## {#empty}\n\n' +
      '```' + `${format}\n${input}\n` + '```\n\n' +
      '```text\n' + `${expected}\n` + '```\n');
  }
  put(join(rdfm, 'spec/messages.bs'), 'the specification itself is not copied\n');
  const jsonld = checkouts['w3c-json-ld'];
  put(join(jsonld, 'README.md'), 'upstream JSON-LD readme\n');
  put(join(jsonld, 'LICENSE.md'), 'JSON-LD license\n');
  put(join(jsonld, 'tests/toRdf-manifest.jsonld'), JSON.stringify({ sequence: [{ '@id': '#t1', '@type': ['jld:PositiveEvaluationTest', 'jld:ToRDFTest'],
    name: 'fixture', input: 'toRdf/t1-in.jsonld', expect: 'toRdf/t1-out.nq' }] }));
  put(join(jsonld, 'tests/toRdf/t1-in.jsonld'), '{"@id": "http://e/s", "http://e/p": "o"}\n');
  put(join(jsonld, 'tests/toRdf/t1-out.nq'), '<http://e/s> <http://e/p> "o" .\n');
  put(join(jsonld, 'tests/expand/e1-in.jsonld'), '{}\n');
  put(join(jsonld, 'tests/fromRdf-manifest.jsonld'), JSON.stringify({ sequence: [{ '@id': '#t1', '@type': ['jld:PositiveEvaluationTest', 'jld:FromRDFTest'],
    name: 'fixture', input: 'fromRdf/t1-in.nq', expect: 'fromRdf/t1-out.jsonld' }] }));
  put(join(jsonld, 'tests/fromRdf/t1-in.nq'), '<http://e/s> <http://e/p> "o" .\n');
  put(join(jsonld, 'tests/fromRdf/t1-out.jsonld'), '[{"@id": "http://e/s", "http://e/p": [{"@value": "o"}]}]\n');
  // One case of each other API manifest, and of the framing manifest.
  const one = (kind, entry) => JSON.stringify({ sequence: [{ '@id': '#t1', '@type': ['jld:PositiveEvaluationTest', `jld:${kind}`], name: 'fixture', ...entry }] });
  put(join(jsonld, 'tests/expand-manifest.jsonld'), one('ExpandTest', { input: 'expand/e1-in.jsonld', expect: 'expand/e1-out.jsonld' }));
  put(join(jsonld, 'tests/expand/e1-out.jsonld'), '[]\n');
  put(join(jsonld, 'tests/compact-manifest.jsonld'), one('CompactTest', { input: 'compact/c1-in.jsonld', context: 'compact/c1-context.jsonld', expect: 'compact/c1-out.jsonld' }));
  for (const name of ['c1-in', 'c1-context', 'c1-out']) put(join(jsonld, `tests/compact/${name}.jsonld`), '{}\n');
  put(join(jsonld, 'tests/flatten-manifest.jsonld'), one('FlattenTest', { input: 'flatten/f1-in.jsonld', expect: 'flatten/f1-out.jsonld' }));
  put(join(jsonld, 'tests/flatten/f1-in.jsonld'), '{}\n');
  put(join(jsonld, 'tests/flatten/f1-out.jsonld'), '[]\n');
  put(join(jsonld, 'tests/html-manifest.jsonld'), JSON.stringify({ sequence: [{ '@id': '#t1', '@type': ['jld:PositiveEvaluationTest', 'jld:ExpandTest', 'jld:HtmlTest'],
    name: 'fixture', input: 'html/h1-in.html', expect: 'html/h1-out.jsonld' }] }));
  put(join(jsonld, 'tests/html/h1-in.html'), '<script type="application/ld+json">{}</script>\n');
  put(join(jsonld, 'tests/html/h1-out.jsonld'), '[]\n');
  put(join(jsonld, 'tests/remote-doc/ignored.jsonld'), '{}\n');
  const framing = checkouts['w3c-json-ld-framing'];
  put(join(framing, 'README.md'), 'upstream framing readme\n');
  put(join(framing, 'LICENSE.md'), 'Framing license\n');
  put(join(framing, 'tests/frame-manifest.jsonld'), one('FrameTest', { input: 'frame/t1-in.jsonld', frame: 'frame/t1-frame.jsonld', expect: 'frame/t1-out.jsonld' }));
  for (const name of ['t1-in', 't1-frame']) put(join(framing, `tests/frame/${name}.jsonld`), '{}\n');
  put(join(framing, 'tests/frame/t1-out.jsonld'), '{"@graph": []}\n');
  const jelly = checkouts.jelly;
  put(join(jelly, 'README.md'), 'upstream Jelly readme\n');
  put(join(jelly, 'LICENSE'), 'Jelly license\n');
  for (const dir of ['v1_2/from_jelly', 'v1_1/from_jelly', 'v1_2/to_jelly']) {
    const to = dir.endsWith('to_jelly');
    put(join(jelly, 'test/rdf', dir, 'manifest.ttl'), `PREFIX mf: <http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#>
      PREFIX jellyt: <https://w3id.org/jelly/dev/tests/vocab#>
      BASE <https://w3id.org/jelly/dev/tests/rdf/${dir}/>
      <manifest> mf:entries (<pos_001>) .
      <pos_001> a jellyt:TestPositive ; mf:action ${to ? '(<pos_001/stream_options.jelly> <pos_001/in.nt>)' : '<pos_001/in.jelly>'} ; mf:result <pos_001/out.${to ? 'jelly' : 'nt'}> .`);
    for (const file of to ? ['stream_options.jelly', 'in.nt', 'out.jelly'] : ['in.jelly', 'out.nt']) put(join(jelly, 'test/rdf', dir, 'pos_001', file), '');
  }
  put(join(jelly, 'test/rdf/v1_2/generator/generate.py'), 'print("not copied")\n');
  const cdts = checkouts['sparql-cdts'];
  put(join(cdts, 'README.md'), 'upstream SPARQL CDTs readme\n');
  put(join(cdts, 'LICENSE'), 'SPARQL CDTs license\n');
  put(join(cdts, 'spec/latest.html'), 'the specification is not copied\n');
  for (const manifest of CDTS_MANIFESTS) {
    const dir = manifest.split('/').at(-2);
    put(join(cdts, 'tests', dir, 'manifest.ttl'), `@prefix mf: <http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#>.
      @prefix qt: <http://www.w3.org/2001/sw/DataAccess/tests/test-query#>.
      <> mf:entries (<#case>).
      <#case> a mf:QueryEvaluationTest; mf:name "fixture";
        mf:action [ qt:query <query.rq>; qt:data <empty.ttl> ]; mf:result <true.srx>.\n`);
    put(join(cdts, 'tests', dir, 'query.rq'), 'ASK {}\r\n');
    put(join(cdts, 'tests', dir, 'empty.ttl'), '');
    put(join(cdts, 'tests', dir, 'true.srx'), '<sparql xmlns="http://www.w3.org/2005/sparql-results#"><head/><boolean>true</boolean></sparql>\n');
  }
  const srltests = checkouts.srltests;
  put(join(srltests, 'README.md'), 'upstream srltests readme\n');
  put(join(srltests, 'LICENSE'), 'srltests license\n');
  put(join(srltests, 'src/tester.js'), '// not copied\n');
  put(join(srltests, 'manifest.ttl'), `@prefix mf: <http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#>.
    <> mf:include (<tests/family/manifest.ttl> <tests/again/manifest.ttl> <spec/eval/manifest.ttl>).\n`);
  // The second manifest repeats the test IDs of the first.
  for (const dir of ['family', 'again']) put(join(srltests, 'tests', dir, 'manifest.ttl'), `@prefix mf: <http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#>.
    @prefix srlt: <http://www.w3.org/ns/sparql-rl-tests#>.
    @prefix : <urn:test:>.
    <> mf:entries (:same :other).
    :same a srlt:RulesEvalTest; mf:name "same"; mf:action [ srlt:ruleset <r.srl>; srlt:data <d.ttl> ]; mf:result <same.ttl>.
    :other a srlt:RulesNegativeEvalTest; mf:name "other"; mf:action [ srlt:ruleset <r.srl>; srlt:data <d.ttl> ]; mf:result <other.ttl>.\n`);
  for (const dir of ['family', 'again']) put(join(srltests, 'tests', dir, 'r.srl'), 'RULE { ?x <urn:q> ?y } WHERE { ?x <urn:p> ?y }\r\n');
  for (const dir of ['family', 'again']) put(join(srltests, 'tests', dir, 'd.ttl'), '<urn:a> <urn:p> <urn:b> .\n');
  for (const dir of ['family', 'again']) put(join(srltests, 'tests', dir, 'same.ttl'), '<urn:a> <urn:q> <urn:b> .\n');
  for (const dir of ['family', 'again']) put(join(srltests, 'tests', dir, 'other.ttl'), '<urn:a> <urn:q> <urn:c> .\n');
  const canon = checkouts['w3c-rdf-canon'];
  put(join(canon, 'README.md'), 'upstream RDF canonicalization readme\n');
  put(join(canon, 'LICENSE.md'), 'RDF canonicalization license\n');
  put(join(canon, 'spec/index.html'), 'the specification is not copied\n');
  put(join(canon, 'tests/manifest.ttl'), `@prefix mf: <http://www.w3.org/2001/sw/DataAccess/tests/test-manifest#>.
    @prefix rdfc: <https://w3c.github.io/rdf-canon/tests/vocab#>.
    <manifest> mf:entries (<manifest#test001c>).
    <manifest#test001c> a rdfc:RDFC10EvalTest; mf:name "fixture"; mf:action <rdfc10/test001-in.nq>; mf:result <rdfc10/test001-rdfc10.nq>.\n`);
  put(join(canon, 'tests/rdfc10/test001-in.nq'), '_:e0 <http://example.org/p> _:e0 .\r\n');
  put(join(canon, 'tests/rdfc10/test001-rdfc10.nq'), '_:c14n0 <http://example.org/p> _:c14n0 .\n');
  const yamlld = checkouts['w3c-yaml-ld'];
  put(join(yamlld, 'README.md'), 'upstream YAML-LD readme\n');
  put(join(yamlld, 'LICENSE.md'), 'YAML-LD license\n');
  put(join(yamlld, 'spec/index.html'), 'the specification is not copied\n');
  put(join(yamlld, 'tests/manifest.jsonld'), JSON.stringify({ sequence: [{ '@id': '#t1', '@type': ['jld:PositiveEvaluationTest', 'jld:ExpandTest'],
    name: 'fixture', input: 'cases/t1-in.yamlld', expect: 'cases/t1-out.yamlld' }] }));
  put(join(yamlld, 'tests/cases/t1-in.yamlld'), '"@id": http://e/s\nhttp://e/p: o\n');
  put(join(yamlld, 'tests/cases/t1-out.yamlld'), '- "@id": http://e/s\n  http://e/p:\n  - "@value": o\n');
  put(join(yamlld, 'tests/generate_index.js'), '// the index script is not copied\n');
  const revisions = {};
  for (const [name, path] of Object.entries(checkouts)) {
    git(path, 'init', '-q', '--template=');
    git(path, 'add', '-A');
    git(path, '-c', 'user.name=Sync fixture', '-c', 'user.email=sync@example.org', 'commit', '-qm', 'Test suite fixture');
    revisions[name] = git(path, 'rev-parse', 'HEAD');
  }
  for (const path of ['.cache/notation3tests', '.cache/w3c/rdf-tests', '.cache/w3c/sparql-rl', '.cache/w3c/shacl', '.cache/mobibench', '.cache/logical-english', '.cache/w3c/rdf-messages', '.cache/w3c/json-ld', '.cache/jelly', '.cache/w3c/sparql-tests', '.cache/srltests', '.cache/sparql-cdts', '.cache/w3c/rdf-canon', '.cache/w3c/yaml-ld']) put(join(root, path, 'stale'), 'old mirror');
  put(join(root, 'unrelated.txt'), 'keep me');
  return { temporary, root, checkouts, revisions };
}

export const tests = {
  async 'a missing test cache is created once and warm tests reuse it without upstream access'() {
    const f = fixture();
    try {
      assert.equal(readCachedSuites(f.root), null);
      const info = await ensureTestCache({ root: f.root, checkouts: f.checkouts, log() {} });
      assert.deepEqual(readCachedSuites(f.root), info);
      assert.deepEqual(JSON.parse(text(join(f.root, 'test/upstream.json'))), info);
      for (const path of Object.values(f.checkouts)) rmSync(path, { recursive: true });
      const logs = [];
      assert.deepEqual(await ensureTestCache({ root: f.root, checkouts: f.checkouts, log: (line) => logs.push(line) }), info);
      assert.deepEqual(logs, []);
    } finally { rmSync(f.temporary, { recursive: true, force: true }); }
  },

  async 'an incomplete cache is rebuilt instead of silently losing a test'() {
    const f = fixture();
    try {
      await syncTestSuites({ root: f.root, checkouts: f.checkouts, log() {} });
      const input = join(f.root, '.cache/w3c/rdf-tests/rdf/rdf11/rdf-turtle/input.ttl');
      rmSync(input);
      assert.equal(readCachedSuites(f.root), null);
      await ensureTestCache({ root: f.root, checkouts: f.checkouts, log() {} });
      assert.equal(text(input), 'invalid syntax is copied verbatim\r\n');
      assert.ok(readCachedSuites(f.root));
    } finally { rmSync(f.temporary, { recursive: true, force: true }); }
  },

  async 'explicit sync reports and records the changes from a valid cache'() {
    const f = fixture();
    try {
      const original = await syncTestSuites({ root: f.root, checkouts: f.checkouts, log() {} });
      const source = f.checkouts.notation3tests;
      put(join(source, 'tests/added.n3'), '@prefix : <urn:test:>. :s :p :o.');
      put(join(source, 'tests/also-added.n3'), '@prefix : <urn:test:>. :s :p :o.');
      put(join(source, 'HELLO.txt'), 'new document bytes\n');
      rmSync(join(source, 'tests/negative.n3'));
      git(source, 'add', '-A');
      git(source, '-c', 'user.name=Sync fixture', '-c', 'user.email=sync@example.org', 'commit', '-qm', 'Add a test');
      assert.deepEqual(await ensureTestCache({ root: f.root, checkouts: f.checkouts, log() {} }), original);
      const logs = [];
      const log = (line) => logs.push(line);
      const updated = await syncTestSuites({ root: f.root, checkouts: f.checkouts, log });
      assert.equal(updated.notation3tests.cases, 4);
      assert.notEqual(updated.notation3tests.revision, original.notation3tests.revision);
      assert.deepEqual(JSON.parse(text(join(f.root, 'test/upstream.json'))), updated);
      assert.ok(logs.includes(`  Notation3 — 3 → 4 cases (+1) at ${original.notation3tests.revision} → ${updated.notation3tests.revision}`));
      assert.ok(logs.includes('    Cached file changes — 2 added, 1 modified, 1 removed'));
      assert.ok(logs.includes('      A tests/added.n3'));
      assert.ok(logs.includes('      M documents.json'));
      assert.ok(logs.includes('      D tests/negative.n3'));
      assert.equal(logs.filter((line) => line === '    No cached file changes').length, 13);
      logs.length = 0;
      await syncTestSuites({ root: f.root, checkouts: f.checkouts, log });
      assert.equal(logs.filter((line) => line === '    No cached file changes').length, 14);
    } finally { rmSync(f.temporary, { recursive: true, force: true }); }
  },

  'QUDT sync reports release and unit changes without counting reindexed units'() {
    const temporary = mkdtempSync(join(tmpdir(), 'eyemind-qudt-sync-test-'));
    try {
      const root = join(temporary, 'root'), source = join(temporary, 'qudt');
      mkdirSync(join(root, '.cache'), { recursive: true });
      mkdirSync(join(root, 'src'));
      const unit = (name, multiplier, dimension) => `unit:${name} qu:conversionMultiplier ${multiplier};
        qu:hasDimensionVector dim:${dimension}.\n`;
      const prefixes = `@prefix unit: <http://qudt.org/vocab/unit/>.
        @prefix qu: <http://qudt.org/schema/qudt/>.
        @prefix dim: <http://qudt.org/vocab/dimensionvector/>.\n`;
      put(join(source, QUDT_UNITS), prefixes + unit('B', 1, 'length') + unit('D', 1, 'time') + unit('Z', 1, 'mass'));
      git(source, 'init', '-q', '--template=');
      const commit = (release) => {
        git(source, 'add', '-A');
        git(source, '-c', 'user.name=Sync fixture', '-c', 'user.email=sync@example.org', 'commit', '-qm', release);
        git(source, 'tag', release);
        return git(source, 'rev-parse', 'HEAD');
      };
      const first = commit('v1.0.0');
      const logs = [];
      const sync = () => syncQudtCatalog({ root, checkout: source, log: (line) => logs.push(line) });
      assert.deepEqual(sync(), { release: 'v1.0.0', units: 3 });
      assert.ok(logs.includes(`  QUDT — 3 units, release v1.0.0 at ${first}`));
      put(join(source, QUDT_UNITS), prefixes + unit('A', 1, 'length') + unit('B', 2, 'length') +
        unit('Z', 1, 'mass') + unit('ZZ', 1, 'time'));
      const second = commit('v1.0.1');
      logs.length = 0;
      assert.deepEqual(sync(), { release: 'v1.0.1', units: 4 });
      assert.deepEqual(logs, [
        `  QUDT — 3 → 4 units (+1), release v1.0.0 → v1.0.1 at ${first} → ${second}`,
        '    Unit changes — 2 added, 1 modified, 1 removed', '      A A', '      A ZZ', '      M B', '      D D',
      ]);
      logs.length = 0;
      sync();
      assert.ok(logs.includes('    No unit changes'));
    } finally { rmSync(temporary, { recursive: true, force: true }); }
  },

  'sparse upstream clones include root licensing and documentation beside the selected tests'() {
    const f = fixture();
    try {
      const target = join(f.temporary, 'sparse-clone');
      const source = pathToFileURL(f.checkouts['w3c-rdf']).href;
      // The clone helper appends .git, as the public repository URLs do.
      renameSync(f.checkouts['w3c-rdf'], `${f.checkouts['w3c-rdf']}.git`);
      checkout(source, null, target, ['rdf/rdf11/rdf-turtle']);
      assert.equal(text(join(target, 'README.md')), 'upstream RDF readme\n');
      assert.equal(text(join(target, 'LICENSE.md')), 'RDF license\n');
      assert.ok(existsSync(join(target, 'rdf/rdf11/rdf-turtle/manifest.ttl')));
      assert.ok(!existsSync(join(target, 'rdf/rdf12/rdf-turtle')));
    } finally { rmSync(f.temporary, { recursive: true, force: true }); }
  },

  'a missing cache is rebuilt at the recorded revisions, not at the newest ones'() {
    const f = fixture();
    try {
      const path = `${f.checkouts['w3c-rdf']}.git`, source = pathToFileURL(f.checkouts['w3c-rdf']).href;
      renameSync(f.checkouts['w3c-rdf'], path);
      const recorded = git(path, 'rev-parse', 'HEAD');
      put(join(path, 'README.md'), 'a newer readme\n');
      git(path, '-c', 'user.name=Sync fixture', '-c', 'user.email=sync@example.org', 'commit', '-qam', 'Change upstream');
      put(join(f.root, 'test/upstream.json'), JSON.stringify({ rdf: { source, revision: recorded, framing: { source: 'urn:framing', revision: 'f' } } }));
      const revisions = recordedRevisions(f.root);
      assert.deepEqual(revisions, { [source]: recorded, 'urn:framing': 'f' });
      const old = join(f.temporary, 'recorded'), newest = join(f.temporary, 'newest');
      checkout(source, null, old, ['rdf/rdf11/rdf-turtle'], revisions[source]);
      checkout(source, null, newest, ['rdf/rdf11/rdf-turtle']);
      assert.equal(git(old, 'rev-parse', 'HEAD'), recorded);
      assert.equal(text(join(old, 'README.md')), 'upstream RDF readme\n');
      assert.ok(existsSync(join(old, 'rdf/rdf11/rdf-turtle/manifest.ttl')));
      assert.ok(!existsSync(join(old, 'rdf/rdf12/rdf-turtle')));
      assert.equal(text(join(newest, 'README.md')), 'a newer readme\n');
    } finally { rmSync(f.temporary, { recursive: true, force: true }); }
  },

  async 'sync refreshes all fourteen mirrors from local Git checkouts with exact bytes, fixtures and revisions'() {
    const f = fixture();
    try {
      const info = await syncTestSuites({ root: f.root, checkouts: f.checkouts, log() {} });
      assert.equal(info.notation3tests.cases, 3);
      assert.equal(info.rdf.cases, RDF_MANIFESTS.length);
      assert.equal(info.srl.cases, 1);
      assert.equal(info.shacl.cases, 1);
      assert.equal(info.mobibench.cases, 1);
      assert.equal(info.le.cases, 1);
      assert.equal(info.rdfm.cases, RDFM_SUITES.length);
      assert.equal(info.jsonld.cases, 7);
      assert.equal(info.jsonld.framing.revision, f.revisions['w3c-json-ld-framing']);
      assert.equal(info.jelly.cases, 3);
      assert.equal(info.sparql.cases, new Set([...SPARQL_MANIFESTS, ...SPARQL_UPDATE_MANIFESTS]).size);
      assert.equal(info.srltests.cases, 4);
      assert.equal(info.cdts.cases, CDTS_MANIFESTS.length);
      assert.equal(info.canon.cases, 1);
      assert.equal(info.yamlld.cases, 1);
      for (const [name, path] of [['notation3tests', '.cache/notation3tests'], ['w3c-rdf', '.cache/w3c/rdf-tests'], ['w3c-sparql-rl', '.cache/w3c/sparql-rl'],
        ['w3c-sparql-rl', '.cache/w3c/shacl'], ['mobibench', '.cache/mobibench'], ['logical-english', '.cache/logical-english'], ['rdf-messages', '.cache/w3c/rdf-messages'], ['w3c-json-ld', '.cache/w3c/json-ld'], ['jelly', '.cache/jelly'], ['w3c-rdf', '.cache/w3c/sparql-tests'],
        ['srltests', '.cache/srltests'], ['sparql-cdts', '.cache/sparql-cdts'], ['w3c-rdf-canon', '.cache/w3c/rdf-canon'], ['w3c-yaml-ld', '.cache/w3c/yaml-ld']]) {
        assert.ok(!existsSync(join(f.root, path, 'stale')));
        assert.equal(JSON.parse(text(join(f.root, path, 'upstream.json'))).revision, f.revisions[name]);
      }
      assert.equal(text(join(f.root, '.cache/notation3tests/tests/content.n3')), text(join(f.checkouts.notation3tests, 'tests/content.n3')));
      assert.equal(text(join(f.root, '.cache/notation3tests/UPSTREAM.md')), 'upstream N3 readme\n');
      const documents = JSON.parse(text(join(f.root, '.cache/notation3tests/documents.json')));
      assert.equal(documents[`${raw}HELLO.txt`].text, 'raw upstream bytes\r\n');
      assert.match(documents[`${raw}absent.n3`].error, new RegExp(f.revisions.notation3tests));
      const input = 'rdf/rdf11/rdf-turtle/input.ttl';
      assert.equal(text(join(f.root, '.cache/w3c/rdf-tests', input)), text(join(f.checkouts['w3c-rdf'], input)));
      assert.equal(text(join(f.root, '.cache/w3c/rdf-tests/LICENSE.md')), 'RDF license\n');
      assert.ok(!existsSync(join(f.root, '.cache/w3c/rdf-tests/rdf/rdf11/rdf-turtle/reports')));
      assert.ok(!existsSync(join(f.root, '.cache/w3c/rdf-tests/rdf/rdf11/rdf-turtle/TESTS.zip')));
      assert.equal(text(join(f.root, '.cache/w3c/sparql-tests/sparql/sparql12/syntax/query.rq')), 'ASK { ?s ?p ?o }\r\n');
      assert.ok(!existsSync(join(f.root, '.cache/w3c/sparql-tests/rdf')));
      assert.equal(text(join(f.root, '.cache/w3c/sparql-rl/LICENSE.md')), 'SRL license\n');
      assert.equal(text(join(f.root, '.cache/w3c/shacl/UPSTREAM.md')), 'upstream SHACL readme\n');
      assert.ok(!existsSync(join(f.root, '.cache/w3c/shacl/sparql-rl')));
      const extracted = '.cache/mobibench/testsuite-owl2-rdfbased/subsuites/owl2rl/rdfbased-fixture/rdfbased-fixture.premisegraph.ttl';
      assert.equal(text(join(f.root, extracted)), '<urn:a> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <urn:b> .\n');
      assert.ok(!existsSync(join(f.root, '.cache/mobibench/testsuite-owl2-rdfbased/subsuites/other')));
      assert.equal(text(join(f.root, '.cache/mobibench/LICENSE')), 'MobiBench license\n');
      assert.ok(existsSync(join(f.root, '.cache/logical-english/examples/moreExamples/untested.le')));
      assert.ok(!existsSync(join(f.root, '.cache/logical-english/examples/other')));
      assert.equal(text(join(f.root, '.cache/logical-english/NOTICE')), 'LE notice\n');
      assert.equal(text(join(f.root, '.cache/logical-english/UPSTREAM.md')), 'upstream LE readme\n');
      const rdfmPaths = RDFM_SUITES.map((suite) => `spec/serializations/${suite}-tests.bs`);
      assert.deepEqual(info.rdfm.paths, rdfmPaths);
      for (const path of rdfmPaths) {
        assert.equal(text(join(f.root, '.cache/w3c/rdf-messages', path)), text(join(f.checkouts['rdf-messages'], path)));
      }
      assert.ok(!existsSync(join(f.root, '.cache/w3c/rdf-messages/spec/messages-tests.bs')));
      assert.ok(!existsSync(join(f.root, '.cache/w3c/rdf-messages/spec/messages.bs')));
      assert.equal(text(join(f.root, '.cache/w3c/rdf-messages/LICENSE.md')), 'RDF Messages license\n');
      assert.equal(text(join(f.root, '.cache/w3c/rdf-messages/UPSTREAM.md')), 'upstream RDF Messages readme\n');
      assert.equal(text(join(f.root, '.cache/w3c/json-ld/tests/toRdf/t1-out.nq')), '<http://e/s> <http://e/p> "o" .\n');
      assert.ok(existsSync(join(f.root, '.cache/w3c/json-ld/tests/expand/e1-in.jsonld')));
      assert.ok(existsSync(join(f.root, '.cache/w3c/json-ld/tests/compact/c1-context.jsonld')));
      assert.ok(!existsSync(join(f.root, '.cache/w3c/json-ld/tests/remote-doc')));
      assert.equal(text(join(f.root, '.cache/w3c/json-ld/framing/tests/frame/t1-out.jsonld')), '{"@graph": []}\n');
      assert.equal(text(join(f.root, '.cache/w3c/json-ld/framing/LICENSE.md')), 'Framing license\n');
      assert.equal(text(join(f.root, '.cache/w3c/json-ld/LICENSE.md')), 'JSON-LD license\n');
      assert.ok(existsSync(join(f.root, '.cache/jelly/test/rdf/v1_2/to_jelly/pos_001/stream_options.jelly')));
      assert.ok(!existsSync(join(f.root, '.cache/jelly/test/rdf/v1_2/generator')));
      assert.equal(text(join(f.root, '.cache/jelly/LICENSE')), 'Jelly license\n');
      assert.equal(text(join(f.root, '.cache/w3c/yaml-ld/tests/cases/t1-in.yamlld')), '"@id": http://e/s\nhttp://e/p: o\n');
      assert.equal(text(join(f.root, '.cache/w3c/yaml-ld/UPSTREAM.md')), 'upstream YAML-LD readme\n');
      assert.ok(!existsSync(join(f.root, '.cache/w3c/yaml-ld/tests/generate_index.js')));
      assert.ok(!existsSync(join(f.root, '.cache/w3c/yaml-ld/spec')));
      const mirror = join(f.root, '.cache/srltests');
      assert.equal(text(join(mirror, 'tests/family/r.srl')), 'RULE { ?x <urn:q> ?y } WHERE { ?x <urn:p> ?y }\r\n');
      assert.ok(!existsSync(join(mirror, 'src')));
      assert.equal(text(join(mirror, 'LICENSE')), 'srltests license\n');
      assert.equal(text(join(mirror, 'UPSTREAM.md')), 'upstream srltests readme\n');
      const cases = srltestsCases({ mirror });
      assert.deepEqual(cases.map((c) => scoreSrltestsCase(c, { mirror }).status), ['passed', 'passed', 'passed', 'passed']);
      assert.deepEqual(cases.map((c) => c.id), ['family', 'family', 'again', 'again'].map((dir) => `tests/${dir}/r.srl`));
      // Each kind fails on the graph the other one expects.
      const swapped = cases.map((c, i) => ({ ...c, result: cases[i ^ 1].result }));
      assert.deepEqual(swapped.map((c) => scoreSrltestsCase(c, { mirror }).status), ['failed', 'failed', 'failed', 'failed']);
      assert.equal(text(join(f.root, '.cache/sparql-cdts/tests/fold/query.rq')), 'ASK {}\r\n');
      assert.ok(!existsSync(join(f.root, '.cache/sparql-cdts/spec')));
      assert.equal(text(join(f.root, '.cache/sparql-cdts/LICENSE')), 'SPARQL CDTs license\n');
      assert.equal(text(join(f.root, '.cache/sparql-cdts/UPSTREAM.md')), 'upstream SPARQL CDTs readme\n');
      assert.equal(text(join(f.root, '.cache/w3c/rdf-canon/tests/rdfc10/test001-in.nq')), '_:e0 <http://example.org/p> _:e0 .\r\n');
      assert.ok(!existsSync(join(f.root, '.cache/w3c/rdf-canon/spec')));
      assert.equal(text(join(f.root, '.cache/w3c/rdf-canon/LICENSE.md')), 'RDF canonicalization license\n');
      assert.equal(text(join(f.root, '.cache/w3c/rdf-canon/UPSTREAM.md')), 'upstream RDF canonicalization readme\n');
      assert.equal(text(join(f.root, 'unrelated.txt')), 'keep me');
      assert.ok(readdirSync(join(f.root, '.cache')).every((name) => !name.startsWith('.sync-')));
    } finally { rmSync(f.temporary, { recursive: true, force: true }); }
  },

  async 'a failure in one suite leaves all fourteen previous mirrors intact'() {
    const f = fixture();
    try {
      const manifest = join(f.checkouts['w3c-sparql-rl'], 'shacl12-test-suite/tests/core/manifest.ttl');
      put(manifest, text(manifest).replace('sht:dataGraph <>', 'sht:dataGraph <missing.ttl>'));
      await assert.rejects(syncTestSuites({ root: f.root, checkouts: f.checkouts, log() {} }), /missing\.ttl/);
      for (const path of ['.cache/notation3tests', '.cache/w3c/rdf-tests', '.cache/w3c/sparql-rl', '.cache/w3c/shacl', '.cache/mobibench', '.cache/logical-english', '.cache/w3c/rdf-messages', '.cache/w3c/json-ld', '.cache/jelly', '.cache/w3c/sparql-tests', '.cache/srltests', '.cache/sparql-cdts', '.cache/w3c/rdf-canon', '.cache/w3c/yaml-ld']) {
        assert.equal(text(join(f.root, path, 'stale')), 'old mirror');
        assert.ok(!existsSync(join(f.root, path, 'upstream.json')));
      }
      assert.ok(readdirSync(join(f.root, '.cache')).every((name) => !name.startsWith('.sync-')));
    } finally { rmSync(f.temporary, { recursive: true, force: true }); }
  },

  async 'sync rejects missing negative-syntax inputs rather than treating a missing file as rejection'() {
    const f = fixture();
    try {
      rmSync(join(f.checkouts['w3c-rdf'], 'rdf/rdf11/rdf-turtle/input.ttl'));
      await assert.rejects(syncTestSuites({ root: f.root, checkouts: f.checkouts, log() {} }), /input\.ttl/);
      assert.equal(text(join(f.root, '.cache/w3c/rdf-tests/stale')), 'old mirror');
    } finally { rmSync(f.temporary, { recursive: true, force: true }); }
  },

  async 'notation3 sync stores unqualified test hosts without depending on machine DNS'() {
    const f = fixture();
    try {
      put(join(f.checkouts.notation3tests, 'tests/unqualified.n3'), '<https://unqualified> <http://www.w3.org/2000/10/swap/log#content> ?text.');
      const destination = join(f.root, '.cache/notation3tests');
      await syncNotation3Tests({ checkout: f.checkouts.notation3tests, destination, log() {},
        fetchDocument: async () => { assert.fail('unqualified hosts must not reach the resolver'); },
      });
      const documents = JSON.parse(text(join(destination, 'documents.json')));
      assert.equal(documents['https://unqualified'].error, 'unqualified test document host');
    } finally { rmSync(f.temporary, { recursive: true, force: true }); }
  },

  async 'notation3 sync skips the expected 404 request and reports only the suite summary'() {
    const f = fixture();
    try {
      const iri = 'https://codeberg.org/phochste/notation3tests/NoSuchFile.n3';
      put(join(f.checkouts.notation3tests, 'tests/expected-404.n3'), `<${iri}> <http://www.w3.org/2000/10/swap/log#semanticsOrError> ?data.\n`);
      const destination = join(f.root, '.cache/notation3tests');
      const messages = [];
      await syncNotation3Tests({ checkout: f.checkouts.notation3tests, destination, log: (message) => messages.push(message),
        fetchDocument: async (url) => { assert.fail(`unexpected request for ${url}`); },
      });
      const documents = JSON.parse(text(join(destination, 'documents.json')));
      assert.deepEqual(documents[iri], { error: 'HTTP 404' });
      assert.deepEqual(messages, [`notation3tests: synced 4 tests at ${f.revisions.notation3tests}`]);
    } finally { rmSync(f.temporary, { recursive: true, force: true }); }
  },

  async 'notation3 sync records permanent dereference failures but stops on temporary network failures'() {
    const f = fixture();
    try {
      put(join(f.checkouts.notation3tests, 'tests/network.n3'), '<https://missing.example/doc> <http://www.w3.org/2000/10/swap/log#content> ?text.');
      const destination = join(f.root, '.cache/notation3tests');
      await assert.rejects(syncNotation3Tests({ checkout: f.checkouts.notation3tests, destination, log() {},
        fetchDocument: async () => { throw new TypeError('temporary lookup failure', { cause: { code: 'EAI_AGAIN' } }); },
      }), /temporary lookup failure/);
      assert.equal(text(join(destination, 'stale')), 'old mirror');
      await syncNotation3Tests({ checkout: f.checkouts.notation3tests, destination, log() {},
        fetchDocument: async () => { throw new TypeError('fetch failed', { cause: { code: 'ENOTFOUND' } }); },
      });
      assert.equal(JSON.parse(text(join(destination, 'documents.json')))['https://missing.example/doc'].error, 'fetch failed');
    } finally { rmSync(f.temporary, { recursive: true, force: true }); }
  },

  'the npm sync command documents its options and rejects malformed arguments without fetching'() {
    assert.equal(JSON.parse(text(join(ROOT, 'package.json'))).scripts.sync, 'node tools/sync.js');
    const run = (...args) => spawnSync(process.execPath, [join(ROOT, 'tools/sync.js'), ...args], { cwd: ROOT, encoding: 'utf8' });
    const help = run('--help');
    assert.equal(help.status, 0, help.stderr);
    assert.match(help.stdout, /--notation3tests PATH/);
    assert.match(help.stdout, /--srltests PATH/);
    assert.match(help.stdout, /--w3c-rdf PATH/);
    assert.match(help.stdout, /--w3c-sparql-rl PATH/);
    assert.match(help.stdout, /--w3c-shacl PATH/);
    assert.match(help.stdout, /--sparql-cdts PATH/);
    assert.match(help.stdout, /--w3c-rdf-canon PATH/);
    assert.match(help.stdout, /--qudt PATH/);
    assert.match(help.stdout, /Jelly codec benchmark/);
    assert.equal(run('--unknown').status, 1);
    assert.match(run('--w3c-rdf').stderr, /needs a checkout path/);
  },

  async 'benchmark sync builds rdfjs-jelly and records the RiverBench streams, keeping the old cache on failure'() {
    const temporary = mkdtempSync(join(tmpdir(), 'eyemind-sync-test-'));
    try {
      const root = join(temporary, 'project'), source = join(temporary, 'rdfjs-jelly');
      put(join(source, 'package.json'), '{ "version": "9.9.9" }\n');
      put(join(source, RDFJS_FIXTURE), 'fixture');
      git(source, 'init', '-q', '--template=');
      git(source, 'add', '-A');
      git(source, '-c', 'user.name=Sync fixture', '-c', 'user.email=sync@example.org', 'commit', '-qm', 'rdfjs-jelly fixture');
      const revision = git(source, 'rev-parse', 'HEAD');
      // Building is npm ci's work upstream; here it writes the entry point.
      const built = [];
      const install = (directory) => { built.push(directory); put(join(directory, RDFJS_ENTRY), 'export {};\n'); };
      const bodies = { a: 'stream a', b: 'stream b' };
      const fetch = async (url) => {
        const name = url.split('/').pop();
        return bodies[name] === undefined ? { ok: false, status: 404 } : { ok: true, arrayBuffer: async () => new TextEncoder().encode(bodies[name]).buffer };
      };
      const lines = [];
      const sync = (datasets) => syncBenchmarks({ root, source, datasets, url: (name) => `https://example.org/${name}`, fetch, install, log: (line) => lines.push(line) });
      const info = await sync(['a', 'b']);
      const cache = benchCache(root);
      assert.deepEqual(info.rdfjsJelly, { source, revision, version: '9.9.9' });
      assert.deepEqual(info.riverbench.map((f) => [f.name, f.bytes]), [['a', 8], ['b', 8]]);
      assert.equal(text(join(cache, 'riverbench/b.jelly.gz')), 'stream b');
      assert.ok(existsSync(join(cache, 'rdfjs-jelly', RDFJS_ENTRY)));
      assert.deepEqual(JSON.parse(text(join(cache, 'upstream.json'))), info);
      assert.equal(built.length, 1);
      assert.ok(lines.includes('  RiverBench — 2 datasets, 2 added, 0 changed'));
      bodies.b = 'stream b, revised';
      lines.length = 0;
      await sync(['a', 'b']);
      assert.ok(lines.includes('  RiverBench — 2 datasets, 0 added, 1 changed'));
      assert.ok(lines.some((line) => line.endsWith(', unchanged')));
      await assert.rejects(sync(['a', 'missing']), /RiverBench missing: HTTP 404/);
      assert.equal(text(join(cache, 'riverbench/b.jelly.gz')), 'stream b, revised');
      assert.ok(!existsSync(join(cache, 'riverbench/missing.jelly.gz')));
      assert.deepEqual(readdirSync(join(root, '.cache')), ['bench-jelly']);
    } finally {
      rmSync(temporary, { recursive: true, force: true });
    }
  },
};
