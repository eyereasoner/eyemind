// Jelly-RDF in eyemind: the binary RDF stream format of Jelly, read in its
// column layout (Jelly-RDF 1.2) and its row layout (Jelly-RDF 1.0 and 1.1),
// and written in the column layout. The Protocol Buffers wire format is read
// and written here, from the messages of rdf.proto, without a library.
// Statements are [subject, predicate, object, graph] of neutral terms (see
// rdf.js), graph null for the default graph.
// https://w3id.org/jelly/1.2.0/specification/serialization

const RDF = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
const XSD_STRING = 'http://www.w3.org/2001/XMLSchema#string';
const MAX_ROWS = 2 ** 27 - 1;
const MAX_DEPTH = 64;
// The largest lookup tables eyemind allocates for a stream it reads.
const LIMITS = { name: 1 << 20, prefix: 1 << 16, datatype: 1 << 12 };

const fail = (message) => { throw new SyntaxError(`Jelly: ${message}`); };
const utf8 = new TextDecoder('utf-8', { fatal: true });
const encoder = new TextEncoder();

// --- Protocol Buffers ----------------------------------------------------

// The messages of rdf.proto that eyemind reads: field number to name and
// type. A type is 'uint', 'bool', 'string', 'bytes', 'empty', 'range' (the
// position of a message read later), or a message; a name ending in [] is
// repeated.
const IRI = { 1: 'prefix_id:uint', 2: 'name_id:uint' };
const LITERAL = { 1: 'lex:string', 2: 'langtag:string', 3: 'datatype:uint', 4: 'direction:uint' };
const TRIPLE_TERM = { 1: ['s_iri', IRI], 2: 's_bnode:string', 5: ['p_iri', IRI], 9: ['o_iri', IRI], 10: 'o_bnode:string', 11: ['o_literal', LITERAL] };
TRIPLE_TERM[12] = ['o_triple_term', TRIPLE_TERM];
const TRIPLE = {
  1: ['s_iri', IRI], 2: 's_bnode:string', 3: ['s_literal', LITERAL], 5: ['p_iri', IRI], 6: 'p_bnode:string', 7: ['p_literal', LITERAL],
  9: ['o_iri', IRI], 10: 'o_bnode:string', 11: ['o_literal', LITERAL],
};
TRIPLE[4] = ['s_triple_term', TRIPLE];
TRIPLE[8] = ['p_triple_term', TRIPLE];
TRIPLE[12] = ['o_triple_term', TRIPLE];
const QUAD = { ...TRIPLE, 13: ['g_iri', IRI], 14: 'g_bnode:string', 15: 'g_default_graph:empty', 16: ['g_literal', LITERAL] };
const ROW_TERMS = ['s', 'p', 'o', 'g'].map((position) => ['iri', 'bnode', 'literal', 'triple_term'].map((kind) => `${position}_${kind}`));
const GRAPH_START = { 1: ['g_iri', IRI], 2: 'g_bnode:string', 3: 'g_default_graph:empty', 4: ['g_literal', LITERAL] };
const OPTIONS = {
  1: 'stream_name:string', 2: 'physical_type:uint', 3: 'generalized_statements:bool', 4: 'rdf_star:bool', 5: 'stream_type:uint',
  6: 'rdf_version:uint', 9: 'max_name_table_size:uint', 10: 'max_prefix_table_size:uint', 11: 'max_datatype_table_size:uint',
  14: 'logical_type:uint', 15: 'version:uint',
};
const NAMESPACE = { 1: 'name:string', 2: ['value', IRI] };
const ENTRY = { 1: 'id:uint', 2: 'value:string' };
const PACKED = { 1: 'id:uint', 2: 'values[]:string' };
const COLUMN = {
  1: 'kinds:bytes', 2: 'layouts[]:uint', 3: 'name_ids[]:uint', 4: 'prefix_ids[]:uint', 5: 'lex_values[]:string',
  6: 'literal_kinds[]:uint', 7: 'langtags[]:string', 8: 'langtag_directions[]:uint', 9: 'bnodes[]:string', 10: ['triple_terms[]', TRIPLE_TERM],
};
const BATCH = {
  1: 'row_count:uint', 2: ['names[]', PACKED], 3: ['prefixes[]', PACKED], 4: ['datatypes[]', PACKED], 5: ['namespaces[]', NAMESPACE],
  6: ['subjects', COLUMN], 7: ['predicates', COLUMN], 8: ['objects', COLUMN], 9: ['graphs', COLUMN], 15: 'message_lengths[]:uint',
};
const ROW = {
  1: ['options', OPTIONS], 2: ['triple', TRIPLE], 3: ['quad', QUAD], 4: ['graph_start', GRAPH_START], 5: 'graph_end:empty',
  6: ['namespace', NAMESPACE], 9: ['name', ENTRY], 10: ['prefix', ENTRY], 11: ['datatype', ENTRY],
};
// The rows and the column batch of a frame are read directly by readRows
// and BatchReader; their schemas serve the rarer rows, and to check the
// wire of a stream that fails.
const FRAME = { 1: 'rows[]:range', 2: 'columns:range', 15: 'metadata[]:bytes' };

const fieldSchemas = new WeakMap();

function fieldsOf(schema) {
  let fields = fieldSchemas.get(schema);
  if (fields) return fields;
  fields = [];
  fieldSchemas.set(schema, fields);
  for (const [field, spec] of Object.entries(schema)) {
    const [label, type] = typeof spec === 'string' ? spec.split(':') : spec;
    const repeated = label.endsWith('[]');
    fields[field] = { name: repeated ? label.slice(0, -2) : label, repeated, type: typeof type === 'object' ? fieldsOf(type) : type };
  }
  return fields;
}

const FRAME_FIELDS = fieldsOf(FRAME);
const BATCH_FIELDS = fieldsOf(BATCH);
const ROW_FIELDS = fieldsOf(ROW);
const OPTIONS_FIELDS = fieldsOf(OPTIONS);
const GRAPH_START_FIELDS = fieldsOf(GRAPH_START);
const TRIPLE_FIELDS = fieldsOf(TRIPLE);
const NAMESPACE_FIELDS = fieldsOf(NAMESPACE);
const TRIPLE_TERM_FIELDS = fieldsOf(TRIPLE_TERM);

function varint(bytes, cursor, end) {
  let at = cursor.at;
  if (at >= end) fail('a varint runs past the end of the input');
  let b = bytes[at++], low = b & 0x7f;
  for (let shift = 7; b >= 0x80; shift += 7) {
    if (shift === 70) fail('a varint is longer than 10 bytes');
    if (at >= end) fail('a varint runs past the end of the input');
    b = bytes[at++];
    // uint32 fields retain only the low 32 bits.
    if (shift < 32) low |= (b & 0x7f) << shift;
  }
  cursor.at = at;
  return low >>> 0;
}

// A message of the given schema from bytes[start, end).
function decode(bytes, fields, start = 0, end = bytes.length, depth = 0) {
  if (depth > MAX_DEPTH) fail('messages nest too deeply');
  const out = {};
  const cursor = { at: start };
  while (cursor.at < end) {
    const key = varint(bytes, cursor, end);
    const field = key >>> 3, wire = key & 7;
    if (field === 0) fail('a field number is 0');
    const spec = fields[field];
    let value, from = 0, to = 0;
    if (wire === 0) value = varint(bytes, cursor, end);
    else if (wire === 2) {
      const length = varint(bytes, cursor, end);
      from = cursor.at;
      to = cursor.at += length;
    } else if (wire === 1) cursor.at += 8;
    else if (wire === 5) cursor.at += 4;
    else fail(`the wire type ${wire} is not supported`);
    if (cursor.at > end) fail('a field runs past the end of its message');
    if (spec === undefined) continue;
    const { name, type, repeated } = spec;
    if (typeof type === 'object') {
      if (wire !== 2) fail(`the field ${name} is no message`);
      value = decode(bytes, type, from, to, depth + 1);
    } else if (type === 'string') {
      if (wire !== 2) fail(`the field ${name} is no string`);
      try {
        value = utf8.decode(bytes.subarray(from, to));
      } catch {
        fail(`the field ${name} is not valid UTF-8`);
      }
    } else if (type === 'bytes') {
      if (wire !== 2) fail(`the field ${name} is no bytes`);
      value = bytes.subarray(from, to);
    } else if (type === 'range') {
      if (wire !== 2) fail(`the field ${name} is no message`);
      value = { from, to };
    } else if (type === 'empty') {
      if (wire !== 2) fail(`the field ${name} is no message`);
      value = true;
    } else if (type === 'uint' || type === 'bool') {
      if (wire === 2 && repeated) {
        // A packed repeated scalar: varints one after another.
        const values = out[name] ??= [];
        const packed = { at: from };
        while (packed.at < to) values.push(varint(bytes, packed, to));
        continue;
      }
      if (wire !== 0) fail(`the field ${name} is no varint`);
      if (type === 'bool') value = value !== 0;
    }
    if (repeated) (out[name] ??= []).push(value);
    else out[name] = value;
  }
  return out;
}

