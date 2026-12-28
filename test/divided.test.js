// A divided run loses no test, runs none twice, and fails one without a result.
import { appendFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { collect, jobsOf, postponed, takeJobs } from './divided.js';
import { assert } from './helpers.js';

const all = () => true;

export const tests = {
  'the large jobs run once they may, none lost and none twice'() {
    let left = 2;
    assert.deepEqual([...postponed([[8], [9]], [[0], [1], [2], [3]], () => left-- <= 0)], [[0], [1], [8], [9], [2], [3]]);
    assert.deepEqual([...postponed([[8]], [[0], [1]], () => false)], [[0], [1], [8]]);
    assert.deepEqual([...postponed([[8]], [], () => true)], [[8]]);
  },

  'the tests of one example are one job, and the slowest job comes first'() {
    const listed = [['unit', 'a: one'], ['unit', 'a: two'], ['examples', 'examples/x.jsonld output: x'], ['examples', 'examples/x.jsonld proof'],
      ['examples', 'examples/y.jsonld output: y'], ['unit', 'b: three']];
    assert.deepEqual(jobsOf(listed, all), [[0], [1], [2, 3], [4], [5]]);
    assert.deepEqual(jobsOf(listed, all, { 'a: two': 5, 'examples/x.jsonld output: x': 3, 'examples/x.jsonld proof': 4 }), [[2, 3], [1], [0], [4], [5]]);
    assert.deepEqual(jobsOf(listed, (section, label) => section === 'unit' && label !== 'a: two'), [[0], [5]]);
  },

  async 'processes share the jobs, and every test has its one result in order'() {
    const directory = mkdtempSync(join(tmpdir(), 'eyemind-divided-test-'));
    try {
      const ran = [];
      const listed = Array.from({ length: 20 }, (_, i) => ['unit', `test ${i}`, async () => {
        await new Promise((resolve) => setImmediate(resolve));
        ran.push(i);
        if (i === 7) throw new Error('seven');
      }]);
      const jobs = jobsOf(listed, all);
      await Promise.all(['one', 'two', 'three'].map((name) => takeJobs(directory, name, jobs, listed)));
      assert.deepEqual(ran.toSorted((a, b) => a - b), listed.map((_, i) => i));
      const events = collect(directory, jobs, listed, '');
      assert.deepEqual(events.map(([section, { label }]) => [section, label]), listed.map(([section, label]) => [section, label]));
      assert.deepEqual(events.flatMap(([, { problem }], i) => problem === null ? [] : [i]), [7]);
      assert.match(events[7][1].problem, /seven/);
    } finally { rmSync(directory, { recursive: true, force: true }); }
  },

  async 'a test whose process ended early fails with the reason'() {
    const directory = mkdtempSync(join(tmpdir(), 'eyemind-divided-test-'));
    try {
      const listed = [['unit', 'done', () => {}], ['unit', 'cut off', () => {}], ['unit', 'never begun', () => {}]];
      const jobs = jobsOf(listed, all);
      await takeJobs(directory, 'one', jobs.slice(0, 1), listed);
      appendFileSync(join(directory, 'one.jsonl'), '{"index":1,"ms":3,"pro');
      const problems = collect(directory, jobs, listed, 'one ended with SIGKILL\n').map(([, { problem }]) => problem);
      assert.deepEqual(problems, [null, 'the test has no result\none ended with SIGKILL\n', 'the test has no result\none ended with SIGKILL\n']);
    } finally { rmSync(directory, { recursive: true, force: true }); }
  },
};
