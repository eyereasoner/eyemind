// The example corpus: every program reproduces its saved output, proof and
// check report, its saved proof checks from disk, and a tampered one does not.
import { readFileSync, readdirSync } from 'node:fs';
import { basename, join, relative } from 'node:path';
import { checkProof, lsJsonToProof, publicReport, readTerms, run, write } from '../src/index.js';
import { KINDS, artifactEncoding, artifactKinds, artifactPath, certify, checkText, cliOutput, exampleLimits, loadExampleInputs, outputExtension, outputText, proofText, readManifest, sourceFiles } from '../tools/corpus.js';
import { ROOT, assert, cli } from './helpers.js';
import { RDF_PROFILES } from '../src/formats.js';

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
  assert.equal(proofText(provedOf(entry)), read(artifactPath('proof', entry)), CHANGED('proof'));
}

function checkCheck(entry) {
  try {
    const { program } = stateOf(entry);
    const proved = provedOf(entry);
    const saved = lsJsonToProof(read(artifactPath('proof', entry)));
    assert.equal(checkText(proved.proofReport), read(artifactPath('check', entry)), CHANGED('check'));
    // The saved proof, checked from scratch, gives the same report.
    const again = checkProof(program, saved);
    assert.deepEqual(publicReport(again), publicReport(proved.proofReport));
    if (Buffer.byteLength(saved) <= LARGE) assert.ok(!checkProof(program, `${saved}\nunjustified_example_claim()\n`).valid);
  } finally {
    // The last of the three: what they shared, a large proof among it, goes.
    states.delete(entry.name);
  }
}

export const tests = {
  'the manifest covers every source, artifact and deck'() {
    const examples = join(ROOT, 'examples');
    const sources = readdirSync(examples).filter((name) => name !== 'README.md' && /\.(js|n3|srl|ls-jsonld|jsonld|rq|ru|le|ln|pl|dl|md|ttl|trig)$/.test(name));
    assert.ok(sources.every((file) => !/\.(n3|srl|ls-jsonld|rq|ru|ln|pl|dl|md)$/.test(file) || /-(n3|srl|ls-jsonld|rq|ru|ln|pl|dl|md)\.\1$/.test(file)),
      'N3, SRL, LS_JSONLD, SPARQL, Datalog, Logic Markdown and Prolog source names repeat the extension, as in NAME-ru.ru');
    assert.ok(sources.every((file) => !/^(n3-|rdf12-)/.test(file)));
    sources.push(...readdirSync(join(examples, 'data')).map((name) => `data/${name}`));
    const inputs = MANIFEST.flatMap(sourceFiles);
    const shared = (file) => file.startsWith('shared/');
    assert.deepEqual(sources.sort(), inputs.filter((file) => !shared(file)).sort());
    assert.deepEqual(readdirSync(join(examples, 'shared')).map((file) => `shared/${file}`).sort(),
      [...new Set(inputs.filter(shared))].sort());
    for (const kind of KINDS) {
      assert.deepEqual(readdirSync(join(examples, kind)).sort(),
        MANIFEST.filter((entry) => artifactKinds(entry).includes(kind)).map((entry) => basename(artifactPath(kind, entry))).sort());
    }
    const decks = MANIFEST.map((entry) => `${entry.name}.md`).sort();
    assert.deepEqual(readdirSync(join(examples, 'deck')).filter((name) => name.endsWith('.md')).sort(), decks);
  },

  'the command line on examples'() {
    for (const name of ['socrates', 'graphs', 'integrity', 'annotation-n3', 'distances-srl', 'socrates', 'family', 'report-n3', 'fuse-n3', 'family-owl2rl', 'people-shacl']) {
      const entry = MANIFEST.find((item) => item.name === name);
      const sources = inputs(entry);
      const ran = cli(sources);
      assert.equal(ran.code, entry.halt_code ?? 0, ran.stderr);
      assert.equal(ran.stdout, read(artifactPath('output', entry)));
      assert.equal(cli(['--proof', '--to', 'ls-jsonld', ...sources]).stdout, read(artifactPath('proof', entry)));
      const checked = cli(['--to', 'ls-jsonld', '--check-proof', relative(ROOT, artifactPath('proof', entry)), ...sources]);
      assert.equal(checked.code, 0, checked.stderr);
      assert.equal(checked.stdout, read(artifactPath('check', entry)));
    }
    // Exercise the combined command on representative compiler paths. Every
    // example still generates its proof and checks its saved proof below.
    for (const name of ['integrity', 'annotation-n3', 'distances-srl', 'socrates-en-le',
      'handicap-card', 'quantities-qudt', 'thesaurus-skos', 'people-shacl']) {
      const entry = MANIFEST.find((item) => item.name === name);
      const checked = cli(['--prove-and-check', '--to', 'ls-jsonld', ...inputs(entry)]);
      assert.equal(checked.code, entry.halt_code ?? 0, checked.stderr);
      assert.equal(checked.stdout, read(artifactPath('check', entry)));
    }
  },
};

// Compare all saved artifacts. Read them back against each other once per
// output format to exercise each serializer's handling of checked answers.
const checkedFormats = new Set();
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
  tests[`${source} check`] = () => checkCheck(entry);
  const format = outputExtension(entry);
  if (checkedFormats.has(format)) continue;
  checkedFormats.add(format);
  tests[`examples/check/${entry.name}.jsonld checked answers agree with the proof and conclusions`] = () => {
    const { answers } = JSON.parse(read(artifactPath('check', entry)));
    const claims = readTerms(lsJsonToProof(read(artifactPath('proof', entry)))).map(([term]) => term)
      .filter((term) => !['step', 'derived', 'called'].includes(term.name));
    assert.deepEqual(answers, claims.map((term) => write(term)));
    const output = read(artifactPath('output', entry));
    if (artifactPath('output', entry).endsWith('.js')) {
      assert.deepEqual(answers, readTerms(output).map(([term]) => write(term)));
    } else {
      const loaded = loadExampleInputs(entry);
      assert.equal(outputText(loaded, { answers }), output);
    }
  };
}
