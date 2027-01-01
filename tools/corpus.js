// The example corpus: the manifest, and evaluating an example into the
// output, proof and check report saved beside it.
import { readFileSync } from 'node:fs';
import { basename, dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { lsJsonToProof, mdToProof, proofToLsJson, proofToMd, reportToLsJson, run } from '../src/index.js';
import { reportToMd } from '../src/md-proofs.js';
import { COMPILED_LIMITS } from '../src/engine.js';
import { RDF_PROFILES, defaultFormat, loadInputs, writeConclusions } from '../src/formats.js';
import { nodeIO } from '../src/node.js';
import { main } from '../src/cli.js';
import { leLanguages } from '../src/le-languages.js';

export const ROOT = join(dirname(dirname(fileURLToPath(import.meta.url))), 'examples');
export const KINDS = ['output', 'proof', 'check', 'qa', 'qa-json-ld'];
const LE_LANGUAGES = new Set(['en', 'nl', ...Object.keys(leLanguages)]);
// Streams, updates and LS presentations save only the command output. A Logic
// Markdown example with qa also saves its questions and answers from --qa, in
// both formats.
export const artifactKinds = (entry) => entry.stream_messages || entry.output === 'json' || /\.ru$/.test(nativeSource(entry) ?? '') ? ['output'] : KINDS.filter((kind) => !kind.startsWith('qa') || entry.qa);

export function readManifest() {
  const manifest = JSON.parse(readFileSync(join(ROOT, 'manifest.json'), 'utf8'));
  if (!Array.isArray(manifest) || !manifest.length) throw new Error('the example manifest must be a nonempty list');
  const names = new Set();
  for (const entry of manifest) {
    if (!/^[a-z][a-z0-9-]*$/.test(entry.name ?? '') || names.has(entry.name) ||
        typeof entry.description !== 'string') {
      throw new Error(`invalid example manifest entry: ${JSON.stringify(entry)}`);
    }
    names.add(entry.name);
    const source = nativeSource(entry);
    const le = source?.endsWith('.le');
    const stem = le ? entry.name.slice(0, -3) : entry.name;
    for (const file of sourceFiles(entry)) {
      const expected = `${stem}${extname(file)}`;
      // Selective disclosure takes a document from each party: NAME-ROLE.json.
      const role = entry.output === 'json' && basename(file).startsWith(`${stem}-`) && /^data\/[a-z-]+\.json$/.test(file);
      // Logic Markdown pages that go with a page, such as message profiles: NAME-ROLE.md.
      const page = source?.endsWith('.md') && basename(file).startsWith(`${stem}-`) && /^data\/[a-z-]+\.md$/.test(file);
      if (basename(file) !== expected && !role && !page && !(entry.stream_messages && shapeOption(entry, file))) {
        throw new Error(`example ${entry.name}: ${file} must be named ${expected}`);
      }
    }
    if (le) {
      if (!entry.name.endsWith('-le') || !LE_LANGUAGES.has(stem.split('-').at(-1))) {
        throw new Error(`example ${entry.name} must end in a language code followed by -le`);
      }
    } else if (source && !isProgramFile(source) && !entry.name.endsWith(`-${extname(source).slice(1)}`)) {
      throw new Error(`example ${entry.name} must be named ${entry.name}-${extname(source).slice(1)}`);
    }
  }
  return manifest;
}

export const sourceFiles = (entry) => entry.files ?? [`${entry.name}.jsonld`];
// A streamed example's SHACL input and output shapes, NAME-shacl-in.ttl and
// NAME-shacl-out.ttl, are given with --shacl-in and --shacl-out.
export const shapeOption = (entry, file) => ['in', 'out'].map((role) => `--shacl-${role}`)
  .find((option) => basename(file) === `${entry.name}${option.slice(1)}.ttl`) ?? null;
// The command-line arguments that name an example's files.
export const fileArgs = (entry) => sourceFiles(entry).flatMap((file) => {
  const option = entry.stream_messages ? shapeOption(entry, file) : null;
  return option ? [option, `examples/${file}`] : [`examples/${file}`];
});
export const outputExtension = (entry) => entry.output ??
  (sourceFiles(entry).some((file) => file.endsWith('.le')) ? 'le' :
    sourceFiles(entry).some((file) => file.endsWith('.dl')) ? 'dl' :
    sourceFiles(entry).some((file) => file.endsWith('.md')) ? 'md' :
    sourceFiles(entry).some((file) => file.endsWith('.pl')) ? 'pl' :
    sourceFiles(entry).some((file) => file.endsWith('.rq')) ? 'srj' :
    sourceFiles(entry).some((file) => file.endsWith('.ru')) ? 'trig' :
    sourceFiles(entry).some((file) => file.endsWith('.n3')) ? 'n3' :
    sourceFiles(entry).some(isProgramFile) ? 'jsonld' :
    sourceFiles(entry).some((file) => file.endsWith('.srl')) ? 'ttl' : 'js');
// Every file of an example, sources, data and artifacts alike, is named
// after the example, with the input language's extension in the name.
// A Logic Script input among an example's files: a .jsonld file in
// examples/ itself, not a data file under examples/data/.
export const isProgramFile = (file) => /\.jsonld$/.test(file) || /^[^/]+\.jsonld$/.test(file);
const nativeSource = (entry) => sourceFiles(entry).find((file) => /\.(n3|srl|ls-jsonld|rq|ru|le|pl|dl|md)$/.test(file) || isProgramFile(file));
// Saved proofs and check reports are written with --to ls-jsonld, and those
// of Logic Markdown with --to md.
export const proofFormat = (entry) => (outputExtension(entry) === 'md' ? 'md' : 'ls-jsonld');
export function artifactPath(kind, entry) {
  const extension = kind === 'qa-json-ld' ? 'jsonld' : kind === 'output' ? outputExtension(entry) : proofFormat(entry) === 'md' ? 'md' : 'jsonld';
  const stem = kind === 'output' && extension === 'le' ? basename(nativeSource(entry), '.le') : entry.name;
  return join(ROOT, kind === 'qa-json-ld' ? 'qa' : kind, `${stem}.${extension}`);
}

export function loadExampleInputs(entry) {
  const inputs = sourceFiles(entry).map((file) => {
    const path = join(ROOT, file);
    return [readFileSync(path, 'utf8'), path];
  });
  return loadInputs(inputs, nodeIO, { srlContext: entry.srlContext ?? null, odrl: entry.odrl ?? false, tabling: entry.tabling ?? false,
    ...Object.fromEntries(RDF_PROFILES.map((p) => [p, entry[p] ?? false])) });
}

export const loadExample = (entry) => loadExampleInputs(entry).program;
export const outputText = (loaded, result) => writeConclusions(loaded, result, { format: defaultFormat(loaded.kind) }) ?? result.stdout;

// The bounds a run of an example has, as on the command line: compiled
// inputs other than Logical English have larger ones.
export const exampleLimits = (loaded) => (['rdf', 'le'].includes(loaded.kind) ? {} : COMPILED_LIMITS);

// A certified run holds a proof that checks and agrees with the plain run.
export function certify(entry, program, output, limits = {}) {
  const { name } = entry;
  const proved = run(program, { ...limits, proof: true });
  const report = proved.proofReport;
  if (!report || !report.valid) throw new Error(`${name}: no valid proof`);
  if (output.haltCode !== (entry.halt_code ?? null) || proved.haltCode !== output.haltCode) {
    throw new Error(`${name}: unexpected halt code`);
  }
  if (JSON.stringify(output.answers) !== JSON.stringify(proved.answers)) throw new Error(`${name}: proof changed the answers`);
  return proved;
}

// The arguments of an example on the command line.
export const exampleArgs = (entry) => [
  ...(entry.odrl ? ['--odrl'] : []), ...RDF_PROFILES.filter((p) => entry[p]).map((p) => '--' + p),
  ...(entry.tabling ? ['--tabling'] : []),
  ...(entry.output === 'jelly' ? ['--to', 'jelly'] : []),
  ...(entry.stream_messages ? ['--stream-messages'] : []), ...fileArgs(entry),
];

// Jelly artifacts are binary, read and written as one character per byte.
export const artifactEncoding = (path) => path.endsWith('.jelly') ? 'latin1' : 'utf8';

// What the command line writes for an example with only output artifacts.
export function cliOutput(entry, options = []) {
  const out = [], err = [];
  const code = main([...options, ...exampleArgs(entry)], { ...nodeIO, streamMessages: undefined,
    readFile: (path) => nodeIO.readFile(join(dirname(ROOT), path)), stdout: (text) => out.push(text), stderr: (text) => err.push(text) });
  if (code !== (entry.halt_code ?? 0)) throw new Error(`${entry.name}: exit ${code}: ${err.join('')}`);
  return out.map((chunk) => typeof chunk === 'string' ? chunk : Buffer.from(chunk).toString('latin1')).join('');
}

export const proofText = (loaded, proved) => (loaded.kind === 'md' ? proofToMd(loaded, proved.proof) : `${JSON.stringify(proofToLsJson(proved.proof, loaded.prefixes), null, 2)}\n`);
export const checkText = (loaded, report) => (loaded.kind === 'md' ? reportToMd(loaded, report) : `${JSON.stringify(reportToLsJson(report, loaded.prefixes), null, 2)}\n`);
// The LS proof document that an example's saved proof holds.
export function savedProof(entry, loaded = null) {
  const text = readFileSync(artifactPath('proof', entry), 'utf8');
  return proofFormat(entry) === 'md' ? mdToProof(loaded ?? loadExampleInputs(entry), text) : lsJsonToProof(text);
}

export function evaluate(entry) {
  if (artifactKinds(entry).length === 1) return { output: cliOutput(entry) };
  const loaded = loadExampleInputs(entry);
  const { program } = loaded;
  const limits = exampleLimits(loaded);
  const output = run(program, limits);
  const proved = certify(entry, program, output, limits);
  return { output: outputText(loaded, output), proof: proofText(loaded, proved), check: checkText(loaded, proved.proofReport),
    ...(entry.qa && { qa: cliOutput(entry, ['--qa']), 'qa-json-ld': cliOutput(entry, ['--qa', '--to', 'json-ld']) }) };
}
