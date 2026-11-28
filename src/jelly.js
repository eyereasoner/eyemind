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

function varint(bytes, at) {
  let low = 0, scale = 1, i = 0;
  for (;; i++) {
    if (at + i >= bytes.length) fail('a varint runs past the end of the input');
    if (i >= 10) fail('a varint is longer than 10 bytes');
    const b = bytes[at + i];
    // The low 32 bits are exact: values of uint32 fields are truncated to them.
    if (i < 5) low += (b & 0x7f) * scale;
    scale *= 128;
    if (b < 0x80) break;
  }
  return [low % 2 ** 32, at + i + 1];
}

// A message of the given schema from bytes[start, end).
function decode(bytes, schema, start = 0, end = bytes.length, depth = 0) {
  if (depth > MAX_DEPTH) fail('messages nest too deeply');
  const out = {};
  let at = start;
  while (at < end) {
    let key;
    [key, at] = varint(bytes, at);
    const field = Math.floor(key / 8), wire = key & 7;
    if (field === 0) fail('a field number is 0');
    const spec = schema[field];
    const [label, type] = spec === undefined ? [null, null] : Array.isArray(spec) ? spec : spec.split(':');
    let value, raw = null;
    if (wire === 0) [value, at] = varint(bytes, at);
    else if (wire === 2) {
      let length;
      [length, at] = varint(bytes, at);
      if (at + length > end) fail('a field runs past the end of its message');
      raw = [at, at + length];
      at += length;
    } else if (wire === 1) at += 8;
    else if (wire === 5) at += 4;
    else fail(`the wire type ${wire} is not supported`);
    if (at > end) fail('a field runs past the end of its message');
    if (label === null) continue;
    const repeated = label.endsWith('[]');
    const name = repeated ? label.slice(0, -2) : label;
    if (typeof type === 'object') {
      if (raw === null) fail(`the field ${name} is no message`);
      value = decode(bytes, type, raw[0], raw[1], depth + 1);
    } else if (type === 'string') {
      if (raw === null) fail(`the field ${name} is no string`);
      try {
        value = utf8.decode(bytes.subarray(raw[0], raw[1]));
      } catch {
        fail(`the field ${name} is not valid UTF-8`);
      }
    } else if (type === 'bytes') {
      if (raw === null) fail(`the field ${name} is no bytes`);
      value = bytes.subarray(raw[0], raw[1]);
    } else if (type === 'empty') {
      if (raw === null) fail(`the field ${name} is no message`);
      value = true;
    } else if (type === 'uint' || type === 'bool') {
      if (raw !== null && repeated) {
        // A packed repeated scalar: varints one after another.
        const values = out[name] ??= [];
        for (let p = raw[0]; p < raw[1];) {
          let v;
          [v, p] = varint(bytes, p);
          values.push(v);
        }
        continue;
      }
      if (raw !== null) fail(`the field ${name} is no varint`);
      if (type === 'bool') value = value !== 0;
    }
    if (repeated) (out[name] ??= []).push(value);
    else out[name] = value;
  }
  return out;
}

// The frames of a delimited stream, or of one non-delimited frame.
function frames(bytes) {
  const out = [];
  try {
    for (let at = 0; at < bytes.length;) {
      let length;
      [length, at] = varint(bytes, at);
      if (at + length > bytes.length) fail('a frame runs past the end of the input');
      out.push(decode(bytes, FRAME, at, at + length));
      at += length;
    }
    return out;
  } catch (error) {
    // A file of one frame need not be delimited.
    try {
      return [decode(bytes, FRAME)];
    } catch {
      throw error;
    }
  }
}

class Writer {
  constructor() {
    this.parts = [];
    this.size = 0;
  }

  raw(bytes) {
    this.parts.push(bytes);
    this.size += bytes.length;
  }

  varint(n) {
    const out = [];
    for (; n >= 0x80; n = Math.floor(n / 128)) out.push((n % 128) | 0x80);
    out.push(n);
    this.raw(Uint8Array.from(out));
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
    this.bytes(field, encoder.encode(text), always);
  }