// The frames of a delimited stream, or of one non-delimited frame.
function* delimitedFrames(bytes) {
  const cursor = { at: 0 };
  while (cursor.at < bytes.length) {
    const length = varint(bytes, cursor, bytes.length);
    const end = cursor.at + length;
    if (end > bytes.length) fail('a frame runs past the end of the input');
    yield decode(bytes, FRAME_FIELDS, cursor.at, end);
    cursor.at = end;
  }
}

class Writer {
  constructor(size = 1 << 16) {
    this.buffer = new Uint8Array(size);
    this.size = 0;
  }

  reserve(extra) {
    if (this.size + extra <= this.buffer.length) return;
    const bytes = new Uint8Array(Math.max(this.size + extra, this.buffer.length * 2));
    bytes.set(this.buffer.subarray(0, this.size));
    this.buffer = bytes;
  }

  raw(bytes) {
    this.reserve(bytes.length);
    this.buffer.set(bytes, this.size);
    this.size += bytes.length;
  }

  varint(n) {
    this.reserve(n < 0x80 ? 1 : 10);
    this.putVarint(n);
  }

  putVarint(n) {
    for (; n >= 0x80; n = Math.floor(n / 128)) this.buffer[this.size++] = (n & 0x7f) | 0x80;
    this.buffer[this.size++] = n;
  }

  tag(field, wire) {
    this.varint(field * 8 + wire);
  }

  uint(field, n) {
    if (n) {
      this.tag(field, 0);
      this.varint(n);
    }
  }

  bytes(field, bytes, always = false) {
    if (!bytes.length && !always) return;
    this.tag(field, 2);
    this.varint(bytes.length);
    this.raw(bytes);
  }

  string(field, text, always = false) {
    if (!text && !always) return;
    const n = text.length;
    this.tag(field, 2);
    if (n < 0x80) {
      // ASCII is copied directly, and its length is known.
      this.reserve(n + 1);
      const buffer = this.buffer, start = this.size;
      let at = start + 1;
      for (let i = 0; i < n; i++) {
        const c = text.charCodeAt(i);
        if (c > 0x7f) {
          this.utf8(text);
          return;
        }
        buffer[at++] = c;
      }
      buffer[start] = n;
      this.size = at;
      return;
    }
    this.utf8(text);
  }

  // Text as UTF-8 after its length, encoded in place. A UTF-16 code unit
  // takes at most three bytes; the text moves when its length takes fewer
  // bytes than that bound did.
  utf8(text) {
    const most = 3 * text.length;
    let room = 1;
    for (let n = most; n >= 0x80; n = Math.floor(n / 128)) room++;
    this.reserve(room + most);
    const start = this.size + room;
    const { written } = encoder.encodeInto(text, this.buffer.subarray(start, start + most));
    let size = 1;
    for (let n = written; n >= 0x80; n = Math.floor(n / 128)) size++;
    if (size < room) this.buffer.copyWithin(this.size + size, start, start + written);
    this.putVarint(written);
    this.size += written;
  }

  // A length-delimited message built in place: its length is written
  // after it, moving it when the length takes more than one byte.
  message(field, build) {
    this.tag(field, 2);
    this.delimited(build);
  }

  delimited(build) {
    this.reserve(1);
    const start = ++this.size;
    build(this);
    const length = this.size - start;
    if (length < 0x80) {
      this.buffer[start - 1] = length;
      return;
    }
    let extra = 0;
    for (let n = length; n >= 0x80; n = Math.floor(n / 128)) extra++;
    this.reserve(extra);
    this.buffer.copyWithin(start + extra, start, this.size);
    this.size = start - 1;
    this.putVarint(length);
    this.size += length;
  }

  packed(field, values, count = values.length) {
    if (!count) return;
    let length = count;
    for (let i = 0; i < count; i++) for (let n = values[i]; n >= 0x80; n = Math.floor(n / 128)) length++;
    this.tag(field, 2);
    this.varint(length);
    this.reserve(length);
    for (let i = 0; i < count; i++) this.putVarint(values[i]);
  }

  done() {
    return this.buffer.subarray(0, this.size);
  }
}

// --- Reading -------------------------------------------------------------

class Lookup {
  constructor(name, size, iris = false) {
    this.name = name;
    this.size = size;
    this.values = [];
    this.last = 0;
    // For names: the IRI term made with each name, and its prefix.
    this.terms = iris ? [] : null;
    this.prefixOf = iris ? [] : null;
  }

  set(id, value) {
    if (id === 0) id = this.last + 1;
    if (this.size === 0) fail(`the ${this.name} lookup is used, but its table size is 0`);
    if (id > this.size) fail(`the ${this.name} lookup entry ${id} exceeds its table size ${this.size}`);
    this.values[id] = value;
    if (this.terms) this.terms[id] = undefined;
    this.last = id;
  }

  get(id) {
    const value = this.values[id];
    if (value === undefined) fail(`the ${this.name} lookup has no entry ${id}`);
    return value;
  }

  // The IRI of a name and a prefix. Its term is shared while neither
  // changes, which saves a string and an object for each repeated IRI.
  iri(id, prefix) {
    const term = this.terms[id];
    if (term !== undefined && this.prefixOf[id] === prefix) return term;
    const made = { termType: 'iri', value: prefix + this.get(id) };
    this.terms[id] = made;
    this.prefixOf[id] = prefix;
    return made;
  }

  // The datatype of a literal without a language tag.
  datatype(id) {
    const value = this.get(id);
    if (value === `${RDF}langString` || value === `${RDF}dirLangString`) fail(`a literal has the datatype ${value} without a language tag`);
    return value;
  }
}

function checkSizes(options, minimum) {
  const names = options.max_name_table_size ?? 0;
  if (names < minimum) fail(`max_name_table_size is ${names}, less than ${minimum}`);
  for (const [key, limit] of [['max_name_table_size', LIMITS.name], ['max_prefix_table_size', LIMITS.prefix], ['max_datatype_table_size', LIMITS.datatype]]) {
    if ((options[key] ?? 0) > limit) fail(`${key} ${options[key]} is larger than eyemind allows (${limit})`);
  }
}

// Read a Jelly-RDF stream. Returns { options, statements, frames, messages,
// namespaces }: frames are the statements of each frame, messages those of
// each RDF Message of a stream of messages (column layout), null otherwise.
export function readJelly(bytes) {
  bytes = toBytes(bytes);
  nodeBytes = typeof globalThis.Buffer?.prototype?.utf8Slice === 'function' ? globalThis.Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength) : null;
  try {
    return readStream(bytes);
  } finally {
    nodeBytes = null;
  }
}

function readStream(bytes) {
  try {
    return readFrames(delimitedFrames(bytes), bytes);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    // A raw frame is an alternative only when delimited framing fails.
    // Check the rest of the wire after a semantic error in an early frame.
    let framingError;
    try {
      for (const frame of delimitedFrames(bytes)) checkFrame(bytes, frame);
    } catch (failure) {
      framingError = failure;
    }
    if (!framingError) throw error;
    let frame;
    try {
      frame = decode(bytes, FRAME_FIELDS);
      checkFrame(bytes, frame);
    } catch {
      throw framingError;
    }
    return readFrames([frame][Symbol.iterator](), bytes);
  }
}

// Check the wire of a frame's rows and column batch, which are read later.
function checkFrame(bytes, frame) {
  for (const row of frame.rows ?? []) decode(bytes, ROW_FIELDS, row.from, row.to, 1);
  if (frame.columns) decode(bytes, BATCH_FIELDS, frame.columns.from, frame.columns.to, 1);
}

// The first row of a frame, decoded.
const firstRow = (bytes, frame) => frame.rows?.length ? decode(bytes, ROW_FIELDS, frame.rows[0].from, frame.rows[0].to, 1) : undefined;

function readFrames(decoded, bytes) {
  const leading = [];
  let next = decoded.next();
  while (!next.done && !next.value.rows?.length && !next.value.columns) {
    leading.push(next.value);
    next = decoded.next();
  }
  if (next.done) return { options: null, statements: [], frames: leading.map(() => []), messages: null, namespaces: {} };
  const version = firstRow(bytes, next.value)?.options?.version;
  if (version === undefined) fail('the first non-empty frame has no stream options');
  // Interpret each frame before decoding the next, so the protobuf objects
  // for a long stream do not all stay live alongside the statements.
  const frames = function* () {
    yield* leading;
    yield next.value;
    yield* decoded;
  };
  if (version === 1 || version === 2) return readRows(frames(), bytes);
  if (version === 3) return readColumns(frames(), bytes);
  if (version === 0) fail('the version tag is 0');
  fail(`the version tag ${version} is not supported; eyemind reads Jelly-RDF 1.0 to 1.2`);
}

