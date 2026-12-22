// The CBOR data items used by CBOR-LD (RFC 8949), without a library.
// Maps retain integer keys for compressed terms; byte strings retain bytes.
import { EyemindError } from './terms.js';

const fail = (message) => { throw new EyemindError(`CBOR-LD: ${message}`); };
const utf8 = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true });
const encoder = new TextEncoder();
const MAX_DEPTH = 256;

export class CborTag {
  constructor(tag, value) { this.tag = tag; this.value = value; }
}

export function cborBytes(input) {
  if (input instanceof Uint8Array) return new Uint8Array(input.buffer, input.byteOffset, input.byteLength);
  if (typeof input !== 'string') fail('expected binary input');
  const bytes = new Uint8Array(input.length);
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    if (code > 255) fail('binary input contains a character beyond one byte');
    bytes[i] = code;
  }
  return bytes;
}

// The half-precision floating point format.
function half(bits) {
  const sign = bits & 0x8000 ? -1 : 1;
  const exp = (bits >> 10) & 31, fraction = bits & 1023;
  return sign * (exp === 0 ? fraction * 2 ** -24 : exp === 31 ? fraction ? NaN : Infinity : (1 + fraction / 1024) * 2 ** (exp - 15));
}

export function readCbor(input) {
  const bytes = cborBytes(input);
  let at = 0;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const take = (n) => {
    if (!Number.isSafeInteger(n) || n < 0 || n > bytes.length - at) fail('truncated CBOR item');
    const start = at;
    at += n;
    return start;
  };
  const uint = (info) => {
    if (info < 24) return BigInt(info);
    if (info === 24) return BigInt(bytes[take(1)]);
    if (info === 25) return BigInt(view.getUint16(take(2)));
    if (info === 26) return BigInt(view.getUint32(take(4)));
    if (info === 27) return view.getBigUint64(take(8));
    fail('invalid CBOR additional information');
  };
  const number = (n) => Number.isSafeInteger(Number(n)) ? Number(n) : n;
  const text = (part) => {
    try { return utf8.decode(part); } catch { fail('invalid UTF-8 in a CBOR text string'); }
  };
  const item = (depth) => {
    if (depth > MAX_DEPTH) fail('CBOR nesting exceeds the limit');
    const head = bytes[take(1)], major = head >> 5, info = head & 31;
    if (major === 7) {
      if (info === 20) return false;
      if (info === 21) return true;
      if (info === 22) return null;
      if (info === 25) return half(view.getUint16(take(2)));
      if (info === 26) return view.getFloat32(take(4));
      if (info === 27) return view.getFloat64(take(8));
      fail('unsupported CBOR simple value');
    }
    const indefinite = info === 31;
    if (indefinite && (major < 2 || major > 5)) fail('invalid indefinite CBOR item');
    const n = indefinite ? null : uint(info);
    if (major === 0) return number(n);
    if (major === 1) return number(-1n - n);
    if (major === 6) return new CborTag(number(n), item(depth + 1));
    if (!indefinite && n > BigInt(bytes.length - at)) fail('truncated CBOR item');
    if (major === 2 || major === 3) {
      if (!indefinite) {
        const start = take(Number(n));
        const part = bytes.subarray(start, at);
        return major === 2 ? part : text(part);
      }
      const parts = [];
      let length = 0;
      while (bytes[at] !== 255) {
        if ((bytes[at] >> 5) !== major || (bytes[at] & 31) === 31) fail('invalid CBOR string chunk');
        const part = item(depth + 1);
        parts.push(part);
        length += part.length;
      }
      take(1);
      if (major === 3) return parts.join('');
      const result = new Uint8Array(length);
      let offset = 0;
      for (const part of parts) { result.set(part, offset); offset += part.length; }
      return result;
    }
    const result = major === 4 ? [] : new Map();
    for (let i = 0; indefinite ? bytes[at] !== 255 : i < Number(n); i++) {
      const value = item(depth + 1);
      if (major === 4) result.push(value);
      else {
        if (typeof value !== 'string' && !Number.isSafeInteger(value)) fail('a CBOR-LD map key must be a string or integer');
        if (result.has(value)) fail('duplicate CBOR map key');
        result.set(value, item(depth + 1));
      }
    }
    if (indefinite) take(1);
    return result;
  };
  const result = item(0);
  if (at !== bytes.length) fail('trailing bytes after the CBOR item');
  return result;
}

