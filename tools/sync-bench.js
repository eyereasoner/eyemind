// The inputs of the Jelly codec benchmark (bench/jelly.js), fetched by npm
// run sync: the latest rdfjs-jelly, built, with its OpenStreetMap fixture,
// and RiverBench streams of RDF Messages in Jelly. Like the test suites,
// they are disposable local data in .cache/, never vendored into Git.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
export const RDFJS_JELLY_SOURCE = 'https://github.com/KNowledgeOnWebScale/rdfjs-jelly';
// The RiverBench datasets of Pieter Colpaert's rdfjs-jelly performance
// notes, without osm2rdf-denmark, which rdfjs-jelly's own fixture holds,
// and with nanopubs for named graphs and yago-annotated-facts for triple
// terms. https://riverbench.github.io/
export const RIVERBENCH = ['assist-iot-weather', 'citypulse-traffic', 'digital-agenda-indicators', 'linked-spending', 'muziekweb',
  'nanopubs', 'yago-annotated-facts'];
export const riverbenchUrl = (name) => `https://w3id.org/riverbench/datasets/${name}/dev/files/jelly_10K.jelly.gz`;
export const benchCache = (root = ROOT) => join(root, '.cache/bench-jelly');
// The rdfjs-jelly module and fixture the benchmark loads, in its checkout.
export const RDFJS_ENTRY = 'dist/index.mjs';
export const RDFJS_FIXTURE = 'example/osm-dk-10k.jelly.gz';

// npm ci installs rdfjs-jelly's development dependencies and builds dist/
// with its prepare script.
function npmInstall(directory) {
  execFileSync('npm', ['ci', '--no-audit', '--no-fund'], { cwd: directory, stdio: 'pipe' });
}

// A response, after up to three attempts when the connection fails; an
// HTTP error status is final.
async function download(fetch, address) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fetch(address, { signal: AbortSignal.timeout(120000) });
    } catch (error) {
      if (attempt === 3) throw new Error(`${address}: ${error.cause?.code ?? error.message}`);
    }
  }
}

function readInfo(directory) {
  try {
    return JSON.parse(readFileSync(join(directory, 'upstream.json'), 'utf8'));
  } catch {
    return null;
  }
}

// Replace the benchmark cache with the latest inputs, staged beside it so a
// failure leaves the previous cache in place. Returns the recorded sources.
export async function syncBenchmarks({ root = ROOT, source = RDFJS_JELLY_SOURCE, datasets = RIVERBENCH, url = riverbenchUrl,
  fetch = globalThis.fetch, install = npmInstall, log = console.log } = {}) {
  mkdirSync(join(root, '.cache'), { recursive: true });
  const target = benchCache(root), previous = readInfo(target);
  const temporary = mkdtempSync(join(root, '.cache', '.sync-bench-'));
  try {
    const stage = join(temporary, 'bench-jelly'), rdfjs = join(stage, 'rdfjs-jelly');
    log('Syncing rdfjs-jelly...');
    execFileSync('git', ['clone', '-q', '--depth', '1', existsSync(source) ? source : `${source}.git`, rdfjs], { stdio: 'pipe' });
    const revision = execFileSync('git', ['-C', rdfjs, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
    install(rdfjs);
    for (const path of [RDFJS_ENTRY, RDFJS_FIXTURE]) if (!existsSync(join(rdfjs, path))) throw new Error(`the rdfjs-jelly checkout has no ${path}`);
    const { version } = JSON.parse(readFileSync(join(rdfjs, 'package.json'), 'utf8'));
    log('Syncing RiverBench...');
    mkdirSync(join(stage, 'riverbench'));
    const files = [];
    for (const name of datasets) {
      const address = url(name), response = await download(fetch, address);
      if (!response.ok) throw new Error(`RiverBench ${name}: HTTP ${response.status} for ${address}`);
      const bytes = Buffer.from(await response.arrayBuffer());
      writeFileSync(join(stage, 'riverbench', `${name}.jelly.gz`), bytes);
      files.push({ name, url: address, bytes: bytes.length, sha256: createHash('sha256').update(bytes).digest('hex') });
    }
    const info = { rdfjsJelly: { source, revision, version }, riverbench: files };
    writeFileSync(join(stage, 'upstream.json'), `${JSON.stringify(info, null, 2)}\n`);
    rmSync(target, { recursive: true, force: true });
    renameSync(stage, target);
    const was = previous?.rdfjsJelly;
    log(`  rdfjs-jelly ${version} at ${revision.slice(0, 12)}${was ? (was.revision === revision ? ', unchanged' : `, was ${was.version} at ${was.revision.slice(0, 12)}`) : ''}`);
    const before = new Map((previous?.riverbench ?? []).map((f) => [f.name, f.sha256]));
    const changed = files.filter((f) => before.has(f.name) && before.get(f.name) !== f.sha256).length;
    const added = files.filter((f) => !before.has(f.name)).length;
    log(`  RiverBench — ${files.length} datasets, ${added} added, ${changed} changed`);
    return info;
  } finally {
    rmSync(temporary, { recursive: true, force: true });
  }
}
