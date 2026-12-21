import { assert } from './helpers.js';
import { SECTIONS, selectTests } from './selection.js';

export const tests = {
  'only a full run or an explicit w3c selects the upstream suites and EARL reports'() {
    assert.deepEqual(selectTests([]), { sections: SECTIONS, pattern: null, full: true, upstream: true });
    for (const section of SECTIONS) {
      assert.deepEqual(selectTests([section]), { sections: [section], pattern: null, full: false, upstream: false });
    }
    assert.deepEqual(selectTests(['playground', 'unit', 'unit']), {
      sections: ['unit', 'playground'], pattern: null, full: false, upstream: false,
    });
    assert.deepEqual(selectTests(['w3c']), { sections: [], pattern: null, full: false, upstream: true });
    assert.deepEqual(selectTests(['playground', 'w3c']), {
      sections: ['playground'], pattern: null, full: false, upstream: true,
    });
  },

  'a name filter applies to project sections and consumes its argument literally'() {
    assert.deepEqual(selectTests(['-k', 'w3c']), { sections: SECTIONS, pattern: 'w3c', full: false, upstream: false });
    assert.deepEqual(selectTests(['w3c', '-k', 'skolem', 'unit']), {
      sections: ['unit'], pattern: 'skolem', full: false, upstream: true,
    });
    assert.throws(() => selectTests(['-k']), /-k needs/);
    assert.throws(() => selectTests(['unknown']), /unknown argument/);
  },
};
