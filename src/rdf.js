// RDF 1.2 in and out of eyemind: Turtle, TriG, N-Triples and N-Quads, and
// RDF/XML (rdf-xml.js), JSON-LD (jsonld.js) and Jelly (jelly.js).
//
// Documents are read by the RDF lexer and parser (rdf-lexer.js,
// rdf-parser.js and rdf-prelude.js), with the RDF 1.2 surface checks
// below. Each quad becomes an eyemind term
// rdf(Subject, Predicate, Object, Graph):
//
//   IRI                          iri('https://example.org/a')
//   blank node                   bnode(Scope, Label), Scope naming the document
//   canonical xsd:integer        an integer, exact at any size
//   other literal                literal(Lexical, datatype(IRI))
//   language string              literal(Text, lang(Tag)), or lang(Tag, Direction)
//   triple term                  triple(S, P, O)
//   default graph, named graph   'default_graph', the graph's IRI or blank node
//
// Writing goes the other way; a Skolem term is a blank node, the same one for
// the same rule firing.
import { lex } from './rdf-lexer.js';
import { checkRdfSyntax } from './rdf-syntax.js';
import { Parser } from './rdf-parser.js';
import { parseRdfXml, parseRdfXmlMessages, writeRdfXml } from './rdf-xml.js';
import { JsonLdError, jsonLdToRdf, rdfToJsonLd } from './jsonld.js';
import { readJelly, writeJelly } from './jelly.js';
import { decodeCborLd, encodeCborLd } from './cbor-ld.js';
import { Blank, GraphTerm, Iri, ListTerm, Literal, RDF_NS, clearParserCaches, literalParts } from './rdf-prelude.js';
import { EyemindError, Struct } from './terms.js';
import { write } from './writer.js';
import { CDT_LIST, CDT_MAP, exportCdtLexical, importCdtLexical } from './cdt.js';
import { XSD } from './namespaces.js';
import { yamlLdJson, yamlText } from './yaml.js';
import { htmlJsonLd } from './html.js';

// The JSON-LD forms of a document, for the library.
export { jsonLdExpand } from './jsonld.js';
export { jsonLdCompact, jsonLdFlatten, jsonLdFrame } from './jsonld-forms.js';
export { decodeCborLd, encodeCborLd } from './cbor-ld.js';
export { basicEncode, basicDecode } from './rdf-interop.js';

const RDF_TYPE = `${RDF_NS}type`;
export const DEFAULT_GRAPH = 'default_graph';

const FORMATS = { ttl: 'turtle', turtle: 'turtle', trig: 'trig', nt: 'n-triples', ntriples: 'n-triples', nq: 'n-quads', nquads: 'n-quads',
  rdf: 'rdf-xml', rdfxml: 'rdf-xml', jsonld: 'json-ld', ndjson: 'ndjson-ld', jelly: 'jelly', yamlld: 'yaml-ld', cborld: 'cbor-ld', cbor: 'cbor-ld', html: 'html' };

// The media types a server can give for a URL whose path has no extension,
// and the extension each stands for.
const MEDIA_TYPES = { 'text/turtle': 'ttl', 'application/trig': 'trig', 'application/n-triples': 'nt', 'application/n-quads': 'nq',
  'application/rdf+xml': 'rdf', 'application/ld+json': 'jsonld', 'application/x-ndjson': 'ndjson', 'application/x-jelly-rdf': 'jelly',
  'text/n3': 'n3', 'application/sparql-query': 'rq', 'application/sparql-update': 'ru',
  'application/ld+yaml': 'yamlld', 'application/cbor': 'cborld', 'application/rdfm+yaml': 'yamlld', 'text/html': 'html' };
const served = new Map();

// Record the media type a URL was served as, for a URL whose path names no
// format by its extension.
export function servedAs(url, mediaType) {
  const extension = MEDIA_TYPES[String(mediaType ?? '').split(';')[0].trim().toLowerCase()];
  if (extension && extensionOf(url) === null) served.set(url, extension);
}

// The extension that names an input's format: a file's own, or for a URL the
// one of its path, without query or fragment, or else that of its media type.
export function extensionOf(name) {
  name = String(name);
  if (served.has(name)) return served.get(name);
  const path = /^https?:\/\//i.test(name) ? new URL(name).pathname : name;
  return /\.([A-Za-z0-9]+)$/.exec(path)?.[1].toLowerCase() ?? null;
}

