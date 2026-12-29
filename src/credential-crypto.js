// LS credentials: a prime-order group, Ed25519 signatures (RFC 8032), Pedersen
// commitments, salted-hash disclosures and zero-knowledge range proofs, all
// over the prime-order subgroup of edwards25519 and synchronous, without
// Node, so the command line and the playground's worker run them alike.
//
// This implementation is unaudited, and its BigInt arithmetic is not
// constant-time, so it must not guard secrets against an attacker who can
// time it.
import { DIGESTS, utf8 } from './digest.js';
import { EyemindError } from './terms.js';

const sha256 = DIGESTS.get('sha256'), sha512 = DIGESTS.get('sha512');

// The field, the curve -x^2 + y^2 = 1 + d x^2 y^2 and its prime subgroup order.
export const P = 2n ** 255n - 19n;
export const ORDER = 2n ** 252n + 27742317777372353535851937790883648493n;
const mod = (a, m = P) => (a %= m) < 0n ? a + m : a;
// A power, four bits of the exponent at a time from the top.
function power(base, exponent, m = P) {
  const powers = [1n];
  for (let i = 1; i < 16; i++) powers.push(mod(powers[i - 1] * base, m));
  let result = 1n;
  for (const digit of exponent.toString(16)) {
    for (let i = 0; i < 4; i++) result = result * result % m;
    result = result * powers[parseInt(digit, 16)] % m;
  }
  return result;
}
// The inverse modulo a prime, by the extended Euclidean algorithm; of 0, 0.
function invert(a, m = P) {
  let r = m, next = mod(a, m), s = 0n, coefficient = 1n;
  while (next > 0n) {
    const q = r / next;
    [r, next] = [next, r - q * next];
    [s, coefficient] = [coefficient, s - q * coefficient];
  }
  return r === 1n ? mod(s, m) : 0n;
}
const D = mod(-121665n * invert(121666n)), D2 = mod(2n * D);
const SQRT_M1 = power(2n, (P - 1n) / 4n);

