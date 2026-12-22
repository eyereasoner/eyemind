// Upstream suites are disposable local data. Keep a file inventory so a
// partial cache is rebuilt instead of silently omitting tests.
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('../', import.meta.url));
export const cachePaths = (root = ROOT) => ({
  notation3tests: join(root, '.cache/notation3tests'),
  rdf: join(root, '.cache/w3c/rdf-tests'),
  srl: join(root, '.cache/w3c/sparql-rl'),
  shacl: join(root, '.cache/w3c/shacl'),
  mobibench: join(root, '.cache/mobibench'),
  le: join(root, '.cache/logical-english'),
  rdfm: join(root, '.cache/w3c/rdf-messages'),
  jsonld: join(root, '.cache/w3c/json-ld'),
  jelly: join(root, '.cache/jelly'),
  sparql: join(root, '.cache/w3c/sparql-tests'),
  srltests: join(root, '.cache/srltests'),
  cdts: join(root, '.cache/sparql-cdts'),
  canon: join(root, '.cache/w3c/rdf-canon'),
  yamlld: join(root, '.cache/w3c/yaml-ld'),
});

export function cacheFiles(directory) {
  const files = new Map();
  const walk = (path) => {
    for (const entry of readdirSync(path, { withFileTypes: true })) {
      const file = join(path, entry.name);
      if (entry.isDirectory()) walk(file);
      else if (file !== join(directory, 'inventory.json')) files.set(relative(directory, file).split(sep).join('/'), entry);
    }
  };
  walk(directory);
  return files;
}

export function writeInventory(directory) {
  const files = cacheFiles(directory);
  writeFileSync(join(directory, 'inventory.json'), `${JSON.stringify([...files.keys()].sort())}\n`);
  return files;
}

export function readCachedSuites(root = ROOT) {
  const info = {};
  try {
    for (const [name, directory] of Object.entries(cachePaths(root))) {
      const metadata = JSON.parse(readFileSync(join(directory, 'upstream.json'), 'utf8'));
      const files = JSON.parse(readFileSync(join(directory, 'inventory.json'), 'utf8'));
      if (!/^[a-f0-9]{40}$/.test(metadata.revision) || !Number.isInteger(metadata.cases) || metadata.cases < 1 ||
          !Array.isArray(files) || !files.length || !files.includes('upstream.json') ||
          !files.every((file) => typeof file === 'string' && !file.split('/').includes('..') &&
            !file.startsWith('/') && statSync(join(directory, file)).isFile())) return null;
      info[name] = metadata;
    }
  } catch { return null; }
  return info;
}

export function recordUpstream(root, info) {
  const path = join(root, 'test/upstream.json');
  const text = `${JSON.stringify(info, null, 2)}\n`;
  if (!existsSync(path) || readFileSync(path, 'utf8') !== text) writeFileSync(path, text);
}