function toBytes(input) {
  if (input instanceof Uint8Array) return input;
  // A binary string, one byte per character, as the command line reads it.
  const text = String(input);
  const out = new Uint8Array(text.length);
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    if (c > 0xff) fail('the input is text, not the bytes of a Jelly stream');
    out[i] = c;
  }
  return out;
}

const literal = (value, datatype) => ({ termType: 'literal', value, datatype: datatype ?? XSD_STRING });
const COLUMN_KINDS = { iri: 0, literal: 1, blank: 2, triple: 3 };
const COLUMN_TYPES = ['IRI', 'literal', 'blank node', 'triple term'];
const IRI_ONLY = 1 << COLUMN_KINDS.iri;
const IRI_OR_BLANK = IRI_ONLY | (1 << COLUMN_KINDS.blank);
const ANY_TERM = (1 << COLUMN_TYPES.length) - 1;

// The column layout of Jelly-RDF 1.2. A column batch is read straight from
// the input bytes into reusable storage, without an object per field.
function readColumns(list, bytes) {
  let options = null, names, prefixes, datatypes;
  const namespaces = {};
  // Each statement is kept once: in its message for a stream of messages,
  // in the statements otherwise. The other groupings are made when asked.
  const statements = [], frameEnds = [];
  let messages = null, current = [], count = 0;
  const endMessage = (always) => {
    if (always || current.length) messages.push(current);
    current = [];
  };
  const batch = new BatchReader();
  for (const frame of list) {
    if ((frame.rows?.length ?? 0) > 1) fail('a frame of the column layout has more than one row');
    const row = firstRow(bytes, frame);
    if (row) {
      if (!row.options || Object.keys(row).length !== 1) fail('the row of a frame of the column layout holds only the stream options');
      const next = row.options;
      if (next.version !== 3) fail(`the restated stream options have the version tag ${next.version}, not 3`);
      if (options && ((next.physical_type ?? 0) !== (options.physical_type ?? 0) || (next.stream_type ?? 0) !== (options.stream_type ?? 0))) {
        fail('restated stream options change the physical type or the stream type');
      }
      if (![1, 2].includes(next.physical_type ?? 0)) fail(`the physical type ${next.physical_type ?? 0} is not TRIPLES or QUADS`);
      if (next.generalized_statements || next.rdf_star || next.logical_type) fail('generalized_statements, rdf_star and logical_type belong to Jelly-RDF 1.1');
      if (![0, 1].includes(next.stream_type ?? 0)) fail(`the stream type ${next.stream_type} is unknown`);
      if (![0, 1, 2, 3].includes(next.rdf_version ?? 0)) fail(`the RDF version ${next.rdf_version} is unknown`);
      checkSizes(next, 128);
      if (options && messages) endMessage(false);
      options = next;
      if (options.stream_type === 1) messages ??= [];
      names = new Lookup('name', options.max_name_table_size ?? 0, true);
      prefixes = new Lookup('prefix', options.max_prefix_table_size ?? 0);
      datatypes = new Lookup('datatype', options.max_datatype_table_size ?? 0);
    }
    const range = frame.columns;
    if (range) {
      if (!options) fail('a column batch comes before the stream options');
      batch.read(bytes, range.from, range.to);
      const rows = batch.rowCount;
      if (rows > MAX_ROWS) fail(`row_count ${rows} exceeds 2^27 - 1`);
      for (const [entries, table] of [[batch.names, names], [batch.prefixes, prefixes], [batch.datatypes, datatypes]]) {
        for (let i = 0; i < entries.length; i += 2) readEntry(bytes, entries[i], entries[i + 1], table);
      }
      if (batch.namespaces.length) {
        const resolve = sequence(names, prefixes);
        for (let i = 0; i < batch.namespaces.length; i += 2) {
          const ns = decode(bytes, NAMESPACE_FIELDS, batch.namespaces[i], batch.namespaces[i + 1], 1);
          if (!ns.value) fail('a namespace declaration has no IRI');
          namespaces[ns.name ?? ''] = resolve(ns.value.prefix_id ?? 0, ns.value.name_id ?? 0);
        }
      }
      const tables = { names, prefixes, datatypes, version: options.rdf_version ?? 0 };
      const [subjectsColumn, predicatesColumn, objectsColumn, graphsColumn] = batch.columns;
      const subjects = subjectsColumn.cells(bytes, rows, tables, 'subjects', IRI_OR_BLANK);
      const predicates = predicatesColumn.cells(bytes, rows, tables, 'predicates', IRI_ONLY);
      const objects = objectsColumn.cells(bytes, rows, tables, 'objects', ANY_TERM);
      if (graphsColumn.present && options.physical_type === 1) fail('a stream of triples has a graphs column');
      const graphs = graphsColumn.present ? graphsColumn.cells(bytes, rows, tables, 'graphs', IRI_OR_BLANK) : null;
      const lengths = batch.lengths, ends = batch.lengthCount;
      if (ends && !messages) fail('a stream that is not of RDF Messages has message boundaries');
      let total = 0;
      for (let i = 0; i < ends; i++) total += lengths[i];
      if (total > rows) fail('the message lengths add up to more than row_count');
      // The statements of a stream of messages are made in a reused array,
      // and each message is a slice of it, made at its size.
      const made = messages ? batch.statements : statements;
      let at = messages ? 0 : statements.length;
      for (let i = 0; i < rows; i++) {
        const s = subjects[i], p = predicates[i], o = objects[i];
        if (s === undefined) fail('the subjects column has an unbound cell');
        if (p === undefined) fail('the predicates column has an unbound cell');
        if (o === undefined) fail('the objects column has an unbound cell');
        made[at++] = [s, p, o, graphs === null ? null : graphs[i] ?? null];
      }
      if (messages) {
        // A message open from the frame before continues with this one.
        let start = 0;
        for (let i = 0; i <= ends; i++) {
          const end = i < ends ? start + lengths[i] : rows;
          const part = made.slice(start, end);
          current = current.length ? current.concat(part) : part;
          if (i < ends) endMessage(true);
          start = end;
        }
      }
      count += rows;
    }
    frameEnds.push(count);
  }
  if (messages) endMessage(false);
  const result = { options, statements, frames: null, messages, namespaces };
  if (messages) lazy(result, 'statements', () => messages.flat());
  lazy(result, 'frames', () => frameEnds.map((end, i) => result.statements.slice(i ? frameEnds[i - 1] : 0, end)));
  return result;
}

// A property computed on first use, then kept.
function lazy(object, key, compute) {
  Object.defineProperty(object, key, {
    configurable: true, enumerable: true,
    get() {
      const value = compute();
      Object.defineProperty(object, key, { value, writable: true, configurable: true, enumerable: true });
      return value;
    },
  });
}

// An IRI sequence: the inference of 0 identifiers, from its start.
function sequence(names, prefixes) {
  let name = 0, prefix = '';
  return (prefixId, nameId) => {
    name = nameId === 0 ? name + 1 : nameId;
    if (prefixId !== 0) prefix = prefixes.get(prefixId);
    return prefix + names.get(name);
  };
}

// The position in the input of the direct readers below: a column batch
// is read by one reader at a time, which saves a cursor object per call.
let at = 0;
// The input as a Node buffer, when there is one.
let nodeBytes = null;

function uvarint(bytes, end) {
  if (at >= end) fail('a varint runs past the end of the input');
  let b = bytes[at++];
  if (b < 0x80) return b;
  let low = b & 0x7f;
  for (let shift = 7; b >= 0x80; shift += 7) {
    if (shift === 70) fail('a varint is longer than 10 bytes');
    if (at >= end) fail('a varint runs past the end of the input');
    b = bytes[at++];
    // uint32 fields retain only the low 32 bits.
    if (shift < 32) low |= (b & 0x7f) << shift;
  }
  return low >>> 0;
}

// The end of a length-delimited field whose length comes next.
function delimited(bytes, end, wire, name) {
  if (wire !== 2) fail(`the field ${name} is not length-delimited`);
  const length = uvarint(bytes, end), stop = at + length;
  if (stop > end) fail('a field runs past the end of its message');
  return stop;
}

// Skip an unknown field.
function skip(bytes, wire, end) {
  if (wire === 0) uvarint(bytes, end);
  else if (wire === 2) at = delimited(bytes, end, wire, '');
  else if (wire === 1) at += 8;
  else if (wire === 5) at += 4;
  else fail(`the wire type ${wire} is not supported`);
  if (at > end) fail('a field runs past the end of its message');
}

// A packed or unpacked repeated uint32 field, appended to list[count...].
function numbers(bytes, wire, end, list, count, name) {
  if (wire === 0) {
    list[count++] = uvarint(bytes, end);
    return count;
  }
  const stop = delimited(bytes, end, wire, name);
  while (at < stop) {
    // Single-byte values dominate identifiers and layout tokens.
    const b = bytes[at];
    if (b < 0x80) {
      list[count++] = b;
      at++;
    } else list[count++] = uvarint(bytes, stop);
  }
  return count;
}

