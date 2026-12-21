// The elementary functions of floats, computed by eyemind itself, so that
// every host gives the same bits. A host's Math.sin, Math.exp and the like
// may differ in the last place between platforms, and a saved proof that
// records such a float would then not check on another one.
//
// Each function works in BigInt fixed point with 200 fractional bits, far
// beyond a double's 53, and rounds once to the nearest double, ties to even.
// Only integer arithmetic is used, so every host computes the same result,
// which is the correctly rounded one except in cases rarer than any input
// eyemind has met. Special values follow ECMAScript's Math functions.

const P = 200;                                                             // the fractional bits of a fixed-point value
const ONE = 1n << BigInt(P);
const bitLength = (n) => (n < 0n ? -n : n).toString(2).length;
const abs = (n) => (n < 0n ? -n : n);

// A finite double as m * 2^e, exactly, with m an integer.
const view = new DataView(new ArrayBuffer(8));
function exact(x) {
  view.setFloat64(0, x);
  const bits = view.getBigUint64(0);
  const negative = bits >> 63n === 1n, biased = Number((bits >> 52n) & 0x7ffn);
  let m = bits & ((1n << 52n) - 1n), e;
  if (biased === 0) e = -1074;
  else { m |= 1n << 52n; e = biased - 1075; }
  return { m: negative ? -m : m, e };
}

// The double nearest to n * 2^e, ties to even, with subnormals and overflow.
function toDouble(n, e) {
  if (n === 0n) return 0;
  const negative = n < 0n, a = abs(n), length = bitLength(a), top = length - 1 + e;
  if (top > 1023) return negative ? -Infinity : Infinity;
  const shift = top >= -1022 ? length - 53 : -1074 - e;
  let result;
  if (shift > 0) {
    let q = a >> BigInt(shift);
    const rest = a - (q << BigInt(shift)), half = 1n << BigInt(shift - 1);
    if (rest > half || (rest === half && (q & 1n))) q++;
    result = Number(q) * 2 ** (e + shift);
  } else result = Number(a) * 2 ** e;
  return negative ? -result : result;
}

// The double nearest to num / den * 2^e, for positive den.
function ratioToDouble(num, den, e = 0) {
  if (num === 0n) return 0;
  const shift = Math.max(0, bitLength(den) - bitLength(num) + 64);
  const scaled = abs(num) << BigInt(shift), q = scaled / den;
  // A sticky bit keeps an inexact quotient from looking like a tie.
  const sticky = q * den === scaled ? q << 1n : (q << 1n) | 1n;
  return toDouble(num < 0n ? -sticky : sticky, e - shift - 1);
}

// A double as a fixed-point value: x * 2^P, truncated toward minus infinity.
function fixed(x) {
  const { m, e } = exact(x);
  return e + P >= 0 ? m << BigInt(e + P) : m >> BigInt(-(e + P));
}
const mul = (a, b) => (a * b) / ONE;                                        // truncated toward zero, so signed series end
const div = (a, b) => (a << BigInt(P)) / b;
// The nearest integer to a / b, for positive b.
const roundDiv = (a, b) => (a >= 0n ? (2n * a + b) / (2n * b) : -((-2n * a + b) / (2n * b)));
function sqrtFixed(a) {
  const n = a << BigInt(P);
  if (n === 0n) return 0n;
  let x = 1n << BigInt(Math.ceil(bitLength(n) / 2));
  for (let y = (x + n / x) >> 1n; y < x; y = (x + n / x) >> 1n) x = y;
  return x;
}

// arctan(1/k), scaled by 2^bits, from its alternating series.
function arctanInverse(k, bits) {
  const scale = 1n << BigInt(bits), kk = k * k;
  let power = scale / k, sum = 0n;
  for (let n = 1n, sign = 1n; power !== 0n; n += 2n, sign = -sign, power /= kk) sum += sign * (power / n);
  return sum;
}

