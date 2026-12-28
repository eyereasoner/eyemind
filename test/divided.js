// Tests divided over processes: each takes the next job nobody has taken, by
// creating its file, and writes a line per result, which one of them collects.
import { appendFileSync, closeSync, mkdirSync, openSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

export function problemOf(error) {
  return `${error && error.stack ? error.stack : String(error)}\n`;
}

// The time a test took, and what went wrong or null.
export async function outcomeOf(fn) {
  const started = performance.now();
  let problem = null;
  try {
    await fn();
  } catch (error) {
    problem = problemOf(error);
  }
  return { ms: performance.now() - started, problem };
}

// The tests, each a [section, label, fn], as jobs of test numbers: a unit
// test is one, and the tests of one example, which share its run, are one.
// The slowest come first, by the times of an earlier run.
export function jobsOf(tests, wanted, times = {}) {
  const jobs = [];
  let last = null;
  tests.forEach(([section, label], index) => {
    if (!wanted(section, label)) return;
    const example = section === 'examples' ? label.split(' ')[0] : null;
    if (example === null || example !== last) jobs.push([]);
    jobs[jobs.length - 1].push(index);
    last = example;
  });
  const cost = (job) => job.reduce((sum, index) => sum + (times[tests[index][1]] ?? 0), 0);
  return jobs.sort((a, b) => cost(b) - cost(a));
}

// The jobs, with the large ones as soon as ready() holds, or else at the end.
export function* postponed(large, rest, ready) {
  let waiting = large;
  for (const job of rest) {
    if (waiting.length && ready()) {
      yield* waiting;
      waiting = [];
    }
    yield job;
  }
  yield* waiting;
}

// Take jobs until none is left, as the process of this name.
export async function takeJobs(directory, name, jobs, tests) {
  mkdirSync(join(directory, 'taken'), { recursive: true });
  for (const job of jobs) {
    try {
      closeSync(openSync(join(directory, 'taken', String(job[0])), 'wx'));
    } catch (error) {
      if (error.code === 'EEXIST') continue;
      throw error;
    }
    for (const index of job) appendFileSync(join(directory, `${name}.jsonl`), `${JSON.stringify({ index, ...await outcomeOf(tests[index][2]) })}\n`);
  }
}

// The results of all jobs as [section, { label, ms, problem }], in the order
// of the tests. A test without a result fails: its process ended early, for
// the reason given.
export function collect(directory, jobs, tests, reason) {
  const results = new Map();
  for (const name of readdirSync(directory).filter((file) => file.endsWith('.jsonl'))) {
    // A process stopped while writing leaves an unfinished last line.
    for (const line of readFileSync(join(directory, name), 'utf8').split('\n').slice(0, -1)) {
      const { index, ms, problem } = JSON.parse(line);
      results.set(index, { ms, problem });
    }
  }
  return jobs.flat().sort((a, b) => a - b).map((index) => {
    const [section, label] = tests[index];
    return [section, { label, ...results.get(index) ?? { ms: 0, problem: `the test has no result\n${reason}` } }];
  });
}