// The text of bytes[from, to): short ASCII strings directly, which is
// several times faster than the decoder, everything else through it.
function text(bytes, from, to, name) {
  if (to - from <= (nodeBytes === null ? 16 : 4)) {
    let s = '';
    for (let i = from; i < to; i++) {
      const c = bytes[i];
      if (c > 0x7f) return decodeText(bytes, from, to, name);
      s += String.fromCharCode(c);
    }
    return s;
  }
  return decodeText(bytes, from, to, name);
}

function decodeText(bytes, from, to, name) {
  // Node's buffers decode faster, replacing what is not UTF-8 by U+FFFD;
  // the strict decoder then decides whether that was in the input.
  if (nodeBytes !== null) {
    const value = nodeBytes.utf8Slice(from, to);
    if (!value.includes('\uFFFD')) return value;
  }
  try {
    return utf8.decode(bytes.subarray(from, to));
  } catch {
    fail(`the field ${name} is not valid UTF-8`);
  }
}

function string(bytes, end, wire, name) {
  const stop = delimited(bytes, end, wire, name), from = at;
  at = stop;
  return text(bytes, from, stop, name);
}

// One packed lookup entry, applied to its table.
const entryValues = [];
function readEntry(bytes, from, to, table) {
  at = from;
  let id = 0, count = 0;
  while (at < to) {
    const key = uvarint(bytes, to), field = key >>> 3, wire = key & 7;
    if (field === 0) fail('a field number is 0');
    if (field === 1) {
      if (wire !== 0) fail('the field id is no varint');
      id = uvarint(bytes, to);
    } else if (field === 2) entryValues[count++] = string(bytes, to, wire, 'values');
    else skip(bytes, wire, to);
  }
  if (!count) fail(`a packed ${table.name} entry has no values`);
  for (let i = 0; i < count; i++) table.set(i === 0 ? id : 0, entryValues[i]);
}

// The fields of a column batch: the ranges of its lookup entries,
// namespaces and columns, read before any of them is interpreted, since
// the lookup entries apply to the whole batch whatever their position.
class BatchReader {
  constructor() {
    this.columns = [new ColumnReader(), new ColumnReader(), new ColumnReader(), new ColumnReader()];
    this.names = [];
    this.prefixes = [];
    this.datatypes = [];
    this.namespaces = [];
    this.lengths = [];
    this.statements = [];
  }

  read(bytes, from, to) {
    this.rowCount = 0;
    this.lengthCount = 0;
    this.names.length = this.prefixes.length = this.datatypes.length = this.namespaces.length = 0;
    const ranges = [-1, -1, -1, -1, -1, -1, -1, -1];
    at = from;
    while (at < to) {
      const key = uvarint(bytes, to), field = key >>> 3, wire = key & 7;
      if (field === 0) fail('a field number is 0');
      if (field === 1) {
        if (wire !== 0) fail('the field row_count is no varint');
        this.rowCount = uvarint(bytes, to);
      } else if (field >= 2 && field <= 9) {
        const stop = delimited(bytes, to, wire, BATCH_NAMES[field]);
        if (field <= 5) [this.names, this.prefixes, this.datatypes, this.namespaces][field - 2].push(at, stop);
        else {
          // A column given twice: the last one counts, as for any message.
          ranges[2 * (field - 6)] = at;
          ranges[2 * (field - 6) + 1] = stop;
        }
        at = stop;
      } else if (field === 15) this.lengthCount = numbers(bytes, wire, to, this.lengths, this.lengthCount, 'message_lengths');
      else skip(bytes, wire, to);
    }
    for (let i = 0; i < 4; i++) {
      const column = this.columns[i];
      column.present = ranges[2 * i] >= 0;
      column.read(bytes, ranges[2 * i], ranges[2 * i + 1]);
    }
  }
}

const BATCH_NAMES = [, , 'names', 'prefixes', 'datatypes', 'namespaces', 'subjects', 'predicates', 'objects', 'graphs'];

// One column: its fields, then its cells, terms or undefined where unbound.
class ColumnReader {
  constructor() {
    this.present = false;
    this.layouts = [];
    this.nameIds = [];
    this.prefixIds = [];
    this.literalKinds = [];
    this.directions = [];
    this.lex = [];
    this.langtags = [];
    this.bnodes = [];
    this.triples = [];
    this.out = [];
  }

  read(bytes, from, to) {
    this.kindsFrom = this.kindsTo = 0;
    this.layoutCount = this.nameCount = this.prefixCount = this.literalKindCount = this.directionCount = 0;
    this.lexCount = this.langtagCount = this.bnodeCount = this.tripleCount = 0;
    if (from < 0) return;
    at = from;
    while (at < to) {
      const key = uvarint(bytes, to), field = key >>> 3, wire = key & 7;
      switch (field) {
        case 0: fail('a field number is 0');
        case 1: {
          const stop = delimited(bytes, to, wire, 'kinds');
          this.kindsFrom = at;
          this.kindsTo = at = stop;
          break;
        }
        case 2: this.layoutCount = numbers(bytes, wire, to, this.layouts, this.layoutCount, 'layouts'); break;
        case 3: this.nameCount = numbers(bytes, wire, to, this.nameIds, this.nameCount, 'name_ids'); break;
        case 4: this.prefixCount = numbers(bytes, wire, to, this.prefixIds, this.prefixCount, 'prefix_ids'); break;
        case 5: {
          // Literal text is decoded when its cell is made.
          const stop = delimited(bytes, to, wire, 'lex_values');
          this.lex[2 * this.lexCount] = at;
          this.lex[2 * this.lexCount++ + 1] = at = stop;
          break;
        }
        case 6: this.literalKindCount = numbers(bytes, wire, to, this.literalKinds, this.literalKindCount, 'literal_kinds'); break;
        case 7: this.langtags[this.langtagCount++] = string(bytes, to, wire, 'langtags'); break;
        case 8: this.directionCount = numbers(bytes, wire, to, this.directions, this.directionCount, 'langtag_directions'); break;
        case 9: this.bnodes[this.bnodeCount++] = string(bytes, to, wire, 'bnodes'); break;
        case 10: {
          const stop = delimited(bytes, to, wire, 'triple_terms');
          this.triples[this.tripleCount++] = decode(bytes, TRIPLE_TERM_FIELDS, at, stop, 1);
          at = stop;
          break;
        }
        default: skip(bytes, wire, to);
      }
    }
  }

