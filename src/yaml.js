// YAML-LD input: YAML 1.2 documents read as the JSON text of the JSON-LD
// documents they represent, following the YAML-LD 1.0 Working Draft
// (https://www.w3.org/TR/yaml-ld-10/). Plain scalars take
// the types of the YAML Core Schema; a tag outside it, an infinite or NaN
// number, a key that is not a string and an alias that would make a cycle are
// errors, and a timestamp is a string. Anchors and aliases are kept, each
// alias a copy, within a bound on the nodes a document may expand to.
// Integers are written digit for digit, so the JSON readers decide their
// exactness as for JSON text. Nothing in a document is executed.
//
// A stream of several documents is an RDF Message Log, one message per
// document, as https://w3c-cg.github.io/rsp/spec/serializations/yaml-ld
// defines it; YAML-LD 1.0 itself loads only a stream of one document.
import { EyemindError } from './terms.js';

// The nodes one document may expand to through its aliases, and how deeply
// collections may nest.
const MAX_NODES = 1000000;
const MAX_DEPTH = 1000;

// A YAML-LD error, with the code YAML-LD 1.0 gives it: mapping-key-error,
// invalid encoding, or else loading document failed.
export class YamlLdError extends EyemindError {
  constructor(message, code = 'loading document failed') {
    super(message);
    this.code = code;
  }
}

// No content where a node could stand: an empty node, which is null.
const EMPTY = Symbol('empty');

const CORE_TAGS = new Set(['str', 'int', 'float', 'bool', 'null', 'map', 'seq'].map((name) => `tag:yaml.org,2002:${name}`));
const FLOW_INDICATORS = ',[]{}';

// Whether a character separates: white space, a line break or the end.
const separates = (c) => c === undefined || c === ' ' || c === '\t' || c === '\n';

class YamlParser {
  // extended reads the tags of the informative YAML-LD Extended Profile.
  constructor(text, { extended = false } = {}) {
    this.extended = extended;
    this.handles = new Map();
    this.text = String(text).replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
    this.pos = 0;
    this.anchors = new Map();
    this.nodes = 0;
    this.depth = 0;
  }

  error(message, at = this.pos, code = undefined) {
    const line = this.text.slice(0, at).split('\n').length;
    throw new YamlLdError(`YAML-LD line ${line}: ${message}`, code);
  }

  get char() {
    return this.text[this.pos];
  }

  column(at = this.pos) {
    return at - this.text.lastIndexOf('\n', at - 1) - 1;
  }

  atLineStart(at = this.pos) {
    return at === 0 || this.text[at - 1] === '\n';
  }

  // A document marker, --- or ..., at the start of a line.
  marker(at = this.pos) {
    if (!this.atLineStart(at)) return null;
    for (const mark of ['---', '...']) {
      if (this.text.startsWith(mark, at) && separates(this.text[at + 3])) return mark;
    }
    return null;
  }

  count(n = 1) {
    this.nodes += n;
    if (this.nodes > MAX_NODES) this.error(`a document expands to more than ${MAX_NODES} nodes`);
  }

  // White space and a comment on the current line; a comment needs white
  // space or the start of a line before it.
  skipInline() {
    const start = this.pos;
    while (this.char === ' ' || this.char === '\t') this.pos++;
    if (this.char === '#' && (this.pos > start || this.atLineStart() || separates(this.text[this.pos - 1]))) {
      while (this.pos < this.text.length && this.char !== '\n') this.pos++;
    }
  }

  // The rest of the current line, which must hold nothing but white space
  // and a comment; afterwards the position is at the start of a line.
  finishLine() {
    if (this.atLineStart()) return;
    this.skipInline();
    if (this.pos < this.text.length && this.char !== '\n') this.error(`unexpected ${JSON.stringify(this.char)}`);
    if (this.char === '\n') this.pos++;
  }

  // From the start of a line, skip lines that are blank or hold only a
  // comment. Returns the indentation of the next line with content, the
  // position left at that line's start, or null at the end of the text.
  nextContent() {
    for (;;) {
      if (this.pos >= this.text.length) return null;
      let at = this.pos;
      while (this.text[at] === ' ') at++;
      if (this.text[at] === '\t') {
        let after = at;
        while (this.text[after] === ' ' || this.text[after] === '\t') after++;
        if (this.text[after] !== '\n' && this.text[after] !== '#' && after < this.text.length) this.error('tabs cannot indent YAML', at);
        at = after;
      }
      if (at >= this.text.length) {
        this.pos = at;
        return null;
      }
      if (this.text[at] === '\n' || this.text[at] === '#') {
        const end = this.text.indexOf('\n', at);
        this.pos = end < 0 ? this.text.length : end + 1;
        continue;
      }
      return at - this.pos;
    }
  }