  message(field, build) {
    const inner = new Writer();
    build(inner);
    this.bytes(field, inner.done(), true);
  }

  packed(field, values) {
    if (!values.length) return;
    const inner = new Writer();
    for (const v of values) inner.varint(v);
    this.bytes(field, inner.done(), true);
  }

  done() {
    const out = new Uint8Array(this.size);
    let at = 0;
    for (const part of this.parts) {
      out.set(part, at);
      at += part.length;
    }
    return out;
  }
}

// --- Reading -------------------------------------------------------------

class Lookup {
  constructor(name, size) {
    this.name = name;
    this.size = size;
    this.values = new Map();
    this.last = 0;
  }

  set(id, value) {
    if (id === 0) id = this.last + 1;
    if (this.size === 0) fail(`the ${this.name} lookup is used, but its table size is 0`);
    if (id > this.size) fail(`the ${this.name} lookup entry ${id} exceeds its table size ${this.size}`);
    this.values.set(id, value);
    this.last = id;
  }

  get(id) {
    const value = this.values.get(id);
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
  const list = frames(bytes);
  const first = list.find((f) => f.rows?.length || f.columns);
  const version = first?.rows?.[0]?.options?.version;
  if (first === undefined) return { options: null, statements: [], frames: list.map(() => []), messages: null, namespaces: {} };
  if (version === undefined) fail('the first non-empty frame has no stream options');
  if (version === 1 || version === 2) return readRows(list);
  if (version === 3) return readColumns(list);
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
      const subjects = column(batch.subjects, 'subjects', ['iri', 'blank']);
      const predicates = column(batch.predicates, 'predicates', ['iri']);
      const objects = column(batch.objects, 'objects', ['iri', 'blank', 'literal', 'triple']);
      if (batch.graphs && options.physical_type === 1) fail('a stream of triples has a graphs column');
      const graphs = batch.graphs ? column(batch.graphs, 'graphs', ['iri', 'blank']) : [];
      for (let i = 0; i < rows; i++) {
        for (const [col, what] of [[subjects, 'subjects'], [predicates, 'predicates'], [objects, 'objects']]) {
          if (col[i] === undefined) fail(`the ${what} column has an unbound cell`);
        }
        added.push([subjects[i], predicates[i], objects[i], graphs[i] ?? null]);
      }
      const lengths = batch.message_lengths ?? [];
      if (lengths.length && !messages) fail('a stream that is not of RDF Messages has message boundaries');
      if (lengths.reduce((a, b) => a + b, 0) > rows) fail('the message lengths add up to more than row_count');
      if (messages) {
        let at = 0;
        for (const n of lengths) {
          current.push(...added.slice(at, at + n));
          at += n;
          endMessage(true);
        }
        current.push(...added.slice(at));
      }
    }
    statements.push(...added);
    perFrame.push(added);
  }
  if (messages) endMessage(false);
  return { options, statements, frames: perFrame, messages, namespaces };
}