  // The cells of the column for a batch of rows. The array is reused by
  // the next batch, so the caller copies the terms out before then.
  cells(bytes, rows, tables, what, allowed) {
    const out = this.out;
    out.length = 0;
    const { names, prefixes, datatypes, version } = tables;
    const { nameIds, prefixIds, lex, literalKinds, langtags, directions, bnodes, triples, layouts } = this;
    const { nameCount, prefixCount, lexCount, literalKindCount, langtagCount, directionCount, bnodeCount, tripleCount, layoutCount } = this;
    if (prefixCount !== 0 && prefixCount !== 1 && prefixCount !== nameCount) fail(`the ${what} column has ${prefixCount} prefix_ids for ${nameCount} IRIs`);
    if (literalKindCount !== 0 && literalKindCount !== 1 && literalKindCount !== lexCount) fail(`the ${what} column has ${literalKindCount} literal_kinds for ${lexCount} literals`);
    if (directionCount && directionCount !== langtagCount) fail(`the ${what} column has langtag_directions not parallel to its langtags`);
    if (tripleCount && (version === 1 || version === 2)) fail('a stream of RDF 1.1 or 1.2 Basic has triple terms');
    const counts = [nameCount, lexCount, bnodeCount, tripleCount];
    let filled = 0, uniform = 0;
    for (let i = 0; i < 4; i++) {
      if (!counts[i]) continue;
      if (!(allowed & (1 << i))) fail(`the ${what} column holds a ${COLUMN_TYPES[i]}`);
      filled++;
      uniform = i;
    }
    for (let i = 0; i < langtagCount; i++) langtags[i] = langtags[i].toLowerCase();
    const m = nameCount + lexCount + bnodeCount + tripleCount;
    const { kindsFrom, kindsTo } = this, kindsLength = kindsTo - kindsFrom;
    if (kindsLength === 0) {
      if (filled > 1) fail(`the ${what} column mixes term types without kinds`);
    } else {
      if (kindsLength !== Math.ceil(m / 4)) fail(`the kinds of the ${what} column have ${kindsLength} bytes for ${m} values`);
      if (m % 4 && bytes[kindsTo - 1] >> ((m % 4) * 2)) fail(`the unused bits of the kinds of the ${what} column are not 0`);
    }
    const resolveInTriples = tripleCount ? sequence(names, prefixes) : null;
    let next = 0, iri = 0, literal = 0, blank = 0, triple = 0, name = 0, prefix = '';
    // The next run value, in the order of the kinds.
    const value = () => {
      const kind = kindsLength === 0 ? uniform : (bytes[kindsFrom + (next >> 2)] >> ((next & 3) * 2)) & 3;
      next++;
      if (kind === 0) {
        if (iri >= nameCount) fail(`the kinds of the ${what} column refer past its values`);
        // The IRIs of the column are one sequence.
        name = nameIds[iri] === 0 ? name + 1 : nameIds[iri];
        const prefixId = prefixCount === 0 ? 0 : prefixCount === 1 ? (iri === 0 ? prefixIds[0] : 0) : prefixIds[iri];
        if (prefixId !== 0) prefix = prefixes.get(prefixId);
        iri++;
        return names.iri(name, prefix);
      }
      if (kind === 1) {
        if (literal >= lexCount) fail(`the kinds of the ${what} column refer past its values`);
        const j = literal++;
        const value = text(bytes, lex[2 * j], lex[2 * j + 1], 'lex_values');
        const kind = literalKindCount === 0 ? 0 : literalKindCount === 1 ? literalKinds[0] : literalKinds[j];
        if (kind === 0) return { termType: 'literal', value, datatype: XSD_STRING };
        if (kind % 2 === 1) return { termType: 'literal', value, datatype: datatypes.datatype((kind + 1) / 2) };
        const index = kind / 2 - 1;
        if (index >= langtagCount) fail(`the literal kind ${kind} refers past the language tags of the ${what} column`);
        const direction = index < directionCount ? directions[index] : 0;
        if (direction > 2) fail(`the base direction ${direction} is unknown`);
        if (direction && version === 1) fail('a stream of RDF 1.1 has a base direction');
        return { termType: 'literal', value, language: langtags[index], direction: DIRECTIONS[direction] };
      }
      if (kind === 2) {
        if (blank >= bnodeCount) fail(`the kinds of the ${what} column refer past its values`);
        return { termType: 'blank', value: bnodes[blank++] };
      }
      if (triple >= tripleCount) fail(`the kinds of the ${what} column refer past its values`);
      return tripleTerm(triples[triple++], resolveInTriples, datatypes, version, 0);
    };
    // The sequence layout.
    let n = 0;
    for (let t = 0; t < layoutCount; t++) {
      const token = layouts[t];
      const skipped = Math.floor(token / 32), unbound = (token >> 4) & 1;
      let len = token & 15;
      if (len === 15) {
        if (++t >= layoutCount) fail(`a layout token of the ${what} column has no extension varint`);
        len += layouts[t];
      }
      if (next + skipped > m) fail(`a layout of the ${what} column skips past its values`);
      const repeat = unbound ? len + 1 : len + 2;
      if (n + skipped + repeat > rows) fail(`the ${what} column has more cells than row_count`);
      for (let k = 0; k < skipped; k++) out[n++] = value();
      if (!unbound && next >= m) fail(`a repeat run of the ${what} column has no value`);
      const cell = unbound ? undefined : value();
      for (let k = 0; k < repeat; k++) out[n++] = cell;
    }
    if (n + m - next > rows) fail(`the ${what} column has more cells than row_count`);
    while (next < m) out[n++] = value();
    return out;
  }
}

const DIRECTIONS = [null, 'ltr', 'rtl'];

function tripleTerm(t, resolve, datatypes, version, depth) {
  if (depth > MAX_DEPTH) fail('triple terms nest too deeply');
  const iri = (x) => ({ termType: 'iri', value: resolve(x.prefix_id ?? 0, x.name_id ?? 0) });
  let subject, object;
  if (t.s_iri) subject = iri(t.s_iri);
  else if (t.s_bnode !== undefined) subject = { termType: 'blank', value: t.s_bnode };
  else fail('a triple term has no subject');
  if (!t.p_iri) fail('a triple term has no predicate');
  const predicate = iri(t.p_iri);
  if (t.o_iri) object = iri(t.o_iri);
  else if (t.o_bnode !== undefined) object = { termType: 'blank', value: t.o_bnode };
  else if (t.o_literal) object = rdfLiteral(t.o_literal, datatypes, version, true);
  else if (t.o_triple_term) object = tripleTerm(t.o_triple_term, resolve, datatypes, version, depth + 1);
  else fail('a triple term has no object');
  return { termType: 'triple', subject, predicate, object };
}

// An RdfLiteral message; direction belongs to the column layout only.
function rdfLiteral(l, datatypes, version, columns) {
  if (l.langtag !== undefined) {
    const direction = columns ? (l.direction ?? 0) : 0;
    if (![0, 1, 2].includes(direction)) fail(`the base direction ${direction} is unknown`);
    if (direction && version === 1) fail('a stream of RDF 1.1 has a base direction');
    return { termType: 'literal', value: l.lex ?? '', language: l.langtag.toLowerCase(), direction: [null, 'ltr', 'rtl'][direction] };
  }
  if (columns && l.direction) fail('a literal has a base direction without a language tag');
  if (l.datatype !== undefined) {
    if (l.datatype === 0) fail('a literal has the datatype 0');
    const datatype = datatypes.get(l.datatype);
    if (columns && (datatype === `${RDF}langString` || datatype === `${RDF}dirLangString`)) fail(`a literal has the datatype ${datatype} without a language tag`);
    return literal(l.lex ?? '', datatype);
  }
  return literal(l.lex ?? '');
}