// A point in extended coordinates (X, Y, Z, T), with x = X/Z, y = Y/Z, xy = T/Z.
class Point {
  constructor(X, Y, Z, T) { Object.assign(this, { X, Y, Z, T }); }
  static affine(x, y) { return new Point(x, y, 1n, mod(x * y)); }
  add(q) {
    const a = mod((this.Y - this.X) * (q.Y - q.X)), b = mod((this.Y + this.X) * (q.Y + q.X));
    const c = mod(mod(this.T * q.T) * D2), d = mod(this.Z * 2n * q.Z);
    const e = b - a, f = d - c, g = d + c, h = b + a;
    return new Point(mod(e * f), mod(g * h), mod(f * g), mod(e * h));
  }
  // Doubling, with the formulas for a = -1 (Hisil, Wong, Carter and Dawson).
  double() {
    const a = mod(this.X * this.X), b = mod(this.Y * this.Y), c = mod(2n * this.Z * this.Z);
    const e = mod((this.X + this.Y) * (this.X + this.Y) - a - b), g = b - a, f = g - c, h = -a - b;
    return new Point(mod(e * f), mod(g * h), mod(f * g), mod(e * h));
  }
  negate() { return new Point(mod(-this.X), this.Y, this.Z, mod(-this.T)); }
  subtract(q) { return this.add(q.negate()); }
  multiply(scalar) {
    const k = mod(scalar, ORDER);
    return this.table ? this.fixed(k) : this.times(k);
  }
  // The point times the full integer, not reduced by the order, four bits at
  // a time from the top.
  times(k, multiples = this.multiples()) {
    let result = IDENTITY;
    const nibbles = k.toString(16);
    for (const nibble of nibbles) result = result.double().double().double().double().add(multiples[parseInt(nibble, 16)]);
    return result;
  }
  // The point times 0 to 15.
  multiples() {
    const multiples = [IDENTITY];
    for (let i = 1; i < 16; i++) multiples.push(multiples[i - 1].add(this));
    return multiples;
  }
  // A fixed generator keeps its multiples by 1 to 15 times each power of 16,
  // so a multiple is one addition per four bits.
  precompute() {
    this.table = [];
    for (let i = 0, base = this; i < 64; i++) {
      const multiples = base.multiples();
      this.table.push(multiples);
      base = multiples[15].add(base);
    }
    return this;
  }
  fixed(k) {
    let result = IDENTITY;
    for (let i = 0; k > 0n; i++, k >>= 4n) if (k & 15n) result = result.add(this.table[i][Number(k & 15n)]);
    return result;
  }
  equals(q) { return mod(this.X * q.Z - q.X * this.Z) === 0n && mod(this.Y * q.Z - q.Y * this.Z) === 0n; }
  // 32 bytes, little-endian y with the parity of x in the top bit, as hex.
  encode() {
    const zi = invert(this.Z), x = mod(this.X * zi), y = mod(this.Y * zi);
    const bytes = [];
    let n = y | ((x & 1n) << 255n);
    for (let i = 0; i < 32; i++, n >>= 8n) bytes.push(Number(n & 0xffn));
    return bytes.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
}
const IDENTITY = new Point(0n, 1n, 1n, 0n);

// The x of a point with this y and parity, or null when none is on the curve.
function recoverX(y, odd) {
  const u = mod(y * y - 1n), v = mod(D * y * y + 1n);
  let x = mod(u * invert(v));
  x = power(x, (P + 3n) / 8n);
  if (mod(x * x * v - u) !== 0n) x = mod(x * SQRT_M1);
  if (mod(x * x * v - u) !== 0n) return null;
  if (x === 0n && odd) return null;
  return (x & 1n) === BigInt(odd) ? x : mod(-x);
}

// A point from its encoding, which must be canonical and in the prime subgroup.
export function decodePoint(hex) {
  if (typeof hex !== 'string' || !/^[0-9a-f]{64}$/.test(hex)) throw new EyemindError(`LS credential: ${JSON.stringify(hex)} is not an encoded point`);
  let n = 0n;
  for (let i = 31; i >= 0; i--) n = (n << 8n) | BigInt(parseInt(hex.slice(2 * i, 2 * i + 2), 16));
  const odd = Number(n >> 255n), y = n & ((1n << 255n) - 1n);
  const x = y < P ? recoverX(y, odd) : null;
  if (x === null) throw new EyemindError(`LS credential: ${hex} is not a point of the curve`);
  const point = Point.affine(x, y);
  if (!point.times(ORDER).equals(IDENTITY)) throw new EyemindError(`LS credential: ${hex} is not in the prime-order group`);
  return point;
}

// A generator is made on its first use, since most runs hold no credential.
const once = (make) => {
  let value;
  return () => value ??= make();
};

// The base point, y = 4/5 with even x; checked when made, with the constants.
export const G = once(() => {
  const y = mod(4n * invert(5n)), point = Point.affine(recoverX(y, 0), y);
  if (!point.times(ORDER).equals(IDENTITY) || point.equals(IDENTITY)) throw new Error('LS credential: the edwards25519 constants are wrong');
  return point.precompute();
});

// Hashes, domain-separated: each part is prefixed with its length.
const framed = (parts) => parts.map((part) => { const text = String(part); return `${utf8(text).length}:${text}`; }).join('');
export const hashHex = (domain, ...parts) => sha256(utf8(framed([domain, ...parts])));
export const hashScalar = (domain, ...parts) => mod(BigInt(`0x${sha512(utf8(framed([domain, ...parts])))}`), ORDER);

// A second generator whose discrete log to G nobody knows: the first hash
// that decodes to a curve point, times the cofactor 8.
export const H = once(() => {
  for (let counter = 0; ; counter++) {
    const y = mod(BigInt(`0x${hashHex('ls/credential/generator/H', counter)}`));
    const x = recoverX(y, 0);
    if (x === null) continue;
    const point = Point.affine(x, y).times(8n);
    if (!point.equals(IDENTITY)) return point.precompute();
  }
});

// Random bytes from the host's cryptographic generator, as hex, and a
// uniformly random scalar from 64 of them.
export const randomHex = (length) => [...crypto.getRandomValues(new Uint8Array(length))].map((b) => b.toString(16).padStart(2, '0')).join('');
export const randomScalar = () => mod(BigInt(`0x${randomHex(64)}`), ORDER);
export const scalarHex = (s) => mod(s, ORDER).toString(16).padStart(64, '0');
export function decodeScalar(hex) {
  if (typeof hex !== 'string' || !/^[0-9a-f]{64}$/.test(hex)) throw new EyemindError(`LS credential: ${JSON.stringify(hex)} is not an encoded scalar`);
  const s = BigInt(`0x${hex}`);
  if (s >= ORDER) throw new EyemindError(`LS credential: ${hex} is not a reduced scalar`);
  return s;
}

// ------------------------------------------------------------ Signatures

// Ed25519 as RFC 8032 defines it, over text or bytes, with keys and signatures as hex.
const bytesToSign = (message) => (message instanceof Uint8Array ? message : utf8(message));
const HEX = /^[0-9a-f]*$/;
const isHex = (text, length) => typeof text === 'string' && text.length === 2 * length && HEX.test(text);
const bytesOf = (hex) => Uint8Array.from({ length: hex.length / 2 }, (_, i) => parseInt(hex.slice(2 * i, 2 * i + 2), 16));
const littleEndian = (hex) => BigInt(`0x${hex.match(/../g).reverse().join('')}`);
const littleEndianHex = (n) => n.toString(16).padStart(64, '0').match(/../g).reverse().join('');
function sha512Of(...parts) {
  const joined = new Uint8Array(parts.reduce((length, part) => length + part.length, 0));
  let offset = 0;
  for (const part of parts) { joined.set(part, offset); offset += part.length; }
  return sha512(joined);
}

// The secret scalar, clamped, and the prefix of the nonces, from 32 secret bytes.
function expand(secret) {
  if (!isHex(secret, 32)) throw new EyemindError('LS credential: a secret key is 64 lowercase hexadecimal digits');
  const digest = sha512Of(bytesOf(secret));
  const scalar = (littleEndian(digest.slice(0, 64)) & ((1n << 254n) - 8n)) | (1n << 254n);
  return { scalar, prefix: bytesOf(digest.slice(64)) };
}

// A public key that is not the identity, under which anyone could sign.
function decodeKey(hex) {
  const point = decodePoint(hex);
  if (point.equals(IDENTITY)) throw new EyemindError('LS credential: a public key cannot be the identity');
  return point;
}
export function isPublicKey(hex) {
  try {
    decodeKey(hex);
    return true;
  } catch {
    return false;
  }
}

// A key pair from 32 secret bytes, random ones unless given.
export function generateKey(secret = randomHex(32)) {
  return { secret, public: G().multiply(expand(secret).scalar).encode() };
}

export function sign(secret, message) {
  const { scalar, prefix } = expand(secret), text = bytesToSign(message), publicKey = G().multiply(scalar).encode();
  const r = mod(littleEndian(sha512Of(prefix, text)), ORDER), R = G().multiply(r).encode();
  const k = mod(littleEndian(sha512Of(bytesOf(R), bytesOf(publicKey), text)), ORDER);
  return R + littleEndianHex(mod(r + k * scalar, ORDER));
}

export function verify(publicKey, message, signature) {
  try {
    if (!isHex(signature, 64)) return false;
    const A = decodeKey(publicKey), encoded = signature.slice(0, 64), R = decodePoint(encoded), s = littleEndian(signature.slice(64));
    if (s >= ORDER) return false;
    const k = mod(littleEndian(sha512Of(bytesOf(encoded), bytesOf(publicKey), bytesToSign(message))), ORDER);
    return G().multiply(s).equals(R.add(A.multiply(k)));
  } catch {
    return false;
  }
}

// ------------------------------------------------------------ Disclosures

// A claim's digest under its salt: what an issuer signs, so that a holder can
// disclose some claims and keep the others hidden.
export const claimDigest = (salt, claim) => hashHex('ls/credential/claim/int54', salt, claim);

// ------------------------------------------------------------ Commitments

// A Pedersen commitment v G + r H to an integer value, hiding it perfectly.
export const commit = (value, blinding) => G().multiply(value).add(H().multiply(blinding));

// ------------------------------------------------------------ Range proofs

// A proof that a commitment C = v G + r H holds a v with 0 <= v < 2^bits:
// commitments to the bits of v, each with a disjunctive proof that it holds 0
// or 1 (Cramer, Damgård and Schoenmakers), made non-interactive with
// Fiat-Shamir over a transcript that names the context, C and the bit. Its
// randomness is derived from the secret blinding, the value and the context,
// as deterministic signature nonces are, so a proof is the same every time
// and no two contexts share randomness.
export function proveRange(value, blinding, bits, context) {
  if (value < 0n || value >= 1n << BigInt(bits)) throw new EyemindError(`LS credential: ${value} is not in [0, 2^${bits})`);
  const C = commit(value, blinding).encode();
  const seed = hashHex('ls/credential/range/seed', scalarHex(blinding), value, context, bits);
  let counter = 0;
  const draw = () => hashScalar('ls/credential/range/random', seed, counter++);
  const blindings = Array.from({ length: bits - 1 }, draw);
  const sum = blindings.reduce((acc, r, i) => acc + (r << BigInt(i)), 0n);
  blindings.push(mod((blinding - sum) * invert(1n << BigInt(bits - 1), ORDER), ORDER));
  const proofs = blindings.map((r, i) => {
    const bit = Number((value >> BigInt(i)) & 1n), Ci = commit(BigInt(bit), r);
    const other = 1 - bit, a = draw();
    const c = [0n, 0n], z = [0n, 0n], A = [null, null];
    c[other] = draw();
    z[other] = draw();
    // z H - c S for the statement S = Ci - other G, which is (bit - other) G + r H.
    A[other] = commit(BigInt(other - bit) * c[other], z[other] - c[other] * r);
    A[bit] = H().multiply(a);
    const challenge = hashScalar('ls/credential/range/bit', context, C, bits, i, Ci.encode(), A[0].encode(), A[1].encode());
    c[bit] = mod(challenge - c[other], ORDER);
    z[bit] = mod(a + c[bit] * r, ORDER);
    return { commitment: Ci.encode(), c0: scalarHex(c[0]), c1: scalarHex(c[1]), z0: scalarHex(z[0]), z1: scalarHex(z[1]) };
  });
  return { commitment: C, bits, proofs };
}

export function verifyRange(proof, context) {
  try {
    const { commitment, bits, proofs } = proof;
    if (!Number.isInteger(bits) || bits < 1 || bits > 128 || !Array.isArray(proofs) || proofs.length !== bits) return false;
    const C = decodePoint(commitment);
    // The sum of 2^i times the commitment to bit i, from the top bit.
    let total = IDENTITY;
    for (let i = bits - 1; i >= 0; i--) {
      const p = proofs[i], Ci = decodePoint(p.commitment);
      const c = [decodeScalar(p.c0), decodeScalar(p.c1)], z = [decodeScalar(p.z0), decodeScalar(p.z1)];
      // z H - c S for the statements S = Ci and S = Ci - G.
      const multiples = Ci.multiples();
      const A = [0, 1].map((j) => commit(BigInt(j) * c[j], z[j]).subtract(Ci.times(c[j], multiples)));
      const challenge = hashScalar('ls/credential/range/bit', context, commitment, bits, i, p.commitment, A[0].encode(), A[1].encode());
      if (mod(c[0] + c[1], ORDER) !== challenge) return false;
      total = total.double().add(Ci);
    }
    return total.equals(C);
  } catch {
    return false;
  }
}

// ------------------------------------------------------------ Sums

// An issuer signs integers from -MAX_INTEGER to MAX_INTEGER only, those that
// JSON carries exactly. Knowing this, a verifier can bound every sum of them.
export const MAX_INTEGER = (1n << 53n) - 1n;

// The commitment to a sum k1 v1 + k2 v2 + ... + constant of committed
// integers, computed from their commitments alone, and the bits that hold
// every value it can take from zero up. Terms are pairs of an encoded
// commitment and a coefficient. All these sums, and all integers of those bits, are
// far smaller than the group order, so that a range proof on the commitment
// shows that the sum itself, and not a residue of it, is not negative.
export function sumCommitment(terms, constant) {
  let point = G().multiply(mod(constant, ORDER)), most = constant, size = constant < 0n ? -constant : constant;
  for (const [commitment, coefficient] of terms) {
    const reach = (coefficient < 0n ? -coefficient : coefficient) * MAX_INTEGER;
    point = point.add(decodePoint(commitment).multiply(mod(coefficient, ORDER)));
    most += reach;
    size += reach;
  }
  if (size >= 1n << 128n) throw new EyemindError('LS credential: a comparison on hidden integers needs numbers below 2^128');
  if (most < 0n) throw new EyemindError('LS credential: no hidden integers satisfy the comparison');
  return { commitment: point.encode(), bits: Math.max(1, most.toString(2).length) };
}
