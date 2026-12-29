#!/usr/bin/env node
// Write the version of package.json everywhere else it appears: the
// library's VERSION, and the version and its date in the title boxes of the
// specifications, the tutorial, the book and the paper.
//
//     node tools/version.js            sync from package.json
//     node tools/version.js --check    exit 1 when a file disagrees
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const { version } = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const now = new Date();
const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((part) => String(part).padStart(2, '0')).join('-');
const PLACES = [
  ['src/version.js', /export const VERSION = '[^']*';/g, `export const VERSION = '${version}';`],
  // A box that gets a new version gets the day of that release with it.
  ...['LS', 'LE', 'PL', 'DL', 'MD', 'N3'].map((name) => name + '-SPEC.md').concat('BOOK.md', 'TUTORIAL.md', 'PAPER.md')
    .map((file) => [file, /^Version: {4}eyemind (\d+\.\d+\.\d+)\nDate: {7}\d{4}-\d{2}-\d{2}$/gm,
      (box, old) => old === version ? box : `Version:    eyemind ${version}\nDate:       ${today}`]),
];

const stale = [];
for (const [file, pattern, text] of PLACES) {
  const path = join(ROOT, file);
  const old = readFileSync(path, 'utf8');
  if (!pattern.test(old)) throw new Error(`${file} names no version`);
  const updated = old.replace(pattern, text);
  if (updated === old) continue;
  stale.push(file);
  if (!process.argv.includes('--check')) writeFileSync(path, updated);
}
if (process.argv.includes('--check')) {
  if (stale.length) {
    console.error(`not at version ${version}: ${stale.join(', ')}; run node tools/version.js`);
    process.exitCode = 1;
  }
} else {
  for (const file of stale) console.log(`${file}: ${version}`);
}