  // Every document of the stream; an empty explicit document is null.
  stream() {
    const documents = [];
    for (;;) {
      if (this.nextContent() === null) break;
      if (this.char === '%') {
        this.directive();
        continue;
      }
      let explicit = false;
      if (this.marker() === '---') {
        this.pos += 3;
        explicit = true;
      } else if (this.marker() === '...') {
        this.pos += 3;
        this.finishLine();
        continue;
      }
      const value = this.blockNode(-1, false, true);
      if (value !== EMPTY || explicit) documents.push(value === EMPTY ? null : value);
      // Tag directives, anchors and the expansion budget hold for one document.
      this.handles = new Map();
      this.anchors.clear();
      this.nodes = 0;
      this.finishLine();
      if (this.nextContent() === null) break;
      if (this.marker() === '...') {
        this.pos += 3;
        this.finishLine();
      } else if (this.marker() !== '---') {
        this.error('a document has content after its root node');
      }
    }
    return documents;
  }

  directive() {
    const end = this.text.indexOf('\n', this.pos);
    const line = this.text.slice(this.pos, end < 0 ? this.text.length : end).replace(/\s+#.*$/, '').trim();
    if (/^%TAG\b/.test(line)) {
      if (!this.extended) this.error('YAML-LD needs no tag directives; tags outside the YAML Core Schema are errors');
      const [, handle, prefix] = /^%TAG[ \t]+(!(?:[A-Za-z0-9-]*!)?)[ \t]+(\S+)$/.exec(line) ?? [];
      if (!handle) this.error(`a malformed tag directive: ${line}`);
      this.handles.set(handle, decodeURIComponent(prefix));
    }
    if (/^%YAML\b/.test(line) && !/^%YAML[ \t]+1\.\d+$/.test(line)) this.error(`unsupported YAML version: ${line}`);
    this.pos = end < 0 ? this.text.length : end + 1;
  }

  // A node in block context. parentIndent is the indentation of the node
  // that holds it: its content, when on later lines, is indented further,
  // except a sequence that is a mapping's value (sameIndentSequence).
  // inline says the node may start a block mapping on the current line.
  blockNode(parentIndent, sameIndentSequence, inline) {
    if (++this.depth > MAX_DEPTH) this.error(`collections nest more than ${MAX_DEPTH} deep`);
    try {
      this.skipInline();
      let properties = this.properties();
      // The content, or more properties, on later lines.
      while (this.pos >= this.text.length || this.char === '\n') {
        this.finishLine();
        const indent = this.nextContent();
        const sequence = indent === parentIndent && sameIndentSequence && this.isSequenceEntry(this.pos + indent);
        if (indent === null || this.marker() || (indent <= parentIndent && !sequence)) return this.apply(properties, EMPTY);
        this.pos += indent;
        if (properties.anchor || properties.tag) return this.apply(properties, this.content(parentIndent, true));
        properties = this.properties();
        if (!properties.anchor && !properties.tag) return this.apply(properties, this.content(parentIndent, true));
        inline = true;
      }
      return this.apply(properties, this.content(parentIndent, inline));
    } finally {
      this.depth--;
    }
  }

  isSequenceEntry(at) {
    return this.text[at] === '-' && separates(this.text[at + 1]);
  }

  // A node's anchor and tag, in either order.
  properties() {
    let anchor = null;
    let tag = null;
    for (;;) {
      if (this.char === '&' && anchor === null) {
        const start = ++this.pos;
        while (!separates(this.char) && !FLOW_INDICATORS.includes(this.char)) this.pos++;
        if (this.pos === start) this.error('an anchor needs a name');
        anchor = this.text.slice(start, this.pos);
        // The new occurrence supersedes the old one immediately; an alias
        // inside its node would make a cycle until the node is complete.
        this.anchors.delete(anchor);
      } else if (this.char === '!' && tag === null) {
        tag = this.tag();
      } else {
        return { anchor, tag };
      }
      this.skipInline();
    }
  }

  tag() {
    const start = this.pos;
    if (this.text.startsWith('!<', this.pos)) {
      const end = this.text.indexOf('>', this.pos);
      if (end < 0) this.error('a verbatim tag needs its closing >');
      this.pos = end + 1;
      const tag = this.text.slice(start + 2, end);
      if (!CORE_TAGS.has(tag) && !this.extended) this.error(`the tag ${tag} is outside the YAML Core Schema`, start);
      return tag;
    }
    this.pos++;
    while (!separates(this.char) && !FLOW_INDICATORS.includes(this.char)) this.pos++;
    const text = this.text.slice(start, this.pos);
    if (text === '!') return '!';
    const name = /^!!([A-Za-z]+)$/.exec(text)?.[1];
    const core = name ? `tag:yaml.org,2002:${name}` : null;
    if (core && CORE_TAGS.has(core)) return core;
    // The Extended Profile: a declared handle, the secondary handle or a
    // local tag names a tag outside the Core Schema.
    const [, handle, suffix] = /^(!(?:[A-Za-z0-9-]*!)?)(.*)$/.exec(text);
    if (!this.extended || (handle.length > 2 && !this.handles.has(handle))) this.error(`the tag ${text} is outside the YAML Core Schema`, start);
    return `${this.handles.get(handle) ?? (handle === '!!' ? 'tag:yaml.org,2002:' : '!')}${suffix}`;
  }

  // A node's content at the current position: an alias, a flow collection,
  // a block scalar, a block sequence or mapping, or a scalar.
  content(parentIndent, inline) {
    const column = this.column();
    const c = this.char;
    if (c === '*') return this.alias();
    if (c === '[' || c === '{') {
      const value = this.flowCollection();
      if (this.implicitKeyFollows()) this.error('a mapping key must be a string', this.pos, 'mapping-key-error');
      return value;
    }
    if (c === '|' || c === '>') return this.blockScalar(parentIndent);
    if (c === '-' && separates(this.text[this.pos + 1])) {
      if (!inline) this.error('a sequence cannot start on the line of its key');
      return this.sequence(column);
    }
    if (c === '?' && separates(this.text[this.pos + 1])) {
      if (!inline) this.error('a mapping cannot start on the line of its key');
      return this.mapping(column, this.explicitKey(column));
    }
    const start = this.pos;
    const scalar = c === '"' || c === "'" ? this.quoted() : this.plain(parentIndent, false);
    if (this.implicitKeyFollows()) {
      if (!inline) this.error('a mapping cannot start on the line of its key', start);
      return this.mapping(column, this.keyOf(scalar, start));
    }
    return scalar;
  }

  implicitKeyFollows() {
    let at = this.pos;
    while (this.text[at] === ' ' || this.text[at] === '\t') at++;
    return this.text[at] === ':' && separates(this.text[at + 1]);
  }

  // An explicit key, ? Key, its value on a later line, : Value, at the same
  // column. Like any YAML-LD key, it must be a string.
  explicitKey(column) {
    const at = this.pos;
    this.pos++;
    const key = this.blockNode(column, false, true);
    if (typeof key !== 'string') this.error('a mapping key must be a string', at, 'mapping-key-error');
    this.finishLine();
    const indent = this.nextContent();
    if (indent !== column || this.text[this.pos + indent] !== ':' || !separates(this.text[this.pos + indent + 1])) {
      this.error('an explicit key needs its : value on the next line', at);
    }
    this.pos += indent;
    return key;
  }

  keyOf(scalar, at) {
    if (scalar.multiline) this.error('a mapping key fits on one line', at);
    const key = this.resolve(scalar, null);
    if (typeof key !== 'string') this.error(`a mapping key must be a string; quote ${scalar.text}`, at, 'mapping-key-error');
    return key;
  }

  mapping(column, firstKey) {
    const map = new Map();
    let key = firstKey;
    let at = this.pos;
    for (;;) {
      this.skipInline();
      this.pos++; // the colon
      const value = this.blockNode(column, true, false);
      if (map.has(key)) this.error(`the key ${JSON.stringify(key)} is used twice`, at);
      map.set(key, value === EMPTY ? null : value);
      this.count();
      this.finishLine();
      const indent = this.nextContent();
      if (indent === null || this.marker() || indent < column) break;
      if (indent > column) this.error('a mapping entry is indented more than the mapping', this.pos + indent);
      this.pos += indent;
      at = this.pos;
      const c = this.char;
      if (c === '-' && separates(this.text[this.pos + 1])) {
        this.pos -= indent;
        break;
      }
      if (c === '?' && separates(this.text[this.pos + 1])) {
        key = this.explicitKey(column);
        continue;
      }
      const scalar = c === '"' || c === "'" ? this.quoted() : this.plain(column, true);
      if (!this.implicitKeyFollows()) this.error('a mapping entry needs a key followed by a colon', at);
      key = this.keyOf(scalar, at);
    }
    return map;
  }

  sequence(column) {
    const list = [];
    for (;;) {
      this.pos++; // the dash
      const value = this.blockNode(column, false, true);
      list.push(value === EMPTY ? null : value);
      this.count();
      this.finishLine();
      const indent = this.nextContent();
      if (indent === null || this.marker() || indent < column) break;
      if (indent > column) this.error('a sequence entry is indented more than the sequence', this.pos + indent);
      if (!this.isSequenceEntry(this.pos + indent)) break;
      this.pos += indent;
    }
    return list;
  }

  alias() {
    const start = ++this.pos;
    while (!separates(this.char) && !FLOW_INDICATORS.includes(this.char)) this.pos++;
    const name = this.text.slice(start, this.pos);
    if (!this.anchors.has(name)) this.error(`the alias *${name} names no anchor before it, or would make a cycle`, start - 1);
    return this.copy(this.anchors.get(name));
  }

  // An alias stands for a copy of its node.
  copy(value) {
    this.count();
    if (Array.isArray(value)) return value.map((item) => this.copy(item));
    if (value instanceof Map) return new Map([...value].map(([key, item]) => [key, this.copy(item)]));
    return value;
  }

  // A plain scalar; in block context it continues on lines indented more
  // than parentIndent, which fold into single spaces.
  plain(parentIndent, key, flow = false) {
    const start = this.pos;
    const c = this.char;
    // The other indicators start what content() reads before a plain scalar.
    if (c === '%' || c === '@' || c === '`') this.error(`a plain scalar cannot start with ${c}`);
    const line = () => {
      const from = this.pos;
      while (this.pos < this.text.length && this.char !== '\n') {
        const ch = this.char;
        if (ch === ':' && (separates(this.text[this.pos + 1]) || (flow && FLOW_INDICATORS.includes(this.text[this.pos + 1])))) break;
        if (ch === '#' && separates(this.text[this.pos - 1])) break;
        if (flow && FLOW_INDICATORS.includes(ch)) break;
        this.pos++;
      }
      return this.text.slice(from, this.pos).replace(/[ \t]+$/, '');
    };
    let text = line();
    if (text === '' && this.pos === start) this.error(`unexpected ${JSON.stringify(c ?? 'end of text')}`);
    let multiline = false;
    if (!key) {
      // Continuation lines, while the scalar's line ended at a line break.
      for (;;) {
        let at = this.pos;
        while (this.text[at] === ' ' || this.text[at] === '\t') at++;
        if (this.text[at] !== '\n') break;
        let breaks = 0;
        let next = at;
        let indent = 0;
        for (;;) {
          next++;
          indent = 0;
          while (this.text[next] === ' ') { next++; indent++; }
          while (this.text[next] === '\t') next++;
          if (this.text[next] === '\n') { breaks++; continue; }
          break;
        }
        const ch = this.text[next];
        const lineStart = next - indent;
        if (next >= this.text.length || ch === '#' || (!flow && indent <= parentIndent) || this.marker(lineStart)) break;
        if (flow && FLOW_INDICATORS.includes(ch)) break;
        this.pos = next;
        const more = line();
        if (more === '') { this.pos = at; break; }
        text += breaks ? '\n'.repeat(breaks) : ' ';
        text += more;
        multiline = true;
      }
    }
    return { text, plain: true, multiline };
  }

  // A single- or double-quoted scalar, whose line breaks fold.
  quoted() {
    const quote = this.char;
    const start = this.pos++;
    let out = '';
    for (;;) {
      if (this.pos >= this.text.length) this.error('a quoted scalar is not closed', start);
      const c = this.text[this.pos];
      if (c === quote) {
        if (quote === "'" && this.text[this.pos + 1] === "'") {
          out += "'";
          this.pos += 2;
          continue;
        }
        this.pos++;
        break;
      }
      if (c === '\n') {
        out = out.replace(/[ \t]+$/, '');
        let breaks = 0;
        this.pos++;
        for (;;) {
          if (this.marker()) this.error('a document marker interrupts a quoted scalar');
          while (this.char === ' ' || this.char === '\t') this.pos++;
          if (this.char === '\n') { breaks++; this.pos++; continue; }
          break;
        }
        out += breaks ? '\n'.repeat(breaks) : ' ';
        continue;
      }
      if (quote === '"' && c === '\\') {
        const e = this.text[this.pos + 1];
        if (e === '\n') {
          this.pos += 2;
          while (this.char === ' ' || this.char === '\t') this.pos++;
          continue;
        }
        const simple = { 0: '\0', a: '\x07', b: '\b', t: '\t', '\t': '\t', n: '\n', v: '\v', f: '\f', r: '\r', e: '\x1b', ' ': ' ',
          '"': '"', '/': '/', '\\': '\\', N: '\u0085', _: '\u00a0', L: '\u2028', P: '\u2029' };
        if (e in simple) {
          out += simple[e];
          this.pos += 2;
          continue;
        }
        const digits = { x: 2, u: 4, U: 8 }[e];
        const hex = digits && this.text.slice(this.pos + 2, this.pos + 2 + digits);
        if (!digits || !/^[0-9a-fA-F]+$/.test(hex) || hex.length !== digits) this.error(`an unknown escape \\${e ?? ''}`);
        const code = parseInt(hex, 16);
        if (code > 0x10ffff) this.error(`the escape \\${e}${hex} is no Unicode code point`);
        out += String.fromCodePoint(code);
        this.pos += 2 + digits;
        continue;
      }
      out += c;
      this.pos++;
    }
    return { text: out, plain: false, multiline: false };
  }

  // A literal (|) or folded (>) block scalar, with its chomping and
  // indentation indicators.
  blockScalar(parentIndent) {
    const folded = this.char === '>';
    this.pos++;
    let chomp = 'clip';
    let explicit = null;
    for (let k = 0; k < 2; k++) {
      const c = this.char;
      if (c === '+' || c === '-') {
        chomp = c === '+' ? 'keep' : 'strip';
        this.pos++;
      } else if (c >= '1' && c <= '9') {
        explicit = Number(c);
        this.pos++;
      }
    }
    if (!separates(this.char) && this.char !== '#') this.error('a block scalar header holds only its indicators and a comment');
    this.finishLine();
    // The lines of the scalar: those blank or indented at least as much as
    // its content, which the first nonblank line sets.
    let indent = explicit === null ? null : Math.max(parentIndent + explicit, 0);
    const lines = [];
    let finalBreak = false;
    for (;;) {
      if (this.pos >= this.text.length) break;
      const end = this.text.indexOf('\n', this.pos);
      const raw = this.text.slice(this.pos, end < 0 ? this.text.length : end);
      const spaces = raw.length - raw.replace(/^ +/, '').length;
      const blank = spaces === raw.length;
      if (!blank) {
        if (indent === null) {
          if (spaces <= parentIndent) break;
          indent = spaces;
        }
        if (spaces < indent || this.marker()) break;
      }
      lines.push(blank ? raw.slice(indent ?? raw.length) : raw.slice(indent));
      finalBreak = end >= 0;
      this.pos = end < 0 ? this.text.length : end + 1;
    }
    let last = lines.length;
    while (last > 0 && lines[last - 1] === '') last--;
    const content = lines.slice(0, last);
    const trailing = lines.length - last;
    let text;
    if (!folded) {
      text = content.join('\n');
    } else {
      text = '';
      let pending = 0;
      let started = false;
      let previousMore = false;
      for (const line of content) {
        if (line === '') {
          pending++;
          continue;
        }
        const more = line[0] === ' ' || line[0] === '\t';
        if (!started) text += '\n'.repeat(pending);
        else if (pending === 0) text += more || previousMore ? '\n' : ' ';
        else text += '\n'.repeat(more || previousMore ? pending + 1 : pending);
        text += line;
        pending = 0;
        started = true;
        previousMore = more;
      }
    }
    const lastBreak = last > 0 && (trailing > 0 || finalBreak) ? '\n' : '';
    const trailingBreaks = trailing - (trailing > 0 && !finalBreak ? 1 : 0);
    if (chomp !== 'strip') text += lastBreak;
    if (chomp === 'keep') text += '\n'.repeat(trailingBreaks);
    return { text, plain: false, multiline: true };
  }

  // A flow sequence or mapping, which may span lines.
  flowCollection() {
    const open = this.char;
    const close = open === '[' ? ']' : '}';
    const start = this.pos++;
    const map = open === '{' ? new Map() : null;
    const list = map ? null : [];
    if (++this.depth > MAX_DEPTH) this.error(`collections nest more than ${MAX_DEPTH} deep`);
    for (;;) {
      this.flowSpace(start);
      if (this.char === close) {
        this.pos++;
        break;
      }
      const at = this.pos;
      if (!map && this.char === ',') this.error('a flow sequence entry needs a node', at);
      const node = this.flowNode(start);
      this.flowSpace(start);
      if (map || this.char === ':') {
        let value = null;
        if (this.char === ':') {
          this.pos++;
          this.flowSpace(start);
          if (this.char !== ',' && this.char !== close) value = this.flowNode(start);
        }
        if (typeof node !== 'string') this.error('a mapping key must be a string', at, 'mapping-key-error');
        if (map) {
          if (map.has(node)) this.error(`the key ${JSON.stringify(node)} is used twice`, at);
          map.set(node, value);
        } else list.push(new Map([[node, value]]));
      } else {
        list.push(node);
      }
      this.count();
      this.flowSpace(start);
      if (this.char === ',') this.pos++;
      else if (this.char !== close) this.error(`expected , or ${close}`);
    }
    this.depth--;
    return map ?? list;
  }

  flowSpace(start) {
    for (;;) {
      while (this.char === ' ' || this.char === '\t' || this.char === '\n') this.pos++;
      if (this.char === '#' && separates(this.text[this.pos - 1])) {
        while (this.pos < this.text.length && this.char !== '\n') this.pos++;
        continue;
      }
      if (this.pos >= this.text.length || (this.column() === 0 && this.marker())) this.error('a flow collection is not closed', start);
      return;
    }
  }

  flowNode(start) {
    const properties = this.properties();
    this.flowSpace(start);
    const c = this.char;
    let value;
    if (c === '[' || c === '{') value = this.flowCollection();
    else if (c === '*') value = this.alias();
    else if (c === '"' || c === "'") value = this.quoted();
    else if (c === ',' || c === ']' || c === '}' || c === ':') value = EMPTY;
    else value = this.plain(-1, false, true);
    return this.apply(properties, value);
  }

  // A node's value with its tag applied; an anchor names it for aliases.
  apply({ anchor, tag }, value) {
    // A tag outside the Core Schema, read in the Extended Profile, leaves
    // its node as the Core Schema reads it.
    if (tag !== null && tag !== '!' && !CORE_TAGS.has(tag)) tag = null;
    let result;
    if (value === EMPTY) result = tag === 'tag:yaml.org,2002:str' || tag === '!' ? '' : this.resolve({ text: '', plain: true }, tag);
    else if (Array.isArray(value)) {
      if (tag && tag !== 'tag:yaml.org,2002:seq' && tag !== '!') this.error(`a sequence cannot have the tag ${tag}`);
      result = value;
    } else if (value instanceof Map) {
      if (tag && tag !== 'tag:yaml.org,2002:map' && tag !== '!') this.error(`a mapping cannot have the tag ${tag}`);
      result = value;
    } else if (value !== null && typeof value === 'object' && 'text' in value) {
      result = this.resolve(value, tag);
    } else {
      result = value;
    }
    if (anchor !== null) this.anchors.set(anchor, result);
    return result;
  }

  // A scalar's value: a quoted or block scalar, or one tagged !, is a
  // string; a plain one takes its type from the YAML Core Schema.
  resolve({ text, plain }, tag) {
    if (tag === 'tag:yaml.org,2002:seq' || tag === 'tag:yaml.org,2002:map') this.error(`a scalar cannot have the tag ${tag}`);
    if (tag === 'tag:yaml.org,2002:str' || tag === '!' || (!plain && tag === null)) return text;
    const want = tag === null ? null : tag.slice('tag:yaml.org,2002:'.length);
    if (/^[-+]?\.(?:inf|Inf|INF)$|^\.(?:nan|NaN|NAN)$/.test(text) && (want === null || want === 'float')) {
      this.error(`YAML-LD has no infinite or NaN numbers: ${text}`);
    }
    if ((want === null || want === 'null') && /^(?:null|Null|NULL|~|)$/.test(text)) return null;
    if ((want === null || want === 'bool') && /^(?:true|True|TRUE)$/.test(text)) return true;
    if ((want === null || want === 'bool') && /^(?:false|False|FALSE)$/.test(text)) return false;
    if (want === null || want === 'int' || want === 'float') {
      let integer = null;
      if (/^[-+]?[0-9]+$/.test(text)) integer = BigInt(text.replace(/^\+/, ''));
      else if (/^0o[0-7]+$/.test(text)) integer = BigInt(text);
      else if (/^0x[0-9a-fA-F]+$/.test(text)) integer = BigInt(text);
      if (integer !== null && want !== 'float') return integer;
      if (integer !== null) {
        const number = Number(integer);
        if (!Number.isFinite(number)) this.error(`YAML-LD has no infinite or NaN numbers: ${text}`);
        return number;
      }
      if (want !== 'int' && /^[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)(?:[eE][-+]?[0-9]+)?$/.test(text)) {
        const number = Number(text);
        if (!Number.isFinite(number)) this.error(`YAML-LD has no infinite or NaN numbers: ${text}`);
        return number;
      }
    }
    if (want !== null) this.error(`${JSON.stringify(text)} is not a valid !!${want}`);
    return text;
  }
}

// A value as JSON text: integers digit for digit, other numbers as JSON
// writes them, -0.0 kept apart from 0.
function jsonText(value) {
  if (value === null) return 'null';
  if (typeof value === 'boolean') return String(value);
  if (typeof value === 'bigint') return value.toString();
  if (typeof value === 'number') return Object.is(value, -0) ? '-0.0' : JSON.stringify(value);
  if (typeof value === 'string') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(jsonText).join(',')}]`;
  return `{${[...value].map(([key, item]) => `${JSON.stringify(key)}:${jsonText(item)}`).join(',')}}`;
}

// The documents of a YAML stream, as JSON text each. The top-level node of a
// YAML-LD document is a mapping, a sequence or null. With extended, tags of
// the informative Extended Profile are read, without changing the values.
export function yamlDocuments(text, { extended = false } = {}) {
  return new YamlParser(text, { extended }).stream().map((document) => {
    if (document !== null && typeof document !== 'object') {
      throw new YamlLdError('the top-level node of a YAML-LD document is a mapping, a sequence or null');
    }
    return jsonText(document);
  });
}

// The JSON text of a YAML-LD document. A stream holds one document, or none,
// which is null; a stream of several is an RDF Message Log.
export function yamlLdJson(text, options = {}) {
  const documents = yamlDocuments(text, options);
  if (documents.length > 1) {
    throw new YamlLdError(`a YAML-LD stream of ${documents.length} documents is an RDF Message Log, read one message per document`);
  }
  return documents[0] ?? 'null';
}

// The text of a YAML-LD file's bytes, which must be UTF-8.
export function decodeYamlLd(bytes, { decoder = new TextDecoder('utf-8', { fatal: true }), stream = false } = {}) {
  try {
    return decoder.decode(bytes, { stream });
  } catch {
    throw new YamlLdError('a YAML-LD stream is encoded in UTF-8', 'invalid encoding');
  }
}

// A JSON value written as a YAML-LD document, block style, opened by ---
// so that documents written one after another form a stream. A string is
// written plain only where the YAML Core Schema reads it back as the same
// string, and in double quotes otherwise.
export function yamlText(value) {
  return `---\n${yamlNode(value, 0)}`;
}

const PLAIN_UNSAFE = /^(?:null|Null|NULL|~|true|True|TRUE|false|False|FALSE|[-+]?[0-9]+|0o[0-7]+|0x[0-9a-fA-F]+|[-+]?(?:\.[0-9]+|[0-9]+(?:\.[0-9]*)?)(?:[eE][-+]?[0-9]+)?|[-+]?\.(?:inf|Inf|INF)|\.(?:nan|NaN|NAN))$/;

function yamlScalar(value) {
  if (value === null) return 'null';
  if (typeof value === 'boolean') return String(value);
  if (typeof value === 'bigint') return value.toString();
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) throw new EyemindError('YAML-LD has no infinite or NaN numbers');
    return Object.is(value, -0) ? '-0.0' : JSON.stringify(value);
  }
  const text = String(value);
  const plain = text !== '' && !PLAIN_UNSAFE.test(text) && !/^[-?:,[\]{}#&*!|>'"%@`\s]/.test(text) && !/^(?:---|\.\.\.)/.test(text) &&
    !/\s$|: |:$| #|[\u0000-\u001f\u007f-\u009f\u2028\u2029\ufeff\ud800-\udfff]/.test(text);
  return plain ? text : JSON.stringify(text);
}

