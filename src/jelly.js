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
// type. A type is 'uint', 'bool', 'string', 'bytes', 'empty', or a message;
// a name ending in [] is repeated.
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
const FRAME = { 1: ['rows[]', ROW], 2: ['columns', BATCH], 15: 'metadata[]:bytes' };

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
  constructor() {
    this.buffer = new Uint8Array(64);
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
    for (let i = 0; i < text.length; i++) {
      if (text.charCodeAt(i) > 0x7f) {
        this.bytes(field, encoder.encode(text), always);
        return;
      }
    }
    // ASCII needs no temporary UTF-8 buffer.
    this.tag(field, 2);
    this.varint(text.length);
    this.reserve(text.length);
    for (let i = 0; i < text.length; i++) this.buffer[this.size++] = text.charCodeAt(i);
  }

  message(field, build) {
    const inner = new Writer();
    build(inner);
    this.bytes(field, inner.done(), true);
  }

  packed(field, values) {
    if (!values.length) return;
    let length = values.length;
    for (let n of values) for (; n >= 0x80; n = Math.floor(n / 128)) length++;
    this.tag(field, 2);
    this.varint(length);
    this.reserve(length);
    for (const value of values) this.putVarint(value);
  }

  done() {
    return this.buffer.subarray(0, this.size);
  }
}

// --- Reading -------------------------------------------------------------

class Lookup {
  constructor(name, size) {
    this.name = name;
    this.size = size;
    this.values = [];
    this.last = 0;
  }

  set(id, value) {
    if (id === 0) id = this.last + 1;
    if (this.size === 0) fail(`the ${this.name} lookup is used, but its table size is 0`);
    if (id > this.size) fail(`the ${this.name} lookup entry ${id} exceeds its table size ${this.size}`);
    this.values[id] = value;
    this.last = id;
  }

