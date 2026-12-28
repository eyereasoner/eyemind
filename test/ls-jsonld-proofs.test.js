// Proofs and check reports as Logic Script: a LS in JSON-LD proof holds its LS proof
// exactly, checks as that proof does, and no text inside it can change the
// shape of a statement.
import { readdirSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { isLsJsonProof, lsJsonToProof, proofToLsJson, reportToLsJson } from '../src/index.js';
import { documentTerms } from '../src/ls-jsonld-proofs.js';
import { readManifest, sourceFiles } from '../tools/corpus.js';
import { ROOT, assert, cli, temporaryFolder } from './helpers.js';

const CONTEXT = 'https://eyereasoner.github.io/eyemind/logic-script.jsonld';

function exampleFiles(name) {
  const entry = readManifest().find((example) => example.name === name);
  return sourceFiles(entry).map((file) => `examples/${file}`);
}

export const tests = {
  // The example tests compare every saved proof, also the larger ones, with
  // the proof it was written from.
  'every saved JSON-LD example proof up to 40 kB round-trips through canonical proof terms'() {
    const directory = join(ROOT, 'examples', 'proof');
    const proofs = readdirSync(directory).filter((name) => name.endsWith('.jsonld') && statSync(join(directory, name)).size <= 40_000);
    assert.ok(proofs.length > 100);
    for (const name of proofs) {
      const document = readFileSync(join(ROOT, 'examples', 'proof', name), 'utf8');
      const lsJson = JSON.parse(document);
      assert.equal(lsJson['@context'], CONTEXT, name);
      assert.ok(isLsJsonProof(document), name);
      assert.deepEqual(proofToLsJson(lsJsonToProof(lsJson), lsJson.prefixes), lsJson, name);
    }
  },

  'a proof writes IRIs with the prefixes of its input, and reads them back exactly'() {
    const p = { '': 'http://e.org/', ex: 'http://e.org/x#', 'a-b': 'http://q.org/' };
    const plain = "p(iri('http://e.org/x#a'), iri('http://e.org/b-1'), iri('http://q.org/9'), 'ex:a :b', iri('http://e.org/a/b'), iri('http://e.org/'), iri('http://e.org/it\\'s'))\n" +
      "q(literal('1', datatype('http://e.org/x#t')), datatype(iri('http://e.org/x#t')), x_iri('http://e.org/b'), iri('http://z.org/ex:a'))\n" +
      "step(p(A), clause(1), {A: iri('http://e.org/b')}, [r(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'))])\n";
    const document = proofToLsJson(plain, p);
    assert.deepEqual(document.prefixes, { ex: 'http://e.org/x#', '': 'http://e.org/', 'a-b': 'http://q.org/', rdf: 'http://www.w3.org/1999/02/22-rdf-syntax-ns#' });
    assert.equal(document.statements[0].term, "p(ex:a, :b-1, a-b:9, 'ex:a :b', iri('http://e.org/a/b'), iri('http://e.org/'), iri('http://e.org/it\\'s'))");
    assert.equal(document.statements[1].term, "q(literal('1', datatype(ex:t)), datatype(iri('http://e.org/x#t')), x_iri('http://e.org/b'), iri('http://z.org/ex:a'))");
    assert.equal(document.statements[2].bindings[0].value, ':b');
    assert.equal(lsJsonToProof(document), plain);
    assert.equal(lsJsonToProof(proofToLsJson(plain)), plain);
    assert.ok(!('prefixes' in proofToLsJson('p(1)\n', p)));
    // Another namespace makes another proof, which the program does not have.
    const files = exampleFiles('socrates-n3'), path = join(temporaryFolder('prefixed-proof'), 'proof.jsonld');
    const good = JSON.parse(cli(['--proof', '--to', 'ls-jsonld', ...files]).stdout);
    const check = (proof) => { writeFileSync(path, JSON.stringify(proof)); return cli(['--check-proof', path, ...files]); };
    assert.equal(check(good).code, 0);
    assert.equal(check({ ...good, prefixes: { ...good.prefixes, '': 'http://example.org/other#' } }).code, 2);
    assert.match(check({ ...good, prefixes: { rdf: good.prefixes.rdf } }).stdout, /the prefix of :\w+ is not declared/);
    assert.match(check({ ...good, prefixes: ['x'] }).stdout, /prefixes must be an object/);
    const cbor = join(temporaryFolder('prefixed-cbor'), 'proof.cborld');
    const bytes = cli(['--proof', '--to', 'cbor-ld', ...files]);
    writeFileSync(cbor, bytes.stdout, 'latin1');
    assert.equal(cli(['--check-proof', cbor, ...files]).code, 0);
  },

  'the LS in JSON-LD proof in the specification is the proof eyemind writes for Socrates'() {
    const spec = readFileSync(join(ROOT, 'LS-SPEC.md'), 'utf8');
    const example = spec.split('[Appendix B](#appendix-b-example) is:\n\n```json\n')[1].split('```')[0];
    assert.deepEqual(JSON.parse(example), proofToLsJson(readFileSync(join(ROOT, 'test', 'programs', 'socrates-proof.js'), 'utf8')));
  },

  'a LS in JSON-LD proof checks as its LS proof does, in every input language'() {
    const tmp = temporaryFolder('ls-jsonld-proofs');
    for (const name of ['socrates', 'socrates-n3', 'socrates-pl', 'socrates-en-le', 'staffing-rq']) {
      const files = exampleFiles(name);
      const proof = cli(['--proof', '--to', 'ls-jsonld', ...files]);
      assert.equal(proof.code, 0, proof.stderr);
      const path = join(tmp, `${name}.jsonld`);
      writeFileSync(path, proof.stdout);
      const viaLsJson = cli(['--check-proof', path, ...files]);
      assert.equal(viaLsJson.code, 0, viaLsJson.stderr);
      assert.equal(viaLsJson.stdout, cli(['--prove-and-check', ...files]).stdout, name);
    }
  },

  'a check report notes that a program can derive a contradiction, unless the proof has it or fails'() {
    const files = ['examples/integrity.jsonld', 'examples/data/integrity.jsonld'], note = 'This check does not show whether the program derives a contradiction.';
    const path = join(temporaryFolder('check-note'), 'empty.js');
    writeFileSync(path, '');
    const report = (args) => { const ran = cli(args); return [ran.code, ran.stdout]; };
    const [code, saved] = report(['--check-proof', path, '--to', 'ls-jsonld', ...files]);
    assert.deepEqual([code, JSON.parse(saved).note], [0, note]);
    const [, plain] = report(['--check-proof', path, ...files]);
    assert.ok(plain.includes(`// ${note}\n`));
    assert.equal(documentTerms(saved), plain);
    // A halted proof has the contradiction, a failed one certifies nothing, and Socrates has no such rule.
    writeFileSync(path, 'made_up(1)\n');
    for (const [args, expected] of [[['-c', ...files], 65], [['--check-proof', path, ...files], 2], [['-c', 'examples/socrates.jsonld'], 0]]) {
      const [status, text] = report(['--json', ...args]);
      assert.deepEqual([status, JSON.parse(text).note], [expected, undefined]);
    }
  },

  'a LS in JSON-LD proof cannot change the shape of a statement, and a malformed one fails its check'() {
    const tmp = temporaryFolder('ls-jsonld-forged');
    const good = proofToLsJson(readFileSync(join(ROOT, 'test', 'programs', 'socrates-proof.js'), 'utf8'));
    const forge = (change) => {
      const forged = structuredClone(good);
      change(forged);
      const path = join(tmp, 'forged.jsonld');
      writeFileSync(path, JSON.stringify(forged));
      return cli(['--check-proof', path, 'test/programs/socrates.jsonld']);
    };
    const failed = (result, detail) => {
      assert.equal(result.code, 2, result.stderr);
      assert.match(result.stdout, detail);
      assert.match(result.stdout, /verdict\(failed\(\d+\)\)\n$/);
    };
    // A claim the program does not entail, or a step that cites another clause.
    failed(forge((proof) => proof.statements.push({ '@type': 'Claim', term: "type('plato', 'mortal')" })), /does not return this answer/);
    failed(forge((proof) => { proof.statements[2].by = 'clause(2)'; }), /failure\(/);
    // Text that would close the term and open another statement is no term.
    failed(forge((proof) => { proof.statements[0].term = "type('socrates', 'mortal'))\nfact(x"; }), /statement 1 of a LS in JSON-LD proof/);
    failed(forge((proof) => { proof.statements[2].bindings[0].value = "'socrates'}, [])\nstep(x, y, {}, ["; }), /statement 3 of a LS in JSON-LD proof/);
    // Every field is exactly as LS in JSON-LD proofs have it.
    failed(forge((proof) => { proof.statements[0].note = 'extra'; }), /must have exactly the fields term/);
    failed(forge((proof) => { proof.statements[0]['@type'] = 'Rule'; }), /must have the @type Claim, Step, Listing, CallTable or Statement/);
    failed(forge((proof) => { proof.statements[0].term = 42; }), /a term must be a string of its canonical text/);
    failed(forge((proof) => { proof['@context'] = 'https://example.org/context'; }), /@context must be/);
    failed(forge((proof) => { proof.statements = {}; }), /an array of statements/);
  },

  'the LS in JSON-LD check report holds the JSON check report and its EARL outcome'() {
    const json = JSON.parse(cli(['-c', '--json', 'test/programs/socrates.jsonld']).stdout);
    const lsJson = JSON.parse(cli(['-c', '--to', 'ls-jsonld', 'test/programs/socrates.jsonld']).stdout);
    assert.deepEqual(lsJson, { '@context': CONTEXT, '@type': 'CheckReport', outcome: 'earl:passed', ...json });
    assert.equal(reportToLsJson({ valid: false, failures: [{ detail: 'x' }], failureTerms: [null] }).outcome, 'earl:failed');
    assert.ok(!('failureTerms' in reportToLsJson({ valid: true, failureTerms: [] })));
  },

  '--to ls-jsonld writes a program, a proof or a check report, and not with --json'() {
    assert.match(cli(['--to', 'ls-jsonld', 'test/programs/socrates.jsonld']).stderr, /--to ls-jsonld writes a program, a proof or a check report as Logic Script/);
    assert.match(cli(['-c', '--json', '--to', 'ls-jsonld', 'test/programs/socrates.jsonld']).stderr, /--json and --to ls-jsonld both choose the format of the check report/);
    assert.ok(!isLsJsonProof("type('socrates', 'mortal')\n"));
    assert.ok(!isLsJsonProof('{"@type": "Program"}'));
  },
};