// pi/2 with 1300 fractional bits, to reduce any double exactly enough, and
// the constants at the working precision.
const BIG = 1300;
const PI_BIG = 16n * arctanInverse(5n, BIG + 8) - 4n * arctanInverse(239n, BIG + 8) >> 8n;
const HALF_PI_BIG = PI_BIG >> 1n;
const PI = PI_BIG >> BigInt(BIG - P), HALF_PI = PI >> 1n;
const LN2 = (() => {
  // ln 2 = 2 artanh(1/3).
  let power = (ONE << 8n) / 3n, sum = 0n;
  for (let n = 1n; power !== 0n; n += 2n, power /= 9n) sum += power / n;
  return (2n * sum) >> 8n;
})();

// e^X for a fixed-point X, as a fixed-point value, which may be large.
function expFixed(X) {
  const k = roundDiv(X, LN2), r = X - k * LN2;
  let sum = ONE, term = ONE;
  for (let i = 1n; term !== 0n; i++) {
    term = mul(term, r) / i;
    sum += term;
  }
  return { mantissa: sum, k: Number(k) };
}

// ln of a positive double, as a fixed-point value.
function logFixed(x) {
  const { m, e } = exact(x);
  const length = bitLength(m);
  let n = length - 1 + e, f = m << BigInt(P - (length - 1));               // x = f * 2^n with f in [1, 2)
  // f in [1/sqrt 2, sqrt 2], so that the series converges fast.
  if (f * f > 2n * ONE * ONE) { f >>= 1n; n++; }
  const z = div(f - ONE, f + ONE), zz = mul(z, z);
  let sum = 0n, power = z;
  for (let k = 1n; power !== 0n; k += 2n, power = mul(power, zz)) sum += power / k;
  return BigInt(n) * LN2 + 2n * sum;
}

// sin and cos of a double: the angle reduced by pi/2 with 1300-bit pi.
function sinCos(x) {
  const { m, e } = exact(x);
  const X = m << BigInt(e + BIG), q = roundDiv(X, HALF_PI_BIG);
  const r = (X - q * HALF_PI_BIG) >> BigInt(BIG - P), rr = mul(r, r);
  let s = r, c = ONE, term = r;
  for (let i = 2n; term !== 0n; i += 2n) {
    term = -mul(term, rr) / (i * (i + 1n));
    s += term;
  }
  term = ONE;
  for (let i = 1n; term !== 0n; i += 2n) {
    term = -mul(term, rr) / (i * (i + 1n));
    c += term;
  }
  const quadrant = Number(((q % 4n) + 4n) % 4n);
  return [[s, c], [c, -s], [-s, -c], [-c, s]][quadrant];
}

// arctan of a fixed-point value in [0, 1], by halving the angle three times.
function atanSmall(a) {
  let halvings = 0n;
  for (; halvings < 3n; halvings++) a = div(a, ONE + sqrtFixed(ONE + mul(a, a)));
  const aa = mul(a, a);
  let sum = 0n, power = a;
  for (let k = 1n, sign = 1n; power !== 0n; k += 2n, sign = -sign, power = mul(power, aa)) sum += sign * (power / k);
  return sum << halvings;
}

// arctan(num / den) for num, den > 0, as a double: exact ratios avoid the
// fixed point's loss of relative precision for tiny angles.
function atanRatio(num, den) {
  if (num << 100n < den) return ratioToDouble(num, den);
  return toDouble(num <= den ? atanSmall((num << BigInt(P)) / den) : HALF_PI - atanSmall((den << BigInt(P)) / num), -P);
}
// The same, as a fixed-point value, for the quadrants of atan2 and acos.
const atanRatioFixed = (num, den) => (num <= den ? atanSmall((num << BigInt(P)) / den) : HALF_PI - atanSmall((den << BigInt(P)) / num));

// A double's exact magnitude as an integer pair scaled to a common exponent.
function pair(x, y) {
  const a = exact(Math.abs(x)), b = exact(Math.abs(y)), e = Math.min(a.e, b.e);
  return [a.m << BigInt(a.e - e), b.m << BigInt(b.e - e)];
}

export function exp(x) {
  if (Number.isNaN(x)) return NaN;
  if (x > 710) return Infinity;
  if (x < -746) return 0;
  if (x === 0) return 1;
  const { mantissa, k } = expFixed(fixed(x));
  return toDouble(mantissa, k - P);
}

