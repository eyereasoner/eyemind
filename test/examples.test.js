// The example corpus: every program reproduces its saved output, proof and
// check report, its saved proof checks from disk, and a tampered one does not.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { basename, join, relative } from 'node:path';
import { Struct, Var, checkProof, checkReport, publicReport, readTerm, readTerms, run, write } from '../src/index.js';
import { writeJsonLdRules } from '../src/jsonld-rules.js';
import { KINDS, artifactEncoding, artifactKinds, artifactPath, certify, cliOutput, exampleLimits, loadExampleInputs, outputText, readManifest, sourceFiles } from '../tools/corpus.js';
import { ROOT, assert, cli } from './helpers.js';
import { RDF_PROFILES, loadInputs } from '../src/formats.js';

export const section = 'examples';

const MANIFEST = readManifest();
const inputs = (entry) => [
  ...(entry.odrl ? ['--odrl'] : []), ...RDF_PROFILES.filter((p) => entry[p]).map((p) => '--' + p),
  ...(entry.tabling ? ['--tabling'] : []),
  ...sourceFiles(entry).map((file) => `examples/${file}`),
];
const CHANGED = (kind) => `${kind} changed; review it, then run node tools/update-examples.js`;
const read = (path) => readFileSync(path, artifactEncoding(path));
// The property tests exercise proof forgeries. Avoid another check of a
// megabyte-scale proof just to confirm that an unrelated claim is rejected.
const LARGE = 1_000_000;
const large = (entry) => statSync(artifactPath('proof', entry)).size > LARGE;

// Each example is three tests, so their times show where it spends them: its
// output (loading and a plain run), its proof (a certified run, whose proof
// the engine checks before returning it) and its check report (the saved
// proof checked from disk, and tampered with). They share what an
// earlier one worked out, and work it out themselves when run alone.
const states = new Map();

function stateOf(entry) {
  let state = states.get(entry.name);
  if (state === undefined) states.set(entry.name, state = {});
  state.loaded ??= loadExampleInputs(entry);
  state.program ??= state.loaded.program;
  return state;
}

function outputOf(entry) {
  const state = stateOf(entry);
  state.output ??= run(state.program, exampleLimits(state.loaded));
  return state.output;
}

function provedOf(entry) {
  const state = stateOf(entry);
  state.proved ??= certify(entry, state.program, outputOf(entry), exampleLimits(state.loaded));
  return state.proved;
}

function checkOutput(entry) {
  assert.equal(outputText(stateOf(entry).loaded, outputOf(entry)), read(artifactPath('output', entry)), CHANGED('output'));
}

function checkProofOf(entry) {
  assert.equal(provedOf(entry).proof, read(artifactPath('proof', entry)), CHANGED('proof'));
}

function checkCheck(entry) {
  try {
    const { program } = stateOf(entry);
    const proved = provedOf(entry);
    const saved = read(artifactPath('proof', entry));
    assert.equal(checkReport(proved.proofReport), read(artifactPath('check', entry)), CHANGED('check'));
    // The saved proof, checked from scratch, gives the same report.
    const again = checkProof(program, saved);
    assert.deepEqual(publicReport(again), publicReport(proved.proofReport));
    if (!large(entry)) assert.ok(!checkProof(program, `${saved}\nunjustified_example_claim()\n`).valid);
  } finally {
    // The last of the three: what they shared, a large proof among it, goes.
    states.delete(entry.name);
  }
}

// Every example's program, written as JSON-LD Rules, gives its answers. A
// JRL query wraps them, and witnesses carry other clause numbers and names.
function sameAnswer(text) {
  let term = readTerm(text);
  if (term instanceof Struct && term.name === 'jrl_result') [term] = term.args;
  if (term instanceof Struct && term.name === 'result_rdf') term = new Struct('rdf', term.args);
  const names = new Map();
  const plain = (t) => {
    if (t instanceof Var) return new Var(names.get(t.name) ?? (names.set(t.name, `V${names.size}`), names.get(t.name)));
    if (!(t instanceof Struct)) return t;
    if (t.name === 'skolem' && t.args.length === 3) return new Struct('witness', [plain(t.args[2])]);
    return new Struct(t.name, t.args.map(plain));
  };
  return write(plain(term));
}

function checkEmulation(entry) {
  const state = stateOf(entry);
  const jrl = writeJsonLdRules(state.program.sources);
  const emulated = run(loadInputs([[jrl, `${entry.name}.jrl`]]).program, exampleLimits(state.loaded));
  const output = outputOf(entry);
  assert.equal(emulated.haltCode, output.haltCode);
  assert.deepEqual(emulated.answers.map(sameAnswer).sort(), output.answers.map(sameAnswer).sort());
}