// The RDF format a file name or URL names by its extension, or null.
export function rdfFormat(name) {
  const extension = extensionOf(name);
  return extension ? FORMATS[extension] ?? null : null;
}

const st = (name, ...args) => new Struct(name, args);
const iri = (v) => st('iri', v);

// Read an RDF document. Options: format ('turtle', 'trig', 'n-triples',
// 'n-quads', 'rdf-xml', 'json-ld', 'yaml-ld', 'cbor-ld', 'jelly' or 'html'),
// base (IRI) and scope (for blank
// nodes); a Jelly stream is bytes, or a string of one character per byte;
// JSON-LD also takes loadDocument(url), for remote contexts, and the
// processingMode, expandContext and rdfDirection of the JSON-LD API. Returns { quads,
// prefixes }: quads are [S, P, O, G] eyemind terms, prefixes maps names to
// namespaces. preserveNamedGraphs also returns names of graphs, including
// explicit empty graphs in TriG.
export function parseRdf(text, { preserveNamedGraphs = false, ...options } = {}) {
  const parsed = parseRdfData(text, options);
  if (!preserveNamedGraphs) {
    delete parsed.namedGraphs;
    return parsed;
  }
  const names = new Map((parsed.namedGraphs ?? []).map((graph) => [write(graph), graph]));
  for (const [, , , graph] of parsed.quads) if (graph !== DEFAULT_GRAPH) names.set(write(graph), graph);
  return { ...parsed, namedGraphs: [...names.values()] };
}

// An IRI of 128 random bits, drawn after the document is written from the
// host's cryptographic source.
function randomMarker() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return `urn:eyemind:trig-graph:${[...bytes].map((b) => b.toString(16).padStart(2, '0')).join('')}`;
}

function parseRdfData(text, { format = 'turtle', base = null, scope = 'rdf', ...jsonld } = {}) {
  try {
    if (format === 'jelly') {
      const read = readJelly(text);
      if (read.messages) throw new SyntaxError('a Jelly stream of RDF Messages is read with parseRdfMessages, which keeps its messages apart');
      return { quads: neutralToTerms(read.statements, scope), prefixes: read.namespaces, base: null };
    }
    if (format === 'cbor-ld') return { quads: neutralToTerms(jsonLdToRdf(decodeCborLd(text, { ...jsonld, base }), { ...jsonld, base }), scope), prefixes: {}, base };
    text = String(text);
    if (format === 'rdf-xml') return parseRdfXml(text, { base, scope, graph: DEFAULT_GRAPH, literal: (...args) => cdtScoped(xmlLiteralTerm(...args), scope) });
    if (format === 'ndjson-ld') throw new SyntaxError('an NDJSON-LD log is read with parseRdfMessages, which keeps its messages apart');
    if (format === 'json-ld') return { quads: neutralToTerms(jsonLdToRdf(text, { ...jsonld, base }), scope), prefixes: {}, base };
    // YAML-LD is the JSON-LD document its YAML represents.
    if (format === 'yaml-ld') return { quads: neutralToTerms(jsonLdToRdf(yamlLdJson(text), { ...jsonld, base }), scope), prefixes: {}, base };
    // An HTML page: the JSON-LD and YAML-LD of all its scripts, as one document.
    if (format === 'html') {
      const page = htmlJsonLd(text, { extractAllScripts: true });
      const pageBase = page.base === null ? base : new URL(page.base, base ?? undefined).href;
      return { quads: neutralToTerms(jsonLdToRdf(page.document, { ...jsonld, base: pageBase }), scope), prefixes: {}, base: pageBase };
    }
    checkRdfSyntax(text, format);
    assertRdf12SurfaceSyntax(text, format);
    // TriG graph blocks reach the parser as triples of a predicate no document
    // can name: an IRI drawn at random for this one.
    const graphMarker = format === 'trig' ? randomMarker() : null;
    const parser = new Parser(lex(text, { trig: format === 'trig', graphMarker }));
    parser.verbatimIris = format === 'n-triples' || format === 'n-quads';
    if (base) parser.prefixes.setBase(base);
    const state = { scope, lists: 0, out: [] };
    const namedGraphs = [];
    if (format === 'n-quads') {
      while (parser.peek().typ !== 'EOF') {
        if (parser.parseDirectiveIfPresent({ allowIdentBaseIri: true })) continue;
        const s = parser.parseTerm();
        const p = parser.parseTerm();
        const o = parser.parseTerm();
        const g = parser.peek().typ === 'Dot' ? DEFAULT_GRAPH : convert(parser.parseTerm(), 'graph', DEFAULT_GRAPH, state);
        parser.expectDot();
        quad(s, p, o, g, state);
      }
    } else {
      const [, triples] = parser.parseDocument();
      for (const t of triples) {
        if (format === 'trig' && t.p instanceof Iri && t.p.value === graphMarker && t.o instanceof GraphTerm) {
          const g = convert(t.s, 'graph', DEFAULT_GRAPH, state);
          if (!t.o.triples.length) namedGraphs.push(g);
          for (const inner of t.o.triples) quad(inner.s, inner.p, inner.o, g, state);
        } else quad(t.s, t.p, t.o, DEFAULT_GRAPH, state);
      }
    }
    if (format !== 'trig' && format !== 'n-quads' && state.out.some((q) => q[3] !== DEFAULT_GRAPH)) {
      throw new SyntaxError(`${format} has no named graphs`);
    }
    return { quads: state.out, prefixes: prefixesOf(parser.prefixes), base: parser.prefixes.baseIri || null, namedGraphs };
  } catch (error) {
    if (error instanceof EyemindError) throw error;
    throw new EyemindError(`${format}: ${error.message}`);
  } finally {
    clearParserCaches();
  }
}