export function log(x) {
  if (Number.isNaN(x) || x < 0) return NaN;
  if (x === 0) return -Infinity;
  if (x === Infinity) return Infinity;
  if (x === 1) return 0;
  return toDouble(logFixed(x), -P);
}

export function log2(x) {
  if (Number.isNaN(x) || x < 0) return NaN;
  if (x === 0) return -Infinity;
  if (x === Infinity) return Infinity;
  const { m, e } = exact(x);
  if ((m & (m - 1n)) === 0n) return bitLength(m) - 1 + e;                  // a power of two
  return ratioToDouble(logFixed(x), LN2);
}

const LN10 = logFixed(10);
export function log10(x) {
  if (Number.isNaN(x) || x < 0) return NaN;
  if (x === 0) return -Infinity;
  if (x === Infinity) return Infinity;
  if (x === 1) return 0;
  return ratioToDouble(logFixed(x), LN10);
}

export function sin(x) {
  if (!Number.isFinite(x)) return NaN;
  if (Math.abs(x) < 2 ** -27) return x;                                    // sin x = x - x^3/6 rounds to x
  return toDouble(sinCos(x)[0], -P);
}

export function cos(x) {
  if (!Number.isFinite(x)) return NaN;
  if (x === 0) return 1;
  return toDouble(sinCos(x)[1], -P);
}

export function tan(x) {
  if (!Number.isFinite(x)) return NaN;
  if (Math.abs(x) < 2 ** -27) return x;                                    // tan x = x + x^3/3 rounds to x
  const [s, c] = sinCos(x);
  return c < 0n ? ratioToDouble(-s, -c) : ratioToDouble(s, c);
}

export function atan(x) {
  if (Number.isNaN(x)) return NaN;
  if (x === 0) return x;
  if (!Number.isFinite(x)) return x > 0 ? toDouble(HALF_PI, -P) : -toDouble(HALF_PI, -P);
  const [num, den] = pair(x, 1);
  const result = atanRatio(num, den);
  return x < 0 ? -result : result;
}

export function atan2(y, x) {
  if (Number.isNaN(x) || Number.isNaN(y)) return NaN;
  const negativeY = y < 0 || Object.is(y, -0), sign = (v) => (negativeY ? -v : v);
  const pi = toDouble(PI, -P), halfPi = toDouble(HALF_PI, -P);
  if (y === 0) return x > 0 || Object.is(x, 0) ? y : sign(pi);
  if (x === 0) return sign(halfPi);
  if (!Number.isFinite(y)) {
    if (x === Infinity) return sign(toDouble(PI >> 2n, -P));
    if (x === -Infinity) return sign(toDouble(3n * (PI >> 2n), -P));
    return sign(halfPi);
  }
  if (x === Infinity) return negativeY ? -0 : 0;
  if (x === -Infinity) return sign(pi);
  const [num, den] = pair(y, x);
  if (x > 0) return sign(atanRatio(num, den));
  return sign(toDouble(PI - atanRatioFixed(num, den), -P));
}

export function asin(x) {
  if (Number.isNaN(x) || x < -1 || x > 1) return NaN;
  if (Math.abs(x) < 2 ** -30) return x;
  const X = fixed(Math.abs(x)), S = sqrtFixed(ONE - mul(X, X));
  const result = S === 0n ? toDouble(HALF_PI, -P) : atanRatio(X, S);
  return x < 0 ? -result : result;
}

export function acos(x) {
  if (Number.isNaN(x) || x < -1 || x > 1) return NaN;
  if (x === 1) return 0;
  if (x === 0) return toDouble(HALF_PI, -P);
  const X = fixed(Math.abs(x)), S = sqrtFixed(ONE - mul(X, X));
  return toDouble(x > 0 ? atanRatioFixed(S, X) : PI - atanRatioFixed(S, X), -P);
}

// e^|x| and e^-|x| as fixed-point values, for the hyperbolic functions.
function expPair(x) {
  const { mantissa, k } = expFixed(fixed(Math.abs(x)));
  const E = k >= 0 ? mantissa << BigInt(k) : mantissa >> BigInt(-k);
  return [E, div(ONE, E)];
}