export const tests = {
  'the manifest covers every source, artifact and deck'() {
    const examples = join(ROOT, 'examples');
    const sources = readdirSync(examples).filter((name) => /\.(js|n3|srl|jrl|rq|ru|le|ln|pl|ttl|trig)$/.test(name));
    assert.ok(sources.every((file) => !/\.(n3|srl|jrl|rq|ru|ln|pl)$/.test(file) || /-(n3|srl|jrl|rq|ru|ln|pl)\.\1$/.test(file)),
      'N3, SRL, JRL, SPARQL and Prolog source names repeat the extension, as in NAME-ru.ru');
    assert.ok(sources.every((file) => !/^(n3-|rdf12-)/.test(file)));
    sources.push(...readdirSync(join(examples, 'data')).map((name) => `data/${name}`));
    assert.deepEqual(sources.sort(), MANIFEST.flatMap(sourceFiles).sort());
    for (const kind of KINDS) {
      assert.deepEqual(readdirSync(join(examples, kind)).sort(),
        MANIFEST.filter((entry) => artifactKinds(entry).includes(kind)).map((entry) => basename(artifactPath(kind, entry))).sort());
    }
    const decks = MANIFEST.map((entry) => `${entry.name}.md`).sort();
    assert.deepEqual(readdirSync(join(examples, 'deck')).filter((name) => name.endsWith('.md')).sort(), decks);
  },

  'the command line on examples'() {
    for (const name of ['socrates', 'graphs', 'integrity', 'annotation-n3', 'distances-srl', 'socrates-jrl', 'family-jrl', 'report-n3', 'fuse-n3']) {
      const entry = MANIFEST.find((item) => item.name === name);
      const sources = inputs(entry);
      const ran = cli(sources);
      assert.equal(ran.code, entry.halt_code ?? 0, ran.stderr);
      assert.equal(ran.stdout, read(artifactPath('output', entry)));
      assert.equal(cli(['--proof', ...sources]).stdout, read(artifactPath('proof', entry)));
      const checked = cli(['--check-proof', relative(ROOT, artifactPath('proof', entry)), ...sources]);
      assert.equal(checked.code, 0, checked.stderr);
      assert.equal(checked.stdout, read(artifactPath('check', entry)));
    }
    // Exercise the combined command on representative compiler paths. Every
    // example still generates its proof and checks its saved proof below.
    for (const name of ['integrity', 'annotation-n3', 'distances-srl', 'socrates-en-le',
      'handicap-card', 'quantities-qudt', 'thesaurus-skos', 'people-shacl']) {
      const entry = MANIFEST.find((item) => item.name === name);
      const checked = cli(['--prove-and-check', ...inputs(entry)]);
      assert.equal(checked.code, entry.halt_code ?? 0, checked.stderr);
      assert.equal(checked.stdout, read(artifactPath('check', entry)));
    }
  },
};

// Three tests per example, so a run shows each as it goes and a failure names
// the example and what of it changed.
for (const entry of MANIFEST) {
  const source = `examples/${sourceFiles(entry)[0]}`;
  if (artifactKinds(entry).length === 1) {
    tests[`${source} output: ${entry.description}`] = () => {
      assert.equal(cliOutput(entry), read(artifactPath('output', entry)), CHANGED('output'));
    };
    continue;
  }
  tests[`${source} output: ${entry.description}`] = () => checkOutput(entry);
  tests[`${source} proof`] = () => checkProofOf(entry);
  // Large examples take minutes more: EYEMIND_JRL_ALL=1, as CI sets it,
  // writes them as JSON-LD Rules too, all but the largest taxonomy.
  const emulated = process.env.EYEMIND_JRL_ALL === '1' ? entry.name !== 'deep-taxonomy-100000' : !large(entry);
  if (!sourceFiles(entry).some((file) => file.endsWith('.jrl')) && emulated) {
    tests[`${source} written as JSON-LD Rules gives the same answers`] = () => checkEmulation(entry);
  }
  tests[`${source} check`] = () => checkCheck(entry);
  tests[`examples/check/${entry.name}.js checked answers agree with the proof and conclusions`] = () => {
    // The example's last test reads only saved files: its run and proof can go.
    states.delete(entry.name);
    const saved = read(artifactPath('check', entry));
    const answers = saved.slice(0, saved.lastIndexOf('\nverdict('));
    const claims = readTerms(read(artifactPath('proof', entry))).map(([term]) => term)
      .filter((term) => !['step', 'derived', 'called'].includes(term.name));
    assert.deepEqual(readTerms(answers).map(([term]) => write(term)), claims.map((term) => write(term)));
    const output = read(artifactPath('output', entry));
    if (artifactPath('output', entry).endsWith('.js')) {
      assert.deepEqual(readTerms(answers).map(([term]) => write(term)), readTerms(output).map(([term]) => write(term)));
    } else {
      const loaded = loadExampleInputs(entry);
      assert.equal(outputText(loaded, { answers: readTerms(answers).map(([term]) => write(term)) }), output);
    }
  };
}