function prefixesOf(env) {
  const out = {};
  for (const [name, ns] of Object.entries(env.map ?? {})) if (typeof ns === 'string' && ns !== '') out[name] = ns;
  return out;
}

function quad(s, p, o, g, state) {
  const S = convert(s, 'subject', g, state);
  const P = convert(p, 'predicate', g, state);
  const O = convert(o, 'object', g, state);
  if (!(S instanceof Struct && ['iri', 'bnode', 'triple'].includes(S.name))) throw new SyntaxError('an RDF subject is an IRI, a blank node or a triple term');
  if (!(P instanceof Struct && P.name === 'iri')) throw new SyntaxError('an RDF predicate is an IRI');
  state.out.push([S, P, O, g]);
}

function convert(term, position, graph, state, list = true) {
  if (term instanceof Iri) return iri(term.value);
  if (term instanceof Blank) return st('bnode', state.scope, String(term.label).replace(/^_:/, ''));
  if (term instanceof Literal) {
    if (position !== 'object') throw new SyntaxError(`a literal cannot be an RDF ${position}`);
    return cdtScoped(literalTerm(term.value), state.scope);
  }
  if (term instanceof GraphTerm) {
    // In RDF mode a quoted graph of one triple is a triple term.
    if (position === 'predicate' || position === 'graph' || term.triples.length !== 1) {
      throw new SyntaxError(`a quoted graph cannot be an RDF ${position}`);
    }
    const t = term.triples[0];
    const p = convert(t.p, 'predicate', graph, state, false);
    if (p.name !== 'iri') throw new SyntaxError('the predicate of a triple term is an IRI');
    return st('triple', convert(t.s, 'subject', graph, state, false), p, convert(t.o, 'object', graph, state, false));
  }
  if (term instanceof ListTerm && list) {
    if (term.elems.length === 0) return iri(`${RDF_NS}nil`);
    const nodes = term.elems.map(() => st('bnode', state.scope, `list${++state.lists}`));
    term.elems.forEach((elem, i) => {
      const value = convert(elem, 'object', graph, state);
      state.out.push([nodes[i], iri(`${RDF_NS}first`), value, graph]);
      state.out.push([nodes[i], iri(`${RDF_NS}rest`), i + 1 < nodes.length ? nodes[i + 1] : iri(`${RDF_NS}nil`), graph]);
    });
    return nodes[0];
  }
  throw new SyntaxError(`${term?.constructor?.name ?? typeof term} is no RDF term`);
}

// A parsed literal: its raw form is a quoted lexical form with a
// language tag or datatype, or a bare number or boolean.
function literalTerm(raw) {
  const text = String(raw);
  const tagged = /^(".*")@([A-Za-z]+(?:-[A-Za-z0-9]+)*)(?:--(ltr|rtl))?$/s.exec(text);
  if (tagged) {
    const lang = tagged[2].toLowerCase();
    if (!/^[A-Za-z]{1,8}(?:-[A-Za-z0-9]{1,8})*$/.test(lang)) throw new SyntaxError(`invalid RDF 1.2 language tag @${tagged[2]}`);
    return st('literal', unquote(tagged[1]), tagged[3] ? st('lang', lang, tagged[3]) : st('lang', lang));
  }
  const [lexical, datatype] = literalParts(text);
  if (datatype === `${RDF_NS}langString` || datatype === `${RDF_NS}dirLangString`) {
    throw new SyntaxError(`RDF datatype ${datatype} requires a language tag`);
  }
  const quoted = typeof lexical === 'string' && lexical.length >= 2 && lexical[0] === '"' && lexical.at(-1) === '"';
  const value = quoted ? unquote(lexical) : lexical;
  return literalOf(value, datatype ?? (quoted ? `${XSD}string` : bareDatatype(value)));
}