// A node starting at column indent, its first line without indentation.
function yamlNode(value, indent) {
  const pad = ' '.repeat(indent);
  if (Array.isArray(value)) {
    if (!value.length) return '[]\n';
    return value.map((item, i) => `${i ? pad : ''}- ${yamlNode(item, indent + 2)}`).join('');
  }
  if (value !== null && typeof value === 'object') {
    const entries = value instanceof Map ? [...value] : Object.entries(value);
    if (!entries.length) return '{}\n';
    return entries.map(([key, item], i) => {
      const nested = item !== null && typeof item === 'object' && (Array.isArray(item) ? item.length : (item instanceof Map ? item.size : Object.keys(item).length));
      const rest = nested ? `\n${' '.repeat(indent + 2)}${yamlNode(item, indent + 2)}` : ` ${yamlNode(item, indent)}`;
      return `${i ? pad : ''}${yamlScalar(key)}:${rest}`;
    }).join('');
  }
  return `${yamlScalar(value)}\n`;
}

// Splits a YAML stream into the text of each document at its document
// markers, which YAML forbids anywhere else at the start of a line, so a log
// is read one message at a time. A document opened by --- counts even when
// empty; text that holds only comments and directives is no document.
export class YamlDocumentSplitter {
  constructor(onDocument) {
    this.onDocument = onDocument;
    this.lines = [];
    this.rest = '';
    this.first = true;
    this.stopped = false;
    this.explicit = false;
    this.content = false;
  }