// The row layout of Jelly-RDF 1.0 and 1.1. Statements and lookup entries
// are read directly from the input; the rarer rows through their schema.
function readRows(list, bytes) {
  let options = null, names, prefixes, datatypes;
  let lastName = 0, lastPrefix = 0, started = false;
  const namespaces = {};
  const statements = [], frameEnds = [];
  const previous = [null, null, null, null];
  let graph; // undefined outside a graph of a GRAPHS stream
  // The IRI of the next identifiers of the stream's one sequence.
  const next = (prefixId, nameId) => {
    lastName = nameId === 0 ? lastName + 1 : nameId;
    if (prefixId !== 0) lastPrefix = prefixId;
    return names.iri(lastName, lastPrefix === 0 ? '' : prefixes.get(lastPrefix));
  };
  const iri = (x) => next(x.prefix_id ?? 0, x.name_id ?? 0);
  const generalized = () => options.generalized_statements;
  // A decoded term at a position of a quoted triple.
  const term = (t, pos, depth) => {
    const fields = ROW_TERMS[pos];
    const iriField = t[fields[0]];
    if (iriField) return iri(iriField);
    const bnode = t[fields[1]];
    if (bnode !== undefined) {
      if (pos === 1 && !generalized()) fail('a blank node predicate needs a generalized stream');
      return { termType: 'blank', value: bnode };
    }
    const lit = t[fields[2]];
    if (lit) {
      if (pos !== 2 && !generalized()) fail(`a literal ${pos === 0 ? 'subject' : 'predicate'} needs a generalized stream`);
      return rdfLiteral(lit, datatypes, 0, false);
    }
    const triple = t[fields[3]];
    if (triple) {
      if (!options.rdf_star) fail('a quoted triple needs an RDF-star stream');
      return quotedTriple(triple, depth + 1);
    }
    fail('a quoted triple has a repeated term');
  };
  const quotedTriple = (t, depth) => {
    if (depth > MAX_DEPTH) fail('quoted triples nest too deeply');
    return { termType: 'triple', subject: term(t, 0, depth), predicate: term(t, 1, depth), object: term(t, 2, depth) };
  };
  // The fields of a triple or quad row, by number: where each one is.
  const from = new Array(17).fill(-1), to = new Array(17).fill(-1);
  // The term at a position of a statement; repeated when none is set.
  const termAt = (bytes, pos) => {
    const base = 4 * pos + 1;
    // The IRI, blank node, literal and quoted triple fields; for a graph,
    // the literal is field 16 and field 15 the default graph.
    const literalField = pos === 3 ? 16 : base + 2;
    if (from[base] >= 0) {
      at = from[base];
      const end = to[base];
      let prefixId = 0, nameId = 0;
      while (at < end) {
        const key = uvarint(bytes, end), field = key >>> 3, wire = key & 7;
        if (field === 0) fail('a field number is 0');
        if (field === 1 || field === 2) {
          if (wire !== 0) fail(`the field ${field === 1 ? 'prefix_id' : 'name_id'} is no varint`);
          if (field === 1) prefixId = uvarint(bytes, end);
          else nameId = uvarint(bytes, end);
        } else skip(bytes, wire, end);
      }
      return next(prefixId, nameId);
    }
    if (from[base + 1] >= 0) {
      if (pos === 1 && !generalized()) fail('a blank node predicate needs a generalized stream');
      return { termType: 'blank', value: text(bytes, from[base + 1], to[base + 1], ROW_TERMS[pos][1]) };
    }
    if (from[literalField] >= 0) {
      if (pos !== 2 && !generalized()) fail(`a literal ${pos === 0 ? 'subject' : pos === 1 ? 'predicate' : 'graph'} needs a generalized stream`);
      at = from[literalField];
      const end = to[literalField];
      let lex = '', langtag, datatype;
      while (at < end) {
        const key = uvarint(bytes, end), field = key >>> 3, wire = key & 7;
        if (field === 0) fail('a field number is 0');
        if (field === 1) lex = string(bytes, end, wire, 'lex');
        else if (field === 2) langtag = string(bytes, end, wire, 'langtag');
        else if (field === 3 || field === 4) {
          if (wire !== 0) fail(`the field ${field === 3 ? 'datatype' : 'direction'} is no varint`);
          const n = uvarint(bytes, end);
          if (field === 3) datatype = n;
        } else skip(bytes, wire, end);
      }
      return rdfLiteral({ lex, langtag, datatype }, datatypes, 0, false);
    }
    if (pos !== 3 && from[base + 3] >= 0) {
      if (!options.rdf_star) fail('a quoted triple needs an RDF-star stream');
      return quotedTriple(decode(bytes, TRIPLE_FIELDS, from[base + 3], to[base + 3], 3), 1);
    }
    if (pos === 3 && from[15] >= 0) return null;
    if (!started) fail('the first statement of the stream has a repeated term');
    return previous[pos];
  };
  const statement = (bytes, start, end, quad) => {
    const last = quad ? 16 : 12;
    for (let f = 1; f <= 16; f++) from[f] = -1;
    at = start;
    while (at < end) {
      const key = uvarint(bytes, end), field = key >>> 3, wire = key & 7;
      if (field === 0) fail('a field number is 0');
      if (field <= last) {
        // Every term field is length-delimited; the last one of a field counts.
        const stop = delimited(bytes, end, wire, QUAD_NAMES[field]);
        from[field] = at;
        to[field] = at = stop;
      } else skip(bytes, wire, end);
    }
    const s = termAt(bytes, 0), p = termAt(bytes, 1), o = termAt(bytes, 2);
    let g = null;
    if (quad) {
      g = termAt(bytes, 3);
      previous[3] = g;
    }
    previous[0] = s;
    previous[1] = p;
    previous[2] = o;
    started = true;
    return [s, p, o, g];
  };
  // A lookup entry row.
  const entry = (bytes, start, end, table) => {
    at = start;
    let id = 0, value = '';
    while (at < end) {
      const key = uvarint(bytes, end), field = key >>> 3, wire = key & 7;
      if (field === 0) fail('a field number is 0');
      if (field === 1) {
        if (wire !== 0) fail('the field id is no varint');
        id = uvarint(bytes, end);
      } else if (field === 2) value = string(bytes, end, wire, 'value');
      else skip(bytes, wire, end);
    }
    table.set(id, value);
  };
  for (const frame of list) {
    if (frame.columns) fail('a frame of the row layout has a column batch');
    for (const row of frame.rows ?? []) {
      // The field of the row; a row of one field given twice keeps the last.
      at = row.from;
      let kind = 0, kinds = 0, start = 0, end = 0;
      while (at < row.to) {
        const key = uvarint(bytes, row.to), field = key >>> 3, wire = key & 7;
        if (field === 0) fail('a field number is 0');
        if (ROW_NAMES[field] === undefined) {
          skip(bytes, wire, row.to);
          continue;
        }
        const stop = delimited(bytes, row.to, wire, ROW_NAMES[field]);
        if (field !== kind) kinds++;
        kind = field;
        start = at;
        end = at = stop;
      }
      if (kinds !== 1) fail('a row has no field, or more than one');
      if (kind === 1) {
        const next = decode(bytes, OPTIONS_FIELDS, start, end, 2);
        if (options) {
          if (JSON.stringify(next) !== JSON.stringify(options)) fail('repeated stream options differ from the first ones');
          continue;
        }
        options = next;
        if (![1, 2].includes(options.version)) fail(`the version tag ${options.version} is not that of the row layout`);
        if (![1, 2, 3].includes(options.physical_type ?? 0)) fail(`the physical type ${options.physical_type ?? 0} is not TRIPLES, QUADS or GRAPHS`);
        checkSizes(options, 8);
        names = new Lookup('name', options.max_name_table_size ?? 0, true);
        prefixes = new Lookup('prefix', options.max_prefix_table_size ?? 0);
        datatypes = new Lookup('datatype', options.max_datatype_table_size ?? 0);
        continue;
      }
      if (!options) fail('a row comes before the stream options');
      const physical = options.physical_type;
      if (kind === 9) entry(bytes, start, end, names);
      else if (kind === 10) entry(bytes, start, end, prefixes);
      else if (kind === 11) entry(bytes, start, end, datatypes);
      else if (kind === 6) {
        const namespace = decode(bytes, NAMESPACE_FIELDS, start, end, 2);
        if (!namespace.value) fail('a namespace declaration has no IRI');
        namespaces[namespace.name ?? ''] = iri(namespace.value).value;
      } else if (kind === 2) {
        if (physical === 2) fail('a stream of quads has a triple row');
        if (physical === 3 && graph === undefined) fail('a triple of a GRAPHS stream is outside a graph');
        const quad = statement(bytes, start, end, false);
        if (physical === 3) quad[3] = graph;
        statements.push(quad);
      } else if (kind === 3) {
        if (physical !== 2) fail('a quad row needs a stream of quads');
        statements.push(statement(bytes, start, end, true));
      } else if (kind === 4) {
        if (physical !== 3) fail('a graph start needs a GRAPHS stream');
        if (graph !== undefined) fail('a graph starts inside another graph');
        const g = decode(bytes, GRAPH_START_FIELDS, start, end, 2);
        if (g.g_iri) graph = iri(g.g_iri);
        else if (g.g_bnode !== undefined) graph = { termType: 'blank', value: g.g_bnode };
        else if (g.g_default_graph) graph = null;
        else if (g.g_literal) {
          if (!generalized()) fail('a literal graph needs a generalized stream');
          graph = rdfLiteral(g.g_literal, datatypes, 0, false);
        } else fail('a graph start names no graph');
      } else if (kind === 5) {
        if (physical !== 3) fail('a graph end needs a GRAPHS stream');
        if (graph === undefined) fail('a graph ends outside a graph');
        graph = undefined;
      }
    }
    frameEnds.push(statements.length);
  }
  const result = { options, statements, frames: null, messages: null, namespaces };
  lazy(result, 'frames', () => frameEnds.map((end, i) => statements.slice(i ? frameEnds[i - 1] : 0, end)));
  return result;
}

const ROW_NAMES = [, 'options', 'triple', 'quad', 'graph_start', 'graph_end', 'namespace', , , 'name', 'prefix', 'datatype'];
const QUAD_NAMES = fieldsOf(QUAD).map((field) => field.name);

// Whether bytes are a Jelly stream of RDF Messages.
export function isJellyMessages(bytes) {
  try {
    const input = toBytes(bytes);
    const messages = (frame) => {
      checkFrame(input, frame);
      const options = firstRow(input, frame)?.options;
      return options?.version === 3 && options.stream_type === 1;
    };
    try {
      for (const frame of delimitedFrames(input)) {
        if (frame.rows?.length || frame.columns) return messages(frame);
      }
      return false;
    } catch {
      return messages(decode(input, FRAME_FIELDS));
    }
  } catch {
    return false;
  }
}

// --- Writing -------------------------------------------------------------

// A lookup table of the producer: values to identifiers. The identifiers
// a batch uses are pinned until the batch is written. A full table
// replaces the next identifier in order that is neither pinned nor used
// recently, so new entries mostly take consecutive identifiers and travel
// as runs; when the next few are all recent, the least recently used of
// them goes.
class Table {
  constructor(name, size) {
    this.name = name;
    this.size = size;
    this.ids = new Map();
    this.values = new Array(size + 1);
    // The use count at each identifier's last use: those after epoch are
    // pinned by the current batch.
    this.lastUse = new Float64Array(size + 1);
    this.now = 0;
    this.epoch = 0;
    this.pinned = 0;
    this.used = 0;
    this.replaced = 0;
    this.entries = [];
    this.written = 0;
  }

  use(id) {
    if (this.lastUse[id] <= this.epoch) this.pinned++;
    this.lastUse[id] = ++this.now;
    return id;
  }

  // Whether the current batch uses a value.
  has(value) {
    const id = this.ids.get(value);
    return id !== undefined && this.lastUse[id] > this.epoch;
  }

  // The identifier of a value, given the one it had when last seen.
  at(id, value) {
    return this.values[id] === value ? this.use(id) : this.id(value);
  }

