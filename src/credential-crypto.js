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
const mod = (a, m = P) => ((a % m) + m) % m;
function power(base, exponent, m = P) {
  let result = 1n;
  base = mod(base, m);
  for (let e = exponent; e > 0n; e >>= 1n) {
    if (e & 1n) result = result * base % m;
    base = base * base % m;
  }
  return result;
}
const invert = (a, m = P) => power(a, m - 2n, m);
const D = mod(-121665n * invert(121666n));
const SQRT_M1 = power(2n, (P - 1n) / 4n);

// A point in extended coordinates (X, Y, Z, T), with x = X/Z, y = Y/Z, xy = T/Z.
class Point {
  constructor(X, Y, Z, T) { Object.assign(this, { X, Y, Z, T }); }
  static affine(x, y) { return new Point(x, y, 1n, mod(x * y)); }
  add(q) {
    const a = mod((this.Y - this.X) * (q.Y - q.X)), b = mod((this.Y + this.X) * (q.Y + q.X));
    const c = mod(this.T * 2n * D * q.T), d = mod(this.Z * 2n * q.Z);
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
  times(k) {
    const multiples = [IDENTITY];
    for (let i = 1; i < 16; i++) multiples.push(multiples[i - 1].add(this));
    let result = IDENTITY;
    const nibbles = k.toString(16);
    for (const nibble of nibbles) result = result.double().double().double().double().add(multiples[parseInt(nibble, 16)]);
    return result;
  }
  // A fixed generator keeps its doublings, 2^i times itself, so a multiple
  // is one addition per set bit.
  precompute() {
    this.table = [this];
    for (let i = 1; i < 253; i++) this.table.push(this.table[i - 1].double());
    return this;
  }
  fixed(k) {
    let result = IDENTITY;
    for (let i = 0; k > 0n; i++, k >>= 1n) if (k & 1n) result = result.add(this.table[i]);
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
  let x = mod(u * power(v, P - 2n));
  x = power(x, (P + 3n) / 8n);
  if (mod(x * x * v - u) !== 0n) x = mod(x * SQRT_M1);
  if (mod(x * x * v - u) !== 0n) return null;
  if (x === 0n && odd) return null;
  return (x & 1n) === BigInt(odd) ? x : mod(-x);
}

// A point from its encoding, which must be canonical and in the prime subgroup.
export function decodePoint(hex) {
  if (typeof hex !== 'string' || !/^[0-9a-f]{64}$/.test(hex)) throw new EyemindError(`LS credential: "${hex}" is not an encoded point`);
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
  if (typeof hex !== 'string' || !/^[0-9a-f]{64}$/.test(hex)) throw new EyemindError(`LS credential: "${hex}" is not an encoded scalar`);
  const s = BigInt(`0x${hex}`);
  if (s >= ORDER) throw new EyemindError(`LS credential: ${hex} is not a reduced scalar`);
  return s;
}

// ------------------------------------------------------------ Signatures

// Ed25519 as RFC 8032 defines it, over text, with keys and signatures as hex.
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
  const { scalar, prefix } = expand(secret), text = utf8(message), publicKey = G().multiply(scalar).encode();
  const r = mod(littleEndian(sha512Of(prefix, text)), ORDER), R = G().multiply(r).encode();
  const k = mod(littleEndian(sha512Of(bytesOf(R), bytesOf(publicKey), text)), ORDER);
  return R + littleEndianHex(mod(r + k * scalar, ORDER));
}

export function verify(publicKey, message, signature) {
  try {
    if (!isHex(signature, 64)) return false;
    const A = decodeKey(publicKey), encoded = signature.slice(0, 64), R = decodePoint(encoded), s = littleEndian(signature.slice(64));
    if (s >= ORDER) return false;
    const k = mod(littleEndian(sha512Of(bytesOf(encoded), bytesOf(publicKey), utf8(message))), ORDER);
    return G().multiply(s).equals(R.add(A.multiply(k)));
  } catch {
    return false;
  }
}

// ------------------------------------------------------------ Disclosures

// A claim's digest under its salt: what an issuer signs, so that a holder can
// disclose some claims and keep the others hidden.
export const claimDigest = (salt, claim) => hashHex('ls/credential/claim', salt, claim);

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
    const statements = [Ci, Ci.subtract(G())];
    const other = 1 - bit, a = draw();
    const c = [0n, 0n], z = [0n, 0n], A = [null, null];
    c[other] = draw();
    z[other] = draw();
    A[other] = H().multiply(z[other]).subtract(statements[other].multiply(c[other]));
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
    let total = IDENTITY;
    for (let i = 0; i < bits; i++) {
      const p = proofs[i], Ci = decodePoint(p.commitment);
      const c = [decodeScalar(p.c0), decodeScalar(p.c1)], z = [decodeScalar(p.z0), decodeScalar(p.z1)];
      const statements = [Ci, Ci.subtract(G())];
      const A = [0, 1].map((j) => H().multiply(z[j]).subtract(statements[j].multiply(c[j])));
      const challenge = hashScalar('ls/credential/range/bit', context, commitment, bits, i, p.commitment, A[0].encode(), A[1].encode());
      if (mod(c[0] + c[1], ORDER) !== challenge) return false;
      total = total.add(Ci.multiply(1n << BigInt(i)));
    }
    return total.equals(C);
  } catch {
    return false;
  }
}