function neutralWrite(write) {
  try {
    return write();
  } catch (error) {
    throw error instanceof SyntaxError || error instanceof JsonLdError ? new EyemindError(error.message) : error;
  }
}

// eyemind quads as the neutral terms of the JSON-LD, RDF/XML and Jelly writers:
// { termType, value, datatype?, language?, direction? }, or a triple term
// { termType: 'triple', subject, predicate, object }; graph null for the
// default one. A blank node keeps its label where that label is unique.
export function neutralQuads(quads, blankNodePrefix = '') {
  const term = neutralTerm(blankNodePrefix);
  return quads.map(([s, p, o, g]) => [term(s), term(p), term(o), g === DEFAULT_GRAPH ? null : term(g)]);
}

// eyemind terms as neutral terms, blank nodes labelled as neutralQuads does.
export const neutralTerms = (terms, blankNodePrefix = '') => terms.map(neutralTerm(blankNodePrefix));

function neutralTerm(blankNodePrefix) {
  const labels = new Map(), taken = new Set();
  const blank = (t) => {
    const key = write(t);
    if (!labels.has(key)) {
      let label = t.name === 'bnode' && typeof t.args[1] === 'string' ? t.args[1] : '';
      if (!/^[A-Za-z_][A-Za-z0-9_.-]*$/.test(label) || taken.has(label)) label = `b${labels.size}`;
      while (taken.has(label)) label += '_';
      taken.add(label);
      labels.set(key, blankNodePrefix + label);
    }
    return { termType: 'blank', value: labels.get(key) };
  };
  const term = (t) => {
    if (typeof t === 'bigint') return { termType: 'literal', value: String(t), datatype: `${XSD}integer` };
    if (typeof t === 'number') return { termType: 'literal', value: String(t), datatype: `${XSD}double` };
    if (!(t instanceof Struct)) throw new EyemindError(`${write(t)} is not an RDF term`);
    const [a, b, c] = t.args;
    if (t.name === 'iri' && t.args.length === 1 && typeof a === 'string') return { termType: 'iri', value: a };
    if ((t.name === 'bnode' && t.args.length === 2) || (t.name === 'skolem' && t.args.length === 3)) return blank(t);
    if (t.name === 'literal' && t.args.length === 2 && typeof a === 'string' && b instanceof Struct) {
      if (b.name === 'lang') return { termType: 'literal', value: a, language: b.args[0], direction: b.args[1] ?? null };
      if (b.name === 'datatype') return { termType: 'literal', value: cdtExported(a, b.args[0], (n) => `_:${blank(n).value}`), datatype: b.args[0] };
    }
    if (t.name === 'triple' && t.args.length === 3) return { termType: 'triple', subject: term(a), predicate: term(b), object: term(c) };
    throw new EyemindError(`${write(t)} is not an RDF term`);
  };
  return term;
}

// Neutral quads, of jsonld.js and jelly.js, as eyemind terms.
export function neutralToTerms(quads, scope) {
  const term = (t) => termOfNeutral(t, scope);
  return quads.map(([s, p, o, g]) => [term(s), term(p), term(o), g ? term(g) : DEFAULT_GRAPH]);
}

// A neutral term as an eyemind term, its blank nodes of scope.
export function termOfNeutral(t, scope) {
  if (t.termType === 'iri') return iri(t.value);
  if (t.termType === 'blank') return st('bnode', scope, t.value);
  if (t.termType === 'triple') return st('triple', termOfNeutral(t.subject, scope), termOfNeutral(t.predicate, scope), termOfNeutral(t.object, scope));
  if (t.language) return st('literal', t.value, t.direction ? st('lang', t.language, t.direction) : st('lang', t.language));
  return cdtScoped(literalOf(t.value, t.datatype ?? `${XSD}string`), scope);
}

