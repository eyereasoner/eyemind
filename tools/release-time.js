#!/usr/bin/env node
// Refuse a release whose whole npm test run, as REPORT.md records it, took
// much longer than those of the latest releases: over 25% more than their
// median, which one slow release among them does not move.
//
//   node tools/release-time.js
//
// EYEMIND_RELEASE_SECONDS=400 allows a longer run on purpose, as after
// adding a large test suite.
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RELEASES = 5, SLOWER = 1.25;

// The seconds in the last row of a report, or undefined without that row.
export function totalSeconds(report) {
  const row = /^\| \*\*Total\*\* .*\*\*([\d.]+) s\*\* \|$/m.exec(report);
  return row ? Number(row[1]) : undefined;
}

export function allowedSeconds(earlier) {
  const sorted = [...earlier].sort((a, b) => a - b);
  return SLOWER * sorted[Math.floor((sorted.length - 1) / 2)];
}

function main() {
  const root = dirname(dirname(fileURLToPath(import.meta.url)));
  const git = (...args) => spawnSync('git', args, { cwd: root, encoding: 'utf8' }).stdout ?? '';
  const seconds = totalSeconds(readFileSync(join(root, 'REPORT.md'), 'utf8'));
  if (seconds === undefined) throw new Error('REPORT.md has no total time: run npm test first');
  const earlier = git('tag', '--list', 'v*', '--sort=-v:refname').split('\n').filter(Boolean).slice(0, RELEASES)
    .map((tag) => totalSeconds(git('show', `${tag}:REPORT.md`))).filter((time) => time !== undefined);
  const chosen = process.env.EYEMIND_RELEASE_SECONDS;
  if (chosen !== undefined && !(Number(chosen) > 0)) throw new Error(`EYEMIND_RELEASE_SECONDS must be a positive number, not ${JSON.stringify(chosen)}`);
  if (chosen === undefined && !earlier.length) throw new Error('no earlier release has a test time to compare with; set EYEMIND_RELEASE_SECONDS');
  const allowed = chosen === undefined ? allowedSeconds(earlier) : Number(chosen);
  const basis = chosen === undefined ? `the latest releases took ${earlier.map((time) => time.toFixed(0)).join(', ')} s` : 'set by EYEMIND_RELEASE_SECONDS';
  const slow = seconds > allowed;
  console[slow ? 'error' : 'log'](`Test time ${seconds.toFixed(0)} s, ${slow ? 'over' : 'within'} the ${allowed.toFixed(0)} s allowed (${basis}).`);
  if (slow) process.exitCode = 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
