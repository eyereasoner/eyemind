// The inputs of a run in other formats than Logic Script, and its output as
// RDF, N3, Logical English, Datalog, Logic Markdown or Prolog.
//
// A file's extension says what it holds:
//
//   .jsonld .yamlld .cborld  Logic Script (LS) programs, documents of type Program;
//                            also .cbor, or JSON-LD on standard input
//   .ttl .trig .nt .nq       RDF 1.2 data, RDF/XML (.rdf), JSON-LD (.jsonld),
//   .rdf .jsonld .ndjson     NDJSON-LD logs (.ndjson), Jelly (.jelly), YAML-LD
//   .jelly .html .yamlld     (.yamlld), CBOR-LD (.cborld, .cbor), and JSON-LD
//   .cborld .cbor            and YAML-LD scripts in HTML (.html):
//                            with a program, rdf(S, P, O, G) facts;
//                            with an N3 document, default triples and
//                            graph:content formulas for named graphs; with a
//                            rule set, its base graph
//   .json                    a credential, key pair or revocation list, beside an LS program that takes it
//   .n3                      Notation3, compiled to an LS program
//   .srl                     a SPARQL 1.2 RL rule set, compiled to one
//   .rq                      a SPARQL 1.2 query, compiled to one over the
//                            dataset of the RDF inputs
//   .ru                      a SPARQL Update request over the RDF inputs
//   .le                      Logical English in its declared language, compiled to LS
//   .dl                      Datalog, compiled to LS
//   .md                      Logic Markdown, compiled to LS, with RDF data for
//                            the relations of its Data section
//   .pl                      Prolog, compiled to LS
//
// The odrl option adds the snapshot profile's validation and evaluation LS
// to one Turtle input. Its vocabulary alone never enables the evaluator.
// Explicit owl2rl, qudt, skos and shacl profiles share one RDF working graph;
// with odrl as well, that graph's entailments about states feed the snapshot.
//
// The compiled program is ordinary LS: proofs, checking and --unused
// apply to it. SRL execution functions capture a context that a saved proof
// retains; compiling with that context reproduces the same program later.
import { EyemindError, Struct, identity, isGround } from './terms.js';
import { loadSources } from './lang.js';
import { readTerms } from './reader.js';
import { DEFAULT_GRAPH, extensionOf, parseRdf, rdfFactTerms, rdfFacts, rdfFormat, writeRdf } from './rdf.js';
import { isYamlMessageLog, yamlLdJson } from './yaml.js';
import { decodeCborLd, isCborLd } from './cbor-ld.js';
import { resultToN3, compileSources, loadCompiled, readN3Data } from './n3.js';
import { CREDENTIAL_STATEMENTS, compileJsonLdRules, graphTermWriter, programJson, lsJsonCatalogue, LS_JSONLD, LS_JSONLD_CONTEXT, LS_JSONLD_CONTEXT_URL, LS_JSONLD_GRAPH_TERMS, LS_JSONLD_RDF_CHECKS, logicalAnswer, orderedLsJsonDataset } from './jsonld-rules.js';
import { RDF_PROFILES, RESULT_FORMATS, optional } from './optional.js';
import { libraryText } from './srl-functions.js';
import { write } from './writer.js';
import { CHECKS, MESSAGE_NS, isRdfMessageLog, messagePayload, parseRdfMessages, replayMessages, separateNames } from './messages.js';
import { isJellyMessages } from './jelly.js';

export const OUTPUT_FORMATS = ['eyemind', 'turtle', 'trig', 'n-triples', 'n-quads', 'rdf-xml', 'json-ld', 'yaml-ld', 'cbor-ld', 'jelly', 'n3', 'le', 'pl', 'dl', 'md', ...RESULT_FORMATS];
export { RDF_PROFILES };