// The messages of an RDF/XML message log, for messages.js.
export function parseRdfXmlLog(text, { base = null, scope = 'messages' } = {}) {
  try {
    return parseRdfXmlMessages(String(text), { base, scope, graph: DEFAULT_GRAPH, literal: xmlLiteralTerm });
  } catch (error) {
    if (error instanceof EyemindError) throw error;
    throw new EyemindError(`rdf-xml: ${error.message}`);
  }
}

// A literal of RDF/XML: a language string, or a typed one, xsd:string when
// no datatype is given.
function xmlLiteralTerm(value, language, datatype) {
  if (language) {
    if (!/^[A-Za-z]{1,8}(?:-[A-Za-z0-9]{1,8})*$/.test(language.lang)) throw new SyntaxError(`invalid RDF 1.2 language tag ${language.lang}`);
    return st('literal', value, language.dir ? st('lang', language.lang, language.dir) : st('lang', language.lang));
  }
  return literalOf(value, datatype ?? `${XSD}string`);
}

function unquote(lexical) {
  try {
    return JSON.parse(lexical);
  } catch {
    return lexical.slice(1, -1);
  }
}

function bareDatatype(value) {
  if (value === 'true' || value === 'false') return `${XSD}boolean`;
  if (/^[+-]?[0-9]+$/.test(value)) return `${XSD}integer`;
  if (/^[+-]?(?:[0-9]*\.[0-9]+|[0-9]+\.)$/.test(value)) return `${XSD}decimal`;
  return `${XSD}double`;
}

// A literal term: a canonical xsd:integer is an integer, any other literal
// keeps its lexical form and datatype.
// A SPARQL CDT list or map literal of a document of scope: its blank node
// labels name the document's blank nodes (cdt.js).
function cdtScoped(term, scope) {
  if (!(term instanceof Struct) || term.name !== 'literal' || term.args[1]?.name !== 'datatype' || typeof term.args[0] !== 'string') return term;
  if (term.args[1].args[0] !== CDT_LIST && term.args[1].args[0] !== CDT_MAP) return term;
  const lexical = importCdtLexical(term.args[0], scope);
  return lexical === term.args[0] ? term : st('literal', lexical, term.args[1]);
}

// The lexical form of a literal as a document writes it: that of a list or
// map with its blank nodes labelled by label (cdt.js).
const cdtExported = (lexical, datatype, label) => (datatype === CDT_LIST || datatype === CDT_MAP ? exportCdtLexical(lexical, label) : lexical);

export function literalOf(lexical, datatype) {
  if (datatype === `${XSD}integer` && /^(?:0|-?[1-9][0-9]*)$/.test(lexical)) return BigInt(lexical);
  return st('literal', lexical, st('datatype', datatype));
}

// The quads of a document as eyemind document text, one rdf/4 term a line,
// for facts_from.
export function rdfDocument(quads, name = 'rdf') {
  return quads.map(([s, p, o, g]) => write(st(name, s, p, o, g))).join('\n');
}

// The statement of a program that states the quads as facts, and the same
// statement as terms, which loadSources() takes without reading its text.
export const rdfFacts = (quads, name = 'rdf') => `facts_from({ text: ${JSON.stringify(rdfDocument(quads, name))} })\n`;
export const rdfFactTerms = (quads, name = 'rdf') => ({ name: 'fact', args: quads.map((quad) => new Struct(name, quad)), line: 1 });

// RDF 1.2 surface checks, which the parser leaves to a separate
// pass: escaped surrogates, triple terms as subjects, and the stricter line
// syntax of N-Triples and N-Quads.
function assertRdf12SurfaceSyntax(text, format) {
  if (/\\u[dD][89a-fA-F][0-9a-fA-F]{2}/.test(text)) {
    throw new SyntaxError('RDF 1.2 numeric escape sequences must not encode UTF-16 surrogate code points');
  }
  assertNoParenthesizedTripleTermSubject(text);
  if (format === 'n-triples' || format === 'n-quads') assertLineSyntax(text);
}

function readStringAt(s, at) {
  const quote = s[at];
  let i = at;
  const long = s.startsWith(quote.repeat(3), i);
  i += long ? 3 : 1;
  while (i < s.length) {
    if (long && s.startsWith(quote.repeat(3), i)) return i + 3;
    const ch = s[i++];
    if (ch === '\\' && i < s.length) i += 1;
    else if (!long && ch === quote) return i;
  }
  return i;
}

