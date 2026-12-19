// CBOR-LD 1.0, Working Draft of 27 July 2026: the uncompressed and default
// compressed registry entries (0 and 1). JSON-LD processing stays with
// jsonld.js; the compression term IDs are local to the CBOR-LD document.
// https://www.w3.org/TR/2026/WD-cbor-ld-10-20260727/
import { CborTag, readCbor, writeCbor } from './cbor.js';
import { compareText, EyemindError } from './terms.js';

const fail = (message) => { throw new EyemindError(`CBOR-LD: ${message}`); };
const TAG = 51997;
const KEYWORDS = ['@context', '@type', '@id', '@value', '@direction', '@graph', '@included', '@index', '@json', '@language', '@list', '@nest',
  '@reverse', '@base', '@container', '@default', '@embed', '@explicit', '@none', '@omitDefault', '@prefix', '@preserve', '@protected', '@requireAll',
  '@set', '@version', '@vocab', '@propagate'];
const PREFIXES = new Map([[1, 'http://'], [2, 'https://'], [3, 'urn:uuid:'], [4, 'data:'], [1024, 'did:v1:nym:'], [1025, 'did:key:']]);
const XSD_DATE = 'http://www.w3.org/2001/XMLSchema#date';
const XSD_DATETIME = 'http://www.w3.org/2001/XMLSchema#dateTime';
const MULTIBASE = 'https://w3id.org/security#multibase';
const base58 = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value) && !(value instanceof Uint8Array);
const array = (value) => Array.isArray(value) ? value : [value];
const sorted = (keys) => [...keys].sort(compareText);
const bytes = (value) => value instanceof Uint8Array;
const canonical = (value) => Array.isArray(value) ? value.map(canonical) : isObject(value)
  ? Object.fromEntries(sorted(Object.keys(value)).map((key) => [key, canonical(value[key])])) : value;

export function isCborLd(input) {
  return typeof input === 'string' ? input.startsWith('\xd9\xcb\x1d') : bytes(input) && input[0] === 0xd9 && input[1] === 0xcb && input[2] === 0x1d;
}

// A plain JSON value inside a CBOR document (including its context objects).
function json(value) {
  if (value instanceof Map) {
    const entries = [];
    for (const [key, val] of value) {
      if (typeof key !== 'string') fail('an uncompressed JSON map needs string keys');
      entries.push([key, json(val)]);
    }
    return Object.fromEntries(entries);
  }
  if (Array.isArray(value)) return value.map(json);
  if (typeof value === 'bigint') return Number(value);
  if (value === null || typeof value === 'string' || typeof value === 'boolean' || Number.isFinite(value)) return value;
  fail('a value outside the JSON data model');
}

function decodeBase58(text) {
  let n = 0n;
  for (const c of text) {
    const digit = base58.indexOf(c);
    if (digit < 0) return null;
    n = n * 58n + BigInt(digit);
  }
  const result = [];
  while (n > 0n) { result.push(Number(n & 255n)); n >>= 8n; }
  for (const c of text) { if (c !== '1') break; result.push(0); }
  return Uint8Array.from(result.reverse());
}

function encodeBase58(bytes) {
  let n = 0n;
  for (const byte of bytes) n = (n << 8n) + BigInt(byte);
  let result = '';
  while (n > 0n) { result = base58[Number(n % 58n)] + result; n /= 58n; }
  for (const byte of bytes) { if (byte !== 0) break; result = `1${result}`; }
  return result;
}

function decodeBase64(text, url = false) {
  const alphabet = url ? /^[A-Za-z0-9_-]*$/ : /^[A-Za-z0-9+/]*={0,2}$/;
  if (!alphabet.test(text)) return null;
  try {
    const decoded = Uint8Array.from(atob(url ? text.replaceAll('-', '+').replaceAll('_', '/') : text), (c) => c.charCodeAt(0));
    return encodeBase64(decoded, url) === text ? decoded : null;
  } catch { return null; }
}

function encodeBase64(bytes, url = false) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  const text = btoa(binary);
  return url ? text.replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '') : text;
}

