// Named sections are independent of the upstream suites. Only an unfiltered
// run of everything also scores Notation3 and QUDT and writes REPORT.md.
import { loadCases as loadLs } from '../ls-conformance/run.js';
import { loadCases as loadLe } from '../le-conformance/run.js';
import { loadCases as loadPl } from '../pl-conformance/run.js';
import { loadCases as loadDl } from '../dl-conformance/run.js';
import { loadCases as loadMd } from '../md-conformance/run.js';
import { loadCases as loadN3 } from '../n3-conformance/run.js';

// Each conformance suite supplies the same cases to both test paths.
function conformance(language, load) {
  const title = `${language} conformance`;
  return { title, counted: `${title} cases`, load };
}

export const SECTION_INFO = {
  unit: { title: 'Unit tests', counted: 'unit tests' },
  examples: { title: 'Examples', counted: 'example tests' },
  'ls-conformance': conformance('Logic Script', loadLs),
  'le-conformance': conformance('Logical English', loadLe),
  'pl-conformance': conformance('Prolog', loadPl),
  'dl-conformance': conformance('Datalog', loadDl),
  'md-conformance': conformance('Logic Markdown', loadMd),
  'n3-conformance': conformance('Notation3', loadN3),
  mobibench: { title: 'MobiBench OWL 2 RL', counted: 'MobiBench OWL 2 RL cases' },
  cli: { title: 'Command-line cases through the eyemind command', counted: 'command-line cases through the eyemind command' },
  playground: { title: 'Playground in a headless Chrome', counted: 'playground tests' },
};
export const SECTIONS = Object.keys(SECTION_INFO);

export function selectTests(argv) {
  let pattern = null, w3c = false;
  const requested = new Set();
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '-k') {
      if (++i === argv.length) throw new Error('-k needs a test name or substring');
      pattern = argv[i];
    } else if (argv[i] === 'w3c') w3c = true;
    else if (SECTIONS.includes(argv[i])) requested.add(argv[i]);
    else throw new Error(`unknown argument ${argv[i]}; sections are ${SECTIONS.join(', ')}, and w3c for the upstream suites`);
  }
  const full = argv.length === 0;
  const sections = requested.size || w3c ? SECTIONS.filter((name) => requested.has(name)) : SECTIONS;
  return { sections, pattern, full, upstream: full || w3c };
}
