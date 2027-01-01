// The eyemind command line.
import { COMPILED_LIMITS, run, unusedClauses } from './engine.js';
import { OUTPUT_FORMATS, RDF_PROFILES, defaultFormat, documentLoader, inputKind, isLog, loadInputs, loadMessageReasoner, rdfMessageFormat, scopeOf, writeConclusions, writeUpdateDataset } from './inputs.js';
import { optional } from './optional.js';
import { explainLsJson } from './ls-jsonld-explain.js';
import { whatMustChange } from './changes.js';
import { whyNot } from './why-not.js';
import { RdfMessageReader, writeRdfMessages } from './messages.js';
import { checkProof, checkReport, publicReport } from './proof.js';
import { isLsJsonProof, lsJsonToProof, proofToLsJson, reportToLsJson } from './ls-jsonld-proofs.js';
import { basicDecode, basicEncode, parseRdf, rdfFormat, writeRdf } from './rdf.js';
import { programText } from './specialize.js';
import { writeJsonLdRules } from './jsonld-rules.js';
import { decodeCborLd, encodeCborLd, isCborLd } from './cbor-ld.js';
import { readTerm } from './reader.js';
import { EyemindError } from './terms.js';
import { write } from './writer.js';
import { VERSION } from './version.js';
import { SyntaxErrorWithLocation } from './srl-tokenizer.js';

export const HELP = `Usage: eyemind [OPTION ...] [FILE-OR-URL ...]

  Read stdin by default. Multiple inputs form one program.
  Forward rules run to a fixpoint before backward goals are asked.

Input formats
  Logic Script (LS) files use JSON-LD with type Program.
  Files and URLs use the extension. URLs without one use the media type.

  .jsonld                 Logic Script or RDF
  .yamlld                 YAML-LD (multiple documents form a message log)
  .cborld, .cbor          CBOR-LD
  .ttl, .trig, .nt, .nq   Turtle, TriG, N-Triples, N-Quads
  .rdf, .jelly            RDF/XML, Jelly
  .ndjson                 NDJSON-LD message log
  .html                   Embedded JSON-LD and YAML-LD
  .n3, .srl               Notation3, SPARQL RL
  .rq, .ru                SPARQL query, SPARQL Update (writes TriG)
  .le, .pl, .dl, .md      Logical English, Prolog, Datalog, Logic Markdown

Proofs and checks
  -p, --proof             Print a proof of the conclusions
  -c, --prove-and-check   Generate and check a proof
      --check-proof FILE  Check a proof and print answers and verdict
                          Accepts text, JSON-LD and CBOR-LD proofs
                          Use - to read the proof from stdin
                          Check an LS presentation with Verify
      --json              Write the check report as JSON

Questions and explanations
      --goal GOAL         Ask a backward goal or specify the goal to check
      --why-not GOAL      Show where a goal fails or give its first answer
      --what-must-change GOAL
                          Find smallest fact changes that give an answer
      --add-fact FACT     Allow this addition to the stated facts
      --remove-fact FACT  Allow this removal from the stated facts
                          Supply up to 8 edits to replace automatic search
      --unused            List clauses that do not affect the conclusions
      --explain           Explain answers from .le, .md or .jsonld inputs
                          using the checked proof
      --qa                Write the questions of .md inputs with answers,
                          explanations and proof, for --check-proof
                          Use --to json-ld for Schema.org data
      --test-checks       Make mistakes in the rules of .md inputs and
                          list those that no check or expectation notices
      --review-le         Flag ambiguous English wording without reasoning
      --tabling           Table recursive backward calls in Logical English

Statistics and limits
      --stats             Print reasoning statistics to stderr
      --max-depth N       Limit backward recursion (default 1,000,000)
      --max-iterations N  Limit forward rounds per stratum
                          Default 1,000 (LS) or 100,000 (compiled inputs)
      --max-inferences N  Limit goals started
                          Default 1 million (LS) or 1 billion (compiled inputs)

Output and conversion
      --to FORMAT         Choose an output format from the list below
      --all               Include input data in RDF or N3 output
      --basic-encode      Convert RDF 1.2 Full to Basic (rdf:PropositionForm)
      --basic-decode      Restore RDF 1.2 triple terms from Basic
                          Both conversions default to trig
      --program           Print the compiled Logic Script program
                          Use --to ls-jsonld or cbor-ld to export clauses
                          Use --to rq for SPARQL RL as CONSTRUCT queries

RDF profiles
      --odrl              Validate and evaluate ODRL policies
      --owl2rl            Apply OWL 2 RL, RDFS and contradiction rules
      --qudt              Normalize QUDT quantities and CDT unit literals
      --skos              Apply positive SKOS Core entailments
      --shacl             Run SHACL rules and write a validation report

RDF input and message streams
      --base IRI          Resolve relative IRIs against IRI
      --load-document FILE
                          Supply local RDF for SPARQL Update LOAD or USING
      --stream-messages   Run the rules separately for each RDF message
      --shacl-in FILE     Specialize profile rules to input shapes when
                          streaming messages
      --shacl-out FILE    Restrict profile output to triples matching shapes

General
  -v, --version           Print the version
  -h, --help              Print this help

Output formats
  RDF                 turtle, trig, n-triples, n-quads, rdf-xml, json-ld,
                      yaml-ld, cbor-ld, jelly
  Other conclusions   eyemind, n3, le, pl, dl, md
  SELECT and ASK      sparql-json, sparql-xml (SELECT also takes csv, tsv)
  Proofs and reports  ls-jsonld, cbor-ld, and md for Logic Markdown

Default output
  Logic Script        json-ld
  LE, PL, DL, MD, N3  le, pl, dl, md, n3 respectively
  SELECT and ASK      sparql-json
  SPARQL Update       trig
  Graph results       turtle for SRL, RDF profiles, CONSTRUCT and DESCRIBE
  Other runs, --goal  eyemind

Exit codes
  0 success   1 error   2 invalid proof   65 contradiction
`;

