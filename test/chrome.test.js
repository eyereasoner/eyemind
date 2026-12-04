import assert from 'node:assert/strict';
import { driver } from './playground.js';

export const tests = {
  async 'playground link navigation waits out the replaced execution context'() {
    const url = 'http://example.test/playground/conformance';
    const calls = [];
    const page = {
      async evaluate(expression) {
        calls.push(expression);
        if (calls.length === 1) throw new Error('navigation', { cause: { message: 'Inspected target navigated or closed' } });
        if (calls.length === 2) throw new Error('context', { cause: { message: 'Cannot find default execution context' } });
        return calls.length === 4;
      },
    };
    await driver(page).follow('#conformance', url);
    assert.deepEqual(calls, [
      'document.querySelector("#conformance").click()',
      ...Array(3).fill(`location.href === "${url}" && document.readyState === 'complete'`),
    ]);
  },

  async 'playground link navigation surfaces an unrelated evaluation error'() {
    const failure = new Error('unexpected evaluation failure');
    const page = { async evaluate() { throw failure; } };
    await assert.rejects(driver(page).follow('#conformance', 'http://example.test/conformance'), failure);
  },
};
