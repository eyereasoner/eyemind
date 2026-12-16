import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { assert, ROOT } from './helpers.js';
import { MF, RDF, manifestEntries } from './manifest.js';
import { runCase, runSparqlRlCase, sparqlRlCases, SRL_BASE, W3C_BASE } from './w3c.js';
import { scoreCanonCase } from './rdf-canon.js';
import { jsonLdCases } from './jsonld.js';
import { rdfmCases } from './rdf-messages.js';

function withMirror(run) {
  const mirror = mkdtempSync(join(tmpdir(), 'eyemind-manifest-'));
  const put = (name, text) => writeFileSync(join(mirror, name), text);
  try { run(mirror, put); } finally { rmSync(mirror, { recursive: true, force: true }); }
}

export const tests = {
  'W3C manifest lists reject missing links, branching links and duplicate entries'() {
    withMirror((mirror, put) => {
      const prefix = `@prefix mf: <${MF}>. @prefix rdf: <${RDF}>.\n`;
      const read = () => manifestEntries(['https://example.test/manifest.ttl'], () => join(mirror, 'manifest.ttl'));
      put('manifest.ttl', prefix + '<> mf:entries _:head. _:head rdf:first <#a>.');
      assert.throws(read, /rdf-syntax-ns#rest.*found 0/);
      put('manifest.ttl', prefix + '<> mf:entries _:head. _:head rdf:first <#a>; rdf:rest rdf:nil, _:tail.');
      assert.throws(read, /rdf-syntax-ns#rest.*found 2/);
      put('manifest.ttl', prefix + '<> mf:entries _:head. _:head rdf:first <#a>; rdf:rest _:head.');
      assert.throws(read, /cyclic manifest list/);
      put('manifest.ttl', prefix + '<> mf:entries (<#a> <#a>).');
      assert.throws(read, /duplicate test ID/);
    });
  },

  'W3C SRL cases distinguish grammar, well-formedness and stratification'() {
    withMirror((mirror, put) => {
      put('manifest-sparql-rl.ttl', `
        @prefix mf: <${MF}>.
        @prefix srlt: <http://www.w3.org/ns/sparql-rl-tests#>.
        <> mf:entries (<#syntax> <#wellformed> <#stratification>).
        <#syntax> a srlt:RulesPositiveSyntaxTest; mf:action <blank.srl>.
        <#wellformed> a srlt:RulesNegativeWellFormednessTest; mf:action <blank.srl>.
        <#stratification> a srlt:RulesNegativeStratificationTest; mf:action <cycle.srl>.
      `);
      put('blank.srl', 'RULE {} WHERE { _:b <urn:p> <urn:o>. FILTER (true) _:b <urn:q> <urn:o>. }');
      put('cycle.srl', 'RULE { <urn:s> <urn:p> <urn:o> } WHERE { NOT { <urn:s> <urn:p> <urn:o> } }');
      const [syntax, wellFormed, stratification] = sparqlRlCases({ mirror });
      for (const c of [syntax, wellFormed, stratification]) runSparqlRlCase(c, { mirror });
      assert.throws(() => runSparqlRlCase({ ...stratification, action: wellFormed.action }, { mirror }), /two triple pattern blocks/);
      put('blank.srl', 'RULE {');
      assert.throws(() => runSparqlRlCase(wellFormed, { mirror }), /Expected/);
      assert.throws(() => runSparqlRlCase({ ...wellFormed, action: SRL_BASE + 'missing.srl' }, { mirror }), /ENOENT/);
    });
  },

  'W3C SRL evaluation compares the CLI graph with exact RDF literal terms'() {
    withMirror((mirror, put) => {
      const c = { type: 'RulesEvalTest', ruleset: SRL_BASE + 'eval.srl', data: [], result: SRL_BASE + 'result.ttl' };
      put('eval.srl', 'DATA { <urn:s> <urn:p> 5.0. }');
      put('result.ttl', '<urn:s> <urn:p> 5.0.');
      runSparqlRlCase(c, { mirror });
      put('result.ttl', '<urn:s> <urn:p> 5.00.');
      assert.throws(() => runSparqlRlCase(c, { mirror }), /inference graph differs/);
    });
  },

  'W3C SRL uses the manifest stage when srltests invokes the eyemind binary'() {
    withMirror((mirror, put) => {
      mkdirSync(join(mirror, 'src'));
      mkdirSync(join(mirror, 'spec'));
      put('src/tester.js', '');
      put('spec/manifest-sparql-rl.ttl', `
        @prefix mf: <${MF}>.
        @prefix srlt: <http://www.w3.org/ns/sparql-rl-tests#>.
        <> mf:entries (<#syntax> <#wellformed> <#evaluation>).
        <#syntax> a srlt:RulesPositiveSyntaxTest; mf:action <syntax.srl>.
        <#wellformed> a srlt:RulesNegativeWellFormednessTest; mf:action <wellformed.srl>.
        <#evaluation> a srlt:RulesEvalTest;
          mf:action [srlt:ruleset <eval.srl>; srlt:data <data.ttl>]; mf:result <result.ttl>.
      `);
      const badScope = 'RULE {} WHERE { _:b <urn:p> <urn:o>. FILTER (true) _:b <urn:q> <urn:o>. }';
      put('spec/syntax.srl', badScope);
      put('spec/wellformed.srl', badScope);
      put('spec/eval.srl', 'RULE { ?s <urn:q> ?o } WHERE { ?s <urn:p> ?o }');
      put('spec/data.ttl', '<urn:s> <urn:p> <urn:o>.');
      put('spec/result.ttl', '<urn:wrong> <urn:q> <urn:o>.');
      const run = (...files) => {
        const result = spawnSync(process.execPath, [join(ROOT, 'bin', 'eyemind.js'), ...files],
          { cwd: mirror, encoding: 'utf8' });
        if (result.error) throw result.error;
        return result;
      };
      const syntax = run('spec/syntax.srl');
      assert.equal(syntax.status, 0, syntax.stderr);
      const wellFormed = run('spec/wellformed.srl');
      assert.equal(wellFormed.status, 1, wellFormed.stderr);
      assert.match(wellFormed.stderr, /two triple pattern blocks/);
      const evaluation = run('spec/eval.srl', 'spec/data.ttl');
      assert.equal(evaluation.status, 0, evaluation.stderr);
      assert.match(evaluation.stdout, /<urn:s> <urn:q> <urn:o>/);
      const explicit = run('--program', 'spec/syntax.srl');
      assert.equal(explicit.status, 1, explicit.stderr);
      assert.match(explicit.stderr, /two triple pattern blocks/);
    });
  },

  'W3C negative RDF and canonicalization cases fail for missing or invalid fixtures'() {
    assert.throws(() => runCase({ type: 'TestTurtleNegativeSyntax', action: W3C_BASE + 'missing-w3c-test-fixture.ttl' }), /ENOENT/);
    withMirror((mirror, put) => {
      const c = { type: 'RDFC10NegativeEvalTest', action: join(mirror, 'input.nq'), hash: 'sha256' };
      assert.equal(scoreCanonCase(c).status, 'failed');
      put('input.nq', 'not N-Quads');
      assert.equal(scoreCanonCase(c).status, 'failed');
      put('input.nq', '<urn:s> <urn:p> <urn:o>.');
      assert.equal(scoreCanonCase({ ...c, hash: 'md5' }).status, 'failed');
    });
  },

  'W3C JSON-LD and RDF Messages manifests reject incomplete cases'() {
    withMirror((mirror, put) => {
      mkdirSync(join(mirror, 'tests'));
      put('tests/toRdf-manifest.jsonld', JSON.stringify({ sequence: [{
        '@id': '#missing-result', '@type': ['jld:PositiveEvaluationTest', 'jld:ToRDFTest'], input: 'input.jsonld',
      }] }));
      assert.throws(() => jsonLdCases({ mirror }), /invalid JSON-LD test entry #missing-result/);
      mkdirSync(join(mirror, 'spec/serializations'), { recursive: true });
      put('spec/serializations/turtle-tests.bs', '# Parsing Tests # {#parsing-tests}\n## Missing Result ## {#missing-result}\n```turtle\n<urn:s> <urn:p> <urn:o>.\n```\n');
      assert.throws(() => rdfmCases({ mirror }), /expected one input and one result.*Missing Result/);
    });
  },
};