// ------------------------------------------------------------ Comparisons

// The bits that hold every integer from 0 up to n.
const bitsFor = (n) => Math.max(1, n.toString(2).length);

// A proof that the value of a commitment compares to a public bound: lt, le,
// gt or ge. Each comparison is two range proofs, on the value itself and on
// its distance to the bound, both short enough that no wrap-around modulo the
// group order can fake them.
export function proveComparison(op, value, blinding, bound, context) {
  const C = commit(value, blinding);
  const { distance, distanceBlinding, distanceCommitment, bits } = comparisonParts(op, C, bound, value, blinding);
  if (value < 0n || distance < 0n) throw new EyemindError(`LS credential: ${value} is not ${op} ${bound}`);
  return {
    op, bound: String(bound), commitment: C.encode(),
    value: proveRange(value, blinding, bits, `${context}/value`),
    distance: { ...proveRange(distance, distanceBlinding, bits, `${context}/distance`), expected: distanceCommitment.encode() },
  };
}

export function verifyComparison(proof, context) {
  try {
    const bound = BigInt(proof.bound), C = decodePoint(proof.commitment);
    const { distanceCommitment, bits } = comparisonParts(proof.op, C, bound);
    return proof.value.commitment === proof.commitment && proof.value.bits === bits && verifyRange(proof.value, `${context}/value`) &&
      proof.distance.bits === bits && decodePoint(proof.distance.commitment).equals(distanceCommitment) &&
      verifyRange(proof.distance, `${context}/distance`);
  } catch {
    return false;
  }
}

// The distance whose being non-negative is the comparison, and its commitment
// computed from C alone: bound - 1 - v for lt, bound - v for le, v - bound - 1
// for gt and v - bound for ge.
function comparisonParts(op, C, bound, value = 0n, blinding = 0n) {
  if (typeof bound !== 'bigint' || bound < 0n) throw new EyemindError(`LS credential: a comparison bound is a non-negative integer, not ${bound}`);
  const shift = { lt: bound - 1n, le: bound, gt: -bound - 1n, ge: -bound }[op];
  if (shift === undefined) throw new EyemindError(`LS credential: ${op} is not a comparison; use lt, le, gt or ge`);
  const below = op === 'lt' || op === 'le';
  const distance = below ? shift - value : value + shift;
  const distanceCommitment = below ? G().multiply(shift).subtract(C) : C.add(G().multiply(shift));
  // A value above a bound has no bound of its own: it gets 64 bits.
  const bits = below ? bitsFor(bound + 1n) : 64;
  return { distance, distanceBlinding: below ? mod(-blinding, ORDER) : blinding, distanceCommitment, bits };
}
