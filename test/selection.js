// Named sections are independent of the upstream suites. Only an unfiltered
// run of everything also scores Notation3 and QUDT and writes REPORT.md.
export const SECTIONS = ['unit', 'examples', 'ls-conformance', 'le-conformance', 'pl-conformance', 'dl-conformance', 'mobibench', 'cli', 'playground'];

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