// --program can write a Logic Script file or a rule set's CONSTRUCT queries.
const PROGRAM_FORMATS = ['ls-jsonld', 'rq'];
const LIMITS = { '--max-depth': 'maxDepth', '--max-iterations': 'maxIterations', '--max-inferences': 'maxInferences' };
const ALIASES = new Map([['-p', '--proof'], ['-c', '--prove-and-check'], ['-v', '--version'], ['-h', '--help']]);

const RDF_FORMATS = ['turtle', 'trig', 'n-triples', 'n-quads', 'jelly', 'yaml-ld'];

class UsageError extends Error {}

function readSource(path, io) {
  return path === '-' ? io.stdin() : io.readFile(path);
}

// The command line's options and inputs, or { help } or { version } when it
// asks for one of these first.
function parseArguments(argv) {
  const files = [];
  const options = {};
  const goals = [];
  let proofFile = null;
  let stats = false;
  let asJson = false;
  let diagnose = null;
  const edits = [];
  let unused = false;
  let explain = false;
  let qa = false;
  let testChecks = false;
  let reviewLe = false;
  let proveAndCheck = false;
  let format = null;
  let all = false;
  let basicTransform = null;
  let printProgram = false;
  let base = null;
  let streamMessages = false;
  let odrl = false;
  let tabling = false;
  const updateDocuments = [];
  const rdfLogic = {};
  const shapeFiles = { shaclIn: [], shaclOut: [] };
  const filePositions = new Set();
  for (let i = 0; i < argv.length; i++) {
    const arg = ALIASES.get(argv[i]) ?? argv[i];
    if (arg === '--help') return { help: true };
    if (arg === '--version') return { version: true };
    if (arg === '--proof') {
      options.proof = true;
    } else if (arg === '--prove-and-check') {
      proveAndCheck = true;
    } else if (arg === '--stats') {
      stats = true;
    } else if (arg === '--json') {
      asJson = true;
    } else if (arg === '--unused') {
      unused = true;
    } else if (arg === '--explain') {
      explain = true;
    } else if (arg === '--qa') {
      qa = true;
    } else if (arg === '--test-checks') {
      testChecks = true;
    } else if (arg === '--review-le') {
      reviewLe = true;
    } else if (arg === '--all') {
      all = true;
    } else if (arg === '--basic-encode' || arg === '--basic-decode') {
      if (basicTransform !== null && basicTransform !== arg) throw new UsageError('--basic-encode and --basic-decode are mutually exclusive');
      basicTransform = arg;
    } else if (arg === '--program') {
      printProgram = true;
    } else if (arg === '--odrl') {
      odrl = true;
    } else if (arg === '--tabling') {
      tabling = true;
    } else if (arg.startsWith('--') && RDF_PROFILES.includes(arg.slice(2))) {
      rdfLogic[arg.slice(2)] = true;
    } else if (arg === '--stream-messages') {
      streamMessages = true;
    } else if (arg === '--check-proof' || arg === '--goal' || arg === '--why-not' ||
               arg === '--what-must-change' || arg === '--add-fact' || arg === '--remove-fact' ||
               arg === '--to' || arg === '--base' || arg === '--load-document' || arg === '--shacl-in' || arg === '--shacl-out' || Object.hasOwn(LIMITS, arg)) {
      i++;
      if (i >= argv.length) throw new UsageError(`${arg} needs a value`);
      const value = argv[i];
      // An option in the value's place means the value was left out, as in
      // --check-proof --json proof.js; reading the option as a file
      // name would only fail later with a puzzling message.
      if (/^--./.test(value) || ALIASES.has(value)) {
        throw new UsageError(`${arg} needs a value right after it, not the option ${value}`);
      }
      if (arg === '--check-proof') {
        proofFile = value;
      } else if (arg === '--to') {
        if (!OUTPUT_FORMATS.includes(value) && !PROGRAM_FORMATS.includes(value)) {
          throw new UsageError(`--to takes one of ${OUTPUT_FORMATS.join(', ')}, or ls-jsonld or rq with --program, not ${value}`);
        }
        format = value;
      } else if (arg === '--base') {
        base = value;
      } else if (arg === '--load-document') {
        if (!rdfFormat(value) || isLog('', value)) throw new UsageError('--load-document takes an RDF document');
        updateDocuments.push(value);
      } else if (arg === '--add-fact' || arg === '--remove-fact') {
        edits.push({ remove: arg === '--remove-fact', value });
      } else if (arg === '--goal' || arg === '--why-not' || arg === '--what-must-change') {
        if (arg !== '--goal') diagnose = arg;
        goals.push(value);
      } else if (arg === '--shacl-in' || arg === '--shacl-out') {
        shapeFiles[arg === '--shacl-in' ? 'shaclIn' : 'shaclOut'].push(value);
      } else {
        const number = /^[0-9]+$/.test(value.trim()) ? Number(value.trim()) : 0;
        if (!Number.isSafeInteger(number) || number < 1) throw new UsageError(`${arg} needs a positive safe integer`);
        options[LIMITS[arg]] = number;
      }
    } else if (arg.startsWith('-') && arg !== '-') {
      throw new UsageError(`unknown option ${arg}`);
    } else {
      files.push(arg);
      filePositions.add(i);
    }
  }
  return {
    files, options, goals, proofFile, stats, asJson, diagnose, edits, unused, explain, qa, testChecks, reviewLe, proveAndCheck, format, all,
    printProgram, base, streamMessages, odrl, tabling, updateDocuments, rdfLogic, shapeFiles, filePositions, basicTransform,
  };
}