// An IRI sequence: the inference of 0 identifiers, from its start.
function sequence(names, prefixes) {
  let name = 0, prefix = 0;
  return (prefixId, nameId) => {
    name = nameId === 0 ? name + 1 : nameId;
    if (prefixId !== 0) prefix = prefixId;
    return (prefix === 0 ? '' : prefixes.get(prefix)) + names.get(name);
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
  for (const v of values) {
    const type = v.termType === 'iri' ? 'iri' : v.termType === 'blank' ? 'blank' : v.termType === 'triple' ? 'triple' : 'literal';
    if (!allowed.includes(type)) fail(`the ${what} column holds a ${type === 'iri' ? 'IRI' : type === 'blank' ? 'blank node' : type === 'triple' ? 'triple term' : 'literal'}`);
  }
  // The sequence layout.
  const out = [];
  const layouts = column.layouts ?? [];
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
  const previous = { s: null, p: null, o: null, g: null };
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
    const iriField = t[`${pos}_iri`], bnode = t[`${pos}_bnode`], lit = t[`${pos}_literal`], triple = t[`${pos}_triple_term`];
    if (iriField) return iri(iriField);
    if (bnode !== undefined) {
      if (pos === 'p' && !generalized()) fail('a blank node predicate needs a generalized stream');
      return { termType: 'blank', value: bnode };
    }
    if (lit) {
      if (pos !== 'o' && !generalized()) fail(`a literal ${pos === 's' ? 'subject' : pos === 'p' ? 'predicate' : 'graph'} needs a generalized stream`);
      return rdfLiteral(lit, datatypes, 0, false);
    }
    if (triple) {
      if (!options.rdf_star) fail('a quoted triple needs an RDF-star stream');
      return quotedTriple(triple, depth + 1);
    }
    if (pos === 'g' && t.g_default_graph) return null;
    if (quoted) fail('a quoted triple has a repeated term');
    if (!started) fail('the first statement of the stream has a repeated term');
    return previous[pos];
  };
  const quotedTriple = (t, depth) => {
    if (depth > MAX_DEPTH) fail('quoted triples nest too deeply');
    return { termType: 'triple', subject: term(t, 's', true, depth), predicate: term(t, 'p', true, depth), object: term(t, 'o', true, depth) };
  };
  const statement = (t, quad) => {
    const s = term(t, 's', false, 0), p = term(t, 'p', false, 0), o = term(t, 'o', false, 0);
    let g = null;
    if (quad) {
      g = term(t, 'g', false, 0);
      previous.g = g;
    }
    [previous.s, previous.p, previous.o] = [s, p, o];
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
    statements.push(...added);
    perFrame.push(added);
  }
  return { options, statements, frames: perFrame, messages: null, namespaces };
}

// Whether bytes are a Jelly stream of RDF Messages.
export function isJellyMessages(bytes) {
  try {
    const list = frames(toBytes(bytes));
    const options = list.find((f) => f.rows?.length || f.columns)?.rows?.[0]?.options;
    return options?.version === 3 && options.stream_type === 1;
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
    this.used = new Map();
    this.clock = 0;
    this.touched = new Set();
    this.entries = [];
    this.undo = [];
    this.written = 0;
  }

  // The identifier of a value, or null when the batch has touched every one.
  // Each change is logged, so that a statement that does not fit is undone.
  id(value) {
    let id = this.ids.get(value);
    if (id === undefined) {
      if (this.values.length < this.size) id = this.values.length + 1;
      else {
        let oldest = Infinity;
        for (let k = 1; k <= this.size; k++) {
          if (!this.touched.has(k) && this.used.get(k) < oldest) {
            oldest = this.used.get(k);
            id = k;
          }
        }
        if (id === undefined) return null;
      }
      const old = this.values[id - 1];
      if (old !== undefined) this.ids.delete(old);
      this.values[id - 1] = value;
      this.ids.set(value, id);
      this.entries.push([id, value]);
      this.undo.push(() => {
        this.entries.pop();
        this.ids.delete(value);
        if (old === undefined) this.values.length = id - 1;
        else {
          this.values[id - 1] = old;
          this.ids.set(old, id);
        }
      });
    }
    const [wasTouched, wasUsed] = [this.touched.has(id), this.used.get(id)];
    this.touched.add(id);
    this.used.set(id, ++this.clock);
    this.undo.push(() => {
      if (!wasTouched) this.touched.delete(id);
      if (wasUsed === undefined) this.used.delete(id);
      else this.used.set(id, wasUsed);
    });
    return id;
  }

  commit() {
    this.undo = [];
  }

  rollback() {
    while (this.undo.length) this.undo.pop()();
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
    this.touched.clear();
    return packed;
  }
}

