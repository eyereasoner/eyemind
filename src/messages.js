// RDF Message Logs: delimit datasets before parsing them, so blank nodes and
// assertions stay local to a message. The replay view is ordinary N3 data.
// See https://w3c-cg.github.io/rsp/spec/messages and its companion tests.
import { DEFAULT_GRAPH, neutralQuads, neutralToTerms, parseRdf, parseRdfXmlLog, writeRdf } from './rdf.js';
import { readJelly, writeJelly } from './jelly.js';
import { rdfTermToN3 } from './n3.js';
import { termToEyemind, tripleToEyemind } from './n3-writer.js';
import { EyemindError, Struct } from './terms.js';
import { write } from './writer.js';
import { YamlDocumentSplitter, yamlLdJson } from './yaml.js';

export const MESSAGE_NS = 'https://eyereasoner.github.io/eyemind/vocab/message#';
// What the check of a message adds to its payload: the key of each signature,
// by outcome, and the digest of what they sign. No data input may state these.
export const CHECKS = Object.fromEntries(['verifiedKey', 'failedKey', 'unknownKey', 'digest'].map((name) => [name, `${MESSAGE_NS}${name}`]));
const RDF_TYPE = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#type';
const RDF_FIRST = new Struct('iri', ['http://www.w3.org/1999/02/22-rdf-syntax-ns#first']);
const RDF_REST = new Struct('iri', ['http://www.w3.org/1999/02/22-rdf-syntax-ns#rest']);
const RDF_NIL = new Struct('iri', ['http://www.w3.org/1999/02/22-rdf-syntax-ns#nil']);
const PAYLOAD_TRIPLE = new Struct('iri', [`${MESSAGE_NS}triple`]);
const NAMED_GRAPH = new Struct('iri', [`${MESSAGE_NS}namedGraph`]);
const GRAPH_NAME = new Struct('iri', [`${MESSAGE_NS}graphName`]);
const iri = (v) => ({ t: 'iri', v });
const triple = (s, p, o) => ({ s, p: iri(p), o });
const int = (v) => ({ t: 'int', v: BigInt(v) });
const wordEnd = (c) => c === undefined || /[\s<>"'{}\[\]();,]/.test(c);
const iriText = (v) => v.replace(/[\u0000-\u0020<>"{}|^`\\]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
// The start of an RDF/XML message log: its rdfm:MessageLog root.
const XML_LOG = /^\s*(?:<\?xml[^>]*\?>\s*)?(?:<!--[\s\S]*?-->\s*)*<(?:[\w.-]+:)?MessageLog[\s>/]/;
function trivia(s, at, final) {
  while (at < s.length) {
    if (/\s/.test(s[at])) at++;
    else if (s[at] === '#') {
      const end = s.slice(at).search(/[\r\n]/);
      if (end < 0) return final ? s.length : null;
      at += end;
    } else break;
  }
  return at;
}

// Accept strings incrementally. Only the current message and active directive
// context are retained; onMessage runs before reading any further input.
export class RdfMessageReader {
  constructor({ format = 'trig', base = null, scope = 'messages', onMessage = () => {}, probe = false, loadDocument = null } = {}) {
    if (!['turtle', 'trig', 'n-triples', 'n-quads', 'rdf-xml', 'ndjson-ld', 'jelly', 'yaml-ld'].includes(format)) throw new EyemindError(`RDF Messages do not support the format ${format}`);
    this.format = format;
    this.loadDocument = loadDocument;
    this.context = undefined;
    this.line = 0;
    this.base = base;
    this.scope = scope;
    this.onMessage = onMessage;
    this.probe = probe;
    this.buffer = '';
    this.at = 0;
    this.quote = null;
    this.comment = false;
    this.inIri = false;
    this.stack = [];
    this.prefixes = {};
    this.index = 0;
    this.version = null;
    this.isLog = false;
    this.stopped = false;
    this.hasPayload = false;
    this.directive = false;
    // A YAML-LD log: one message per YAML document of the stream.
    this.yaml = format === 'yaml-ld' ? new YamlDocumentSplitter((text) => {
      this.yamlDocument(text);
      return !this.stopped;
    }) : null;
  }

  write(text) {
    if (this.stopped) return;
    // Jelly is bytes, kept as one character per byte.
    if (text instanceof Uint8Array) {
      let chunk = '';
      for (let i = 0; i < text.length; i += 0x8000) chunk += String.fromCharCode(...text.subarray(i, i + 0x8000));
      text = chunk;
    }
    if (this.yaml) {
      this.yaml.write(text);
      return;
    }
    this.buffer += text;
    // An RDF/XML log is one XML document, and a Jelly stream is read whole.
    if (this.format === 'rdf-xml' || this.format === 'jelly') return;
    if (this.format === 'ndjson-ld') {
      for (let end = this.buffer.indexOf('\n'); end >= 0 && !this.stopped; end = this.buffer.indexOf('\n')) {
        const line = this.buffer.slice(0, end).replace(/\r$/, '');
        this.buffer = this.buffer.slice(end + 1);
        this.ndjsonLine(line);
      }
      return;
    }
    if (this.probe && XML_LOG.test(this.buffer)) {
      this.isLog = true;
      return;
    }
    this.scan(false);
    if (this.probe) {
      this.buffer = this.buffer.slice(this.at);
      this.at = 0;
    }
  }

  finish() {
    if (this.stopped) { this.buffer = ''; return; }
    if (this.format === 'jelly') {
      try {
        const read = readJelly(this.buffer);
        if (!read.messages) throw new EyemindError('a Jelly stream of RDF Messages has the stream type MESSAGES');
        for (const [i, statements] of read.messages.entries()) {
          this.index = i + 1;
          const message = { quads: neutralToTerms(statements, `${this.scope}#message${i + 1}`), prefixes: read.namespaces, base: this.base, index: i + 1 };
          if (this.onMessage(message) === false) break;
        }
      } catch (error) {
        throw new EyemindError(`RDF Message Log: ${error.message.replace(/^RDF Message Log: /, '')}`);
      } finally {
        this.buffer = '';
      }
      return;
    }
    if (this.format === 'ndjson-ld') {
      if (this.buffer !== '') this.ndjsonLine(this.buffer.replace(/\r$/, ''));
      this.buffer = '';
      return;
    }
    if (this.yaml) {
      this.yaml.finish();
      return;
    }
    if (this.format === 'rdf-xml') {
      try {
        for (const message of parseRdfXmlLog(this.buffer, { base: this.base, scope: this.scope })) {
          this.index = message.index;
          if (this.onMessage(message) === false) break;
        }
      } catch (error) {
        throw new EyemindError(`RDF Message Log: ${error.message}`);
      } finally {
        this.buffer = '';
      }
      return;
    }
    this.scan(true);
    if (!this.probe) {
      if (!this.isLog) throw new EyemindError('RDF Message Log needs a VERSION "*-messages" directive');
      this.emit(this.buffer, false);
    }
    this.buffer = '';
  }

  // A line of an NDJSON-LD log: a context message, whose @context is the
  // active context for the messages that follow, an empty message {}, or a
  // data message, read as the document {"@context": C, "@graph": message}.
  // https://w3c-cg.github.io/rsp/spec/messages#ndjson-ld
  ndjsonLine(line) {
    this.line++;
    let object;
    try {
      object = JSON.parse(line);
    } catch {
      object = null;
    }
    if (line.trim() === '') throw new EyemindError(`RDF Message Log line ${this.line}: NDJSON-LD allows no blank lines`);
    if (object === null || typeof object !== 'object' || Array.isArray(object)) {
      throw new EyemindError(`RDF Message Log line ${this.line}: each line of NDJSON-LD is one JSON object`);
    }
    const keys = Object.keys(object);
    if (keys.length === 1 && keys[0] === '@context') {
      this.context = object['@context'];
      return;
    }
    const document = keys.length === 0 ? null : this.context === undefined ? object : { '@context': this.context, '@graph': object };
    this.jsonLdMessage(() => document && JSON.stringify(document));
  }

  // A document of a YAML-LD log: one message, as the JSON-LD document it
  // represents, with its own context.
  // https://w3c-cg.github.io/rsp/spec/serializations/yaml-ld
  yamlDocument(text) {
    if (this.stopped) return;
    this.jsonLdMessage(() => {
      const json = yamlLdJson(text);
      return json === 'null' ? null : json;
    });
  }

  // One message, from the JSON-LD text read() gives, or null for none.
  jsonLdMessage(read) {
    const number = this.index + 1;
    let quads = [];
    try {
      const json = read();
      if (json) quads = parseRdf(json, { format: 'json-ld', base: this.base, scope: `${this.scope}#message${number}`, loadDocument: this.loadDocument }).quads;
    } catch (error) {
      throw new EyemindError(`RDF Message Log message ${number}: ${error.message}`);
    }
    this.isLog = true;
    this.stopped = this.onMessage({ quads, prefixes: {}, base: this.base, index: ++this.index }) === false;
  }

  emit(text, boundary) {
    if (this.probe) return;
    const line = this.format === 'n-triples' || this.format === 'n-quads';
    const context = line ? '' : Object.entries(this.prefixes).map(([name, ns]) => `PREFIX ${name}: <${iriText(ns)}>\n`).join('');
    const number = this.index + 1;
    try {
      const parsed = parseRdf(`${context}${text}`, { format: this.format, base: this.base, scope: `${this.scope}#message${this.index + 1}` });
      this.base = parsed.base;
      this.prefixes = parsed.prefixes;
      // A delimiter closes even an empty message. EOF opens no new message
      // for a trailing delimiter, comments or directives alone.
      if (boundary || parsed.quads.length) this.stopped = this.onMessage({ ...parsed, index: ++this.index }) === false;
    } catch (error) {
      throw new EyemindError(`RDF Message Log message ${number}: ${error.message}`);
    }
  }

  scan(final) {
    while (!this.stopped && this.at < this.buffer.length) {
      const s = this.buffer;
      const i = this.at;
      const c = s[i];
      if (this.comment) {
        if (c === '\n' || c === '\r') this.comment = false;
        this.at++;
      } else if (this.quote) {
        if (c === '\\') {
          if (i + 1 === s.length && !final) break;
          this.at += 2;
        } else if (c === this.quote[0]) {
          if (i + this.quote.length > s.length && !final) break;
          if (s.startsWith(this.quote, i)) {
            this.at += this.quote.length;
            this.quote = null;
          } else this.at++;
        } else this.at++;
      } else if (this.inIri) {
        this.at++;
        if (c === '>') {
          this.inIri = false;
          this.directive = false;
        }
      } else if (/\s|\uFEFF/.test(c)) this.at++;
      else if (c === '#') {
        this.comment = true;
        this.at++;
      } else if (c === '"' || c === "'") {
        if (i + 3 > s.length && !final) break;
        this.quote = s.startsWith(c.repeat(3), i) ? c.repeat(3) : c;
        if (!this.directive) this.hasPayload = true;
        this.at += this.quote.length;
      } else if (c === '<') {
        if (i + 1 === s.length && !final) break;
        if (s[i + 1] === '<') {
          if (!this.probe && this.version !== '1.2') throw new EyemindError('triple terms require VERSION "1.2-messages"');
          this.stack.push('>>');
          this.at += 2;
        } else {
          if (!this.directive) this.hasPayload = true;
          this.inIri = true;
          this.at++;
        }
      } else if (c === '>' && i + 1 === s.length && !final) break;
      else if (s.startsWith('>>', i)) {
        if (this.stack.at(-1) === '>>') this.stack.pop();
        this.at += 2;
      } else if ('{[('.includes(c)) {
        if (c === '{' && i + 1 === s.length && !final) break;
        if (!this.probe && c === '{' && s[i + 1] === '|' && this.version !== '1.2') {
          throw new EyemindError('annotations require VERSION "1.2-messages"');
        }
        this.hasPayload = true;
        this.stack.push({ '{': '}', '[': ']', '(': ')' }[c]);
        this.at++;
      } else if ('}])'.includes(c)) {
        if (this.stack.at(-1) === c) this.stack.pop();
        this.at++;
      } else if (';,'.includes(c) || c === '>') this.at++;
      else {
        let end = i;
        while (end < s.length && !wordEnd(s[end])) end += s[end] === '\\' ? 2 : 1;
        if (end >= s.length && !final) break;
        const word = s.slice(i, end);
        if (word.toUpperCase() === 'VERSION' || word === '@version') {
          const rest = s.slice(end);
          const match = /^\s+(["'])([^"'\r\n]*)\1/.exec(rest);
          if (!match) {
            if (!final && /^\s*(?:["'][^"'\r\n]*)?$/.test(rest)) break;
            throw new EyemindError(`${word} needs a short quoted version label`);
          }
          if (this.stack.length) throw new EyemindError('VERSION is only allowed between statements');
          const label = match[2];
          this.isLog ||= label.endsWith('-messages');
          const version = label.replace(/-messages$/, '');
          if (!this.probe && (!this.isLog || !['1.1', '1.2-basic', '1.2'].includes(version))) {
            throw new EyemindError(`unsupported RDF Message Log version: ${label}`);
          }
          this.version = version;
          // Keep the underlying directive for the strict RDF parser to check
          // its spelling, placement and punctuation in the selected format.
          const valueStart = end + match[0].indexOf(match[1]);
          const valueEnd = end + match[0].length;
          this.buffer = `${s.slice(0, valueStart)}${match[1]}${version}${match[1]}${s.slice(valueEnd)}`;
          this.at = valueStart + version.length + 2;
        } else if (word.toUpperCase() === 'MESSAGE' || /^@message(?:\.|$)/.test(word)) {
          if (!this.isLog && !this.probe) throw new EyemindError('MESSAGE needs a VERSION "*-messages" directive');
          if (this.stack.length) throw new EyemindError('MESSAGE is only allowed between top-level statements');
          if (word.toUpperCase() !== 'MESSAGE') {
            const dot = trivia(s, i + 8, final);
            if (dot === null || (dot === s.length && !final)) break;
            if (s[dot] !== '.') {
              throw new EyemindError('@message ends with a dot');
            }
            if (this.format === 'n-triples' || this.format === 'n-quads') throw new EyemindError('@message is not allowed in N-Triples or N-Quads; write MESSAGE');
            end = dot + 1;
          }
          if (this.format === 'n-triples' || this.format === 'n-quads') {
            if (word !== 'MESSAGE') throw new EyemindError('MESSAGE is case-sensitive in N-Triples and N-Quads');
            const start = Math.max(s.lastIndexOf('\n', i - 1), s.lastIndexOf('\r', i - 1)) + 1;
            const newline = s.slice(end).search(/[\r\n]/);
            if (newline < 0 && !final) break;
            const rest = s.slice(end, newline < 0 ? s.length : end + newline).replace(/#.*$/, '');
            if (s.slice(start, i).trim() || rest.trim()) throw new EyemindError('MESSAGE must be on its own line in N-Triples and N-Quads');
          }
          this.emit(s.slice(0, i), true);
          this.buffer = s.slice(end);
          this.at = 0;
        } else {
          if (!this.probe && this.version === '1.1' && /^@[A-Za-z].*--(?:ltr|rtl)(?:\.|$)/.test(word)) {
            throw new EyemindError('directional language strings require RDF 1.2 Messages');
          }
          if (!this.probe && this.version !== '1.2' && /(^|[^\\])~/.test(word)) {
            throw new EyemindError('reification syntax requires VERSION "1.2-messages"');
          }
          if (['PREFIX', 'BASE'].includes(word.toUpperCase()) || ['@prefix', '@base'].includes(word)) this.directive = true;
          else if (word !== '.' && !this.directive) this.hasPayload = true;
          this.at = end;
        }
      }
    }
  }
}

export function isRdfMessageLog(text) {
  if (XML_LOG.test(text)) return true;
  const reader = new RdfMessageReader({ probe: true });
  try {
    reader.write(text instanceof Uint8Array ? text : String(text));
    reader.finish();
  } catch { /* The selected parser reports malformed inputs. */ }
  return reader.isLog;
}

// The names of a replayed log, its messages and their graphs. They are for the
// rules of one run: whoever could use them in other data could put statements
// in a signed message, so data that are no message may not (separateNames).
const LOG_NAMES = 'urn:eyemind:message-log:';
const logRoot = (scope) => `${LOG_NAMES}${encodeURIComponent(scope)}`;
export const messagePayload = (scope, index) => new Struct('iri', [`${logRoot(scope)}#message${index}/payload`]);

// The first IRI in these terms, also inside others, that passes a test, or null.
export function findIri(terms, test) {
  for (const term of terms) {
    if (!(term instanceof Struct)) continue;
    const found = term.name === 'iri' ? (test(term.args[0]) ? term.args[0] : null) : findIri(term.args, test);
    if (found !== null) return found;
  }
  return null;
}

// Refuse data { name, quads } that are no message and use a name of a replayed log.
export function separateNames({ name, quads }) {
  for (const quad of quads) {
    const found = findIri(quad, (iri) => iri.startsWith(LOG_NAMES));
    if (found !== null) throw new EyemindError(`${name}: <${found}> is a name that eyemind gives to a message while it reasons, so other data cannot use it; to say something about a message, name it by its digest`);
  }
}

// Materialize the application's replay vocabulary, in one default graph: the
// envelopes, and each payload the triple terms of its triples, which RDF 1.2
// describes without asserting. A named graph of a message is a node of its
// payload, with the graph's name and the triple terms of the graph's triples.
// Nothing nests, so every rule language reads the same replay: N3 as triples,
// the others as quads of the default graph.
export function replayMessages(messages, { scope = 'messages', dataset = false } = {}) {
  const root = logRoot(scope);
  const stream = iri(`${root}#stream`);
  const envelopes = messages.map((m) => iri(`${root}#message${m.index}`));
  const triples = [triple(stream, RDF_TYPE, iri(`${MESSAGE_NS}RDFMessageStream`)),
    triple(stream, `${MESSAGE_NS}messageCount`, int(messages.length)),
    triple(stream, `${MESSAGE_NS}orderedEnvelopes`, { t: 'list', items: envelopes })];
  if (envelopes.length) triples.push(triple(stream, `${MESSAGE_NS}firstEnvelope`, envelopes[0]),
    triple(stream, `${MESSAGE_NS}lastEnvelope`, envelopes.at(-1)));
  const prefixes = { eymsg: MESSAGE_NS }, described = [];
  messages.forEach((message, i) => {
    Object.assign(prefixes, message.prefixes);
    const envelope = envelopes[i];
    triples.push(triple(stream, `${MESSAGE_NS}envelope`, envelope),
      triple(envelope, RDF_TYPE, iri(`${MESSAGE_NS}MessageEnvelope`)),
      triple(envelope, `${MESSAGE_NS}offset`, int(message.index)),
      triple(envelope, `${MESSAGE_NS}payloadKind`, iri(`${MESSAGE_NS}${message.quads.length ? 'nonEmpty' : 'empty'}`)));
    if (envelopes[i + 1]) triples.push(triple(envelope, `${MESSAGE_NS}nextEnvelope`, envelopes[i + 1]));
    if (!message.quads.length) return;
    triples.push(triple(envelope, `${MESSAGE_NS}payload`, iri(`${envelope.v}/payload`)));
    const payload = new Struct('iri', [`${envelope.v}/payload`]), graphs = new Map();
    for (const [s, p, o, g] of message.quads) {
      let holder = payload;
      if (g !== DEFAULT_GRAPH) {
        const key = write(g);
        if (!graphs.has(key)) {
          const node = new Struct('iri', [`${envelope.v}/graph${graphs.size + 1}`]);
          graphs.set(key, node);
          described.push([payload, NAMED_GRAPH, node], [node, GRAPH_NAME, g]);
        }
        holder = graphs.get(key);
      }
      described.push([holder, PAYLOAD_TRIPLE, new Struct('triple', [s, p, o])]);
    }
  });
  if (!dataset) {
    for (const [s, p, o] of described) triples.push({ s: rdfTermToN3(s), p: rdfTermToN3(p), o: rdfTermToN3(o) });
    return { triples, prefixes, quads: triples.map((t) => [...tripleToEyemind(t), DEFAULT_GRAPH]) };
  }
  // A dataset holds RDF terms only: the ordered envelopes are an RDF
  // collection, its cells blank nodes of the log.
  const cells = envelopes.map((_, i) => new Struct('bnode', [scope, `envelopes${i + 1}`]));
  const quads = triples.map((t) => [...tripleToEyemind(t), DEFAULT_GRAPH]).map(([s, p, o, g]) =>
    p instanceof Struct && p.args[0] === `${MESSAGE_NS}orderedEnvelopes` ? [s, p, cells[0] ?? RDF_NIL, g] : [s, p, o, g]);
  envelopes.forEach((envelope, i) => quads.push([cells[i], RDF_FIRST, termToEyemind(envelope), DEFAULT_GRAPH],
    [cells[i], RDF_REST, cells[i + 1] ?? RDF_NIL, DEFAULT_GRAPH]));
  for (const [s, p, o] of described) quads.push([s, p, o, DEFAULT_GRAPH]);
  return { prefixes, quads, namedGraphs: [] };
}

export function parseRdfMessages(text, options = {}) {
  const messages = [];
  const reader = new RdfMessageReader({ ...options, onMessage: (m) => messages.push(m) });
  reader.write(text instanceof Uint8Array ? text : String(text));
  reader.finish();
  return { ...replayMessages(messages, options), messages };
}

// An RDF Message Log of messages, each its quads: VERSION "1.2-messages"
// and a MESSAGE delimiter between messages in Turtle, TriG, N-Triples and
// N-Quads, an rdf:RDF per message in RDF/XML, a line per message in
// NDJSON-LD, and message boundaries in Jelly, whose log is bytes; Jelly logs
// of the same physicalType concatenate into one. A final empty message needs
// one more delimiter, as a trailing delimiter alone opens no message.
export function writeRdfMessages(messages, { format = 'trig', prefixes = {}, physicalType } = {}) {
  if (format === 'jelly') {
    try {
      return writeJelly(messages.map((quads) => neutralQuads(quads)), { messages: true, namespaces: prefixes, physicalType });
    } catch (error) {
      throw new EyemindError(error.message);
    }
  }
  if (format === 'ndjson-ld') {
    return messages.map((quads) => `${quads.length ? JSON.stringify({ '@graph': JSON.parse(writeRdf(quads, { format: 'json-ld' })) }) : '{}'}\n`).join('');
  }
  // One YAML-LD document per message, each opened by ---.
  if (format === 'yaml-ld') return messages.map((quads) => writeRdf(quads, { format })).join('');
  if (format === 'rdf-xml') {
    let version = '1.0';
    const parts = messages.map((quads) => {
      const text = writeRdf(quads, { format: 'rdf-xml', prefixes });
      if (text.startsWith('<?xml version="1.1"')) version = '1.1';
      return text.replace(/^<\?xml[^>]*\?>\n/, '').replace(/^/gm, '  ').trimEnd();
    });
    return `<?xml version="${version}" encoding="utf-8"?>\n<rdfm:MessageLog xmlns:rdfm="https://w3c-cg.github.io/rsp/spec/messages#">\n` +
      parts.map((p) => `${p}\n`).join('') + '</rdfm:MessageLog>\n';
  }
  if (!['turtle', 'trig', 'n-triples', 'n-quads'].includes(format)) throw new EyemindError(`RDF Messages do not support the format ${format}`);
  const out = ['VERSION "1.2-messages"\n'];
  messages.forEach((quads, i) => {
    if (i > 0) out.push('MESSAGE\n');
    out.push(writeRdf(quads, { format, prefixes }));
  });
  if (messages.length && !messages.at(-1).length) out.push('MESSAGE\n');
  return out.join('');
}