// Run each message of the RDF Message Logs among the inputs on its own: with
// an RDF logic profile by a reasoner specialized to each message's shape,
// otherwise by running the command line again on the message.
function runMessageStream(parsed, argv, shapes, io) {
  const stdout = (text) => io.stdout(text);
  const stderr = (text) => io.stderr(text);
  const { files, options, proofFile, stats, unused, proveAndCheck, format, printProgram, base, odrl, tabling, rdfLogic, filePositions } = parsed;
  // A page or query reads the working graph of a message in a run of its own.
  const reads = files.some((name) => ['md', 'sparql'].includes(inputKind(name)));
  if (reads && Object.values(shapes).some(Boolean)) throw new UsageError('--shacl-in and --shacl-out describe the RDF output of a profile; a Logic Markdown page or SPARQL query selects what it reads itself');
  const profiles = reads ? [] : RDF_PROFILES.filter((p) => rdfLogic[p]);
  if (odrl && profiles.length) throw new UsageError(`--odrl with ${profiles.map((p) => '--' + p).join(' ')} cannot be combined with --stream-messages`);
  if (proofFile !== null || options.proof || proveAndCheck || unused || (printProgram && !profiles.length)) {
    throw new UsageError('--stream-messages cannot be combined with --proof, --check-proof, --prove-and-check or --unused, ' +
      'nor with --program without an RDF logic profile; replay the whole log to prove its conclusions');
  }
  if (format === 'cbor-ld') throw new UsageError('--stream-messages needs an RDF Message Log output format; CBOR-LD writes individual documents');
  if (profiles.length && format !== null && !RDF_FORMATS.includes(format)) {
    throw new UsageError(`--stream-messages with ${profiles.map((p) => '--' + p).join(' ')} writes ${RDF_FORMATS.join(', ')}, not ${format}`);
  }
  const args = argv.filter((arg, i) => arg !== '--stream-messages' && !filePositions.has(i));
  let messageNumber = 0;
  // The logic profiles close the other inputs once and reason over each
  // message with rules specialized to its shape (rdf-logic.js).
  let reasoner = null;
  // Each warning is given once, for the background or the first message it is about.
  const warned = new Set();
  const warn = (quads) => {
    for (const warning of reasoner.warningsOf(quads)) {
      if (!warned.has(warning)) stderr(`eyemind: warning: ${warning}\n`);
      warned.add(warning);
    }
  };
  const infer = (inputs, message) => {
    if (!reasoner) {
      reasoner = loadMessageReasoner(inputs.map(([path, text]) => [text, path === '-' ? '<stdin>' : path]), io, { base, tabling, ...rdfLogic, ...shapes, limits: { ...COMPILED_LIMITS, ...options } });
      warn(reasoner.background);
    }
    warn(message.quads);
    const result = reasoner.infer(message.quads, { ...COMPILED_LIMITS, ...options });
    messageNumber++;
    if (printProgram) {
      if (result.sources) stdout(`// The rules specialized for message ${message.index} and those shaped like it, without their facts.\n${programText(result.sources)}`);
      else if (!result.specialized && messageNumber === 1) stdout(`// These rules are not specialized: ${reasoner.reason ?? 'a message has a shape they cannot be specialized to'}.\n`);
      return result.haltCode || 0;
    }
    if (result.haltCode !== null) {
      stderr(`eyemind: reasoning halted on 'false' in message ${message.index}\n`);
    } else {
      const prefixes = { ...reasoner.prefixes, ...message.prefixes };
      // A Jelly log per message, all of quads, so that they concatenate.
      stdout(format === 'jelly' ? writeRdfMessages([result.quads], { format, prefixes, physicalType: 'quads' })
        : writeRdf(result.quads, { format: format ?? 'turtle', prefixes, blankNodePrefix: `m${messageNumber}_` }));
    }
    if (stats) stderr(`${JSON.stringify({ message: message.index, specialized: result.specialized, dropped: result.dropped, conforms: result.conforms, ...result.stats })}\n`);
    return result.haltCode || 0;
  };
  const request = {
    files, base, loadDocument: documentLoader(io),
    scope: (name, index = files.indexOf(name)) => scopeOf(files.map((f) => ['', f]), name, index),
    run: (inputs, name, message) => profiles.length ? infer(inputs, message) : main([...args, ...inputs.map(([path]) => path), name], {
      ...io,
      // Each result is serialized separately; keep its blank labels
      // distinct without retaining nodes from previous messages.
      blankNodePrefix: `m${++messageNumber}_`,
      // Every rule language reads the message's own quads, with no envelope.
      messageInputs: new Map([[name === '-' ? '<stdin>' : name, { quads: message.quads, prefixes: message.prefixes, messages: [message] }]]),
      messageIndex: message.index,
      readFile: (path) => path === name ? '' : inputs.find(([p]) => p === path)?.[1] ?? io.readFile(path),
      stdin: () => name === '-' ? '' : io.stdin(),
    }),
  };
  if (io.streamMessages) return io.streamMessages(request, io);
  // Hosts such as the playground already hold their inputs as text.
  // Node supplies the incremental file/HTTP implementation instead.
  const sources = files.map((name, index) => ({ name, index, text: readSource(name, io) }));
  const logs = sources.filter(({ name, text }) => isLog(text, name));
  if (!logs.length) throw new UsageError('--stream-messages needs an RDF Message Log: VERSION "*-messages", an rdfm:MessageLog in RDF/XML, NDJSON-LD (.ndjson), Jelly messages, or several YAML-LD documents (.yamlld)');
  const inputs = sources.filter((source) => !logs.includes(source)).map(({ name, text }) => [name, text]);
  for (const { name, text, index } of logs) {
    let code = 0;
    const scope = request.scope(name, index);
    const reader = new RdfMessageReader({ format: rdfMessageFormat(name), base: base ?? io.fileIri?.(name), scope, loadDocument: request.loadDocument, onMessage: (message) => {
      code = request.run(inputs, name, message);
      return code === 0;
    } });
    reader.write(text);
    reader.finish();
    if (code) return code;
  }
  return 0;
}