  write(text) {
    this.rest += text;
    for (let end = this.rest.search(/[\r\n]/); end >= 0 && !this.stopped; end = this.rest.search(/[\r\n]/)) {
      // A CR at the end of a chunk may be the first half of a CRLF.
      if (this.rest[end] === '\r' && end + 1 === this.rest.length) break;
      const line = this.rest.slice(0, end);
      this.rest = this.rest.slice(end + (this.rest.slice(end, end + 2) === '\r\n' ? 2 : 1));
      this.line(line, '\n');
    }
  }

  finish() {
    if (this.stopped) return;
    if (this.rest.endsWith('\r')) this.line(this.rest.slice(0, -1), '\n');
    else if (this.rest !== '') this.line(this.rest, '');
    this.rest = '';
    this.flush();
  }

  line(line, ending) {
    if (this.first) {
      line = line.replace(/^\uFEFF/, '');
      this.first = false;
    }
    if (/^---(?:[ \t]|$)/.test(line)) {
      if (this.content || this.explicit) this.flush();
      if (this.stopped) return;
      this.lines.push(line + ending);
      this.explicit = true;
      if (line.replace(/^---/, '').replace(/[ \t]+#.*$/, '').trim() !== '') this.content = true;
      return;
    }
    this.lines.push(line + ending);
    if (/^\.\.\.(?:[ \t]|$)/.test(line)) {
      this.flush();
      return;
    }
    if (!/^[ \t]*(?:#.*)?$/.test(line) && !/^%/.test(line)) this.content = true;
  }

  flush() {
    if (!this.stopped && (this.content || this.explicit)) this.stopped = this.onDocument(this.lines.join('')) === false;
    this.lines = [];
    this.explicit = false;
    this.content = false;
  }
}

// Whether a YAML stream read in chunks holds more than one document, an RDF
// Message Log: known once a second document opens, or at the end.
export class YamlLogProbe {
  constructor() {
    this.documents = 0;
    this.splitter = new YamlDocumentSplitter(() => { this.documents++; });
  }

  write(text) {
    this.splitter.write(text);
  }

  finish() {
    this.splitter.finish();
  }

  get isLog() {
    return this.documents + (this.splitter.content || this.splitter.explicit ? 1 : 0) > 1;
  }
}

export function isYamlMessageLog(text) {
  const probe = new YamlLogProbe();
  probe.write(String(text));
  probe.finish();
  return probe.isLog;
}