// Write statements, or messages of statements, as Jelly-RDF 1.2. Options:
// physicalType ('triples' or 'quads'), messages (a stream of RDF Messages),
// rdfVersion ('1.1', '1.2-basic', '1.2', or null to declare the lowest
// that fits), the three table sizes, and namespaces { name: IRI }.
export function writeJelly(input, options = {}) {
  const messages = options.messages ? input : [input];
  const all = messages.flat();
  const named = all.some((q) => q[3]);
  const physical = options.physicalType ?? (named ? 'quads' : 'triples');
  if (physical === 'triples' && named) fail('a stream of triples has no named graphs; write quads');
  const needs = all.some((q) => q.some(hasTriple)) ? '1.2' : all.some((q) => q.some(hasDirection)) ? '1.2-basic' : '1.1';
  const version = options.rdfVersion === undefined ? needs : options.rdfVersion;
  const order = { '1.1': 1, '1.2-basic': 2, '1.2': 3 };
  if (version && order[version] < order[needs]) fail(`the data needs RDF ${needs}, but the stream declares RDF ${version}`);
  const sizes = { name: options.maxNameTableSize ?? 4096, prefix: options.maxPrefixTableSize ?? 256, datatype: options.maxDatatypeTableSize ?? 32 };
  if (sizes.name < 128) fail('max_name_table_size must be at least 128');
  for (const q of all) {
    for (const t of q) if (t && (t.termType === 'literal' || t.termType === 'triple') && usesDatatype(t) && sizes.datatype === 0) fail('a typed literal needs a datatype lookup');
    if (q[0].termType !== 'iri' && q[0].termType !== 'blank') fail(`a Jelly subject is an IRI or a blank node, not a ${q[0].termType}`);
    if (q[1].termType !== 'iri') fail('a Jelly predicate is an IRI');
    if (q[3] && q[3].termType !== 'iri' && q[3].termType !== 'blank') fail('a Jelly graph name is an IRI or a blank node');
  }
  const tables = { name: new Table('name', sizes.name), prefix: new Table('prefix', sizes.prefix), datatype: new Table('datatype', sizes.datatype) };
  const out = new Writer();
  let optionsWritten = false, pendingNamespaces = Object.entries(options.namespaces ?? {});
  const writeOptions = (frame) => frame.message(1, (row) => row.message(1, (o) => {
    o.uint(2, physical === 'quads' ? 2 : 1);
    o.uint(5, options.messages ? 1 : 0);
    o.uint(6, version ? order[version] : 0);
    o.uint(9, sizes.name);
    o.uint(10, sizes.prefix);
    o.uint(11, sizes.datatype);
    o.uint(15, 3);
  }));
  const BATCH_ROWS = 1024;
  // The statements still to write, with the message boundaries after them.
  const queue = [];
  messages.forEach((m) => {
    queue.push(...m.map((q) => ({ q })));
    if (options.messages) queue.push({ end: true });
  });
  let at = 0;
  if (!queue.length) return out.done();
  while (at < queue.length || pendingNamespaces.length || !optionsWritten) {
    const batch = new Batch(tables, sizes, physical);
    const lengths = [];
    let since = 0;
    for (const [name, value] of pendingNamespaces) if (!batch.namespace(name, value)) fail('the lookup tables are too small for the namespaces');
    pendingNamespaces = [];
    while (at < queue.length && batch.rows < BATCH_ROWS) {
      const item = queue[at];
      if (item.end) {
        lengths.push(since);
        since = 0;
        at++;
        continue;
      }
      if (!batch.add(item.q)) {
        if (batch.rows === 0) fail('the lookup tables are too small for one statement');
        break;
      }
      since++;
      at++;
    }
    const frame = new Writer();
    if (!optionsWritten) writeOptions(frame);
    optionsWritten = true;
    frame.message(2, (b) => batch.write(b, lengths));
    const bytes = frame.done();
    out.varint(bytes.length);
    out.raw(bytes);
  }
  return out.done();
}