// A compact program has a Program type. An expanded program can be one
// node in the graph. The compiler validates where the Program is stated.
export function isProgramDocument(text) {
  if (!/^\s*[[{]/.test(text)) return false;
  const document = programJson(text);
  const hasType = (node, type) => [node?.['@type']].flat().includes(type);
  if (hasType(document, 'Program') || hasType(document, 'ls:Program') || hasType(document, `${LS_JSONLD}Program`)) return true;
  const graph = Array.isArray(document) ? document : document?.['@graph'];
  if (!Array.isArray(graph)) return false;
  if (graph.some((node) => hasType(node, 'Program') || hasType(node, 'ls:Program') || hasType(node, `${LS_JSONLD}Program`))) return true;
  return graph.length === 0 && [].concat(document?.['@context']).includes(LS_JSONLD_CONTEXT_URL);
}

// An input that is no program eyemind reads: a JavaScript file, or text
// that is not a JSON-LD document of type Program.
function notAProgram(name) {
  const where = name === '<stdin>' ? 'standard input' : name;
  return new EyemindError(/\.js$/i.test(name)
    ? `${where}: a Logic Script file uses JSON-LD with type Program, such as a .jsonld file; JavaScript programs are not read`
    : `${where}: not an input eyemind reads; a Logic Script file uses JSON-LD with type Program`);
}

// What a file holds, including a SPARQL Update request in a .ru file.
export function inputKind(name) {
  if (rdfFormat(name)) return 'rdf';
  return { n3: 'n3', srl: 'srl', rq: 'sparql', ru: 'sparql-update', le: 'le', pl: 'pl', dl: 'dl', md: 'md' }[extensionOf(name)] ?? null;
}

export function rdfMessageFormat(name) {
  return rdfFormat(name) ?? 'trig';
}

// Load inputs, given as [text, name] pairs, as one program. io may supply
// readFile, for the documents N3 and IMPORTS name, and fileIri(name), the
// base IRI of a file. Returns { kind, program, text, prefixes, compiled }:
// kind identifies the compiler; text is the program,
// and compiled what writing the conclusions needs. An Update request
// returns { kind, update }, whose update(limits) applies it to its dataset.
export function loadInputs(inputs, io = null, options = {}) {
  try {
    return load(inputs, io, options);
  } catch (error) {
    // The readers are recursive, so nesting beyond the host stack ends here.
    if (/Maximum call stack size exceeded|too much recursion/.test(error?.message)) {
      throw new EyemindError(`${inputs.map(([, name]) => name).join(', ')}: the input nests too deeply to read`);
    }
    // The N3 and SPARQL 1.2 RL readers report errors of their own kinds.
    if (error instanceof EyemindError || !(error instanceof Error) || error instanceof TypeError || error instanceof ReferenceError) throw error;
    throw new EyemindError(error.message);
  }
}

// The RDF inputs of the logic profiles as one graph, and the output contract
// a Logic Script input states, if any.
function profileGraph(inputs, kinds, rdf, baseOf, switches, io) {
  const contract = (k, name) => kinds[k] === 'ls-jsonld' && name !== '<stdin>';
  if (inputs.some(([, name], k) => kinds[k] !== 'rdf' && !contract(k, name) && name !== '<stdin>')) {
    throw new EyemindError(`${switches} takes RDF inputs, and a Logic Script output contract; standard input is Turtle`);
  }
  const contracts = inputs.filter(([, name], k) => contract(k, name));
  const wanted = contracts.length ? contracts.flatMap(([text, name]) => outputContract(text, name, io, baseOf(name))) : null;
  if (contracts.length && !wanted.length) throw new EyemindError(`${switches} needs a query of a triple pattern in its output contract`);
  const prefixes = {}, quads = [];
  inputs.forEach(([text, name], k) => {
    if (contract(k, name)) return;
    const parsed = name === '<stdin>' ? parseRdf(text, { format: 'turtle', base: baseOf(name), scope: scopeOf(inputs, name, k) }) : rdf(text, name, k);
    if (parsed.triples) throw new EyemindError(`${switches} takes RDF graphs, not RDF Message Logs; read a log one message at a time, with --stream-messages`);
    Object.assign(prefixes, parsed.prefixes);
    quads.push(...parsed.quads);
  });
  return { quads, prefixes, wanted };
}

// A JSON-LD query of a triple pattern compiles to a backward clause of
// result_rdf and a query that reports it. The pattern is the clause's head.
function outputContract(text, name, io, base) {
  const compiled = compileJsonLdRules(text, { filename: name, base, loadDocument: documentLoader(io) });
  const other = compiled.statements.find(({ kind }) => kind !== 'Query');
  if (other) throw new EyemindError(`${name}: an output contract states only queries of triple patterns, not statement ${other.index}`);
  const program = loadSources([compiled.stated ? [null, name, compiled.stated] : [compiled.render(false), name]], io);
  return program.clauses.flatMap((clause) => {
    if (clause.forward) return [];
    if (clause.head instanceof Struct && clause.head.name === 'result_rdf' && clause.head.args.length === 4) return [new Struct('rdf', clause.head.args)];
    throw new EyemindError(`${name}: an output contract states only queries of triple patterns${clause.line ? `, not statement ${clause.line}` : ''}`);
  });
}

// Whether an input is an RDF Message Log: NDJSON-LD always, Jelly when its
// stream type is MESSAGES, the other formats when their text says so.
export function isLog(text, name) {
  const format = rdfMessageFormat(name);
  if (format === 'ndjson-ld') return true;
  // A YAML-LD stream of several documents, one message each.
  if (format === 'yaml-ld') return isYamlMessageLog(text);
  if (format === 'jelly') return isJellyMessages(text);
  if (format === 'cbor-ld') return false;
  return isRdfMessageLog(text);
}

// The remote contexts of a JSON-LD input: the published Logic Script
// context is supplied without retrieving it, as for a rule document; a file:
// IRI is read as a file, an HTTP(S) one as the documents of N3 are.
// SERVICE queries an endpoint where the host can (node.js), and is not
// supported otherwise.
const endpointOf = (io) => (io?.queryEndpoint ? (endpoint, query) => io.queryEndpoint(endpoint, query) : null);

export function documentLoader(io) {
  const activeCborContexts = new Set();
  // A context in YAML-LD is the JSON-LD document its YAML represents.
  const loaded = (document, url) => {
    const format = rdfFormat(url);
    if (format === 'yaml-ld') document = JSON.parse(yamlLdJson(document));
    if (format === 'cbor-ld') {
      if (activeCborContexts.has(url) || activeCborContexts.size >= 32) throw new EyemindError(`recursive CBOR-LD context ${url}`);
      activeCborContexts.add(url);
      try { document = decodeCborLd(document, { loadDocument, base: url }); } finally { activeCborContexts.delete(url); }
    }
    return { document, documentUrl: url };
  };
  const loadDocument = (url) => {
    if (url === LS_JSONLD_CONTEXT_URL) return { document: LS_JSONLD_CONTEXT, documentUrl: url };
    if (url.startsWith('file:') && io?.readFile) return loaded(io.readFile(decodeURIComponent(new URL(url).pathname)), url);
    if (/^https?:/.test(url) && io?.readDocument) return loaded(io.readDocument(url), url);
    throw new EyemindError(`cannot read the context ${url}`);
  };
  return loadDocument;
}

// The reasoner the logic profiles run each RDF Message with, given the
// background inputs as [text, name] pairs (rdf-logic.js).
export function loadMessageReasoner(inputs, io = null, options = {}) {
  return loadInputs(inputs, io, { ...options, messages: true });
}

function load(inputs, io, { base = null, messageInputs = null, srlContext = null, odrl = false, owl2rl = false, qudt = false, skos = false, shacl = false, messages = false, shaclIn = null, shaclOut = null, limits = {}, tabling = false, reviewLe = false, goals = [], whyNot = null }) {
  const oldDutchInput = inputs.find(([, name]) => /\.ln$/i.test(name));
  if (oldDutchInput) {
    throw new EyemindError(`${oldDutchInput[1]}: rename the file to .le and start it with "de doeltaal is: prolog."`);
  }
  const options = { owl2rl, qudt, skos, shacl }, profiles = RDF_PROFILES.filter((p) => options[p]);
  const switches = profiles.map((p) => '--' + p).join(' ');
  const warnOwl = (quads) => { if (owl2rl) for (const warning of optional.owl2rl.owl2rlWarnings(quads)) io?.stderr?.(`eyemind: warning: ${warning}\n`); };
  const baseOf = (name) => base ?? io?.fileIri?.(name) ?? null;
  const loadDocument = documentLoader(io);
  // Read alternate serializations of a Logic Script program as JSON-LD.
  const ldPrograms = new Set();
  const cborData = new Map();
  inputs = inputs.map(([text, name], k) => {
    const format = rdfFormat(name) ?? (name === '<stdin>' && isCborLd(text) ? 'cbor-ld' : null);
    if (!['yaml-ld', 'cbor-ld'].includes(format) || messageInputs?.has(name) || format === 'yaml-ld' && isYamlMessageLog(text)) return [text, name];
    let json;
    try {
      json = format === 'yaml-ld' ? yamlLdJson(text) : JSON.stringify(decodeCborLd(text, { base: baseOf(name), loadDocument }));
    } catch (error) {
      throw new EyemindError(`${name}: ${error.message}`);
    }
    if (!isProgramDocument(json)) {
      if (format === 'cbor-ld') cborData.set(k, json);
      return [text, name];
    }
    ldPrograms.add(k);
    return [json, name];
  });
  const kinds = inputs.map(([text, name], k) => messageInputs?.has(name) ||
    (inputKind(name) === 'n3' && isRdfMessageLog(text)) ? 'rdf'
    : (rdfFormat(name) === 'json-ld' || name === '<stdin>' || ldPrograms.has(k)) && isProgramDocument(text) ? 'ls-jsonld' : cborData.has(k) ? 'rdf' : inputKind(name));
  // Keep credentials and keys out of the RDF dataset.
  if ((kinds.includes('ls-jsonld') || kinds.includes('md')) && !profiles.length && !odrl) {
    inputs.forEach(([, name], k) => {
      if (kinds[k] === null && /\.json$/i.test(name)) kinds[k] = 'credential';
    });
  }
  const unsupported = kinds.findIndex((kind, k) => kind === null && !((odrl || profiles.length) && inputs[k][1] === '<stdin>'));
  if (unsupported !== -1) throw notAProgram(inputs[unsupported][1]);
  // The data beside a replayed log keep away from its names, in any order.
  let replayed = false;
  const beside = [], keepApart = (data) => {
    if (replayed) separateNames(data);
    else beside.push(data);
  };
  const replay = () => {
    replayed = true;
    beside.splice(0).forEach(separateNames);
  };
  const rdf = (text, name, k, preserveNamedGraphs = false) => {
    if (messageInputs?.has(name)) return messageInputs.get(name);
    const parsed = cborData.has(k) ? parseRdf(cborData.get(k), {
      format: 'json-ld', base: baseOf(name), scope: scopeOf(inputs, name, k), loadDocument, preserveNamedGraphs,
    }) :
      (isLog(text, name) ? parseRdfMessages : parseRdf)(text, {
        format: rdfFormat(name) ?? 'trig', base: baseOf(name), scope: scopeOf(inputs, name, k), loadDocument, preserveNamedGraphs,
      });
    // Only a replayed log has triples.
    if (parsed.triples) replay();
    else keepApart({ name, quads: parsed.quads });
    return parsed;
  };
  // An RDF input as a dataset: a streamed message is its own quads, and a
  // whole RDF Message Log replays in the default graph, as its envelopes and
  // the triple terms of each payload, in every rule language; Notation3
  // reads the same replay as triples.
  const dataset = (text, name, k, preserveNamedGraphs = false) => {
    const parsed = rdf(text, name, k, preserveNamedGraphs);
    if (messageInputs?.has(name)) return { ...parsed, namedGraphs: [] };
    if (!parsed.triples) return parsed;
    return { ...replayMessages(parsed.messages, { scope: scopeOf(inputs, name, k), dataset: true }), messages: parsed.messages };
  };
  // The quads of the data inputs; ODRL decides one snapshot of one graph, so
  // it reads a log only one message at a time.
  // In LE, N3 companion files supply statements in the default graph.
  const graphs = (notation3Data = false, refusal = null) => {
    const quads = [], prefixes = {};
    inputs.forEach(([text, name], k) => {
      if (notation3Data && kinds[k] === 'n3') {
        const triples = readN3Data(text, { base: baseOf(name) ?? '', source: name, scope: scopeOf(inputs, name, k) });
        const given = triples.map(([s, p, o]) => [s, p, o, DEFAULT_GRAPH]);
        keepApart({ name, quads: given });
        for (const quad of given) quads.push(quad);
        return;
      }
      if (kinds[k] !== 'rdf') return;
      const parsed = dataset(text, name, k);
      if (refusal && parsed.messages && !messageInputs?.has(name)) throw new EyemindError(refusal);
      Object.assign(prefixes, parsed.prefixes);
      for (const quad of parsed.quads) quads.push(quad);
    });
    return { quads, prefixes };
  };
  if (kinds.includes('md')) {
    const documents = inputs.filter((_, k) => kinds[k] === 'credential'), written = inputs.filter((_, k) => kinds[k] === 'md');
    if (optional.md.hasRole(written)) {
      const read = optional.md.readPages(written);
      if (read.roles.size) {
        if (kinds.some((kind) => kind !== 'md' && kind !== 'credential') || goals.length || shaclIn || shaclOut || odrl || profiles.length) {
          throw new EyemindError('a Logic Markdown page that signs, presents or checks facts takes .md files and JSON documents, without RDF data, RDF profiles and --goal');
        }
        return optional.mdCredentials.credentialPages(read, documents);
      }
    }
    if (documents.length) throw new EyemindError(`${documents[0][1]}: a JSON document of a credential goes with a page that has ## Credential, ## Presentation or ## Verification`);
    if (kinds.some((kind) => kind !== 'md' && kind !== 'rdf') || shaclIn || shaclOut) {
      throw new EyemindError('a Logic Markdown run takes .md files, and RDF data for the relations under ## Data, without other input formats, --shacl-in or --shacl-out');
    }
    if (goals.length && whyNot === null) throw new EyemindError('Logic Markdown uses ## Questions and ## Expectations, which --goal would replace');
    const pages = inputs.filter((_, k) => kinds[k] === 'md');
    const read = inputs.flatMap(([text, name], k) => (kinds[k] === 'rdf' ? [{ name, k, ...dataset(text, name, k) }] : []));
    // A page that names the message vocabulary reads what a message says as
    // quoted statements, also when messages are streamed one at a time. So does
    // one with a relation that has a place for the message.
    const logs = read.some(({ messages: log }) => log), selected = logs ? optional.md.selectedIris(pages) : new Set();
    const quotes = [...selected].some((iri) => iri.startsWith(MESSAGE_NS)) || (logs && optional.md.hasMessagePlaces(pages));
    if (quotes && messageInputs) replay();
    const data = read.map(({ name, k, quads, messages: log }) => (messageInputs?.has(name) && quotes
      ? { name, quads: replayMessages(log, { scope: scopeOf(inputs, name, k), dataset: true }).quads, log: true }
      : { name, quads, log: log !== undefined && !messageInputs?.has(name) }));
    // Its messages are checked when it asks for that, with the keys of the
    // inputs that are no message.
    if (Object.values(CHECKS).some((iri) => selected.has(iri))) {
      data.push(...optional.dataIntegrity.checkMessages(read, selected, ({ name, k }, index) => messagePayload(scopeOf(inputs, name, k), index),
        (text) => io?.stderr?.(`eyemind: warning: ${text}\n`)));
    }
    if (!odrl && !profiles.length) return optional.md.compileMd(pages, data, null, whyNot);
    // The page reads the working graph of the profiles and their reports.
    const names = [...(odrl ? ['--odrl'] : []), ...profiles.map((p) => '--' + p)].join(' ');
    if (!data.length) throw new EyemindError(`${names} reasons over RDF data; give an RDF input beside the Logic Markdown page`);
    if (odrl && data.some(({ log }) => log)) throw new EyemindError('--odrl reads an RDF Message Log one message at a time, with --stream-messages, as statements and not as quoted ones');
    const graph = { quads: data.flatMap(({ quads }) => quads), prefixes: {} }, source = data.map(({ name }) => name).join(', ');
    if (odrl) optional.odrl.checkOdrlInput(graph.quads);
    warnOwl(graph.quads);
    const logic = profiles.length ? optional.rdfLogic.compileRdfLogic(graph, { profiles, source, context: srlContext, odrl, stream: !odrl })
      : optional.odrl.compileOdrl(graph, { source });
    const triples = profiles.length ? [{ name: 'rdf', arity: 4 }, { name: 'ent_report', arity: 4 }] : [{ name: 'odrl_input', arity: 3 }];
    if (odrl) triples.push({ name: 'rdf', arity: 3 });
    return optional.md.compileMd(pages, data, { program: logic.program, text: logic.text, triples, switches: names }, whyNot);
  }
  if (kinds.includes('dl')) {
    if (kinds.some((kind) => kind !== 'dl') || odrl || profiles.length || messages || shaclIn || shaclOut) {
      throw new EyemindError('Datalog takes only .dl files, without RDF profiles or message streaming');
    }
    return optional.dl.compileDl(inputs);
  }
  if (kinds.includes('sparql-update')) {
    const index = kinds.indexOf('sparql-update');
    if (kinds.some((kind, k) => k !== index && kind !== 'rdf') || odrl || profiles.length || messages || shaclIn || shaclOut) {
      throw new EyemindError('SPARQL Update takes one .ru request and RDF data, without RDF logic profiles or message streaming');
    }
    const [text, name] = inputs[index];
    const data = inputs.flatMap(([t, n], k) => {
      if (k === index) return [];
      return [dataset(t, n, k, true)];
    });
    const quads = data.flatMap((parsed) => parsed.quads);
    const namedGraphs = data.flatMap((parsed) => parsed.namedGraphs);
    const prefixes = Object.assign({}, ...data.map((parsed) => parsed.prefixes));
    return { kind: 'sparql-update', update: (limits) => {
      const result = optional.sparqlUpdate.sparqlUpdate(text, { base: baseOf(name), filename: name, quads, namedGraphs,
        load: io?.loadUpdateDocument?.bind(io), limits });
      return { ...result, prefixes: { ...prefixes, ...result.prefixes } };
    } };
  }
  // These rule sets are added only when requested, never from vocabulary.
  if (kinds.includes('le')) {
    if (kinds.some((kind) => kind !== 'le' && kind !== 'rdf' && kind !== 'n3') || odrl || profiles.length) {
      throw new EyemindError('a Logical English run takes .le files, and RDF or Notation3 data for its RDF properties, without RDF logic switches or other input formats');
    }
    const le = inputs.filter((_, k) => kinds[k] === 'le');
    const model = inputs.length > 1 && le.find(([text]) => optional.leModel.isLeModel(text));
    if (model) throw new EyemindError(`${model[1]}: a Logical English model is a standalone .le document`);
    const data = graphs(true);
    const source = inputs.filter((_, k) => kinds[k] !== 'le').map(([, name]) => name).join(', ');
    return optional.le.compileLe(le, io, { data: data.quads, source, tabling, reviewLe });
  }
  if (kinds.includes('pl')) {
    if (kinds.some((kind) => kind !== 'pl' && kind !== 'rdf') || odrl || profiles.length) {
      throw new EyemindError('a Prolog run takes .pl files, and RDF data for its rdf/4 facts, without RDF logic switches or other input formats');
    }
    const data = graphs();
    const source = inputs.filter((_, k) => kinds[k] === 'rdf').map(([, name]) => name).join(', ');
    return optional.pl.compilePl(inputs.filter((_, k) => kinds[k] === 'pl'), io, { data: data.quads, source });
  }
  // With an RDF profile a Logic Script file is an output contract, and --odrl
  // reads RDF snapshots only.
  if (kinds.includes('ls-jsonld') && !profiles.length && !odrl) {
    if (kinds.some((kind) => kind !== 'ls-jsonld' && kind !== 'rdf' && kind !== 'credential')) {
      throw new EyemindError('a Logic Script file cannot be combined with a different rule language in one run');
    }
    const files = [];
    for (const [k, [text, name]] of inputs.entries()) {
      if (kinds[k] !== 'ls-jsonld') continue;
      const compiled = compileJsonLdRules(text, { filename: name, base: baseOf(name), scope: scopeOf(inputs, name, k), loadDocument, patterns: files.at(-1)?.patterns ?? 0 });
      files.push(Object.assign(compiled, { name }));
    }
    const compiled = files.find((file) => file.request);
    const credentials = inputs.filter((_, k) => kinds[k] === 'credential');
    if (compiled) {
      if (files.length !== 1 || kinds.includes('rdf') || tabling) {
        throw new EyemindError('use one LS program with optional JSON documents and no tabling for signed facts');
      }
      const { name, stated, statements, library } = compiled;
      if (library.size || statements.some(({ kind }) => !['Fact', 'BackwardRule', ...CREDENTIAL_STATEMENTS].includes(kind))) {
        throw new EyemindError(`${name}: use Fact and BackwardRule with one GenerateKey, Issue, Present, Verify or Revoke statement`);
      }
      const program = loadSources([[null, name, stated]], io);
      return { kind: 'ls-jsonld', program, compiled, request: optional.credentials.credentialRequest(program, compiled.request, credentials, name) };
    }
    if (credentials.length) throw notAProgram(credentials[0][1]);
    const data = graphs();
    const ordered = orderedLsJsonDataset(data.quads);
    const sources = [[null, '<RDF data>', [rdfFactTerms(ordered)], () => rdfFacts(ordered)]];
    const library = new Set(files.flatMap((file) => [...file.library]));
    const generalized = files.some((file) => file.generalized);
    if (library.size) {
      for (const file of files) {
        if (file.named.size) throw new EyemindError(`${file.name}: uses reserved predicate name ${file.named.values().next().value} beside an RDF function`);
      }
    }
    const catalogue = lsJsonCatalogue(files);
    const origins = new Map();
    let ordinal = ordered.length;
    for (const file of files) {
      // A program read directly states its terms; its text is written only
      // when it is shown.
      if (file.stated) sources.push([null, file.name, file.stated, () => file.render(generalized)]);
      else sources.push([file.render(generalized), file.name]);
      for (const info of file.origins) origins.set(++ordinal, { ...info, file: file.name });
    }
    if (catalogue) sources.push([catalogue, '<JSON-LD source catalogue>']);
    if (files.some((file) => file.rdfChecks)) sources.push([LS_JSONLD_RDF_CHECKS, '<JSON-LD RDF positions>']);
    if (files.some((file) => file.graphTerms)) sources.push([LS_JSONLD_GRAPH_TERMS, '<JSON-LD graph terms>']);
    if (library.size) sources.push([`${libraryText(library)}\n`, '<JSON-LD RDF functions>']);
    if (files.some((file) => file.rdfQueries)) sources.push(["query(result_rdf(S, P, O, G))\n", '<JSON-LD queries>']);
    if (files.some((file) => file.termQueries)) sources.push(["query(ls_result(T))\n", '<JSON-LD queries>']);
    let text = null;
    const program = loadSources(sources, io);
    // A clause's line is the number of the statement that states it. A file
    // read through RDF runs as text, whose lines are its clauses. FactsFrom
    // states as many facts as its document has, so clauses after one keep theirs.
    if (files.some((file) => !file.stated) && !files.some((file) => file.statements.some(({ kind }) => kind === 'FactsFrom'))) {
      for (const clause of program.clauses) {
        let root = clause;
        while (root.parentId !== null) root = program.clauses[root.parentId - 1];
        const info = origins.get(root.id);
        if (info) clause.line = info.index;
      }
    }
    return {
      kind: 'ls-jsonld', program, prefixes: data.prefixes, compiled: { facts: files.flatMap((file) => file.facts), origins },
      get text() { return text ??= sources.map(([written, , , render]) => written ?? render()).join('\n'); },
    };
  }
  if (kinds.includes('sparql')) {
    if (kinds.filter((k) => k === 'sparql').length > 1 || kinds.some((k) => k !== 'sparql' && k !== 'rdf')) {
      throw new EyemindError('a SPARQL query run takes one .rq query, and RDF data for its dataset');
    }
    if (odrl) throw new EyemindError('--odrl cannot be combined with a SPARQL query');
    const [text, name] = inputs[kinds.indexOf('sparql')];
    const prefixes = {};
    const data = inputs.flatMap(([t, n], k) => {
      if (kinds[k] !== 'rdf') return [];
      const parsed = dataset(t, n, k);
      Object.assign(prefixes, parsed.prefixes);
      return parsed.quads;
    });
    if (profiles.length) {
      // The query reads the working graph of the profiles, entailments
      // included, with the function library stated once.
      const compiled = optional.sparql.compileSparql(text, { base: baseOf(name), filename: name, context: srlContext, facts: false, service: endpointOf(io) });
      if (compiled.query.dataset.length) throw new EyemindError(`FROM and FROM NAMED name the dataset of a query; ${switches} reason over the RDF inputs`);
      warnOwl(data);
      const logic = optional.rdfLogic.compileRdfLogic({ quads: data, prefixes }, { profiles, source: inputs.map(([, n]) => n).join(', '), context: compiled.context ?? srlContext, stream: true, library: compiled.library });
      const rules = logic.text.includes('implied_by(srl_execution(') ? compiled.rules.split('\n').filter((line) => !line.startsWith('implied_by(srl_execution(')).join('\n') : compiled.rules;
      const program = `${logic.text}\n// The SPARQL query ${name}.\n${rules}\n`;
      return { kind: 'sparql', program: loadSources([[program, name]], io), text: program, prefixes: { ...logic.prefixes, ...compiled.prefixes }, compiled };
    }
    // FROM and FROM NAMED read a file: IRI as a file, an HTTP(S) one as the
    // documents of N3 are.
    const load = (iri) => {
      const path = /^https?:/.test(iri) ? new URL(iri).pathname : iri;
      const read = iri.startsWith('file:') && io?.readFile ? io.readFile(decodeURIComponent(new URL(iri).pathname))
        : /^https?:/.test(iri) && io?.readDocument ? io.readDocument(iri) : null;
      if (read === null) throw new EyemindError(`FROM <${iri}>: no input is a graph of that name, and the document cannot be read`);
      return parseRdf(read, { format: rdfFormat(path) ?? 'turtle', base: iri, scope: iri, loadDocument }).quads;
    };
    const compiled = optional.sparql.loadSparql(text, { base: baseOf(name), filename: name, data, load, service: endpointOf(io), context: srlContext });
    for (const warning of compiled.warnings) io?.stderr?.(`eyemind: warning: ${warning}\n`);
    return { kind: 'sparql', program: compiled.nativeProgram, get text() { return compiled.program; }, prefixes: compiled.prefixes, compiled };
  }
  if (profiles.length && odrl) {
    if (inputs.length !== 1) throw new EyemindError(`--odrl with ${switches} takes one Turtle snapshot containing policies, requests and SOTW`);
    if (shaclIn || shaclOut) throw new EyemindError('--odrl cannot be combined with --shacl-in or --shacl-out');
  }
  if (profiles.length) {
    const graph = profileGraph(inputs, kinds, rdf, baseOf, switches, io);
    if (odrl) optional.odrl.checkOdrlInput(graph.quads);
    const source = inputs.map(([, n]) => n).join(', ');
    // SHACL shapes as contracts: what messages hold, and what is wanted.
    const shapes = ([text, name]) => parseRdf(text, { format: rdfFormat(name) ?? 'turtle', base: baseOf(name), loadDocument }).quads;
    if (shaclOut) graph.wanted = [...graph.wanted ?? [], ...shaclOut.flatMap((input) => optional.rdfLogic.shaclOut(shapes(input), input[1]))];
    graph.planned = Boolean(shaclIn || shaclOut);
    if (shaclIn) {
      const read = shaclIn.map((input) => optional.rdfLogic.shaclIn(shapes(input), input[1]));
      const closed = read.every((r) => r.allowed);
      graph.expected = { patterns: read.flatMap((r) => r.patterns), allowed: closed ? new Set(read.flatMap((r) => [...r.allowed])) : null };
    }
    // The command line warns about the background and each message in turn.
    if (messages) return Object.assign(optional.rdfLogic.messageReasoner(graph, { profiles, source, limits }), { warningsOf: owl2rl ? optional.owl2rl.owl2rlWarnings : () => [], background: graph.quads });
    warnOwl(graph.quads);
    return optional.rdfLogic.compileRdfLogic(graph, { profiles, source, context: srlContext, odrl });
  }
  if (odrl) {
    // One snapshot of policies, requests and SOTW: the union of the RDF
    // inputs, and with --stream-messages each message joins the others in
    // turn. Standard input is Turtle.
    if (!inputs.length) throw new EyemindError('--odrl takes a Turtle snapshot containing policies, requests and SOTW');
    inputs.forEach(([, name], k) => { if (name === '<stdin>') kinds[k] = 'rdf'; });
    const other = kinds.findIndex((kind) => kind !== 'rdf');
    if (other >= 0) throw new EyemindError(`--odrl takes RDF snapshots containing policies, requests and SOTW, not rules or queries such as ${inputs[other][1]}`);
    // TriG, the default, reads Turtle too.
    const snapshot = graphs(false, '--odrl reads an RDF Message Log one message at a time, with --stream-messages');
    return optional.odrl.compileOdrl(snapshot, { source: inputs.map(([, name]) => name).join(', ') });
  }
  if (kinds.includes('srl')) {
    const others = kinds.filter((k) => k !== 'srl' && k !== 'rdf');
    if (kinds.filter((k) => k === 'srl').length > 1 || others.length) {
      throw new EyemindError('a SPARQL 1.2 RL run takes one .srl rule set, and RDF data for its base graph');
    }
    const [text, name] = inputs[kinds.indexOf('srl')];
    const data = inputs.flatMap(([t, n], k) => {
      if (kinds[k] !== 'rdf') return [];
      return dataset(t, n, k).quads;
    });
    const compiled = optional.srl.compileSrl(text, { base: baseOf(name), filename: name, resolve: importResolver(io), data, context: srlContext });
    for (const warning of compiled.warnings) io?.stderr?.(`eyemind: warning: ${warning}\n`);
    return { kind: 'srl', program: compiled.nativeProgram ?? loadSources([[compiled.program, name]], io),
      get text() { return compiled.program; }, prefixes: compiled.prefixes, compiled };
  }
  if (kinds.includes('n3')) {
    const sources = inputs.map(([t, n], k) => (kinds[k] === 'rdf' ? rdf(t, n, k) : [t, n]));
    const compiled = compileSources(sources, { base: base ?? '', baseOf: (n) => baseOf(n) ?? '', readFile: io?.readFile ?? null, readDocument: io?.readDocument ?? null,
      source: inputs.map(([, n]) => n).join(', '), native: true, goals });
    return { kind: 'n3', program: loadCompiled(compiled, (program) => loadSources([[program, inputs[kinds.indexOf('n3')][1]]], io)),
      get text() { return compiled.program; }, prefixes: compiled.doc.prefixes, compiled };
  }
  // RDF data alone runs as rdf/4 facts, stated as terms, and written as text
  // only when asked for; a replayed log as the dataset the other rule
  // languages read.
  const prefixes = {};
  const sources = inputs.map(([t, n], k) => {
    const parsed = dataset(t, n, k);
    Object.assign(prefixes, parsed.prefixes);
    return [parsed.quads, n];
  });
  const program = loadSources(sources.map(([quads, n]) => [null, n, [rdfFactTerms(quads)]]), io);
  return { kind: 'rdf', program, prefixes, compiled: null,
    get text() { return sources.map(([quads]) => rdfFacts(quads)).join('\n'); } };
}

// A blank-node scope per data file: its name, numbered when names repeat.
export function scopeOf(inputs, name, k) {
  const base = String(name).replace(/^.*[\\/]/, '');
  const same = inputs.filter(([, n]) => String(n).replace(/^.*[\\/]/, '') === base);
  return same.length > 1 ? `${base}#${inputs.slice(0, k).filter(([, n]) => String(n).replace(/^.*[\\/]/, '') === base).length + 1}` : base;
}

// IMPORTS of local files, read by the host.
function importResolver(io) {
  if (!io?.readFile) return null;
  return (target) => {
    if (!target.startsWith('file:')) return null;
    try {
      return io.readFile(decodeURIComponent(new URL(target).pathname));
    } catch {
      return null;
    }
  };
}

// Default output: native answers for LE, Prolog, Datalog, Logic Markdown and N3, Turtle for SRL and the RDF logic
// extensions, JSON-LD for LS_JSONLD, a SPARQL query's own, TriG for Update, and eyemind's own text for LS.
// A SPARQL query's own: SPARQL JSON results, or Turtle for CONSTRUCT and DESCRIBE.
export const defaultFormat = (kind) => RDF_PROFILES.includes(kind) ? 'turtle' : ({ le: 'le', pl: 'pl', dl: 'dl', md: 'md', n3: 'n3', srl: 'turtle', 'ls-jsonld': 'json-ld', odrl: 'turtle', sparql: 'sparql', 'sparql-update': 'trig' })[kind] ?? 'eyemind';

export function writeUpdateDataset({ quads, namedGraphs, prefixes }, { format = 'trig', blankNodePrefix = '' } = {}) {
  const populated = new Set(quads.map((quad) => write(quad[3])));
  const emptyGraphs = namedGraphs.filter((name) => !populated.has(write(name)));
  return writeRdf(quads, { format, prefixes, blankNodePrefix, emptyGraphs });
}

// The conclusions of a run in an output format; null for eyemind's own text.
// all also writes given RDF or N3 data. Rejects conclusions the format cannot represent.
export function writeConclusions(loaded, result, { format, all = false, blankNodePrefix = '' } = {}) {
  if (format === 'eyemind') return null;
  // A halted compiled graph or query has no completed RDF or SPARQL report.
  if (result.haltCode && (RDF_PROFILES.includes(loaded.kind) || loaded.kind === 'sparql' || loaded.kind === 'odrl')) return '';
  if (loaded.kind === 'sparql') return optional.sparql.writeSparql(loaded.compiled.query, result, { format, prefixes: loaded.prefixes, blankNodePrefix });
  if (RESULT_FORMATS.includes(format)) throw new EyemindError(`--to ${format} writes the answer of a SPARQL query`);
  if (format === 'le') {
    if (loaded.kind !== 'le') throw new EyemindError('--to le writes the answers of a Logical English run');
    return optional.leAnswers.writeLe(result, loaded);
  }
  if (format === 'md') {
    if (loaded.kind !== 'md') throw new EyemindError('--to md writes the answers of a Logic Markdown run');
    return optional.md.writeMd(result, loaded);
  }
  if (format === 'dl') {
    if (loaded.kind !== 'dl') throw new EyemindError('--to dl writes the answers of a Datalog run');
    return optional.dl.writeDl(result, loaded);
  }
  if (format === 'pl') {
    if (loaded.kind !== 'pl') throw new EyemindError('--to pl writes the answers of a Prolog run');
    return optional.pl.writePl(result, loaded);
  }
  if (format === 'n3') {
    if (loaded.kind !== 'n3') throw new EyemindError('--to n3 writes the conclusions of an N3 run');
    return resultToN3(loaded.compiled.doc, result, { mode: all ? 'all' : 'new', blankNodePrefix }).n3;
  }
  let quads;
  if (loaded.kind === 'srl') {
    quads = optional.srl.srlQuads(loaded.compiled, optional.srl.srlAnswers(result), { all });
  } else {
    // Ground conclusions need not be written and read back.
    const terms = result.conclusions?.every((term) => isGround(term)) ? result.conclusions : null;
    const lsJson = loaded.kind === 'ls-jsonld';
    const facts = lsJson && all ? loaded.compiled.facts : [];
    quads = conclusionQuads(terms ?? result.answers, all ? loaded.text : null, facts, terms !== null, lsJson);
  }
  return writeRdf(quads, { format, prefixes: loaded.kind === 'n3' ? Object.fromEntries(loaded.prefixes) : loaded.prefixes, blankNodePrefix });
}

// Conclusions that are triples, rdf/3 or result/3, or quads, rdf/4 or
// result_rdf/4, as quads; given, the program's own rdf facts come first.
// The answers are terms, or else their texts, which name their variables as
// the run's answers do.
function conclusionQuads(answers, given, facts = [], terms = false, lsJson = false) {
  const quads = [];
  const seen = new Set();
  // A Logic Script graph term is written as RDF the way a rule document writes it.
  const expand = lsJson ? graphTermWriter() : (quad) => [quad];
  const add = (t) => {
    for (const quad of expand(t.args.length === 3 ? [...t.args, DEFAULT_GRAPH] : t.args)) {
      const key = identity(new Struct('quad', quad));
      if (!seen.has(key)) {
        seen.add(key);
        quads.push(quad);
      }
    }
  };
  if (given) {
    for (const match of given.matchAll(/^facts_from\(\{ text: (".*") \}\)$/gm)) {
      for (const [t] of readTerms(JSON.parse(match[1]))) add(t);
    }
  }
  let answerIndex = 0;
  const logical = new Set();
  function addConclusion(t, text) {
    if (t === 'false' && !lsJson) return;
    const triple = !lsJson && t instanceof Struct && ['rdf', 'result', 'inf'].includes(t.name) && t.args.length === 3;
    const quad = t instanceof Struct && ['rdf', 'result_rdf'].includes(t.name) && t.args.length === 4;
    if (triple || quad) {
      add(t);
    } else if (lsJson) {
      const key = identity(t instanceof Struct && t.name === 'ls_result' ? t.args[0] : t);
      if (logical.has(key)) return;
      logical.add(key);
      for (const statement of logicalAnswer(t, ++answerIndex)) add(statement);
    } else {
      throw new EyemindError(`${text ?? write(t)} is no triple; write rdf(S, P, O) or rdf(S, P, O, G) conclusions, or leave out --to`);
    }
  }
  for (const fact of facts) addConclusion(fact, null);
  for (const answer of answers) addConclusion(terms ? answer : readTerms(answer)[0][0], terms ? null : answer);
  return quads;
}
