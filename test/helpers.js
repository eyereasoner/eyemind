// What the tests share: programs from source text, certified runs, the
// command line, and assertions.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { main } from '../src/cli.js';
import { Struct, checkProof, loadText, run, write } from '../src/index.js';
import { writeJsonLdRules } from '../src/jsonld-rules.js';
import { nodeIO } from '../src/node.js';
import { DEFAULT_GRAPH } from '../src/rdf.js';

export const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
export { assert };

// A small, fast, seeded generator (mulberry32).
export function random(seed) {
  let state = seed >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const below = (n) => Math.floor(next() * n);
  return { next, below, pick: (items) => items[below(items.length)], chance: (p) => next() < p };
}

// A new folder for a test's files, removed when the process ends.
const folders = [];
export function temporaryFolder(name) {
  if (!folders.length) process.once('exit', () => { for (const folder of folders) rmSync(folder, { recursive: true, force: true }); });
  folders.push(mkdtempSync(join(tmpdir(), `eyemind-${name}-`)));
  return folders.at(-1);
}

export function program(source) {
  return loadText(source, '<program>', nodeIO);
}

// Run with a proof, check it independently and return the result.
export function proven(source, options = {}) {
  const prog = typeof source === 'string' ? program(source) : source;
  const result = run(prog, { ...options, proof: true });
  const goals = options.goals ?? (options.goal != null ? [options.goal] : null);
  const report = checkProof(prog, result.proof, { goals });
  assert.ok(report.valid, JSON.stringify(report.failures));
  return result;
}

// The answers of a program whose proof the certificate format establishes or
// not: a proof, when made, checks, and otherwise the reasoner refuses it.
export function reasoned(source, options = {}) {
  const prog = typeof source === 'string' ? program(source) : source;
  try {
    return proven(prog, options);
  } catch (error) {
    assert.match(error.message, /cannot certify/);
    return run(prog, options);
  }
}

// Expanded JSON-LD in a form that compares arrays in any order, but lists in theirs.
export function canonicalJsonLd(value, list = false) {
  if (Array.isArray(value)) {
    const items = value.map((item) => canonicalJsonLd(item));
    return JSON.stringify(list ? items : items.sort());
  }
  if (value && typeof value === 'object') return JSON.stringify(Object.keys(value).sort().map((k) => [k, canonicalJsonLd(value[k], k === '@list')]));
  return JSON.stringify(value);
}

// A Logic Script program in the JavaScript notation, as a Logic Script file.
export const jsonProgram = (source) => writeJsonLdRules(loadText(source).sources);

// A heading's anchor, as GitHub Pages makes it.
export const slug = (title) => title.trim().toLowerCase().replace(/[^\p{L}\p{N}_\- ]/gu, '').replace(/ /g, '-');

// Whether two lists of quads, or of triples, are the same up to a renaming of
// blank nodes, which rules witness as Skolem terms: the tuples without blank
// nodes as sets, the others by backtracking under one bijection, those with
// fewest blank nodes first.
export function isomorphic(a, b) {
  const blank = (t) => t instanceof Struct && (t.name === 'bnode' || t.name === 'skolem');
  const hasBlank = (t) => blank(t) || (t instanceof Struct && t.name === 'triple' && t.args.some(hasBlank));
  const keyOf = (tuple) => tuple.map((t) => (t === DEFAULT_GRAPH ? '' : write(t))).join(' ');
  const ground = (tuples) => [...new Set(tuples.filter((tuple) => !tuple.some(hasBlank)).map(keyOf))].sort();
  const [ga, gb] = [ground(a), ground(b)];
  if (ga.length !== gb.length || ga.some((k, i) => k !== gb[i])) return false;
  const blanks = (tuple) => tuple.filter(hasBlank).length;
  const dedupe = (tuples) => [...new Map(tuples.filter((tuple) => tuple.some(hasBlank)).map((tuple) => [keyOf(tuple), tuple])).values()];
  const actual = dedupe(a);
  const expected = dedupe(b).sort((x, y) => blanks(x) - blanks(y));
  if (actual.length !== expected.length) return false;
  const used = new Array(actual.length).fill(false);
  const unify = (x, y, map) => {
    if (blank(x) || blank(y)) {
      if (!(blank(x) && blank(y))) return null;
      const [kx, ky] = [`x${write(x)}`, `y${write(y)}`];
      if (map.has(kx)) return map.get(kx) === ky ? map : null;
      if (map.has(ky)) return null;
      return new Map(map).set(kx, ky).set(ky, kx);
    }
    if (x instanceof Struct && y instanceof Struct && x.name === 'triple' && y.name === 'triple') {
      let m = map;
      for (let i = 0; i < 3 && m; i++) m = unify(x.args[i], y.args[i], m);
      return m;
    }
    return (x === DEFAULT_GRAPH ? x : write(x)) === (y === DEFAULT_GRAPH ? y : write(y)) ? map : null;
  };
  const match = (i, map) => {
    if (i === expected.length) return true;
    for (let j = 0; j < actual.length; j++) {
      if (used[j] || actual[j].length !== expected[i].length) continue;
      let m = map;
      for (let k = 0; k < expected[i].length && m; k++) m = unify(expected[i][k], actual[j][k], m);
      if (!m) continue;
      used[j] = true;
      if (match(i + 1, m)) return true;
      used[j] = false;
    }
    return false;
  };
  return match(0, new Map());
}