  // The identifier of a value, added when new. Batch.fits has made sure
  // that an identifier the batch does not use is left.
  id(value) {
    const known = this.ids.get(value);
    if (known !== undefined) return this.use(known);
    let id;
    if (this.used < this.size) id = ++this.used;
    else {
      id = this.victim();
      this.ids.delete(this.values[id]);
      this.replaced = id;
    }
    this.values[id] = value;
    this.ids.set(value, id);
    this.entries.push(id);
    return this.use(id);
  }

  victim() {
    const { size, lastUse, epoch } = this;
    let id = this.replaced < size ? this.replaced + 1 : 1, best = 0;
    for (let n = 1; n <= size; n++) {
      const last = lastUse[id];
      if (last <= epoch) {
        if (this.now - last >= size) return id;
        if (best === 0 || last < lastUse[best]) best = id;
      }
      if (best !== 0 && n >= 8) break;
      id = id === size ? 1 : id + 1;
    }
    return best;
  }

  // The packed entries of the batch, and a fresh batch. An id of 0 follows
  // the last entry of the table in the stream, also from an earlier batch.
  flush() {
    const packed = [];
    for (const id of this.entries.sort((a, b) => a - b)) {
      const last = packed.at(-1), value = this.values[id];
      if (last && last.next === id) {
        last.values.push(value);
        last.next++;
      } else packed.push({ id: id === this.written + 1 ? 0 : id, values: [value], next: id + 1 });
      this.written = id;
    }
    this.entries = [];
    this.epoch = this.now;
    this.pinned = 0;
    return packed;
  }
}

// Write statements, or messages of statements, as Jelly-RDF 1.2. Options:
// physicalType ('triples' or 'quads'), messages (a stream of RDF Messages),
// rdfVersion ('1.1', '1.2-basic', '1.2', or null to declare the lowest
// that fits), the three table sizes, and namespaces { name: IRI }.
export function writeJelly(input, options = {}) {
  const grouped = Boolean(options.messages);
  const messages = grouped ? input : [input];
  const sizes = { name: options.maxNameTableSize ?? 4096, prefix: options.maxPrefixTableSize ?? 256, datatype: options.maxDatatypeTableSize ?? 32 };
  // One pass over the statements: what the stream needs, and the first
  // statement Jelly cannot carry, reported after the version.
  let named = false, triple = false, direction = false, typed = false, refused = null;
  for (const message of messages) for (const q of message) {
    const s = q[0], p = q[1], o = q[2], g = q[3];
    if (g) named = true;
    if (o.termType === 'literal') {
      if (o.direction) direction = true;
      else if (!typed && usesDatatype(o)) typed = true;
    } else if (o.termType === 'triple') {
      triple = true;
      direction ||= hasDirection(o);
      typed ||= usesDatatype(o);
    }
    if ((s.termType !== 'iri' && s.termType !== 'blank') || p.termType !== 'iri' || (g && g.termType !== 'iri' && g.termType !== 'blank')) {
      // A term Jelly cannot carry here still counts for what is needed.
      triple ||= hasTriple(s) || hasTriple(p) || hasTriple(g);
      direction ||= hasDirection(s) || hasDirection(p) || hasDirection(g);
      typed ||= usesDatatype(s) || usesDatatype(p) || usesDatatype(g);
      if (refused !== null) continue;
      if (s.termType !== 'iri' && s.termType !== 'blank') refused = `a Jelly subject is an IRI or a blank node, not a ${s.termType}`;
      else if (p.termType !== 'iri') refused = 'a Jelly predicate is an IRI';
      else refused = 'a Jelly graph name is an IRI or a blank node';
    }
  }
  const physical = options.physicalType ?? (named ? 'quads' : 'triples');
  if (physical === 'triples' && named) fail('a stream of triples has no named graphs; write quads');
  const needs = triple ? '1.2' : direction ? '1.2-basic' : '1.1';
  const version = options.rdfVersion === undefined ? needs : options.rdfVersion;
  const order = { '1.1': 1, '1.2-basic': 2, '1.2': 3 };
  if (version && order[version] < order[needs]) fail(`the data needs RDF ${needs}, but the stream declares RDF ${version}`);
  if (sizes.name < 128) fail('max_name_table_size must be at least 128');
  if (typed && sizes.datatype === 0) fail('a typed literal needs a datatype lookup');
  if (refused !== null) fail(refused);
  const tables = { name: new Table('name', sizes.name), prefix: new Table('prefix', sizes.prefix), datatype: new Table('datatype', sizes.datatype) };
  const iris = new IriCache(sizes.prefix > 0);
  const out = new Writer();
  let optionsWritten = false, pendingNamespaces = Object.entries(options.namespaces ?? {});
  const writeOptions = (frame) => frame.message(1, (row) => row.message(1, (o) => {
    o.uint(2, physical === 'quads' ? 2 : 1);
    o.uint(5, grouped ? 1 : 0);
    o.uint(6, version ? order[version] : 0);
    o.uint(9, sizes.name);
    o.uint(10, sizes.prefix);
    o.uint(11, sizes.datatype);
    o.uint(15, 3);
  }));
  const BATCH_ROWS = 1024;
  let message = 0, at = 0;
  if (grouped ? !messages.length : !input.length) return new Uint8Array();
  while (message < messages.length) {
    const batch = new Batch(tables, iris, physical);
    const lengths = [];
    let since = 0;
    for (const [name, value] of pendingNamespaces) if (!batch.namespace(name, value)) fail('the lookup tables are too small for the namespaces');
    pendingNamespaces = [];
    while (message < messages.length && batch.rows < BATCH_ROWS) {
      const group = messages[message];
      if (at === group.length) {
        if (grouped) lengths.push(since);
        since = 0;
        at = 0;
        message++;
        continue;
      }
      if (!batch.add(group[at])) {
        if (batch.rows === 0) fail('the lookup tables are too small for one statement');
        break;
      }
      since++;
      at++;
      if (!grouped && at === group.length) message++;
    }
    // Each frame is delimited by its length, written in place.
    out.delimited((frame) => {
      if (!optionsWritten) writeOptions(frame);
      optionsWritten = true;
      frame.message(2, (b) => batch.write(b, lengths));
    });
  }
  return out.done().slice();
}

const hasTriple = (t) => t?.termType === 'triple';
const hasDirection = (t) => t?.termType === 'literal' ? Boolean(t.direction) : t?.termType === 'triple' ? [t.subject, t.object].some(hasDirection) : false;
const usesDatatype = (t) => t?.termType === 'triple' ? usesDatatype(t.object) : t?.termType === 'literal' && !t.language && t.datatype && t.datatype !== XSD_STRING;

// The encoded IRIs of a stream: each one's prefix and name, split after its
// last # or /, and the identifiers they had when last used, so that an IRI
// seen before is checked against the tables instead of looked up. The cache
// is emptied when it grows large; an IRI is then split again.
class IriCache {
  constructor(prefixes) {
    this.prefixes = prefixes;
    this.map = new Map();
    this.last = null;
    // One string for each prefix, so that Table.at compares references.
    this.prefixMap = new Map();
  }

  get(value) {
    let iri = this.map.get(value);
    if (iri !== undefined) return iri;
    if (this.map.size >= 1 << 16) {
      this.map.clear();
      this.prefixMap.clear();
    }
    const cut = this.prefixes ? Math.max(value.lastIndexOf('#'), value.lastIndexOf('/')) + 1 : 0;
    const last = this.last;
    let prefix = value.slice(0, cut);
    if (last?.prefix === prefix) prefix = last.prefix;
    else {
      const known = this.prefixMap.get(prefix);
      if (known === undefined) this.prefixMap.set(prefix, prefix);
      else prefix = known;
    }
    // A new IRI mostly has the prefix of the one before: start from its
    // identifier, which Table.at checks.
    iri = { termType: 'iri', value, prefix, name: value.slice(cut), p: last?.prefix === prefix ? last.p : 0, n: 0 };
    this.map.set(value, iri);
    this.last = iri;
    return iri;
  }
}

// One column batch being built. A statement is added whole, or refused
// when the lookup tables could not hold it besides what the batch uses.
class Batch {
  constructor(tables, iris, physical) {
    this.tables = tables;
    this.iris = iris;
    this.physical = physical;
    this.rows = 0;
    this.columns = { subjects: [], predicates: [], objects: [], graphs: [] };
    this.namespaces = [];
    this.datatype = null;
    this.datatypeId = 0;
    this.last = [null, null, null, null];
  }

