#!/usr/bin/env node
// Every test of eyemind in one run, one numbered line per test: npm test
//
//     npm test                       unit tests, examples, conformance in process,
//                                    a selection of its cases through the command
//                                    (EYEMIND_CLI_ALL=1: all of them, as in CI),
//                                    and the playground in a headless Chrome
//     npm test -- unit examples      these sections, plus the upstream suites
//     npm test -- -k skolem          only tests whose line contains "skolem"
//     npm test -- w3c                only the upstream suites and EARL reports
//
// Sections: unit, examples, ls-conformance, le-conformance, pl-conformance,
// mobibench, cli, playground. The playground section needs Chrome (CHROME
// names it when it is not on the PATH); without one it says so and runs
// nothing. Each test prints OK or FAIL, its
// number, what it tests and how long it took; each section and the whole run
// end with a total. A run without -k, or with w3c, also runs the upstream
// suites (W3C, srltests, SPARQL CDTs, Jelly, Logical English 2, RDF Messages) and writes
// the EARL reports; a -k run leaves them out, to answer in seconds. A whole run
// also reports Notation3 progress and prints the combined table and writes
// it to REPORT.md.
//
// When the unit tests run, the examples and then the playground run beside
// them in child processes, one at a time, and their results are reported in
// section order afterwards: a whole run then holds at most the unit tests
// and the examples at once, within the 3 GB the release script allows.
import { spawn, spawnSync } from 'node:child_process';
import { closeSync, existsSync, mkdtempSync, openSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { cpus, tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { VERSION } from '../src/index.js';
import { check, execute, loadCases, shellSplit } from '../ls-conformance/run.js';
import { isScriptCase } from '../ls-conformance/script-cli.js';
import { loadCases as loadLeCases } from '../le-conformance/run.js';
import { loadCases as loadPlCases } from '../pl-conformance/run.js';
import { RDF_MANIFESTS, manifestCases, runCase, runSparqlRlCase, sparqlRlCases } from './w3c.js';
import { writeEarlReports } from '../tools/earl.js';
import { checkCompleteEarlReports } from './earl.test.js';
import { catalogSnapshot, ensureTestCache } from '../tools/sync.js';
import { vector } from '../src/qudt.js';
import { cachePaths } from '../tools/test-cache.js';
import { scoredShaclCases, shaclGroups } from './shacl.js';
import { mobibenchCases } from './mobibench.js';
import { leCases, scoreLeCase } from './logical-english.js';
import { rdfmCases, scoreRdfmCase } from './rdf-messages.js';
import { jsonLdCases, scoreJsonLdCase } from './jsonld.js';
import { jellyCases, scoreJellyCase } from './jelly.js';
import { sparqlCases, scoreSparqlCase } from './sparql.js';
import { sparqlUpdateCases, scoreSparqlUpdateCase } from './sparql-update.js';
import { cdtsCases, scoreCdtsCase } from './sparql-cdts.js';
import { scoreYamlLdCase, yamlLdCases } from './yaml-ld.js';
import { srltestsCases, scoreSrltestsCase } from './srltests.js';
import { canonCases, scoreCanonCase } from './rdf-canon.js';
import { scoreUpstreamCases } from './upstream-cases.js';
import { shaclSummary } from '../tools/shacltests.js';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = dirname(HERE);
const SECTIONS = ['unit', 'examples', 'ls-conformance', 'le-conformance', 'pl-conformance', 'mobibench', 'cli', 'playground'];
const TITLES = {
  unit: 'Unit tests', examples: 'Examples', 'ls-conformance': 'Logic Script conformance',
  'le-conformance': 'Logical English conformance', 'pl-conformance': 'Prolog conformance', mobibench: 'MobiBench OWL 2 RL',
  cli: 'Command-line cases through the eyemind command',
  playground: 'Playground in a headless Chrome',
};
const COUNTED = {
  unit: 'unit tests', examples: 'example tests', 'ls-conformance': 'Logic Script conformance cases',
  'le-conformance': 'Logical English conformance cases', 'pl-conformance': 'Prolog conformance cases', mobibench: 'MobiBench OWL 2 RL cases',
  cli: 'command-line cases through the eyemind command', playground: 'playground tests',
};
const COLOR = process.env.NO_COLOR === undefined && (process.stdout.isTTY || (process.env.FORCE_COLOR ?? '0') !== '0');
const paint = (code, text) => (COLOR ? `\x1b[${code}m${text}\x1b[0m` : text);

class Reporter {
  constructor(pattern) {
    this.pattern = pattern;
    this.passed = 0;
    this.total = 0;
    this.failures = [];
    this.rows = [];
    this.started = performance.now();
    this.heading = null;
  }

  wanted(label) {
    return this.pattern === null || label.toLowerCase().includes(this.pattern.toLowerCase());
  }

  // The heading waits for the section's first test, so a section -k leaves
  // empty does not show.
  section(name) {
    this.heading = name;
    this.sectionStart = [performance.now(), this.passed, this.total];
  }

  // A section run in a child process ends with the time it took there.
  endSection(name, ms = null) {
    const [started, passed, total] = this.sectionStart;
    if (this.total === total) return;
    ms ??= performance.now() - started;
    this.summary(this.passed - passed, this.total - total, COUNTED[name], ms);
    this.rows.push({ suite: `npm test: ${COUNTED[name]}`, cases: this.total - total, passed: this.passed - passed, seconds: ms / 1000 });
  }

  summary(passed, total, what, ms) {
    const word = passed === total ? paint('32', 'OK') : paint('31', 'FAIL');
    const outcome = passed === total ? 'passed' : `passed, ${total - passed} failed`;
    console.log(`${word} ${passed}/${total} ${what} ${outcome} ${paint('2', `(${(ms / 1000).toFixed(1)} s)`)}`);
  }

  // The section's heading, once, before its first line.
  head() {
    if (this.heading !== null) {
      console.log(`\n${paint('33', `== ${TITLES[this.heading]}`)}`);
      this.heading = null;
    }
  }

  // A line that is not a test, such as why a section ran nothing.
  note(text) {
    this.head();
    console.log(paint('2', text));
  }

  result(label, ms, problem = null) {
    this.head();
    this.total++;
    const number = String(this.total).padStart(3, '0');
    const timing = paint('2', `(${Math.round(ms)} ms)`);
    if (problem === null) {
      this.passed++;
      console.log(`${paint('32', 'OK')} ${number} ${label} ${timing}`);
    } else {
      this.failures.push([number, label]);
      console.log(`${paint('31', 'FAIL')} ${number} ${label} ${timing}`);
      console.error(problem.trimEnd());
    }
  }

  finish(title = 'Total') {
    if (this.total === 0) {
      console.log(`${paint('31', 'FAIL')} no test matches`);
      return 1;
    }
    console.log(`\n${paint('33', `== ${title}`)}`);
    this.summary(this.passed, this.total, 'tests', performance.now() - this.started);
    for (const [number, label] of this.failures) console.log(`${paint('31', 'FAIL')} ${number} ${label}`);
    return this.passed === this.total ? 0 : 1;
  }
}

// What a section run in a child process reports, kept to be replayed by
// the parent: its notes and results, in order.
class Recorder extends Reporter {
  constructor(pattern) {
    super(pattern);
    this.events = [];
  }

  note(text) {
    this.events.push({ note: text });
  }

  result(label, ms, problem = null) {
    this.events.push({ label, ms, problem });
  }
}

// Run a section in a child process: a promise of its events and the time
// it took. The child writes them to a file rather than a pipe, which the
// parent, busy with its own tests, would not empty.
function childSection(section, pattern) {
  const directory = mkdtempSync(join(tmpdir(), 'eyemind-test-'));
  const results = join(directory, 'results.json');
  const log = openSync(join(directory, 'log.txt'), 'w');
  const started = performance.now();
  const args = [join(HERE, 'run.js'), '--child', section, results, ...(pattern === null ? [] : ['-k', pattern])];
  const child = spawn(process.execPath, args, { stdio: ['ignore', log, log] });
  return new Promise((resolve) => child.on('exit', (code) => {
    closeSync(log);
    const ms = performance.now() - started;
    let events;
    try {
      events = JSON.parse(readFileSync(results, 'utf8'));
    } catch {
      const output = readFileSync(join(directory, 'log.txt'), 'utf8');
      events = [{ label: `${section}: the section runs in a child process`, ms, problem: `exit ${code}\n${output}` }];
    }
    rmSync(directory, { recursive: true, force: true });
    resolve({ events, ms });
  }));
}

// Every test of the test modules, as [section, label, fn]. A module exports
// tests, an object from description to function, and may name its section.
async function moduleTests() {
  const found = [];
  for (const file of readdirSync(HERE).filter((name) => name.endsWith('.test.js')).sort()) {
    const module = await import(pathToFileURL(join(HERE, file)).href);
    const prefix = file.replace(/\.test\.js$/, '');
    for (const [description, fn] of Object.entries(module.tests)) {
      const section = module.section ?? 'unit';
      found.push([section, section === 'unit' ? `${prefix}: ${description}` : description, fn]);
    }
  }
  return found;
}

function problemOf(error) {
  return `${error && error.stack ? error.stack : String(error)}\n`;
}

async function runTests(reporter, tests) {
  for (const [, label, fn] of tests) {
    if (!reporter.wanted(label)) continue;
    const started = performance.now();
    let problem = null;
    try {
      await fn();
    } catch (error) {
      problem = problemOf(error);
    }
    reporter.result(label, performance.now() - started, problem);
  }
}

function casesFor(reporter, cases) {
  return cases.filter((item) => reporter.wanted(`${item.where} ${item.name}`));
}

// MobiBench's OWL 2 RL subsuite through --owl2rl, one test per case.
async function runMobibench(reporter) {
  const cases = mobibenchCases();
  const labels = cases.map((c) => `mobibench ${c.kind} ${c.id}`);
  const indexes = labels.flatMap((label, i) => reporter.wanted(label) ? [i] : []);
  const results = await scoreUpstreamCases('mobibench', indexes, cases);
  results.forEach(({ ms, problem }, i) => reporter.result(labels[indexes[i]], ms, problem));
}

function runInProcess(reporter, cases) {
  for (const item of casesFor(reporter, cases)) {
    const started = performance.now();
    let problem = null;
    try {
      const problems = check(item, ...execute(item));
      if (problems.length) problem = `${problems.join('; ')}\n`;
    } catch (error) {
      problem = problemOf(error);
    }
    reporter.result(`${item.where} ${item.name}`, performance.now() - started, problem);
  }
}

// The cases that run through the command. The conformance section has already
// run every case in process through the same main(); a process adds only what
// bin/eyemind.js does with its arguments, standard streams and exit code. So
// by default these are every case tagged README.command-line and the first case
// of each kind (case file, exit code, standard input or not, standard error setting).
// EYEMIND_CLI_ALL=1, as CI sets it, runs them all.
function throughCommand(cases) {
  if (process.env.EYEMIND_CLI_ALL === '1') return cases;
  const kinds = new Set();
  return cases.filter((item) => {
    const kind = [item.path, item.exit, item.stdin !== null, item.stderr].join('\0');
    const first = !kinds.has(kind);
    kinds.add(kind);
    return item.spec.split(/,\s*/).includes('README.command-line') || first;
  });
}

// Cases run through the actual command, each in a process and directory of
// its own. Results retain case order; bounded concurrency keeps process
// startup from dominating the suite.
async function runThroughCommandLine(reporter) {
  const { mkdtempSync, mkdirSync, rmSync, writeFileSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const all = casesFor(reporter, [...loadCases(), ...loadLeCases(), ...loadPlCases()]);
  const cases = throughCommand(all);
  if (cases.length < all.length) {
    reporter.note(`${cases.length} of ${all.length} cases, every command-line case and the first of each kind. EYEMIND_CLI_ALL=1 runs them all.`);
  }
  const outcomes = new Array(cases.length);
  // Starting Node dominates each case; a compile cache shared by the cases
  // spares each process compiling eyemind's modules again.
  const cache = mkdtempSync(join(tmpdir(), 'eyemind-compile-cache-'));
  const env = { ...process.env, NODE_COMPILE_CACHE: cache };
  let next = 0;
  const one = (item) => new Promise((resolve) => {
    const directory = mkdtempSync(join(tmpdir(), 'eyemind-cli-'));
    for (const [name, text] of Object.entries(item.files)) {
      mkdirSync(dirname(join(directory, name)), { recursive: true });
      writeFileSync(join(directory, name), text);
    }
    const started = performance.now();
    const entry = isScriptCase(item) ? 'ls-conformance/script-process.js' : 'bin/eyemind.js';
    const child = spawn(process.execPath, [join(ROOT, entry), ...shellSplit(item.args)], { cwd: directory, env });
    const out = [];
    const err = [];
    child.stdout.on('data', (chunk) => out.push(chunk));
    child.stderr.on('data', (chunk) => err.push(chunk));
    child.stdin.on('error', () => {});
    child.stdin.end(item.stdin ?? '');
    child.on('close', (code) => {
      rmSync(directory, { recursive: true, force: true });
      const problems = check(item, code, Buffer.concat(out).toString('utf8'), Buffer.concat(err).toString('utf8'));
      resolve([performance.now() - started, problems.length ? `${problems.join('; ')}\n` : null]);
    });
  });
  const worker = async () => {
    while (next < cases.length) {
      const index = next++;
      outcomes[index] = await one(cases[index]);
    }
  };
  try {
    await Promise.all(Array.from({ length: Math.min(cpus().length || 4, 8) }, worker));
  } finally {
    rmSync(cache, { recursive: true, force: true });
  }
  cases.forEach((item, i) => reporter.result(`${item.where} ${item.name}`, ...outcomes[i]));
}

// The playground's tests, in order, on one page of a headless Chrome that
// loads playground/index.html from a server of the repository started here.
async function runPlayground(reporter) {
  const { tests, prepare } = await import('./playground.js');
  const wanted = tests.filter(([name, , options]) =>
    (reporter.pattern !== null || !options?.extended) && reporter.wanted(`playground: ${name}`));
  if (!wanted.length) return;
  if (typeof WebSocket === 'undefined') {
    reporter.note('This Node.js has no WebSocket, which talking to Chrome needs, so the playground tests did not run.');
    return;
  }
  const { connect, findChrome, launch, serve } = await import('./chrome.js');
  const executable = findChrome();
  if (executable === null) {
    reporter.note('No Chrome found, so the playground tests did not run; CHROME names the Chrome to use.');
    return;
  }
  const started = performance.now();
  let server = null;
  let chrome = null;
  let page = null;
  try {
    server = await serve(ROOT);
    chrome = await launch(executable);
    page = await connect(chrome.debugUrl);
    await prepare(page);
  } catch (error) {
    reporter.result('playground: Chrome starts and opens the playground', performance.now() - started, problemOf(error));
    if (chrome) await chrome.close();
    if (server) await server.close();
    return;
  }
  try {
    const base = `${server.url}playground/`;
    for (const [name, test] of wanted) {
      const begun = performance.now();
      let problem = null;
      try {
        await test(page, base);
      } catch (error) {
        problem = problemOf(error);
      }
      reporter.result(`playground: ${name}`, performance.now() - begun, problem);
    }
  } finally {
    page.close();
    await chrome.close();
    await server.close();
  }
}

// One section, in a child process of a whole run, its events written to a file.
async function child(section, file, pattern) {
  const recorder = new Recorder(pattern);
  if (section === 'playground') await runPlayground(recorder);
  else await runTests(recorder, (await moduleTests()).filter(([name]) => name === section));
  writeFileSync(file, JSON.stringify(recorder.events));
  return 0;
}

const CHILD_SECTIONS = ['examples', 'playground'];

async function main(argv) {
  if (argv[0] === '--child') return child(argv[1], argv[2], argv[3] === '-k' ? argv[4] : null);
  let pattern = null, w3cAsked = false;
  const sections = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '-k') pattern = argv[++i];
    else if (argv[i] === 'w3c') w3cAsked = true;
    else if (SECTIONS.includes(argv[i])) sections.push(argv[i]);
    else {
      console.error(`unknown argument ${argv[i]}; sections are ${SECTIONS.join(', ')}, and w3c for the upstream suites`);
      return 1;
    }
  }
  const reporter = new Reporter(pattern);
  console.log(paint('2', `eyemind ${VERSION} on Node.js ${process.versions.node}`));
  await ensureTestCache();
  // w3c alone runs only the upstream suites; -k leaves them out unless w3c asks.
  const mainTests = sections.length > 0 || !w3cAsked;
  const upstream = w3cAsked || pattern === null;
  const full = mainTests && !w3cAsked && !sections.length && pattern === null;
  const code = mainTests ? await runSections(reporter, sections, pattern, full) : 0;
  if (!upstream) {
    console.log(paint('2', '\nThe upstream suites and EARL reports were left out of this -k run; npm test -- w3c runs them.'));
    return code;
  }
  return upstreamSuites(reporter, full, code);
}

// The sections asked for, or all of them: the exit code of their tests.
async function runSections(reporter, sections, pattern, full) {
  const tests = await moduleTests();
  const included = (section) => !sections.length || sections.includes(section);
  // Beside the unit tests, the examples and the playground run in turn in a
  // child process (see the top of this file).
  const children = new Map();
  if (included('unit')) {
    let lane = Promise.resolve();
    for (const section of CHILD_SECTIONS.filter(included)) {
      lane = lane.then(() => childSection(section, pattern));
      children.set(section, lane);
    }
  }
  for (const section of SECTIONS) {
    if (!included(section)) continue;
    reporter.section(section);
    if (children.has(section)) {
      const { events, ms } = await children.get(section);
      for (const event of events) {
        if ('note' in event) reporter.note(event.note);
        else reporter.result(event.label, event.ms, event.problem);
      }
      reporter.endSection(section, ms);
      continue;
    }
    if (section === 'ls-conformance') runInProcess(reporter, loadCases());
    else if (section === 'le-conformance') runInProcess(reporter, loadLeCases());
    else if (section === 'pl-conformance') runInProcess(reporter, loadPlCases());
    else if (section === 'mobibench') await runMobibench(reporter);
    else if (section === 'cli') await runThroughCommandLine(reporter);
    else if (section === 'playground') await runPlayground(reporter);
    else await runTests(reporter, tests.filter(([name]) => name === section));
    reporter.endSection(section);
  }
  return reporter.finish(full ? 'Main test total' : 'Total');
}

// The upstream suites, scored completely, and the EARL reports written from
// them: a report never presents a skipped case or an old result as a fresh
// pass. A whole run adds Notation3 and QUDT and writes REPORT.md.
async function upstreamSuites(reporter, full, code) {
  console.log(`\n${paint('33', '== W3C RDF and SPARQL 1.2 RL suites')}`);
  const started = performance.now();
  const w3c = w3cRows();
  const passed = w3c.rows.reduce((sum, row) => sum + row.passed, 0);
  const total = w3c.rows.reduce((sum, row) => sum + row.cases, 0);
  reporter.summary(passed, total, 'W3C format cases', performance.now() - started);
  console.log(`\n${paint('33', '== W3C SHACL 1.2 coverage (complete reports)')}`);
  const shaclCases = scoredShaclCases(), shacl = new Array(shaclCases.length), shaclTime = new Map();
  for (const group of shaclGroups(shaclCases)) {
    const indexes = shaclCases.flatMap((c, i) => c.group === group ? [i] : []);
    const started = performance.now();
    const results = await scoreUpstreamCases('shacl', indexes, shaclCases);
    shaclTime.set(group, (performance.now() - started) / 1000);
    results.forEach((result, i) => { shacl[indexes[i]] = { case: shaclCases[indexes[i]], ...result }; });
  }
  const groups = shaclSummary(shacl);
  for (const [name, g] of Object.entries(groups)) console.log(`${name}: ${g.passed}/${g.cases} passed; ${g.conforms} matching conforms; ${g.unsupported} unsupported`);
  const brokenHarness = shacl.filter((r) => r.message.startsWith('test harness:'));
  for (const r of brokenHarness) console.error(`${r.case.id}: ${r.message}`);
  const sparql = coverageRows('W3C SPARQL query tests', sparqlCases(), scoreSparqlCase);
  const updates = coverageRows('W3C SPARQL Update tests', sparqlUpdateCases(), scoreSparqlUpdateCase);
  const cdts = coverageRows('SPARQL CDTs tests', cdtsCases(), scoreCdtsCase);
  const yamlld = coverageRows('W3C YAML-LD tests', yamlLdCases(), scoreYamlLdCase);
  const srltests = srltestsRows();
  const reports = join(ROOT, 'reports');
  writeEarlReports(reports, w3c.rdf, w3c.srl, shacl, [...sparql.results, ...updates.results]);
  checkCompleteEarlReports(reports);
  console.log('Wrote reports/w3c-rdf-earl.ttl, reports/w3c-sparql-rl-earl.ttl, reports/w3c-shacl-earl.ttl and reports/w3c-sparql-earl.ttl.');
  // One summary row for the whole manifest; the EARL report has every case.
  const shaclRows = [{ suite: 'W3C SHACL 1.2', cases: shacl.length, passed: shacl.filter((r) => r.ok).length,
    seconds: [...shaclTime.values()].reduce((sum, t) => sum + t, 0), coverage: true }];
  const le = logicalEnglishRows();
  const rdfm = rdfMessagesRows();
  const jsonld = jsonLdRows();
  const jelly = jellyRows();
  const canon = canonRows();
  let qudt = [];
  if (full) {
    qudt = qudtRows(reporter);
    printReport([...reporter.rows, ...w3c.rows, srltests.row, canon.row, jsonld.row, yamlld.row, jelly.row, sparql.row, updates.row, cdts.row, ...shaclRows, le.row, rdfm.row, ...notation3Rows(reporter), ...qudt], (performance.now() - reporter.started) / 1000);
  }
  // SHACL is a scored implementation subset, like Notation3. Missing support
  // is reported honestly; broken manifests/resources still fail the test run.
  if (brokenHarness.length || srltests.failed || le.failed || rdfm.failed || jsonld.failed || jelly.failed || canon.failed || sparql.failed || updates.failed || cdts.failed || yamlld.failed) return 1;
  return code || (passed === total && qudt.every((row) => row.passed === row.cases) ? 0 : 1);
}

// The Logical English 2 examples that state their expected answers, as
// coverage: an unsupported feature is not passed, a wrong answer fails.
function logicalEnglishRows() {
  console.log(`\n${paint('33', '== Logical English 2 examples (coverage)')}`);
  const started = performance.now();
  const counts = { passed: 0, unsupported: 0, known: 0, failed: 0 };
  const cases = leCases();
  for (const c of cases) {
    const { status, message } = scoreLeCase(c);
    counts[status]++;
    if (status === 'failed') console.error(`${c.id}: ${message}`);
  }
  const seconds = (performance.now() - started) / 1000;
  console.log(`${counts.passed}/${cases.length} passed; ${counts.unsupported} unsupported; ${counts.known} known differences; ${counts.failed} failed`);
  return { failed: counts.failed, row: { suite: 'Logical English 2 examples (coverage)', cases: cases.length, passed: counts.passed, known: counts.known, seconds, coverage: true } };
}

// The JSON-LD toRdf and fromRdf tests: any wrong result fails.
function jsonLdRows() {
  console.log(`\n${paint('33', '== W3C JSON-LD toRdf and fromRdf')}`);
  const started = performance.now();
  const counts = { passed: 0, failed: 0 };
  const cases = jsonLdCases();
  for (const c of cases) {
    const { status, message } = scoreJsonLdCase(c);
    counts[status]++;
    if (status === 'failed') console.error(`${c.id} ${c.name}: ${message}`);
  }
  const seconds = (performance.now() - started) / 1000;
  console.log(`${counts.passed}/${cases.length} passed; ${counts.failed} failed`);
  return { failed: counts.failed, row: { suite: 'W3C JSON-LD toRdf and fromRdf', cases: cases.length, passed: counts.passed, seconds } };
}

// Patrick Hochstenbach's SPARQL 1.2 RL tests: any wrong result fails.
function srltestsRows() {
  console.log(`\n${paint('33', '== srltests')}`);
  const started = performance.now();
  const counts = { passed: 0, failed: 0 };
  const cases = srltestsCases();
  for (const c of cases) {
    const { status, message } = scoreSrltestsCase(c);
    counts[status]++;
    if (status === 'failed') console.error(`${c.id}: ${message}`);
  }
  const seconds = (performance.now() - started) / 1000;
  console.log(`${counts.passed}/${cases.length} passed; ${counts.failed} failed`);
  return { failed: counts.failed, row: { suite: 'srltests', cases: cases.length, passed: counts.passed, seconds } };
}

// The Jelly-RDF tests: any wrong result fails.
function jellyRows() {
  console.log(`\n${paint('33', '== Jelly-RDF conformance tests')}`);
  const started = performance.now();
  const counts = { passed: 0, failed: 0 };
  const cases = jellyCases();
  for (const c of cases) {
    const { status, message } = scoreJellyCase(c);
    counts[status]++;
    if (status === 'failed') console.error(`${c.id}: ${message}`);
  }
  const seconds = (performance.now() - started) / 1000;
  console.log(`${counts.passed}/${cases.length} passed; ${counts.failed} failed`);
  return { failed: counts.failed, row: { suite: 'Jelly-RDF conformance tests', cases: cases.length, passed: counts.passed, seconds } };
}

// The RDF Dataset Canonicalization tests: any wrong result fails.
function canonRows() {
  console.log(`\n${paint('33', '== W3C RDF Dataset Canonicalization')}`);
  const started = performance.now();
  const counts = { passed: 0, failed: 0 };
  const cases = canonCases();
  for (const c of cases) {
    const { status, message } = scoreCanonCase(c);
    counts[status]++;
    if (status === 'failed') console.error(`${c.id} ${c.name}: ${message}`);
  }
  const seconds = (performance.now() - started) / 1000;
  console.log(`${counts.passed}/${cases.length} passed; ${counts.failed} failed`);
  return { failed: counts.failed, row: { suite: 'W3C RDF Dataset Canonicalization', cases: cases.length, passed: counts.passed, seconds } };
}

// Unsupported features are recorded as coverage. Wrong results fail.
function coverageRows(suite, cases, score) {
  console.log(`\n${paint('33', `== ${suite} (coverage)`)}`);
  const started = performance.now();
  const counts = { passed: 0, unsupported: 0, failed: 0 };
  // Each case's outcome for the EARL report: an unsupported one is untested.
  const results = cases.map((c) => {
    const { status, message } = score(c);
    counts[status]++;
    if (status === 'failed') console.error(`${c.id}: ${message}`);
    return { case: c, ok: status === 'passed' ? true : status === 'failed' ? false : undefined, message: message ?? status };
  });
  const seconds = (performance.now() - started) / 1000;
  console.log(`${counts.passed}/${cases.length} passed; ${counts.unsupported} unsupported; ${counts.failed} failed`);
  return { failed: counts.failed, results, row: { suite: `${suite} (coverage)`, cases: cases.length, passed: counts.passed, seconds, coverage: true } };
}

// The RDF Messages tests: any wrong result fails.
function rdfMessagesRows() {
  console.log(`\n${paint('33', '== RDF Messages tests')}`);
  const started = performance.now();
  const counts = { passed: 0, failed: 0 };
  const cases = rdfmCases();
  for (const c of cases) {
    const { status, message } = scoreRdfmCase(c);
    counts[status]++;
    if (status === 'failed') console.error(`${c.id}: ${message}`);
  }
  const seconds = (performance.now() - started) / 1000;
  console.log(`${counts.passed}/${cases.length} passed; ${counts.failed} failed`);
  return { failed: counts.failed, row: { suite: 'RDF Messages tests', cases: cases.length, passed: counts.passed, seconds } };
}

// The W3C suites, case by case, timed as one row per suite.
function w3cRows() {
  const rows = [];
  const rdf = [];
  const srl = [];
  const timed = (suite, cases, run, results) => {
    const started = performance.now();
    let passed = 0;
    for (const c of cases) {
      try {
        run(c);
        passed += 1;
        results.push({ case: c, ok: true, message: 'passed' });
      } catch (error) {
        const message = error?.message ?? String(error);
        results.push({ case: c, ok: false, message });
        console.error(`${c.id}: ${message}`);
      }
    }
    rows.push({ suite, cases: cases.length, passed, seconds: (performance.now() - started) / 1000 });
  };
  const rdfCases = RDF_MANIFESTS.flatMap((manifest) => {
    const cases = manifestCases(manifest);
    if (!cases.length) throw new Error(`no cases in the W3C RDF manifest ${manifest}`);
    return cases;
  });
  timed('W3C RDF 1.1 and 1.2', rdfCases, runCase, rdf);
  timed('W3C SPARQL 1.2 RL', sparqlRlCases(), runSparqlRlCase, srl);
  return { rows, rdf, srl };
}

// The Notation3 test suite through the eyemind command, from
// EYEMIND_NOTATION3TESTS or the local .cache/ suite. It
// reports on N3 support; its results leave the exit code alone.
function notation3Rows(reporter) {
  console.log(`\n${paint('33', '== Notation3 test suite')}`);
  const dir = process.env.EYEMIND_NOTATION3TESTS ?? join(cachePaths().notation3tests, 'tests');
  if (!existsSync(dir)) {
    console.log(paint('2', `notation3tests not run: ${dir} is missing`));
    return [];
  }
  // Send the child's progress to this report and capture its JSON separately.
  const args = [join(ROOT, 'tools/notation3tests.js'), '--json', '--progress', '--timeout', '20', dir];
  const run = spawnSync(process.execPath, args, { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 1] });
  const n3 = JSON.parse(run.stdout);
  const passed = n3.tally.ok ?? 0;
  reporter.summary(passed, n3.total, 'Notation3 cases', n3.seconds * 1000);
  return [{ suite: 'notation3tests', cases: n3.total, passed, seconds: n3.seconds }];
}