// A forged proof fails its check: its report, with a failure whose detail
// matches pattern when one is given.
export function rejected(source, document, { goals = null, pattern = null } = {}) {
  const report = checkProof(source, document, { goals });
  assert.equal(report.valid, false, document);
  if (pattern) assert.ok(report.failures.some(({ detail }) => pattern.test(detail)), JSON.stringify(report.failures));
  return report;
}

// The command line, run in this process: what the eyemind command does with
// these arguments and standard input, from the repository, with Node's file
// access. Starting Node for each call would cost far more than most calls
// take. An error main does not report itself ends the command with code 1.
export function cli(args, stdin = '') {
  const out = [];
  const err = [];
  const previous = process.cwd();
  process.chdir(ROOT);
  try {
    const code = main(args, {
      ...nodeIO,
      // Jelly is bytes, kept as one character per byte.
      stdout: (text) => out.push(typeof text === 'string' ? text : Buffer.from(text).toString('latin1')),
      stderr: (text) => err.push(text),
      stdin: () => stdin,
    });
    return { code, stdout: out.join(''), stderr: err.join('') };
  } catch (error) {
    return { code: 1, stdout: out.join(''), stderr: `${err.join('')}${error && error.stack ? error.stack : error}\n` };
  } finally {
    process.chdir(previous);
  }
}

// The eyemind command as a process of its own, for what only a process
// shows: its standard streams, a pipe between two runs, and its exit code.
export function command(args, stdin = '') {
  const result = spawnSync(process.execPath, [join(ROOT, 'bin', 'eyemind.js'), ...args], {
    cwd: ROOT, input: stdin, encoding: 'utf8',
  });
  return { code: result.status, stdout: result.stdout, stderr: result.stderr };
}

// A known difference is listed with its reason and excluded from failures.
export function reportResult({ cases, passed, known = 0, coverage = false }) {
  const open = cases - passed - known;
  if (open) return `❌ ${open} ${coverage ? 'not passed' : 'failed'}`;
  return known ? `✅ ok, ${known} known difference${known === 1 ? '' : 's'}` : '✅ ok';
}

// The message of the error fn throws, failing when it throws none.
export function errorOf(fn) {
  try {
    fn();
  } catch (error) {
    return error.message;
  }
  assert.fail('expected an error');
}

export function throwsMatching(fn, pattern) {
  assert.match(errorOf(fn), pattern);
}

// The inputs of a Logic Markdown conformance case, and the RDF profiles its arguments name.
export function caseInputs({ args, files }) {
  const words = args.split(' '), flags = words.filter((word) => word.startsWith('--'));
  return {
    inputs: words.filter((word) => !flags.includes(word)).map((path) => [files[path], path]),
    options: Object.fromEntries(flags.map((flag) => [flag.slice(2), true])),
  };
}

// The cases that run again through the command, or through the browser's file
// access. The conformance section has already run every case in process through
// the same main(); these add only how arguments, files, standard streams and
// the exit code get there. So by default they are every case tagged
// README.command-line and the first case of each kind (case file, exit code,
// standard input or not, standard error setting). EYEMIND_CLI_ALL=1, as CI
// sets it, runs them all.
export function casesOfEachKind(cases) {
  if (process.env.EYEMIND_CLI_ALL === '1') return cases;
  const kinds = new Set();
  return cases.filter((item) => {
    const kind = [item.path, item.exit, item.stdin !== null, item.stderr].join('\0');
    const first = !kinds.has(kind);
    kinds.add(kind);
    return item.spec.split(/,\s*/).includes('README.command-line') || first;
  });
}