export function sinh(x) {
  if (Number.isNaN(x) || x === 0 || !Number.isFinite(x) || Math.abs(x) < 2 ** -28) return x;
  if (Math.abs(x) > 711) return x > 0 ? Infinity : -Infinity;
  const [E, inverse] = expPair(x), result = toDouble(E - inverse, -P - 1);
  return x < 0 ? -result : result;
}

export function cosh(x) {
  if (Number.isNaN(x)) return NaN;
  if (!Number.isFinite(x) || Math.abs(x) > 711) return Infinity;
  if (x === 0) return 1;
  const [E, inverse] = expPair(x);
  return toDouble(E + inverse, -P - 1);
}

export function tanh(x) {
  if (Number.isNaN(x) || x === 0 || Math.abs(x) < 2 ** -28) return x;
  if (Math.abs(x) > 30) return x > 0 ? 1 : -1;
  const [E, inverse] = expPair(x), result = ratioToDouble(E - inverse, E + inverse);
  return x < 0 ? -result : result;
}

// The square root of a sum of squares, from the exact sum, rounded once.
export function hypot(...values) {
  if (values.some((v) => v === Infinity || v === -Infinity)) return Infinity;
  if (values.some(Number.isNaN)) return NaN;
  const parts = values.filter((v) => v !== 0).map((v) => exact(Math.abs(v)));
  if (!parts.length) return 0;
  const e = Math.min(...parts.map((p) => p.e));
  const sum = parts.reduce((total, p) => total + (p.m << BigInt(p.e - e)) ** 2n, 0n);
  // Enough extra bits that the root has 64 more than a double keeps.
  const extra = Math.max(0, 64 - Math.floor(bitLength(sum) / 2) + 53);
  const target = sum << BigInt(2 * extra), root = isqrt(target);
  return root * root === target ? toDouble(root, e - extra) : toDouble((root << 1n) | 1n, e - extra - 1);
}

function isqrt(n) {
  if (n === 0n) return 0n;
  let x = 1n << BigInt(Math.ceil(bitLength(n) / 2));
  for (let y = (x + n / x) >> 1n; y < x; y = (x + n / x) >> 1n) x = y;
  return x;
}

// x ** y, with ECMAScript's special values: an exact power for an integer y
// whose result has a few thousand bits at most, and e^(y ln x) otherwise.
export function pow(x, y) {
  if (Number.isNaN(y)) return NaN;
  if (y === 0) return 1;
  if (Number.isNaN(x)) return NaN;
  const oddInteger = Number.isInteger(y) && Math.abs(y) < 2 ** 53 && Math.abs(y) % 2 === 1;
  if (!Number.isFinite(y)) {
    const a = Math.abs(x);
    if (a === 1) return NaN;
    return (a > 1) === (y > 0) ? Infinity : 0;
  }
  if (x === Infinity) return y > 0 ? Infinity : 0;
  if (x === -Infinity) return y > 0 ? (oddInteger ? -Infinity : Infinity) : (oddInteger ? -0 : 0);
  if (x === 0) {
    const negative = Object.is(x, -0) && oddInteger;
    return y > 0 ? (negative ? -0 : 0) : (negative ? -Infinity : Infinity);
  }
  if (x < 0 && !Number.isInteger(y)) return NaN;
  const negative = x < 0 && oddInteger, a = Math.abs(x);
  let result;
  const { m, e } = exact(a);
  if (Number.isInteger(y) && bitLength(m) * Math.abs(y) <= 4096) {
    const n = BigInt(Math.abs(y)), power = m ** n, exponent = e * Math.abs(y);
    result = y > 0 ? toDouble(power, exponent) : ratioToDouble(1n, power, -exponent);
  } else if (a === 1) result = 1;
  else {
    const T = mul(logFixed(a), fixed(y));
    if (T > 710n * ONE) result = Infinity;
    else if (T < -746n * ONE) result = 0;
    else {
      const { mantissa, k } = expFixed(T);
      result = toDouble(mantissa, k - P);
    }
  }
  return negative ? -result : result;
}