function readIriAt(s, at) {
  let i = at + 1;
  while (i < s.length) {
    const ch = s[i++];
    if (ch === '\\' && i < s.length) i += 1;
    else if (ch === '>') return i;
  }
  return i;
}

const isWordChar = (ch) => ch != null && /[A-Za-z0-9_:-]/.test(ch);
const startsWordAt = (s, word, at) => s.startsWith(word, at) && !isWordChar(s[at - 1]) && !isWordChar(s[at + word.length]);

function skipWsAndComments(s, at) {
  let i = at;
  while (i < s.length) {
    if (/\s/.test(s[i])) i += 1;
    else if (s[i] === '#') while (i < s.length && s[i] !== '\n' && s[i] !== '\r') i += 1;
    else break;
  }
  return i;
}

function skipDirectiveAt(s, at) {
  if (s[at] === '@') {
    const lower = s.slice(at, at + 9).toLowerCase();
    if (!(lower.startsWith('@prefix') || lower.startsWith('@base') || lower.startsWith('@version'))) return null;
    let i = at;
    while (i < s.length) {
      const ch = s[i];
      if (ch === '"' || ch === "'") i = readStringAt(s, i);
      else if (ch === '<') i = readIriAt(s, i);
      else {
        i += 1;
        if (ch === '.') return i;
      }
    }
    return i;
  }
  if (!(startsWordAt(s, 'PREFIX', at) || startsWordAt(s, 'BASE', at) || startsWordAt(s, 'VERSION', at))) return null;
  // A SPARQL-style directive has no dot; it ends with its line.
  let i = at;
  while (i < s.length && s[i] !== '\n' && s[i] !== '\r') {
    if (s[i] === '"' || s[i] === "'") i = readStringAt(s, i);
    else if (s[i] === '<') i = readIriAt(s, i);
    else i += 1;
  }
  return i;
}

function assertNoParenthesizedTripleTermSubject(text) {
  let i = 0;
  let statementStart = true;
  while (i < text.length) {
    if (statementStart) {
      const start = skipWsAndComments(text, i);
      const directiveEnd = skipDirectiveAt(text, start);
      if (directiveEnd !== null) {
        i = directiveEnd;
        continue;
      }
      i = start;
      if (text.startsWith('<<(', i)) throw new SyntaxError('RDF 1.2 triple terms are not allowed in subject position');
      statementStart = false;
      continue;
    }
    const ch = text[i];
    if (ch === '"' || ch === "'") {
      i = readStringAt(text, i);
      continue;
    }
    if (ch === '<' && !text.startsWith('<<', i)) {
      i = readIriAt(text, i);
      continue;
    }
    if (ch === '#') {
      while (i < text.length && text[i] !== '\n' && text[i] !== '\r') i += 1;
      continue;
    }
    if (ch === '.' || ch === '{' || ch === '}') statementStart = true;
    i += 1;
  }
}