// The QUDT unit catalog of --qudt, as npm run sync last generated it: each
// unit passes when its entry gives a finite nonzero multiplier, a finite
// offset and a dimension vector --qudt reads.
function qudtRows(reporter) {
  const started = performance.now();
  const catalog = catalogSnapshot(join(ROOT, 'src/qudt-catalog.js'));
  console.log(`\n${paint('33', '== QUDT unit catalog')}`);
  if (catalog === null) {
    console.error('src/qudt-catalog.js is missing or unreadable; run npm run sync');
    return [{ suite: 'QUDT unit catalog', cases: 1, passed: 0, seconds: 0 }];
  }
  let passed = 0;
  for (const record of catalog.records.values()) {
    const [multiplier, offset, dimension] = JSON.parse(record);
    if (Number.isFinite(Number(multiplier)) && Number(multiplier) !== 0 && Number.isFinite(Number(offset)) && vector(dimension)) passed++;
  }
  const cases = catalog.records.size, seconds = (performance.now() - started) / 1000;
  reporter.summary(passed, cases, `QUDT ${catalog.release} units`, seconds * 1000);
  return [{ suite: `QUDT unit catalog ${catalog.release}`, cases, passed, seconds }];
}

// The rows as a Markdown table with a total, as REPORT.md has it. Sections
// that run beside each other overlap, so the total time is the run's own.
function printReport(rows, seconds) {
  const time = (seconds) => `${seconds.toFixed(2)} s`;
  const sum = (key) => rows.reduce((n, row) => n + row[key], 0);
  const total = { cases: sum('cases'), passed: sum('passed'), seconds };
  const lines = [
    '| Suite | Cases | Passed | Result | Time |',
    '| --- | ---: | ---: | --- | ---: |',
  ];
  for (const row of rows) {
    // A known difference is listed with its reason and is not a failure.
    const known = row.known ?? 0, open = row.cases - row.passed - known;
    const result = open ? `❌ ${open} ${row.coverage ? 'not passed' : 'failed'}`
      : known ? `✅ ok, ${known} known difference${known === 1 ? '' : 's'}` : '✅ ok';
    lines.push(`| ${row.suite} | ${row.cases} | ${row.passed} | ${result} | ${time(row.seconds)} |`);
  }
  lines.push(`| **Total** | **${total.cases}** | **${total.passed}** | **${(100 * total.passed / total.cases).toFixed(1)}% ok** | **${time(total.seconds)}** |`);
  const table = lines.join('\n');
  console.log(`\n${paint('33', '== Report')}\n${table}`);
  writeFileSync(join(ROOT, 'REPORT.md'), `# Test report\n\n${table}\n`);
}

process.exitCode = await main(process.argv.slice(2));
