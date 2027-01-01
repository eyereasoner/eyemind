// The parts that only some inputs or options need. The command loads those of
// its arguments, as loading all of them takes longer than most small runs.
// Whoever imports cli.js or formats.js gets every part at once (every-part.js).

// The parts loaded so far, by the names below.
export const optional = {};

const PARTS = {
  credentials: () => import('./credentials.js'),
  le: () => import('./le.js'),
  leAnswers: () => import('./le-answers.js'),
  leExplain: () => import('./le-explain.js'),
  leModel: () => import('./le-model.js'),
  odrl: () => import('./odrl.js'),
  owl2rl: () => import('./owl2rl.js'),
  dataIntegrity: () => import('./data-integrity.js'),
  dl: () => import('./dl.js'),
  md: () => import('./md.js'),
  mdCredentials: () => import('./md-credentials.js'),
  mdProofs: () => import('./md-proofs.js'),
  mdQa: () => import('./md-qa.js'),
  mdTestChecks: () => import('./md-test-checks.js'),
  pl: () => import('./pl.js'),
  rdfLogic: () => import('./rdf-logic.js'),
  sparql: () => import('./sparql.js'),
  sparqlUpdate: () => import('./sparql-update.js'),
  srl: () => import('./srl.js'),
  srlConstruct: () => import('./srl-construct.js'),
};

// What a file of each kind needs beyond the parts every run has.
const NEEDS = {
  n3: [], ttl: [], trig: [], nt: [], nq: [],
  jsonld: ['credentials'],
  le: ['le', 'leAnswers', 'leModel'],
  dl: ['dl'],
  md: ['md', 'mdCredentials', 'dataIntegrity'],
  json: [],
  pl: ['pl'],
  srl: ['srl'],
};
// The options, all without a value, that need no more than their files do.
const PLAIN = new Set(['-p', '--proof', '-c', '--prove-and-check', '--stats', '--all', '--unused', '--json', '--help', '-h', '--version']);

// Load what a command line needs: every part when it has any other argument,
// such as a URL, whose kind only its answer tells.
export async function provide(args) {
  const known = args.length && args.every((arg) => (arg.startsWith('-') ? PLAIN.has(arg) : !/^https?:/i.test(arg) && Object.hasOwn(NEEDS, extension(arg))));
  const names = known ? new Set(args.flatMap((arg) => (arg.startsWith('-') ? [] : NEEDS[extension(arg)]))) : Object.keys(PARTS);
  await Promise.all([...names].map(async (name) => { optional[name] = await PARTS[name](); }));
}
const extension = (name) => name.slice(name.lastIndexOf('.') + 1);

// The RDF logic profiles and the result formats of SPARQL queries, which the
// command line names whether or not a run uses them.
export const RDF_PROFILES = ['owl2rl', 'qudt', 'skos', 'shacl'];
export const RESULT_FORMATS = ['sparql-json', 'sparql-xml', 'csv', 'tsv'];