function assertLineSyntax(text) {
  let i = 0;
  while (i < text.length) {
    const ch = text[i];
    if (ch === '#') {
      while (i < text.length && text[i] !== '\n' && text[i] !== '\r') i += 1;
      continue;
    }
    if (ch === '"' || ch === "'") {
      let j = readStringAt(text, i);
      // White space or a comment may come before a language tag or ^^.
      const at = skipWsAndComments(text, j);
      if (text.startsWith('@', at)) {
        j = at + 1;
        const tagStart = j;
        while (j < text.length && /[A-Za-z0-9-]/.test(text[j])) j += 1;
        const tag = text.slice(tagStart, j);
        if (!/^[A-Za-z]{1,8}(?:-[A-Za-z0-9]{1,8})*(?:--(?:ltr|rtl))?$/.test(tag)) throw new SyntaxError(`invalid RDF 1.2 language tag @${tag}`);
      } else if (text.startsWith('^^', at) && text[skipWsAndComments(text, at + 2)] === '<') {
        const start = skipWsAndComments(text, at + 2);
        const end = readIriAt(text, start);
        const datatype = text.slice(start + 1, end - 1);
        if (datatype === `${RDF_NS}langString` || datatype === `${RDF_NS}dirLangString`) {
          throw new SyntaxError(`RDF datatype ${datatype} requires a language tag in RDF line syntax`);
        }
      }
      i = j;
      continue;
    }
    if (ch === '<') {
      if (text.startsWith('<<', i)) {
        if (text[skipWsAndComments(text, i + 2)] !== '(') {
          throw new SyntaxError('RDF 1.2 line syntax only allows parenthesized triple terms <<(...)>>');
        }
        i += 2;
        continue;
      }
      const end = readIriAt(text, i);
      const ref = text.slice(i + 1, end - 1);
      if (!/^[A-Za-z][A-Za-z0-9+.-]*:/.test(ref)) throw new SyntaxError(`an IRI in RDF line syntax must be absolute: <${ref}>`);
      i = end;
      continue;
    }
    if (text.startsWith('{|', i) || text.startsWith('|}', i)) throw new SyntaxError('RDF line syntax has no annotation syntax');
    if (text.startsWith('_:', i)) {
      i += 2;
      while (i < text.length && /[^\s<>"'(){}]/.test(text[i])) i += 1;
      continue;
    }
    if (startsWordAt(text, 'VERSION', i)) {
      i += 'VERSION'.length;
      continue;
    }
    if (/[A-Za-z@]/.test(ch)) throw new SyntaxError('RDF line syntax only allows the directive VERSION "..."');
    i += 1;
  }
}

// Write quads, [S, P, O, G] eyemind terms, as Turtle (or TriG when a quad is
// in a named graph) with the prefixes it uses, or as N-Triples or N-Quads.
// blankLabel, given, names a blank node term (without _:), as the canonical
// N-Triples tests keep a document's labels and RDFC-1.0 gives its own.
export function writeRdf(quads, { format = 'turtle', prefixes = {}, blankNodePrefix = '', emptyGraphs = [], blankLabel = null, ...jsonld } = {}) {
  if (emptyGraphs.length && format !== 'trig') throw new EyemindError(`${format} cannot represent empty named graphs; write trig`);
  if (format === 'json-ld') return neutralWrite(() => `${JSON.stringify(rdfToJsonLd(neutralQuads(quads, blankNodePrefix), jsonld), null, 2)}\n`);
  // YAML-LD: the same JSON-LD, as one YAML document.
  if (format === 'yaml-ld') return neutralWrite(() => yamlText(rdfToJsonLd(neutralQuads(quads, blankNodePrefix), jsonld)));
  if (format === 'cbor-ld') return neutralWrite(() => encodeCborLd(rdfToJsonLd(neutralQuads(quads, blankNodePrefix), jsonld), jsonld));
  // Jelly is bytes.
  if (format === 'jelly') return neutralWrite(() => writeJelly(neutralQuads(quads, blankNodePrefix), { namespaces: prefixes, ...jsonld }));
  if (format === 'rdf-xml') return neutralWrite(() => writeRdfXml(neutralQuads(quads, blankNodePrefix), prefixes));
  if ((format === 'turtle' || format === 'n-triples') && quads.some((q) => q[3] !== DEFAULT_GRAPH)) {
    throw new EyemindError(`${format} has no named graphs; write trig, n-quads or json-ld`);
  }
  const line = format === 'n-triples' || format === 'n-quads';
  const w = new RdfWriter(line ? {} : prefixes, line, blankNodePrefix, blankLabel);
  const body = [];
  if (line) {
    for (const [s, p, o, g] of quads) {
      body.push(`${w.term(s)} ${w.term(p)} ${w.term(o)}${g === DEFAULT_GRAPH ? '' : ` ${w.term(g)}`} .`);
    }
    return body.map((l) => `${l}\n`).join('');
  }
  const graphs = new Map();
  for (const q of quads) {
    const key = q[3] === DEFAULT_GRAPH ? DEFAULT_GRAPH : write(q[3]);
    if (!graphs.has(key)) graphs.set(key, [q[3], []]);
    graphs.get(key)[1].push(q);
  }
  for (const name of emptyGraphs) {
    const key = write(name);
    if (!graphs.has(key)) graphs.set(key, [name, []]);
  }
  for (const [key, [g, qs]] of graphs) {
    // One push per line: a graph can have more lines than a call takes arguments.
    const indent = key === DEFAULT_GRAPH ? '' : '  ';
    if (indent) body.push(`${w.term(g)} {`);
    for (const [s, p, o] of qs) body.push(`${indent}${w.term(s)} ${w.predicate(p)} ${w.term(o)} .`);
    if (indent) body.push('}');
  }
  const head = [...w.used].sort().map((name) => `PREFIX ${name}: <${w.prefixes.get(name)}>`);
  if (head.length && body.length) head.push('');
  return [...head, ...body].map((l) => `${l}\n`).join('');
}

// A string's characters as canonical N-Triples escapes them: ECHAR where
// one exists, else UCHAR, for the control characters, U+FFFE and U+FFFF.
const ESCAPED = /[\\"\u0000-\u001F\u007F\uFFFE\uFFFF]/g;
const ECHAR = { '\\': '\\\\', '"': '\\"', '\b': '\\b', '\t': '\\t', '\n': '\\n', '\f': '\\f', '\r': '\\r' };

const PN_LOCAL = /^(?:[A-Za-z_0-9À-�]|:)(?:[A-Za-z_0-9·À-�.:-]*[A-Za-z_0-9·À-�:-])?$/u;

class RdfWriter {
  constructor(prefixes, line, blankNodePrefix, blankLabel = null) {
    this.blankLabel = blankLabel;
    this.prefixes = new Map(Object.entries(prefixes));
    this.ordered = [...this.prefixes].sort((a, b) => b[1].length - a[1].length);
    this.line = line;
    this.used = new Set();
    this.bnodes = new Map();
    this.blankNodePrefix = blankNodePrefix;
  }

  iri(v) {
    if (!this.line) {
      for (const [name, ns] of this.ordered) {
        if (!v.startsWith(ns)) continue;
        const local = v.slice(ns.length);
        if (local === '' || PN_LOCAL.test(local)) {
          this.used.add(name);
          return `${name}:${local}`;
        }
      }
    }
    return `<${v.replace(/[\u0000- <>"{}|^`\\]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0').toUpperCase()}`)}>`;
  }

  predicate(p) {
    return p instanceof Struct && p.name === 'iri' && p.args[0] === RDF_TYPE ? 'a' : this.term(p);
  }

  term(t) {
    if (typeof t === 'bigint') return this.line ? `"${t}"^^<${XSD}integer>` : String(t);
    if (typeof t === 'number') return this.literal(String(t), st('datatype', `${XSD}double`));
    if (!(t instanceof Struct)) throw new EyemindError(`${write(t)} is not an RDF term`);
    const [a, b, c] = t.args;
    if (t.name === 'iri' && t.args.length === 1 && typeof a === 'string') return this.iri(a);
    if ((t.name === 'bnode' && t.args.length === 2) || (t.name === 'skolem' && t.args.length === 3)) {
      // A blank node of two atoms is keyed by them, without writing it.
      const key = t.name === 'bnode' && typeof a === 'string' && typeof b === 'string' ? `${a.length} ${a}${b}` : write(t);
      if (!this.bnodes.has(key)) this.bnodes.set(key, `_:${this.blankLabel?.(t) ?? `${this.blankNodePrefix}b${this.bnodes.size}`}`);
      return this.bnodes.get(key);
    }
    if (t.name === 'literal' && t.args.length === 2) return this.literal(a, b);
    if (t.name === 'triple' && t.args.length === 3) return `<<( ${this.term(a)} ${this.term(b)} ${this.term(c)} )>>`;
    throw new EyemindError(`${write(t)} is not an RDF term`);
  }

  literal(text, annotation) {
    if (typeof text !== 'string') throw new EyemindError(`a literal's text must be an atom, not ${write(text)}`);
    if (annotation instanceof Struct && annotation.name === 'datatype') text = cdtExported(text, annotation.args[0], (n) => this.term(n));
    const lex = `"${text.replace(ESCAPED, (c) => ECHAR[c] ?? `\\u${c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')}`)}"`;
    if (annotation instanceof Struct && annotation.name === 'lang') {
      const [lang, dir] = annotation.args;
      // N-Triples and N-Quads write the canonical lowercase tag.
      return `${lex}@${this.line ? lang.toLowerCase() : lang}${dir ? `--${dir}` : ''}`;
    }
    if (annotation instanceof Struct && annotation.name === 'datatype' && typeof annotation.args[0] === 'string') {
      const dt = annotation.args[0];
      if (dt === `${XSD}string`) return lex;
      if (!this.line) {
        if (dt === `${XSD}boolean` && (text === 'true' || text === 'false')) return text;
        if (dt === `${XSD}decimal` && /^[+-]?[0-9]*\.[0-9]+$/.test(text)) return text;
        if (dt === `${XSD}double` && /^[+-]?(?:[0-9]+\.?[0-9]*|\.[0-9]+)[eE][+-]?[0-9]+$/.test(text)) return text;
      }
      return `${lex}^^${this.iri(dt)}`;
    }
    throw new EyemindError('a literal needs datatype(IRI) or lang(Tag)');
  }
}