// Run the command line; returns the exit code. io writes and reads: stdout,
// stderr, stdin and readFile, which may also read HTTP(S) URLs, and may check
// syntax (see node.js).
export function main(argv, io, { load = loadInputs } = {}) {
  const stdout = (text) => io.stdout(text);
  const stderr = (text) => io.stderr(text);
  try {
    const parsed = parseArguments(argv);
    if (parsed.help) {
      stdout(HELP);
      return 0;
    }
    if (parsed.version) {
      stdout(`eyemind v${VERSION}\n`);
      return 0;
    }
    const {
      files, options, goals, proofFile, stats, asJson, diagnose, edits, unused, explain, qa, testChecks, reviewLe, proveAndCheck, format, all,
      printProgram, base, streamMessages, odrl, tabling, updateDocuments, rdfLogic, shapeFiles, basicTransform,
    } = parsed;
    if (edits.length && diagnose !== '--what-must-change') {
      throw new UsageError('--add-fact and --remove-fact require --what-must-change');
    }
    if (diagnose && (goals.length !== 1 || options.proof || proofFile !== null || proveAndCheck || asJson || unused ||
        explain || printProgram || reviewLe || streamMessages || format !== null || all)) {
      throw new UsageError(`${diagnose} takes one goal and cannot be combined with --goal or another output mode`);
    }
    if (basicTransform) {
      if (proofFile !== null || Object.keys(options).length || proveAndCheck || asJson || unused || explain || qa || reviewLe || goals.length ||
          printProgram || stats || streamMessages || odrl || tabling || updateDocuments.length || Object.keys(rdfLogic).length ||
          shapeFiles.shaclIn.length || shapeFiles.shaclOut.length) {
        throw new UsageError(`${basicTransform} converts RDF datasets and cannot be combined with reasoning, proof or message stream options`);
      }
      const output = format ?? 'trig';
      if (![...RDF_FORMATS, 'rdf-xml', 'json-ld', 'cbor-ld'].includes(output)) throw new UsageError(`${basicTransform} needs an RDF output format`);
      if (!files.length) files.push('-');
      if (files.filter((file) => file === '-').length > 1) throw new UsageError('stdin can only be read once');
      const inputs = files.map((file) => [readSource(file, io), file === '-' ? '<stdin>' : file]);
      const quads = [], namedGraphs = [], prefixes = {};
      const loadDocument = documentLoader(io);
      inputs.forEach(([text, name], k) => {
        const from = rdfFormat(name) ?? (name === '<stdin>' ? (isCborLd(text) ? 'cbor-ld' : 'trig') : null);
        if (!from || isLog(text, name)) throw new UsageError(`${basicTransform} takes RDF datasets; ${name} is not an RDF dataset input`);
        const parsed = parseRdf(text, { format: from, base: base ?? io.fileIri?.(name), scope: scopeOf(inputs, name, k), loadDocument, preserveNamedGraphs: true });
        for (const quad of parsed.quads) quads.push(quad);
        for (const graph of parsed.namedGraphs) namedGraphs.push(graph);
        Object.assign(prefixes, parsed.prefixes);
      });
      const converted = basicTransform === '--basic-encode' ? basicEncode(quads) : basicDecode(quads);
      stdout(writeUpdateDataset({ quads: converted, namedGraphs, prefixes }, { format: output, blankNodePrefix: io.blankNodePrefix }));
      return 0;
    }
    if (asJson && proofFile === null && !proveAndCheck) throw new UsageError('--json requires --check-proof or --prove-and-check');
    if (proveAndCheck && (proofFile !== null || options.proof)) {
      throw new UsageError('--prove-and-check cannot be combined with --proof or --check-proof');
    }
    if (proofFile !== null && options.proof) throw new UsageError('--check-proof cannot be combined with --proof');
    if (unused && (proofFile !== null || options.proof || proveAndCheck)) {
      throw new UsageError('--unused cannot be combined with --proof, --check-proof or --prove-and-check');
    }
    if (explain && (proofFile !== null || options.proof || proveAndCheck || unused || goals.length || format !== null || streamMessages)) {
      throw new UsageError('--explain cannot be combined with --proof, --check-proof, --prove-and-check, --unused, --goal, --to or --stream-messages');
    }
    if (qa && (proofFile !== null || options.proof || proveAndCheck || unused || explain || testChecks || reviewLe || diagnose || printProgram || goals.length || ![null, 'md', 'json-ld'].includes(format) || all || streamMessages)) {
      throw new UsageError('--qa writes the questions, answers and proof of a Logic Markdown page with --to md or json-ld and cannot be combined with another output mode or --stream-messages');
    }
    if (testChecks && (proofFile !== null || options.proof || proveAndCheck || unused || explain || reviewLe || diagnose || printProgram || goals.length || format !== null || all || streamMessages)) {
      throw new UsageError('--test-checks runs a Logic Markdown page with mistakes in its rules and cannot be combined with another output mode or --stream-messages');
    }
    if (proofFile === '-' && (!files.length || files.includes('-'))) {
      throw new UsageError('stdin holds the proof; name the program as files');
    }
    const shaped = shapeFiles.shaclIn.length || shapeFiles.shaclOut.length;
    if (shaped && !RDF_PROFILES.some((p) => rdfLogic[p])) throw new UsageError('--shacl-in and --shacl-out need an RDF logic profile, such as --owl2rl');
    if (shapeFiles.shaclIn.length && !streamMessages) throw new UsageError('--shacl-in describes RDF Messages and needs --stream-messages');
    // The shapes are contracts for the run, not inputs of the program.
    const shapes = Object.fromEntries(Object.entries(shapeFiles).map(([option, names]) =>
      [option, names.length ? names.map((name) => [readSource(name, io), name]) : null]));
    if (format === 'ls-jsonld' && (!(printProgram || options.proof || proveAndCheck || proofFile !== null) || streamMessages)) {
      throw new UsageError('--to ls-jsonld writes a program, a proof or a check report as Logic Script; use it with --program, --proof, --prove-and-check or --check-proof');
    }
    if ((['ls-jsonld', 'cbor-ld'].includes(format) || (format === 'md' && (proofFile !== null || proveAndCheck))) && asJson) throw new UsageError(`--json and --to ${format} both choose the format of the check report; use one of them`);
    if (format === 'rq' && (!printProgram || streamMessages)) throw new UsageError('--to rq writes the rules of a .srl rule set as SPARQL CONSTRUCT queries; use it with --program');
    if (!files.length) files.push('-');
    if (files.filter((file) => file === '-').length > 1) throw new UsageError('stdin can only be read once');
    // A URL's kind can rest on the media type it is served as, so URL inputs
    // are read first; a stream of messages is read as it arrives instead.
    if (!streamMessages) for (const file of files) if (/^https?:\/\//i.test(file)) readSource(file, io);
    if (reviewLe) {
      if (!files.some((file) => inputKind(file) === 'le')) throw new UsageError('--review-le needs a Logical English (.le) input');
      if (options.proof || proofFile !== null || proveAndCheck || printProgram || unused || goals.length ||
          explain || format !== null || streamMessages || stats || all) {
        throw new UsageError('--review-le reviews the rules without running them and cannot be combined with reasoning or output options');
      }
    }
    const updating = files.some((file) => inputKind(file) === 'sparql-update');
    if (updating) {
      if (options.proof || proofFile !== null || proveAndCheck || printProgram || unused || goals.length || explain || stats || all) {
        throw new UsageError('SPARQL Update writes a dataset; proof, program inspection and reasoning statistics options apply to reasoning runs');
      }
      if (format && !['trig', 'n-quads'].includes(format)) throw new UsageError('SPARQL Update writes trig or n-quads');
    }
    if (updateDocuments.length && !updating) throw new UsageError('--load-document requires a .ru request');
    if (streamMessages) return runMessageStream(parsed, argv, shapes, io);
    let document = proofFile === null ? null : readSource(proofFile, io);
    // A LS in JSON-LD proof is read as the LS proof document it holds; one that cannot
    // be read fails its check, as a malformed LS proof does.
    let unreadable = null;
    const binaryProof = document !== null && (rdfFormat(proofFile) === 'cbor-ld' || isCborLd(document));
    const cborld = (value) => encodeCborLd(value, { loadDocument: documentLoader(io) });
    if (document !== null && (binaryProof || isLsJsonProof(document))) {
      try {
        document = lsJsonToProof(binaryProof ? decodeCborLd(document, { loadDocument: documentLoader(io), base: io.fileIri?.(proofFile) }) : document);
      } catch (error) {
        if (!(error instanceof EyemindError)) throw error;
        [document, unreadable] = ['', error.message];
      }
    }
    const report = (checked) => (format === 'cbor-ld' ? cborld(reportToLsJson(checked, loaded.prefixes)) : format === 'ls-jsonld' ? `${JSON.stringify(reportToLsJson(checked, loaded.prefixes), null, 2)}\n`
      : format === 'md' ? optional.mdProofs.reportToMd(loaded, checked)
      : asJson ? `${JSON.stringify(publicReport(checked), null, 2)}\n` : checkReport(checked));
    const sources = new Map(updateDocuments.map((file) => [io.fileIri?.(file), file]));
    const updateIO = sources.size ? { ...io, loadUpdateDocument(iri) {
      const file = sources.get(iri);
      if (!file) throw new EyemindError(`supply <${iri}> with --load-document`);
      return parseRdf(readSource(file, io), { format: rdfFormat(file), base: iri, scope: iri, preserveNamedGraphs: true });
    } } : io;
    const inputs = files.map((file) => [readSource(file, io), file === '-' ? '<stdin>' : file]);
    const loading = { base, messageInputs: io.messageInputs, odrl, tabling, reviewLe, ...rdfLogic, shaclOut: shapes.shaclOut, goals, whyNot: diagnose === '--why-not' ? goals[0] : null,
        srlContext: document !== null && (rdfLogic.shacl || files.some((file) => ['srl', 'sparql'].includes(inputKind(file)))) ? optional.srl.srlContextFromProof(document) : null };
    const loaded = load(inputs, updateIO, loading);
    if (reviewLe) {
      for (const { file, line, message } of loaded.warnings) stderr(`eyemind: warning: ${file}:${line}: ${message}\n`);
      return 0;
    }
    const proving = proofFile !== null || options.proof || proveAndCheck;
    if (format === 'md' && proving && (loaded.kind !== 'md' || goals.length)) {
      throw new UsageError('--to md writes the proof or check report of the questions of Logic Markdown (.md) inputs; leave it out for other inputs and for --goal');
    }
    // A Logic Markdown proof is read with the program it is about, whose lines it shows.
    // Questions and answers from --qa hold such a proof.
    const answersFile = document !== null && loaded.kind === 'md' && !loaded.request ? optional.mdQa.readQa(document) : null;
    if (answersFile || (document !== null && loaded.kind === 'md' && optional.mdProofs.isMdProof(document))) {
      try {
        document = answersFile ? optional.mdQa.qaToProof(loaded, answersFile) : optional.mdProofs.mdToProof(loaded, document);
      } catch (error) {
        if (!(error instanceof EyemindError)) throw error;
        [document, unreadable] = ['', error.message];
      }
    }
    if (testChecks && (loaded.kind !== 'md' || loaded.request)) {
      throw new UsageError('--test-checks tests the checks of Logic Markdown (.md) inputs with questions');
    }
    if (qa && (loaded.kind !== 'md' || loaded.request)) {
      throw new UsageError('--qa writes the questions and answers of Logic Markdown (.md) inputs with questions');
    }
    // An LS credential request writes a credential or a presentation, or with
    // --check-proof checks a presentation against a verifier's document.
    if (loaded.request) {
      if (options.proof || proveAndCheck || printProgram || unused || goals.length || explain || stats || all || (format !== null && !(format === 'md' && proofFile !== null))) {
        throw new UsageError('a selective disclosure request writes a JSON document, or checks a presentation with --check-proof; reasoning and output options do not apply');
      }
      if (proofFile !== null) {
        const checked = loaded.request.verify(document);
        stdout(format === 'md' ? optional.mdCredentials.checkReport(checked) : checked.text);
        return checked.valid ? 0 : 2;
      }
      stdout(loaded.request.output(options));
      return 0;
    }
    if (loaded.kind === 'sparql-update') {
      stdout(writeUpdateDataset(loaded.update(options), { format: format ?? defaultFormat(loaded.kind), blankNodePrefix: io.blankNodePrefix }));
      return 0;
    }
    const program = loaded.program;
    if (tabling && loaded.kind !== 'le') {
      throw new UsageError('--tabling tables the recursive rules of Logical English (.le) inputs; ' +
                           'a Logic Script program states tabled(Name, Arity)');
    }
    if (printProgram) {
      if (format === 'rq') {
        if (loaded.kind !== 'srl') throw new UsageError('--program --to rq translates a SPARQL RL rule set (.srl) to SPARQL CONSTRUCT queries');
        stdout(optional.srlConstruct.translateRuleSet(loaded.compiled.ruleSet, { source: files.find((file) => inputKind(file) === 'srl') }).join('\n'));
        return 0;
      }
      stdout(format === 'cbor-ld' ? cborld(writeJsonLdRules(program.sources)) : format === 'ls-jsonld' ? writeJsonLdRules(program.sources) : loaded.text);
      return 0;
    }
    // Compiled inputs have larger default bounds.
    if (loaded.kind !== 'rdf') for (const [name, value] of Object.entries(COMPILED_LIMITS)) options[name] ??= value;
    if (proofFile !== null) {
      const refused = (detail) => ({ valid: false, claims: 0, steps: 0, answers: [], halted: false, failures: [{ detail }], failureTerms: [null] });
      let checked = unreadable === null ? checkProof(program, document, { goals }) : refused(unreadable);
      const mistake = answersFile && checked.valid ? optional.mdQa.qaMistake(loaded, answersFile, document, inputs, options) : null;
      if (mistake) checked = refused(mistake);
      stdout(report(checked));
      // An invalid proof is a result, not an error: it has its own exit code.
      return checked.valid ? 0 : 2;
    }
    if (diagnose) {
      const result = diagnose === '--what-must-change'
        ? whatMustChange(program, goals[0], options, edits)
        : loaded.kind === 'md' ? optional.md.whyNotMd(loaded, options) : whyNot(program, goals[0], options);
      stdout(result.stdout);
      if (stats) stderr(`${JSON.stringify(result.stats)}\n`);
      return result.haltCode || 0;
    }
    if (testChecks) {
      const pages = [...inputs.keys()].filter((i) => inputKind(inputs[i][1]) === 'md');
      const result = optional.mdTestChecks.testChecks(loaded, inputs, pages, (texts) => load(texts.map((text, i) => [text, inputs[i][1]]), updateIO, loading), options);
      stdout(result.stdout);
      if (stats) stderr(`${JSON.stringify(result.stats)}\n`);
      return 0;
    }
    if (unused) {
      stdout(unusedClauses(program, { goals, ...options }));
      return 0;
    }
    // A failed check of a Logic Markdown page is part of its answers, and an error too.
    const finished = ({ haltCode, answers }) => {
      const failed = loaded.kind === 'md' && !haltCode && !goals.length ? optional.md.failedChecks(answers, loaded) : [];
      for (const message of failed) stderr(`eyemind: ${message}\n`);
      return haltCode || (failed.length ? 1 : 0);
    };
    if (explain) {
      if (!['le', 'md', 'ls-jsonld'].includes(loaded.kind)) throw new UsageError('--explain explains the answers of Logical English (.le) inputs, Logic Markdown (.md) inputs and Logic Script (.jsonld) inputs');
      // The explanations are read from the proof, which is checked first.
      const result = run(program, { ...options, proof: true });
      const describe = loaded.kind === 'ls-jsonld' ? explainLsJson : loaded.kind === 'md' ? optional.md.explainMd : optional.leExplain.explainLe;
      stdout(describe(loaded, result.proof, options));
      if (stats) stderr(`${JSON.stringify(result.stats)}\n`);
      return finished(result);
    }
    if (qa) {
      // Every proof is checked before run returns it.
      const result = run(program, { ...options, proof: true });
      if (result.haltCode !== null) stderr(`eyemind: --qa: ${optional.mdQa.contradictionOf(loaded, result.halt)}\n`);
      else stdout(optional.mdQa.writeQa(loaded, result.proof, inputs, { ...options, format: format ?? 'md' }));
      if (stats) stderr(`${JSON.stringify(result.stats)}\n`);
      return finished(result);
    }
    const result = run(program, { goals, ...options, proof: options.proof || proveAndCheck });
    if (proveAndCheck) {
      // Check the rendered certificate against the input, just as a saved
      // proof is checked; no second reasoning run supplies missing evidence.
      const checked = checkProof(program, result.proof, { goals });
      stdout(report(checked));
      if (stats) stderr(`${JSON.stringify(result.stats)}\n`);
      return checked.valid ? finished(result) : 2;
    }
    // A SHACL-SPARQL solution with ?failure true stops validation without a report.
    const failure = rdfLogic.shacl && result.haltCode !== null ? result.answers.find((a) => a.startsWith('sh_failure(')) : undefined;
    if (failure && !options.proof) {
      const [shape, focus] = readTerm(failure).args.map((t) => write(t));
      stderr(`eyemind: --shacl: validation failed: a SPARQL solution of the shape ${shape} binds ?failure to true for the focus node ${focus}\n`);
      return result.haltCode;
    }
    // Answers to goals are eyemind terms unless an output format is asked.
    const written = options.proof ? (format === 'cbor-ld' ? cborld(proofToLsJson(result.proof, loaded.prefixes)) : format === 'ls-jsonld' ? `${JSON.stringify(proofToLsJson(result.proof, loaded.prefixes), null, 2)}\n`
      : format === 'md' ? optional.mdProofs.proofToMd(loaded, result.proof) : result.proof) : writeConclusions(loaded, result, {
      format: format ?? (goals.length ? 'eyemind' : defaultFormat(loaded.kind)), all, blankNodePrefix: io.blankNodePrefix,
    });
    if (!options.proof && result.haltCode !== null && written === '') stderr("eyemind: reasoning halted on 'false'\n");
    // The answers of each streamed message say which message they are of.
    const outputFormat = format ?? defaultFormat(loaded.kind);
    if (io.messageIndex !== undefined && outputFormat === 'le' && !options.proof) {
      stdout(`${io.messageIndex > 1 ? '\n' : ''}% ${loaded.compiled?.dutch ? 'bericht' : 'message'} ${io.messageIndex}\n`);
    }
    if (io.messageIndex !== undefined && outputFormat === 'md') stdout(`${io.messageIndex > 1 ? '\n' : ''}# Message ${io.messageIndex}\n\n`);
    stdout(written ?? result.stdout);
    if (stats) stderr(`${JSON.stringify(result.stats)}\n`);
    return finished(result);
  } catch (error) {
    if (error instanceof UsageError || error instanceof EyemindError || (optional.srl && error instanceof optional.srl.SrlError) || error instanceof SyntaxErrorWithLocation) {
      const hint = error.message.endsWith('reasoning exceeded max_inferences') ? '. Use --max-inferences N to raise the limit.' : '';
      stderr(`eyemind: ${error.message}${hint}\n`);
      return 1;
    }
    if (error && (error.code === 'ENOENT' || error.code === 'EISDIR' || error.code === 'EACCES')) {
      stderr(`eyemind: ${error.message}\n`);
      return 1;
    }
    throw error;
  }
}