  get(id) {
    const value = this.values[id];
    if (value === undefined) fail(`the ${this.name} lookup has no entry ${id}`);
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
  try {
    return readFrames(delimitedFrames(bytes));
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    // A raw frame is an alternative only when delimited framing fails.
    // Check the rest of the wire after a semantic error in an early frame.
    let framingError;
    try {
      for (const frame of delimitedFrames(bytes)) void frame;
    } catch (failure) {
      framingError = failure;
    }
    if (!framingError) throw error;
    let frame;
    try {
      frame = decode(bytes, FRAME_FIELDS);
    } catch {
      throw framingError;
    }
    return readFrames([frame][Symbol.iterator]());
  }
}

function readFrames(decoded) {
  const leading = [];
  let next = decoded.next();
  while (!next.done && !next.value.rows?.length && !next.value.columns) {
    leading.push(next.value);
    next = decoded.next();
  }
  if (next.done) return { options: null, statements: [], frames: leading.map(() => []), messages: null, namespaces: {} };
  const version = next.value.rows?.[0]?.options?.version;
  if (version === undefined) fail('the first non-empty frame has no stream options');
  // Interpret each frame before decoding the next, so the protobuf objects
  // for a long stream do not all stay live alongside the statements.
  const frames = function* () {
    yield* leading;
    yield next.value;
    yield* decoded;
  };
  if (version === 1 || version === 2) return readRows(frames());
  if (version === 3) return readColumns(frames());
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

// The column layout of Jelly-RDF 1.2.
function readColumns(list) {
  let options = null, names, prefixes, datatypes;
  const namespaces = {};
  const statements = [], perFrame = [];
  let messages = null, current = [];
  const endMessage = (always) => {
    if (always || current.length) messages.push(current);
    current = [];
  };
  for (const frame of list) {
    const added = [];
    if ((frame.rows?.length ?? 0) > 1) fail('a frame of the column layout has more than one row');
    const row = frame.rows?.[0];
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
      names = new Lookup('name', options.max_name_table_size ?? 0);
      prefixes = new Lookup('prefix', options.max_prefix_table_size ?? 0);
      datatypes = new Lookup('datatype', options.max_datatype_table_size ?? 0);
    }
    const batch = frame.columns;
    if (batch) {
      if (!options) fail('a column batch comes before the stream options');
      const rows = batch.row_count ?? 0;
      if (rows > MAX_ROWS) fail(`row_count ${rows} exceeds 2^27 - 1`);
      for (const [entries, table] of [[batch.names, names], [batch.prefixes, prefixes], [batch.datatypes, datatypes]]) {
        for (const entry of entries ?? []) {
          if (!entry.values?.length) fail(`a packed ${table.name} entry has no values`);
          entry.values.forEach((value, i) => table.set(i === 0 ? (entry.id ?? 0) : 0, value));
        }
      }
      const resolve = sequence(names, prefixes);
      for (const ns of batch.namespaces ?? []) {
        if (!ns.value) fail('a namespace declaration has no IRI');
        namespaces[ns.name ?? ''] = resolve(ns.value.prefix_id ?? 0, ns.value.name_id ?? 0);
      }
      const version = options.rdf_version ?? 0;
      const column = (c, what, allowed) => cells(c ?? {}, rows, { names, prefixes, datatypes, version }, what, allowed);
      const subjects = column(batch.subjects, 'subjects', IRI_OR_BLANK);
      const predicates = column(batch.predicates, 'predicates', IRI_ONLY);
      const objects = column(batch.objects, 'objects', ANY_TERM);
      if (batch.graphs && options.physical_type === 1) fail('a stream of triples has a graphs column');
      const graphs = batch.graphs ? column(batch.graphs, 'graphs', IRI_OR_BLANK) : [];
      for (let i = 0; i < rows; i++) {
        const s = subjects[i], p = predicates[i], o = objects[i];
        if (s === undefined) fail('the subjects column has an unbound cell');
        if (p === undefined) fail('the predicates column has an unbound cell');
        if (o === undefined) fail('the objects column has an unbound cell');
        added.push([s, p, o, graphs[i] ?? null]);
      }
      const lengths = batch.message_lengths ?? [];
      if (lengths.length && !messages) fail('a stream that is not of RDF Messages has message boundaries');
      if (lengths.reduce((a, b) => a + b, 0) > rows) fail('the message lengths add up to more than row_count');
      if (messages) {
        let at = 0;
        for (const n of lengths) {
          const end = at + n;
          while (at < end) current.push(added[at++]);
          endMessage(true);
        }
        while (at < added.length) current.push(added[at++]);
      }
    }
    for (const statement of added) statements.push(statement);
    perFrame.push(added);
  }
  if (messages) endMessage(false);
  return { options, statements, frames: perFrame, messages, namespaces };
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

// The cells of a column: terms, undefined where unbound.
function cells(column, rows, tables, what, allowed) {
  const { names, prefixes, datatypes, version } = tables;
  const nameIds = column.name_ids ?? [], prefixIds = column.prefix_ids ?? [];
  const lex = column.lex_values ?? [], kindsOfLiterals = column.literal_kinds ?? [];
  const langtags = column.langtags ?? [], directions = column.langtag_directions ?? [];
  const bnodes = column.bnodes ?? [], triples = column.triple_terms ?? [];
  if (![0, 1, nameIds.length].includes(prefixIds.length)) fail(`the ${what} column has ${prefixIds.length} prefix_ids for ${nameIds.length} IRIs`);
  if (![0, 1, lex.length].includes(kindsOfLiterals.length)) fail(`the ${what} column has ${kindsOfLiterals.length} literal_kinds for ${lex.length} literals`);
  if (directions.length && directions.length !== langtags.length) fail(`the ${what} column has langtag_directions not parallel to its langtags`);
  // The IRIs of the column, one sequence.
  const resolve = sequence(names, prefixes);
  const iris = nameIds.map((id, i) => ({ termType: 'iri', value: resolve(prefixIds.length === 0 ? 0 : prefixIds.length === 1 ? (i === 0 ? prefixIds[0] : 0) : prefixIds[i], id) }));
  const literals = lex.map((value, i) => {
    const kind = kindsOfLiterals.length === 0 ? 0 : kindsOfLiterals.length === 1 ? kindsOfLiterals[0] : kindsOfLiterals[i];
    if (kind === 0) return literal(value);
    if (kind % 2 === 1) {
      const datatype = datatypes.get((kind + 1) / 2);
      if (datatype === `${RDF}langString` || datatype === `${RDF}dirLangString`) fail(`a literal has the datatype ${datatype} without a language tag`);
      return literal(value, datatype);
    }
    const index = kind / 2 - 1;
    if (index >= langtags.length) fail(`the literal kind ${kind} refers past the language tags of the ${what} column`);
    const direction = directions[index] ?? 0;
    if (![0, 1, 2].includes(direction)) fail(`the base direction ${direction} is unknown`);
    if (direction && version === 1) fail('a stream of RDF 1.1 has a base direction');
    return { termType: 'literal', value, language: langtags[index].toLowerCase(), direction: [null, 'ltr', 'rtl'][direction] };
  });
  const blanks = bnodes.map((value) => ({ termType: 'blank', value }));
  if (triples.length && (version === 1 || version === 2)) fail('a stream of RDF 1.1 or 1.2 Basic has triple terms');
  const resolveInTriples = sequence(names, prefixes);
  const tripleTerms = triples.map((t) => tripleTerm(t, resolveInTriples, datatypes, version, 0));
  // The run values, in the order of the kinds.
  const lists = [iris, literals, blanks, tripleTerms];
  for (let i = 0; i < lists.length; i++) {
    if (lists[i].length && !(allowed & (1 << i))) fail(`the ${what} column holds a ${COLUMN_TYPES[i]}`);
  }
  const m = iris.length + literals.length + blanks.length + tripleTerms.length;
  const kinds = column.kinds ?? new Uint8Array();
  let values;
  if (kinds.length === 0) {
    const filled = lists.filter((l) => l.length);
    if (filled.length > 1) fail(`the ${what} column mixes term types without kinds`);
    values = filled[0] ?? [];
  } else {
    if (kinds.length !== Math.ceil(m / 4)) fail(`the kinds of the ${what} column have ${kinds.length} bytes for ${m} values`);
    if (m % 4 && kinds[kinds.length - 1] >> ((m % 4) * 2)) fail(`the unused bits of the kinds of the ${what} column are not 0`);
    const next = [0, 0, 0, 0];
    values = [];
    for (let i = 0; i < m; i++) {
      const kind = (kinds[i >> 2] >> ((i & 3) * 2)) & 3;
      if (next[kind] >= lists[kind].length) fail(`the kinds of the ${what} column refer past its values`);
      values.push(lists[kind][next[kind]++]);
    }
  }
  // The sequence layout.
  const layouts = column.layouts ?? [];
  if (!layouts.length) {
    if (values.length > rows) fail(`the ${what} column has more cells than row_count`);
    return values;
  }
  const out = [];
  let i = 0;
  const push = (cell, count) => {
    if (out.length + count > rows) fail(`the ${what} column has more cells than row_count`);
    for (let k = 0; k < count; k++) out.push(cell);
  };
  for (let t = 0; t < layouts.length; t++) {
    const token = layouts[t];
    const skip = Math.floor(token / 32), unbound = (token >> 4) & 1;
    let len = token & 15;
    if (len === 15) {
      if (++t >= layouts.length) fail(`a layout token of the ${what} column has no extension varint`);
      len += layouts[t];
    }
    if (i + skip > m) fail(`a layout of the ${what} column skips past its values`);
    for (let k = 0; k < skip; k++) push(values[i++], 1);
    if (unbound) push(undefined, len + 1);
    else {
      if (i >= m) fail(`a repeat run of the ${what} column has no value`);
      push(values[i++], len + 2);
    }
  }
  while (i < m) push(values[i++], 1);
  return out;
}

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

// The row layout of Jelly-RDF 1.0 and 1.1.
function readRows(list) {
  let options = null, names, prefixes, datatypes;
  let lastName = 0, lastPrefix = 0, started = false;
  const namespaces = {};
  const statements = [], perFrame = [];
  const previous = [null, null, null, null];
  let graph; // undefined outside a graph of a GRAPHS stream
  const iri = (x) => {
    const nameId = x.name_id ?? 0, prefixId = x.prefix_id ?? 0;
    lastName = nameId === 0 ? lastName + 1 : nameId;
    if (prefixId !== 0) lastPrefix = prefixId;
    return { termType: 'iri', value: (lastPrefix === 0 ? '' : prefixes.get(lastPrefix)) + names.get(lastName) };
  };
  const generalized = () => options.generalized_statements;
  // The term at a position of a triple or quad; repeated when none is set.
  const term = (t, pos, quoted, depth) => {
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
      if (pos !== 2 && !generalized()) fail(`a literal ${pos === 0 ? 'subject' : pos === 1 ? 'predicate' : 'graph'} needs a generalized stream`);
      return rdfLiteral(lit, datatypes, 0, false);
    }
    const triple = t[fields[3]];
    if (triple) {
      if (!options.rdf_star) fail('a quoted triple needs an RDF-star stream');
      return quotedTriple(triple, depth + 1);
    }
    if (pos === 3 && t.g_default_graph) return null;
    if (quoted) fail('a quoted triple has a repeated term');
    if (!started) fail('the first statement of the stream has a repeated term');
    return previous[pos];
  };
  const quotedTriple = (t, depth) => {
    if (depth > MAX_DEPTH) fail('quoted triples nest too deeply');
    return { termType: 'triple', subject: term(t, 0, true, depth), predicate: term(t, 1, true, depth), object: term(t, 2, true, depth) };
  };
  const statement = (t, quad) => {
    const s = term(t, 0, false, 0), p = term(t, 1, false, 0), o = term(t, 2, false, 0);
    let g = null;
    if (quad) {
      g = term(t, 3, false, 0);
      previous[3] = g;
    }
    previous[0] = s;
    previous[1] = p;
    previous[2] = o;
    started = true;
    return [s, p, o, g];
  };
  for (const frame of list) {
    const added = [];
    if (frame.columns) fail('a frame of the row layout has a column batch');
    for (const row of frame.rows ?? []) {
      const kinds = Object.keys(row);
      if (kinds.length !== 1) fail('a row has no field, or more than one');
      const [kind] = kinds;
      if (kind === 'options') {
        if (options) {
          if (JSON.stringify(row.options) !== JSON.stringify(options)) fail('repeated stream options differ from the first ones');
          continue;
        }
        options = row.options;
        if (![1, 2].includes(options.version)) fail(`the version tag ${options.version} is not that of the row layout`);
        if (![1, 2, 3].includes(options.physical_type ?? 0)) fail(`the physical type ${options.physical_type ?? 0} is not TRIPLES, QUADS or GRAPHS`);
        checkSizes(options, 8);
        names = new Lookup('name', options.max_name_table_size ?? 0);
        prefixes = new Lookup('prefix', options.max_prefix_table_size ?? 0);
        datatypes = new Lookup('datatype', options.max_datatype_table_size ?? 0);
        continue;
      }
      if (!options) fail('a row comes before the stream options');
      const physical = options.physical_type;
      if (kind === 'name') names.set(row.name.id ?? 0, row.name.value ?? '');
      else if (kind === 'prefix') prefixes.set(row.prefix.id ?? 0, row.prefix.value ?? '');
      else if (kind === 'datatype') datatypes.set(row.datatype.id ?? 0, row.datatype.value ?? '');
      else if (kind === 'namespace') {
        if (!row.namespace.value) fail('a namespace declaration has no IRI');
        namespaces[row.namespace.name ?? ''] = iri(row.namespace.value).value;
      } else if (kind === 'triple') {
        if (physical === 2) fail('a stream of quads has a triple row');
        if (physical === 3 && graph === undefined) fail('a triple of a GRAPHS stream is outside a graph');
        const [s, p, o] = statement(row.triple, false);
        added.push([s, p, o, physical === 3 ? graph : null]);
      } else if (kind === 'quad') {
        if (physical !== 2) fail('a quad row needs a stream of quads');
        added.push(statement(row.quad, true));
      } else if (kind === 'graph_start') {
        if (physical !== 3) fail('a graph start needs a GRAPHS stream');
        if (graph !== undefined) fail('a graph starts inside another graph');
        const g = row.graph_start;
        if (g.g_iri) graph = iri(g.g_iri);
        else if (g.g_bnode !== undefined) graph = { termType: 'blank', value: g.g_bnode };
        else if (g.g_default_graph) graph = null;
        else if (g.g_literal) {
          if (!generalized()) fail('a literal graph needs a generalized stream');
          graph = rdfLiteral(g.g_literal, datatypes, 0, false);
        } else fail('a graph start names no graph');
      } else if (kind === 'graph_end') {
        if (physical !== 3) fail('a graph end needs a GRAPHS stream');
        if (graph === undefined) fail('a graph ends outside a graph');
        graph = undefined;
      }
    }
    for (const statement of added) statements.push(statement);
    perFrame.push(added);
  }
  return { options, statements, frames: perFrame, messages: null, namespaces };
}

// Whether bytes are a Jelly stream of RDF Messages.
export function isJellyMessages(bytes) {
  try {
    const input = toBytes(bytes);
    const messages = (frame) => frame.rows?.[0]?.options?.version === 3 && frame.rows[0].options.stream_type === 1;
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

// A lookup table of the producer: values to identifiers, evicting the least
// recently used identifier that the current batch has not touched.
class Table {
  constructor(name, size) {
    this.name = name;
    this.size = size;
    this.ids = new Map();
    this.values = [];
    // Intrusive recency list by identifier, with 0 marking both ends.
    this.older = [0];
    this.newer = [0];
    this.touched = [];
    this.batch = 1;
    this.entries = [];
    this.undo = [];
    this.undoLength = 0;
    this.written = 0;
  }

  unlink(id) {
    const older = this.older[id], newer = this.newer[id];
    this.newer[older] = newer;
    this.older[newer] = older;
  }

  link(id, older, newer) {
    this.newer[older] = this.older[newer] = id;
    this.older[id] = older;
    this.newer[id] = newer;
  }

  // Move an identifier to the recent end, recording just enough to undo a
  // statement that does not fit. Reuse the log storage for every statement.
  touch(id, added = false) {
    if (!added && this.newer[id] === 0 && this.touched[id] === this.batch) return id;
    const old = this.values[id - 1];
    const at = this.undoLength;
    this.undo[at] = id;
    this.undo[at + 1] = this.older[id];
    this.undo[at + 2] = this.newer[id];
    this.undo[at + 3] = this.touched[id];
    this.undo[at + 4] = added;
    this.undo[at + 5] = old;
    this.undoLength += 6;
    if (old !== undefined) this.unlink(id);
    this.link(id, this.older[0], 0);
    this.touched[id] = this.batch;
    return id;
  }

  // The identifier of a value, or null when the batch has touched every one.
  id(value) {
    let id = this.ids.get(value);
    if (id !== undefined) return this.touch(id);
    if (this.values.length < this.size) id = this.values.length + 1;
    else {
      // All identifiers touched in this batch are newer than the rest.
      id = this.newer[0];
      if (!id || this.touched[id] === this.batch) return null;
    }
    this.touch(id, true);
    const old = this.values[id - 1];
    if (old !== undefined) this.ids.delete(old);
    this.values[id - 1] = value;
    this.ids.set(value, id);
    this.entries.push([id, value]);
    return id;
  }

  commit() {
    this.undoLength = 0;
  }

  rollback() {
    while (this.undoLength) {
      const at = this.undoLength -= 6;
      const id = this.undo[at], older = this.undo[at + 1], newer = this.undo[at + 2];
      const touched = this.undo[at + 3], added = this.undo[at + 4], old = this.undo[at + 5];
      this.unlink(id);
      if (old !== undefined) this.link(id, older, newer);
      this.touched[id] = touched;
      if (added) {
        this.entries.pop();
        this.ids.delete(this.values[id - 1]);
        if (old === undefined) this.values.length = id - 1;
        else {
          this.values[id - 1] = old;
          this.ids.set(old, id);
        }
      }
    }
  }

  // The packed entries of the batch, and a fresh batch. An id of 0 follows
  // the last entry of the table in the stream, also from an earlier batch.
  flush() {
    const packed = [];
    for (const [id, value] of this.entries.sort((a, b) => a[0] - b[0])) {
      const last = packed.at(-1);
      if (last && last.next === id) {
        last.values.push(value);
        last.next++;
      } else packed.push({ id: id === this.written + 1 ? 0 : id, values: [value], next: id + 1 });
      this.written = id;
    }
    this.entries = [];
    this.batch++;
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
  let named = false, triple = false, direction = false;
  for (const message of messages) for (const [s, p, o, g] of message) {
    named ||= Boolean(g);
    triple ||= hasTriple(s) || hasTriple(p) || hasTriple(o) || hasTriple(g);
    direction ||= hasDirection(s) || hasDirection(p) || hasDirection(o) || hasDirection(g);
  }
  const physical = options.physicalType ?? (named ? 'quads' : 'triples');
  if (physical === 'triples' && named) fail('a stream of triples has no named graphs; write quads');
  const needs = triple ? '1.2' : direction ? '1.2-basic' : '1.1';
  const version = options.rdfVersion === undefined ? needs : options.rdfVersion;
  const order = { '1.1': 1, '1.2-basic': 2, '1.2': 3 };
  if (version && order[version] < order[needs]) fail(`the data needs RDF ${needs}, but the stream declares RDF ${version}`);
  const sizes = { name: options.maxNameTableSize ?? 4096, prefix: options.maxPrefixTableSize ?? 256, datatype: options.maxDatatypeTableSize ?? 32 };
  if (sizes.name < 128) fail('max_name_table_size must be at least 128');
  for (const message of messages) for (const [s, p, o, g] of message) {
    if (sizes.datatype === 0 && (usesDatatype(s) || usesDatatype(p) || usesDatatype(o) || usesDatatype(g))) fail('a typed literal needs a datatype lookup');
    if (s.termType !== 'iri' && s.termType !== 'blank') fail(`a Jelly subject is an IRI or a blank node, not a ${s.termType}`);
    if (p.termType !== 'iri') fail('a Jelly predicate is an IRI');
    if (g && g.termType !== 'iri' && g.termType !== 'blank') fail('a Jelly graph name is an IRI or a blank node');
  }
  const tables = { name: new Table('name', sizes.name), prefix: new Table('prefix', sizes.prefix), datatype: new Table('datatype', sizes.datatype) };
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
    const batch = new Batch(tables, sizes, physical);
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
    const frame = new Writer();
    if (!optionsWritten) writeOptions(frame);
    optionsWritten = true;
    frame.message(2, (b) => batch.write(b, lengths));
    const bytes = frame.done();
    out.varint(bytes.length);
    out.raw(bytes);
  }
  return out.done().slice();
}

const hasTriple = (t) => t?.termType === 'triple';
const hasDirection = (t) => t?.termType === 'literal' ? Boolean(t.direction) : t?.termType === 'triple' ? [t.subject, t.object].some(hasDirection) : false;
const usesDatatype = (t) => t?.termType === 'triple' ? usesDatatype(t.object) : t?.termType === 'literal' && !t.language && t.datatype && t.datatype !== XSD_STRING;

// The prefix and name of an IRI: split after its last # or /.
function split(iri, prefixes) {
  if (!prefixes) return ['', iri];
  const cut = Math.max(iri.lastIndexOf('#'), iri.lastIndexOf('/')) + 1;
  return [iri.slice(0, cut), iri.slice(cut)];
}

// One column batch being built: each statement is added whole, or refused
// when the lookup tables cannot hold the batch's working set.
class Batch {
  constructor(tables, sizes, physical) {
    this.tables = tables;
    this.lookups = Object.values(tables);
    this.sizes = sizes;
    this.physical = physical;
    this.rows = 0;
    this.columns = { subjects: [], predicates: [], objects: [], graphs: [] };
    this.namespaces = [];
    this.iris = new Map();
  }

  // Undefined signals that inserting the term would overwrite an identifier
  // used in this batch. Null remains the default graph.
  term(t) {
    if (!t) return null;
    const { termType, value } = t;
    if (termType === 'iri') {
      // A batch pins its identifiers, so an IRI already seen here only
      // needs to update their recency. A failed insertion ends the batch.
      const known = this.iris.get(value);
      if (known !== undefined) {
        if (known.ids.prefix) this.tables.prefix.touch(known.ids.prefix);
        this.tables.name.touch(known.ids.name);
        return known;
      }
      const [prefix, name] = split(value, this.sizes.prefix > 0);
      const p = this.sizes.prefix > 0 ? this.tables.prefix.id(prefix) : 0;
      if (p === null) return undefined;
      const n = this.tables.name.id(name);
      if (n === null) return undefined;
      const encoded = { termType, value, ids: { prefix: p, name: n } };
      this.iris.set(value, encoded);
      return encoded;
    }
    if (termType === 'literal' && usesDatatype(t)) {
      const dt = this.tables.datatype.id(t.datatype);
      return dt === null ? undefined : { termType, value, datatype: t.datatype, dt };
    }
    if (termType === 'triple') {
      const subject = this.term(t.subject);
      if (!subject) return undefined;
      const predicate = this.term(t.predicate);
      if (!predicate) return undefined;
      const object = this.term(t.object);
      return object ? { termType, subject, predicate, object } : undefined;
    }
    return t;
  }

  rollback() {
    for (const table of this.lookups) table.rollback();
    return false;
  }

  add(q) {
    const s = this.term(q[0]);
    if (!s) return this.rollback();
    const p = this.term(q[1]);
    if (!p) return this.rollback();
    const o = this.term(q[2]);
    if (!o) return this.rollback();
    const g = this.term(q[3]);
    if (g === undefined) return this.rollback();
    for (const table of this.lookups) table.commit();
    this.columns.subjects.push(s);
    this.columns.predicates.push(p);
    this.columns.objects.push(o);
    this.columns.graphs.push(g);
    this.rows++;
    return true;
  }

  namespace(name, value) {
    const term = this.term({ termType: 'iri', value });
    if (!term) return this.rollback();
    for (const table of this.lookups) table.commit();
    this.namespaces.push([name, term.ids]);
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
    for (const [n, ids] of this.namespaces) b.message(5, (ns) => {
      ns.string(1, n);
      ns.message(2, (i) => {
        i.uint(1, ids.prefix === prefix ? 0 : ids.prefix);
        i.uint(2, ids.name === name + 1 ? 0 : ids.name);
        [name, prefix] = [ids.name, ids.prefix];
      });
    });
    const column = (field, cellsOf) => b.message(field, (c) => writeColumn(c, cellsOf));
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
function writeColumn(c, cellsOf) {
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
    let j = i + 1;
    while (j < cellsOf.length && sameTerm(cellsOf[j], cellsOf[i])) j++;
    const run = j - i;
    if (!cellsOf[i]) {
      // Trailing unbound cells are left to the padding rule.
      if (j < cellsOf.length) token(1, run - 1);
    } else {
      const value = cellsOf[i];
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
  let name = 0;
  c.packed(3, iris.map((v) => {
    const id = v.ids.name === name + 1 ? 0 : v.ids.name;
    name = v.ids.name;
    return id;
  }));
  const prefixIds = iris.map((v) => v.ids.prefix);
  if (prefixIds.some((p) => p !== 0)) {
    if (prefixIds.every((p) => p === prefixIds[0])) c.packed(4, [prefixIds[0]]);
    else {
      let previous = 0;
      c.packed(4, prefixIds.map((p, i) => {
        const id = i > 0 && p === previous ? 0 : p;
        previous = p;
        return id;
      }));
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
    return l.dt ? 2 * l.dt - 1 : 0;
  });
  if (kindsOfLiterals.some((k) => k !== 0)) c.packed(6, kindsOfLiterals.every((k) => k === kindsOfLiterals[0]) ? [kindsOfLiterals[0]] : kindsOfLiterals);
  for (const t of tags) c.string(7, t.language, true);
  if (tags.some((t) => t.direction)) c.packed(8, tags.map((t) => ({ ltr: 1, rtl: 2 })[t.direction] ?? 0));
  for (const v of blanks) c.string(9, v.value, true);
  // The IRIs of the triple terms, one sequence of their own.
  let tname = 0, tprefix = 0;
  const writeIri = (w, field, t) => w.message(field, (i) => {
    i.uint(1, t.ids.prefix === tprefix ? 0 : t.ids.prefix);
    i.uint(2, t.ids.name === tname + 1 ? 0 : t.ids.name);
    [tname, tprefix] = [t.ids.name, t.ids.prefix];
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
      } else if (o.dt) l.uint(3, o.dt);
    });
    else w.message(12, (inner) => writeTriple(inner, o));
  };
  for (const v of triples) c.message(10, (t) => writeTriple(t, v));
}