  // Whether the tables have room for the new values of terms. A statement
  // of plain terms has at most four IRIs and one datatype, so the values
  // are only counted when that many might not fit.
  fits(terms, plain) {
    const { name, prefix, datatype } = this.tables;
    // Without a datatype table there are no typed literals (writeJelly).
    if (plain && name.pinned + 4 <= name.size && (!this.iris.prefixes || prefix.pinned + 4 <= prefix.size) &&
        (datatype.size === 0 || datatype.pinned + 1 <= datatype.size)) return true;
    const names = new Set(), prefixes = new Set(), datatypes = new Set();
    const visit = (t) => {
      if (!t) return;
      if (t.termType === 'iri') {
        const iri = this.iris.get(t.value);
        if (!name.has(iri.name)) names.add(iri.name);
        if (this.iris.prefixes && !prefix.has(iri.prefix)) prefixes.add(iri.prefix);
      } else if (t.termType === 'triple') {
        visit(t.subject);
        visit(t.predicate);
        visit(t.object);
      } else if (usesDatatype(t) && !datatype.has(t.datatype)) datatypes.add(t.datatype);
    };
    terms.forEach(visit);
    return name.pinned + names.size <= name.size && prefix.pinned + prefixes.size <= prefix.size && datatype.pinned + datatypes.size <= datatype.size;
  }

  // The encoded term, its identifiers pinned. Null remains the default graph.
  term(t) {
    if (!t) return null;
    const { termType } = t;
    if (termType === 'iri') {
      const iri = this.iris.get(t.value);
      if (this.iris.prefixes) iri.p = this.tables.prefix.at(iri.p, iri.prefix);
      iri.n = this.tables.name.at(iri.n, iri.name);
      return iri;
    }
    if (termType === 'literal') {
      if (usesDatatype(t)) {
        this.datatypeId = this.tables.datatype.at(t.datatype === this.datatype ? this.datatypeId : 0, t.datatype);
        this.datatype = t.datatype;
      }
      return t;
    }
    if (termType === 'triple') return { termType, subject: this.term(t.subject), predicate: this.term(t.predicate), object: this.term(t.object) };
    return t;
  }

  // The encoded term at a position of a statement. An IRI that repeats the
  // one before at its position is the same encoded term, still pinned.
  cell(t, column) {
    if (t && t.termType === 'iri') {
      const last = this.last[column];
      if (last !== null && last.value === t.value) return last;
      return this.last[column] = this.term(t);
    }
    return this.term(t);
  }

  add(q) {
    const o = q[2];
    if (!this.fits(q, o.termType !== 'triple')) return false;
    const { subjects, predicates, objects, graphs } = this.columns;
    subjects.push(this.cell(q[0], 0));
    predicates.push(this.cell(q[1], 1));
    objects.push(this.cell(o, 2));
    graphs.push(this.cell(q[3], 3));
    this.rows++;
    return true;
  }

  namespace(name, value) {
    const term = { termType: 'iri', value };
    if (!this.fits([term], false)) return false;
    this.namespaces.push([name, this.term(term)]);
    return true;
  }

  write(b, lengths) {
    b.uint(1, this.rows);
    for (const [field, table] of [[2, this.tables.name], [3, this.tables.prefix], [4, this.tables.datatype]]) {
      for (const entry of table.flush()) b.message(field, (e) => {
        e.uint(1, entry.id);
        for (const v of entry.values) e.string(2, v, true);
      });
    }
    let name = 0, prefix = 0;
    for (const [n, iri] of this.namespaces) b.message(5, (ns) => {
      ns.string(1, n);
      ns.message(2, (i) => {
        i.uint(1, iri.p === prefix ? 0 : iri.p);
        i.uint(2, iri.n === name + 1 ? 0 : iri.n);
        [name, prefix] = [iri.n, iri.p];
      });
    });
    const datatypes = this.tables.datatype.ids;
    const column = (field, cellsOf) => b.message(field, (c) => writeColumn(c, cellsOf, datatypes));
    if (this.rows) {
      column(6, this.columns.subjects);
      column(7, this.columns.predicates);
      column(8, this.columns.objects);
    }
    if (this.physical === 'quads' && this.columns.graphs.some(Boolean)) column(9, this.columns.graphs);
    b.packed(15, lengths);
  }
}

const sameTerm = (a, b) => {
  if (a === b) return true;
  if (!a || !b) return false;
  if (a.termType !== b.termType) return false;
  if (a.termType === 'triple') return sameTerm(a.subject, b.subject) && sameTerm(a.predicate, b.predicate) && sameTerm(a.object, b.object);
  return a.value === b.value && (a.datatype ?? null) === (b.datatype ?? null) && (a.language ?? null) === (b.language ?? null) && (a.direction ?? null) === (b.direction ?? null);
};

// One column: run values, kinds, the sequence layout and the value lists.
// The identifiers of the column's IRIs and literal datatypes are pinned
// by its batch, so they are read from the encoded terms and the table.
function writeColumn(c, cellsOf, datatypes) {
  const iris = [], literals = [], blanks = [], triples = [], layouts = [];
  const lists = [iris, literals, blanks, triples];
  const kinds = new Uint8Array(Math.ceil(cellsOf.length / 4));
  let mask = 0, count = 0;
  let skip = 0;
  const token = (kind, len) => {
    layouts.push(skip * 32 + kind * 16 + Math.min(len, 15));
    if (len >= 15) layouts.push(len - 15);
    skip = 0;
  };
  for (let i = 0; i < cellsOf.length;) {
    const value = cellsOf[i];
    let j = i + 1;
    while (j < cellsOf.length && sameTerm(cellsOf[j], value)) j++;
    const run = j - i;
    if (!value) {
      // Trailing unbound cells are left to the padding rule.
      if (j < cellsOf.length) token(1, run - 1);
    } else {
      const kind = COLUMN_KINDS[value.termType];
      lists[kind].push(value);
      kinds[count >> 2] |= kind << ((count & 3) * 2);
      mask |= 1 << kind;
      count++;
      if (run > 1) token(0, run - 2);
      else skip++;
    }
    i = j;
  }
  if (mask & (mask - 1)) c.bytes(1, kinds.subarray(0, Math.ceil(count / 4)));
  c.packed(2, layouts);
  // The IRIs of the column are one sequence: a name identifier of 0 follows
  // the previous one, and a prefix identifier of 0 repeats it.
  const ids = new Array(iris.length);
  let name = 0, prefix = 0, prefixed = false, oneprefix = true;
  for (let i = 0; i < iris.length; i++) {
    const { n, p } = iris[i];
    ids[i] = n === name + 1 ? 0 : n;
    name = n;
    if (p !== 0) prefixed = true;
    if (p !== iris[0].p) oneprefix = false;
  }
  c.packed(3, ids);
  if (prefixed) {
    if (oneprefix) c.packed(4, [iris[0].p]);
    else {
      for (let i = 0; i < iris.length; i++) {
        const p = iris[i].p;
        ids[i] = i > 0 && p === prefix ? 0 : p;
        prefix = p;
      }
      c.packed(4, ids);
    }
  }
  for (const l of literals) c.string(5, l.value, true);
  const tags = [];
  const kindsOfLiterals = literals.map((l) => {
    if (l.language) {
      const key = `${l.language}\u0000${l.direction ?? ''}`;
      let index = tags.findIndex((t) => t.key === key);
      if (index < 0) index = tags.push({ key, language: l.language, direction: l.direction }) - 1;
      return 2 * (index + 1);
    }
    return usesDatatype(l) ? 2 * datatypes.get(l.datatype) - 1 : 0;
  });
  if (kindsOfLiterals.some((k) => k !== 0)) c.packed(6, kindsOfLiterals.every((k) => k === kindsOfLiterals[0]) ? [kindsOfLiterals[0]] : kindsOfLiterals);
  for (const t of tags) c.string(7, t.language, true);
  if (tags.some((t) => t.direction)) c.packed(8, tags.map((t) => ({ ltr: 1, rtl: 2 })[t.direction] ?? 0));
  for (const v of blanks) c.string(9, v.value, true);
  // The IRIs of the triple terms, one sequence of their own.
  let tname = 0, tprefix = 0;
  const writeIri = (w, field, t) => w.message(field, (i) => {
    i.uint(1, t.p === tprefix ? 0 : t.p);
    i.uint(2, t.n === tname + 1 ? 0 : t.n);
    [tname, tprefix] = [t.n, t.p];
  });
  const writeTriple = (w, t) => {
    if (t.subject.termType === 'iri') writeIri(w, 1, t.subject);
    else if (t.subject.termType === 'blank') w.string(2, t.subject.value, true);
    else fail('the subject of a Jelly triple term is an IRI or a blank node');
    writeIri(w, 5, t.predicate);
    const o = t.object;
    if (o.termType === 'iri') writeIri(w, 9, o);
    else if (o.termType === 'blank') w.string(10, o.value, true);
    else if (o.termType === 'literal') w.message(11, (l) => {
      l.string(1, o.value);
      if (o.language) {
        l.string(2, o.language, true);
        l.uint(4, ({ ltr: 1, rtl: 2 })[o.direction] ?? 0);
      } else if (usesDatatype(o)) l.uint(3, datatypes.get(o.datatype));
    });
    else w.message(12, (inner) => writeTriple(inner, o));
  };
  for (const v of triples) c.message(10, (t) => writeTriple(t, v));
}