export function writeCbor(value) {
  const chunks = [];
  let length = 0;
  const push = (bytes) => { chunks.push(bytes); length += bytes.length; };
  const head = (major, value) => {
    const n = BigInt(value);
    if (n < 0n || n > 0xffffffffffffffffn) fail('CBOR integer outside the 64-bit range');
    if (n < 24n) { push(Uint8Array.of((major << 5) | Number(n))); return; }
    const width = n <= 255n ? 1 : n <= 65535n ? 2 : n <= 0xffffffffn ? 4 : 8;
    const bytes = new Uint8Array(width + 1);
    bytes[0] = (major << 5) | ({ 1: 24, 2: 25, 4: 26, 8: 27 })[width];
    for (let i = width; i > 0; i--) bytes[i] = Number((n >> BigInt(8 * (width - i))) & 255n);
    push(bytes);
  };
  const item = (v, depth) => {
    if (depth > MAX_DEPTH) fail('CBOR nesting exceeds the limit');
    if (v === null || typeof v === 'boolean') { push(Uint8Array.of(v === null ? 246 : v ? 245 : 244)); return; }
    if (typeof v === 'bigint' || Number.isSafeInteger(v) && !Object.is(v, -0)) {
      const n = BigInt(v);
      head(n < 0n ? 1 : 0, n < 0n ? -1n - n : n);
      return;
    }
    if (typeof v === 'number') {
      if (!Number.isFinite(v)) fail('non-finite JSON number');
      // Match the shortest exact floating-point representation when possible.
      const f32 = Math.fround(v);
      const sign = v < 0 || Object.is(v, -0) ? 0x8000 : 0;
      const abs = Math.abs(v);
      const exp = Math.floor(Math.log2(abs));
      const bits = abs < 2 ** -14 ? sign | Math.round(abs * 2 ** 24) : sign | ((exp + 15) << 10) | Math.round((abs / 2 ** exp - 1) * 1024);
      const small = abs <= 65504 && Object.is(half(bits), v);
      const bytes = new Uint8Array(small ? 3 : Object.is(f32, v) ? 5 : 9);
      bytes[0] = small ? 249 : bytes.length === 5 ? 250 : 251;
      const view = new DataView(bytes.buffer);
      if (small) view.setUint16(1, bits);
      else if (bytes.length === 5) view.setFloat32(1, v);
      else view.setFloat64(1, v);
      push(bytes);
      return;
    }
    if (typeof v === 'string') {
      const bytes = encoder.encode(v);
      if (utf8.decode(bytes) !== v) fail('a CBOR text string contains an unpaired surrogate');
      head(3, bytes.length); push(bytes); return;
    }
    if (v instanceof Uint8Array) { head(2, v.length); push(v); return; }
    if (v instanceof CborTag) { head(6, v.tag); item(v.value, depth + 1); return; }
    if (Array.isArray(v)) { head(4, v.length); for (const x of v) item(x, depth + 1); return; }
    if (v && typeof v === 'object') {
      const entries = v instanceof Map ? [...v] : Object.entries(v);
      head(5, entries.length);
      for (const [k, x] of entries) { item(k, depth + 1); item(x, depth + 1); }
      return;
    }
    fail('value is outside the CBOR-LD data model');
  };
  item(value, 0);
  const bytes = new Uint8Array(length);
  let at = 0;
  for (const chunk of chunks) { bytes.set(chunk, at); at += chunk.length; }
  return bytes;
}
