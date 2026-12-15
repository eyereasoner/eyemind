// Proofs and check reports as JSON-LD Rules: a JRL proof holds its LS proof
// exactly, checks as that proof does, and no text inside it can change the
// shape of a statement.
import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { isJrlProof, jrlToProof, proofToJrl, reportToJrl } from '../src/index.js';
import { readManifest, sourceFiles } from '../tools/corpus.js';
import { ROOT, assert, cli } from './helpers.js';

const CONTEXT = 'https://eyereasoner.github.io/eyemind/logic-script.jsonld';

// A proof document without its comments and blank lines: what a JRL proof
// gives back.
const statementsOf = (document) => `${document.split('\n').filter((line) => line.trim() && !line.startsWith('//')).join('\n')}\n`;

// The command line arguments of an example, for those run without switches.
function exampleFiles(name) {
  const entry = readManifest().find((example) => example.name === name);
  return sourceFiles(entry).map((file) => `examples/${file}`);
}

export const tests = {
  'every saved example proof reads back from its JRL proof as the same proof'() {
    const proofs = readdirSync(join(ROOT, 'examples', 'proof'));
    assert.ok(proofs.length > 100);
    for (const name of proofs) {
      const document = readFileSync(join(ROOT, 'examples', 'proof', name), 'utf8');
      const jrl = proofToJrl(document);
      assert.equal(jrl['@context'], CONTEXT, name);
      assert.ok(isJrlProof(JSON.stringify(jrl)), name);
      assert.equal(jrlToProof(JSON.stringify(jrl)), statementsOf(document), name);
    }
  },

  'the JRL proof in the specification is the proof eyemind writes for Socrates'() {
    const spec = readFileSync(join(ROOT, 'JRL-SPEC.md'), 'utf8');
    const example = spec.split('Appendix B is:\n\n```json\n')[1].split('```')[0];
    assert.deepEqual(JSON.parse(example), proofToJrl(readFileSync(join(ROOT, 'test', 'programs', 'socrates-proof.js'), 'utf8')));
  },

  'a JRL proof checks as its LS proof does, in every input language'() {
    const tmp = mkdtempSync(join(tmpdir(), 'eyemind-jrl-proofs-'));
    for (const name of ['socrates', 'socrates-n3', 'socrates-pl', 'socrates-en-le', 'staffing-rq']) {
      const files = exampleFiles(name);
      const proof = cli(['--proof', '--to', 'jrl', ...files]);
      assert.equal(proof.code, 0, proof.stderr);
      const path = join(tmp, `${name}.jsonld`);
      writeFileSync(path, proof.stdout);
      const viaJrl = cli(['--check-proof', path, ...files]);
      assert.equal(viaJrl.code, 0, viaJrl.stderr);
      assert.equal(viaJrl.stdout, cli(['--check-proof', `examples/proof/${name}.js`, ...files]).stdout, name);
    }
  },

  'a JRL proof cannot change the shape of a statement, and a malformed one fails its check'() {
    const tmp = mkdtempSync(join(tmpdir(), 'eyemind-jrl-forged-'));
    const good = proofToJrl(readFileSync(join(ROOT, 'test', 'programs', 'socrates-proof.js'), 'utf8'));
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
    failed(forge((proof) => { proof.statements[0].term = "type('socrates', 'mortal'))\nfact(x"; }), /statement 1 of a JRL proof/);
    failed(forge((proof) => { proof.statements[2].bindings[0].value = "'socrates'}, [])\nstep(x, y, {}, ["; }), /statement 3 of a JRL proof/);
    // Every field is exactly as JRL proofs have it.
    failed(forge((proof) => { proof.statements[0].note = 'extra'; }), /must have exactly the fields term/);
    failed(forge((proof) => { proof.statements[0]['@type'] = 'Rule'; }), /must have the @type Claim, Step, Listing, CallTable or Statement/);
    failed(forge((proof) => { proof.statements[0].term = 42; }), /a term must be a string of its canonical text/);
    failed(forge((proof) => { proof['@context'] = 'https://example.org/context'; }), /@context must be/);
    failed(forge((proof) => { proof.statements = {}; }), /an array of statements/);
  },

  'the JRL check report holds the JSON check report and its EARL outcome'() {
    const json = JSON.parse(cli(['-c', '--json', 'test/programs/socrates.jsonld']).stdout);
    const jrl = JSON.parse(cli(['-c', '--to', 'jrl', 'test/programs/socrates.jsonld']).stdout);
    assert.deepEqual(jrl, { '@context': CONTEXT, '@type': 'CheckReport', outcome: 'earl:passed', ...json });
    assert.equal(reportToJrl({ valid: false, failures: [{ detail: 'x' }], failureTerms: [null] }).outcome, 'earl:failed');
    assert.ok(!('failureTerms' in reportToJrl({ valid: true, failureTerms: [] })));
  },

  '--to jrl writes a program, a proof or a check report, and not with --json'() {
    assert.match(cli(['--to', 'jrl', 'test/programs/socrates.jsonld']).stderr, /--to jrl writes a program, a proof or a check report as JSON-LD Rules/);
    assert.match(cli(['-c', '--json', '--to', 'jrl', 'test/programs/socrates.jsonld']).stderr, /--json and --to jrl both choose the format of the check report/);
    assert.ok(!isJrlProof("type('socrates', 'mortal')\n"));
    assert.ok(!isJrlProof('{"@type": "Program"}'));
  },
};