const hex = (bytes) => [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
const base58Token = (text) => text.startsWith('z') ? decodeBase58(text.slice(1)) ?? text : text;

function encodeUrl(value, ids) {
  if (typeof value !== 'string') return value;
  if (ids.has(value)) return ids.get(value);
  for (const [id, prefix] of PREFIXES) {
    if (!value.startsWith(prefix)) continue;
    const rest = value.slice(prefix.length);
    if (rest.includes(':')) return value;
    try { new URL(value); } catch { return value; }
    if (id === 3 && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(rest)) {
      return [id, Uint8Array.from(rest.replaceAll('-', '').match(/../g), (h) => parseInt(h, 16))];
    }
    if (id === 4) {
      const match = /^(.*);base64,(.*)$/.exec(rest);
      if (match) {
        const data = decodeBase64(match[2]);
        if (data) return [id, match[1], data];
      }
    }
    if (id >= 1024) {
      const hash = rest.indexOf('#');
      return hash < 0 ? [id, base58Token(rest)] : [id, base58Token(rest.slice(0, hash)), base58Token(rest.slice(hash + 1))];
    }
    return [id, rest];
  }
  return value;
}

function decodeUrl(value, terms) {
  if (typeof value === 'string') return value;
  if (Number.isSafeInteger(value)) {
    if (!terms.has(value)) fail(`unknown compressed URL term ID ${value}`);
    return terms.get(value);
  }
  if (!Array.isArray(value)) fail('invalid compressed URL');
  const [id, rest, extra] = value, prefix = PREFIXES.get(id);
  if (!prefix) fail('unknown compressed URL prefix');
  if (id === 3 && bytes(rest) && rest.length === 16 && value.length === 2) {
    const h = hex(rest);
    return `${prefix}${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
  }
  if (id === 4 && value.length === 3 && typeof rest === 'string' && bytes(extra)) return `${prefix}${rest};base64,${encodeBase64(extra)}`;
  if (id >= 1024 && (value.length === 2 || value.length === 3)) {
    const token = (x) => bytes(x) ? `z${encodeBase58(x)}` : typeof x === 'string' ? x : fail('invalid compressed DID token');
    return prefix + token(rest) + (value.length === 3 ? `#${token(extra)}` : '');
  }
  if (value.length === 2 && typeof rest === 'string') return prefix + rest;
  fail('invalid compressed URL');
}

function encodeDate(value, dateTime) {
  if (typeof value !== 'string' || value.includes('T') !== dateTime) return value;
  const ms = Date.parse(value);
  if (!Number.isFinite(ms)) return value;
  const seconds = Math.floor(ms / 1000), milliseconds = ms - seconds * 1000;
  const iso = new Date(ms).toISOString();
  const expected = dateTime ? value.includes('.') ? iso : iso.replace('.000Z', 'Z') : iso.split('T')[0];
  if (value !== expected) return value;
  return dateTime && value.includes('.') ? [seconds, milliseconds] : seconds;
}

function decodeDate(value, dateTime) {
  if (typeof value === 'string') return value;
  const pair = dateTime && Array.isArray(value) && value.length === 2 && value.every(Number.isSafeInteger) && value[1] >= 0 && value[1] < 1000;
  if (!pair && !Number.isSafeInteger(value)) fail('invalid compressed date');
  const date = new Date(pair ? value[0] * 1000 + value[1] : value * 1000);
  if (!Number.isFinite(date.getTime())) fail('compressed date outside the representable range');
  const iso = date.toISOString();
  return dateTime ? pair ? iso : iso.replace('.000Z', 'Z') : iso.split('T')[0];
}

function encodeMultibase(value) {
  if (typeof value !== 'string') return value;
  const prefix = value[0], content = value.slice(1);
  const data = prefix === 'z' ? decodeBase58(content) : prefix === 'u' || prefix === 'M' ? decodeBase64(content, prefix === 'u') : null;
  if (!data) return value;
  const output = new Uint8Array(data.length + 1);
  output[0] = prefix.charCodeAt(0);
  output.set(data, 1);
  return output;
}

function decodeMultibase(value) {
  if (!bytes(value)) return value;
  const prefix = String.fromCharCode(value[0]), data = value.subarray(1);
  if (prefix === 'z') return prefix + encodeBase58(data);
  if (prefix === 'u' || prefix === 'M') return prefix + encodeBase64(data, prefix === 'u');
  fail('unknown compressed multibase prefix');
}

// The active term definitions and the global, monotonically assigned IDs
// are separate. A scoped context can change the former without renumbering.
class Conversion {
  constructor({ loadDocument, base = null } = {}, decoding = false) {
    this.loadDocument = loadDocument;
    this.base = base;
    this.decoding = decoding;
    this.ids = new Map(KEYWORDS.map((key, index) => [key, index * 2]));
    this.terms = new Map([...this.ids].map(([key, id]) => [id, key]));
    this.nextId = 100;
    this.contexts = new Map();
  }

  // Load a context once; allocate term IDs when applying it in document order.
  context(url, base, remote) {
    let resolved;
    try { resolved = base ? new URL(url, base).href : new URL(url).href; } catch { fail(`invalid context URL ${url}`); }
    if (remote.includes(resolved) || remote.length >= 32) fail(`recursive context ${resolved}`);
    if (!this.contexts.has(resolved)) {
      if (!this.loadDocument) fail(`cannot read context ${resolved}`);
      const loaded = this.loadDocument(resolved);
      const document = typeof loaded.document === 'string' ? JSON.parse(loaded.document) : loaded.document;
      if (!document || !Object.hasOwn(document, '@context')) fail(`invalid remote context ${resolved}`);
      this.contexts.set(resolved, { context: document['@context'], base: loaded.documentUrl ?? resolved });
    }
    return { ...this.contexts.get(resolved), remote: [...remote, resolved] };
  }

  // Apply contexts in order, and assign each newly defined name an even ID.
  apply(active, contexts, base = this.base, propagateDefault = true, remote = [], propertyScope = false) {
    let terms = new Map(active);
    if (contexts === undefined) return terms;
    for (const context of array(contexts)) {
      if (context === null) {
        if (!propertyScope && [...terms.values()].some((entry) => entry.protected)) fail('a protected context cannot be nullified');
        terms = new Map(); continue;
      }
      if (typeof context === 'string') {
        const loaded = this.context(context, base, remote);
        terms = this.apply(terms, loaded.context, loaded.base, propagateDefault, loaded.remote, propertyScope);
        continue;
      }
      if (!isObject(context)) fail('invalid JSON-LD context');
      let local = context;
      if (Object.hasOwn(local, '@import')) {
        const imported = this.context(local['@import'], base, remote);
        if (!isObject(imported.context) || Object.hasOwn(imported.context, '@import')) fail('invalid imported context');
        terms = this.apply(terms, imported.context, imported.base, propagateDefault, imported.remote, propertyScope);
        local = { ...imported.context, ...local };
      }
      const propagate = local['@propagate'] ?? propagateDefault;
      for (const key of sorted(Object.keys(local))) {
        // The draft's fixed keyword ID table is the exclusion list, also
        // when an imported context contributes additional entries.
        if (KEYWORDS.includes(key)) continue;
        let def = local[key];
        const previous = terms.get(key);
        if (def === null) {
          if (previous?.protected && !propertyScope) fail(`redefinition of protected term ${key}`);
          terms.delete(key); continue;
        }
        if (typeof def === 'string') def = { '@id': def };
        if (!isObject(def)) fail(`invalid context term ${key}`);
        const { '@protected': protection, ...definition } = def;
        if (previous?.protected && !propertyScope && JSON.stringify(canonical(definition)) !== JSON.stringify(canonical(previous.def))) {
          fail(`redefinition of protected term ${key}`);
        }
        if (!this.ids.has(key)) {
          this.ids.set(key, this.nextId); this.terms.set(this.nextId, key); this.nextId += 2;
        }
        terms.set(key, { def: definition, base, propagate, protected: protection ?? (local['@protected'] === true || previous?.protected && !propertyScope),
          previous: previous?.propagate === false ? previous.previous : previous });
      }
    }
    return terms;
  }

  reverted(terms) {
    const result = new Map();
    for (const [key, entry] of terms) {
      const current = entry.propagate === false ? entry.previous : entry;
      if (current) result.set(key, current);
    }
    return result;
  }

  datatype(def, terms) {
    const type = def['@type'];
    if (typeof type !== 'string') return type;
    const colon = type.indexOf(':');
    const prefix = colon > 0 ? terms.get(type.slice(0, colon))?.def['@id'] : null;
    return typeof prefix === 'string' ? prefix + type.slice(colon + 1) : type;
  }

  // See 5.5.2: an alias for @id or @type and @id/@vocab coercions use the
  // URL codec. Other typed values use the datatype's codec where defined.
  value(value, key, def, active, depth) {
    if (depth > 256) fail('JSON-LD nesting exceeds the limit');
    if (value === null) return null;
    if (isObject(value) && !bytes(value)) return this.object(value, active, depth + 1);
    const type = key === '@id' || key === '@type' || ['@id', '@type'].includes(def['@id']) || ['@id', '@vocab'].includes(def['@type']) ? 'url' : this.datatype(def, active);
    if (this.decoding) {
      if (type === 'url' && (typeof value === 'string' || Number.isSafeInteger(value) || Array.isArray(value) && Number.isSafeInteger(value[0]))) return decodeUrl(value, this.terms);
      if (type === XSD_DATE && !Array.isArray(value)) return decodeDate(value, false);
      if (type === XSD_DATETIME && (!Array.isArray(value) || value.length === 2 && value.every(Number.isSafeInteger))) return decodeDate(value, true);
      if (type === MULTIBASE && bytes(value)) return decodeMultibase(value);
    } else if (!Array.isArray(value)) {
      if (type === 'url') return encodeUrl(value, this.ids);
      if (type === XSD_DATE || type === XSD_DATETIME) return encodeDate(value, type === XSD_DATETIME);
      if (type === MULTIBASE) return encodeMultibase(value);
    }
    if (Array.isArray(value)) return value.map((v) => this.value(v, key, def, active, depth + 1));
    return json(value);
  }

  // Decode the integer keys before sorting by their JSON-LD names, so both
  // directions encounter embedded and scoped contexts in the same order.
  entries(input) {
    if (!this.decoding) return sorted(Object.keys(input)).filter((k) => k !== '@context').map((k) => [k, Array.isArray(input[k]), input[k]]);
    const entries = [], seen = new Set();
    for (const [id, value] of input) {
      if (id === 0 || id === 1) continue;
      const plural = typeof id === 'number' && id % 2 === 1;
      const key = typeof id === 'string' ? id : this.terms.get(plural ? id - 1 : id);
      if (key === undefined) fail(`unknown compressed term ID ${id}`);
      if (seen.has(key) || key === '@context') fail(`duplicate compressed term ${key}`);
      if (plural && !Array.isArray(value)) fail(`plural compressed term ${key} needs an array`);
      seen.add(key); entries.push([key, plural, value]);
    }
    return entries.sort((a, b) => compareText(a[0], b[0]));
  }

  object(input, active, depth) {
    if (depth > 256) fail('JSON-LD nesting exceeds the limit');
    if (!isObject(input)) fail('a CBOR-LD document needs a JSON-LD node object');
    const output = new Map();
    let context;
    if (this.decoding) {
      if (!(input instanceof Map)) fail('a compressed node must be a CBOR map');
      if (input.has(0) && input.has(1)) fail('duplicate encoded context');
      if (input.has(0) || input.has(1)) {
        context = json(input.get(input.has(1) ? 1 : 0));
        if (input.has(1) !== Array.isArray(context)) fail('invalid encoded context');
        output.set('@context', context);
      }
    } else if (Object.hasOwn(input, '@context')) {
      context = input['@context'];
      output.set(Array.isArray(context) ? 1 : 0, context);
    }
    let terms = this.apply(active, context);
    // Type-scoped contexts must be applied before the other entries.
    const types = new Set();
    const typeTerms = ['@type', ...[...terms].filter(([, entry]) => entry.def['@id'] === '@type').map(([key]) => key)];
    for (const key of typeTerms) {
      const id = this.ids.get(key);
      if (this.decoding) {
        if (input.has(id)) types.add(decodeUrl(input.get(id), this.terms));
        if (input.has(id + 1)) {
          const values = input.get(id + 1);
          if (!Array.isArray(values)) fail('plural compressed type needs an array');
          for (const v of values) types.add(decodeUrl(v, this.terms));
        }
        if (input.has(key)) for (const v of array(input.get(key))) types.add(decodeUrl(v, this.terms));
      } else if (Object.hasOwn(input, key)) {
        for (const v of array(input[key])) if (typeof v === 'string') types.add(v);
      }
    }
    for (const type of sorted(types)) {
      const entry = terms.get(type);
      if (entry) terms = this.apply(terms, entry.def['@context'], entry.base, false);
    }
    for (const [key, plural, value] of this.entries(input)) {
      const entry = terms.get(key), def = entry?.def ?? {};
      const child = this.apply(this.reverted(terms), def['@context'], entry?.base, true, [], true);
      // Resolve the datatype in the property's active context before
      // removing non-propagating terms for its nested values.
      const typed = { ...def, '@type': this.datatype(def, terms) };
      const mapped = plural ? value.map((v) => this.value(v, key, typed, child, depth + 1)) : this.value(value, key, typed, child, depth + 1);
      output.set(this.decoding ? key : this.ids.has(key) ? this.ids.get(key) + (plural ? 1 : 0) : key, mapped);
    }
    return this.decoding ? Object.fromEntries(output) : output;
  }

  document(input) {
    const active = new Map();
    return Array.isArray(input) ? input.map((node) => this.object(node, active, 0)) : this.object(input, active, 0);
  }
}

export function decodeCborLd(input, options = {}) {
  const item = readCbor(input);
  if (!(item instanceof CborTag) || item.tag !== TAG) fail('expected CBOR tag 51997');
  if (!Array.isArray(item.value) || item.value.length !== 2 || !Number.isSafeInteger(item.value[0]) || item.value[0] < 0) fail('invalid CBOR-LD payload structure');
  const [registry, payload] = item.value;
  if (registry === 0) return json(payload);
  if (registry === 1) return new Conversion(options, true).document(payload);
  fail(`unsupported CBOR-LD registry entry ${registry}`);
}

export function encodeCborLd(document, { registryEntryId = 1, ...options } = {}) {
  const value = typeof document === 'string' ? JSON.parse(document) : document;
  if (registryEntryId !== 0 && registryEntryId !== 1) fail(`unsupported CBOR-LD registry entry ${registryEntryId}`);
  const payload = registryEntryId === 0 ? value : new Conversion(options).document(value);
  return writeCbor(new CborTag(TAG, [registryEntryId, payload]));
}