const hasTriple = (t) => t?.termType === 'triple';
const hasDirection = (t) => t?.termType === 'literal' ? Boolean(t.direction) : t?.termType === 'triple' ? [t.subject, t.object].some(hasDirection) : false;
const usesDatatype = (t) => t.termType === 'triple' ? usesDatatype(t.object) : t.termType === 'literal' && !t.language && t.datatype && t.datatype !== XSD_STRING;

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
    this.sizes = sizes;
    this.physical = physical;
    this.rows = 0;
    this.columns = { subjects: [], predicates: [], objects: [], graphs: [] };
    this.namespaces = [];
  }

  // The lookup identifiers of the IRIs and datatypes of terms, on copies of
  // the terms, or null, with the tables as they were.
  ids(terms) {
    const iri = (value) => {
      const [prefix, name] = split(value, this.sizes.prefix > 0);
      const p = this.sizes.prefix > 0 ? this.tables.prefix.id(prefix) : 0;
      if (p === null) return null;
      const n = this.tables.name.id(name);
      return n === null ? null : { prefix: p, name: n };
    };
    const visit = (t) => {
      if (!t) return true;
      if (t.termType === 'iri') return (t.ids = iri(t.value)) !== null;
      if (t.termType === 'literal' && !t.language && t.datatype && t.datatype !== XSD_STRING) return (t.dt = this.tables.datatype.id(t.datatype)) !== null;
      if (t.termType === 'triple') return visit(t.subject) && visit(t.predicate) && visit(t.object);
      return true;
    };
    const copies = terms.map((t) => clone(t));
    const fits = copies.every(visit);
    for (const table of Object.values(this.tables)) table[fits ? 'commit' : 'rollback']();
    return fits ? copies : null;
  }

  add(q) {
    const terms = this.ids(q);
    if (!terms) return false;
    const [s, p, o, g] = terms;
    this.columns.subjects.push(s);
    this.columns.predicates.push(p);
    this.columns.objects.push(o);
    this.columns.graphs.push(g);
    this.rows++;
    return true;
  }

  namespace(name, value) {
    const terms = this.ids([{ termType: 'iri', value }]);
    if (!terms) return false;
    this.namespaces.push([name, terms[0].ids]);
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
    const column = (field, cellsOf) => {
      if (cellsOf.every((c) => !c)) return;
      b.message(field, (c) => writeColumn(c, cellsOf));
    };
    column(6, this.columns.subjects);
    column(7, this.columns.predicates);
    column(8, this.columns.objects);
    if (this.physical === 'quads') column(9, this.columns.graphs);
    b.packed(15, lengths);
  }
}

const clone = (t) => t && (t.termType === 'triple' ? { ...t, subject: clone(t.subject), predicate: clone(t.predicate), object: clone(t.object) } : { ...t });
const sameTerm = (a, b) => {
  if (!a || !b) return a === b;
  if (a.termType !== b.termType) return false;
  if (a.termType === 'triple') return sameTerm(a.subject, b.subject) && sameTerm(a.predicate, b.predicate) && sameTerm(a.object, b.object);
  return a.value === b.value && (a.datatype ?? null) === (b.datatype ?? null) && (a.language ?? null) === (b.language ?? null) && (a.direction ?? null) === (b.direction ?? null);
};

// One column: run values, kinds, the sequence layout and the value lists.
function writeColumn(c, cellsOf) {
  const values = [], layouts = [];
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
      values.push(cellsOf[i]);
      if (run > 1) token(0, run - 2);
      else skip++;
    }
    i = j;
  }
  const type = (t) => ({ iri: 0, literal: 1, blank: 2, triple: 3 })[t.termType];
  const types = values.map(type);
  if (new Set(types).size > 1) {
    const kinds = new Uint8Array(Math.ceil(values.length / 4));
    types.forEach((k, i) => { kinds[i >> 2] |= k << ((i & 3) * 2); });
    c.bytes(1, kinds);
  }
  c.packed(2, layouts);
  const iris = values.filter((v) => v.termType === 'iri');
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
  const literals = values.filter((v) => v.termType === 'literal');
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
  for (const v of values) if (v.termType === 'blank') c.string(9, v.value, true);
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
  for (const v of values) if (v.termType === 'triple') c.message(10, (t) => writeTriple(t, v));
}
