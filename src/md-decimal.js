// The numbers of Logic Markdown: exact integers and decimals, and floats. A
// decimal is decimal(Coefficient, Scale) with the shortest scale, and an
// integral one is its integer, so equal exact numbers are one term. The rules
// are ordinary Logic Script on SRL's arithmetic, so proofs check their work.
import { calendarRules } from './calendar.js';
import { decimalTerm, decimalText } from './le-decimal.js';
import { libraryText } from './srl-functions.js';
import { Struct, Var, listFromItems } from './terms.js';
import { floatText } from './writer.js';

export const isDecimal = (term) => term instanceof Struct && term.name === 'decimal' && term.args.length === 2;
// A date is $date(Year, Month, Day), so its order is the order of its parts.
export const isDate = (term) => term instanceof Struct && term.name === '$date';
export const isNumber = (term) => typeof term === 'bigint' || typeof term === 'number' || isDecimal(term);
export const isNegative = (term) => isDecimal(term) ? term.args[0] < 0n : typeof term !== 'string' && term < 0;

// As in Turtle, an exponent makes a float and a fraction alone a decimal.
export function readNumber(text) {
  if (/^-?\d+$/.test(text)) return BigInt(text);
  if (/e/i.test(text)) return Number(text);
  const decimal = decimalTerm(text);
  return decimal.args[1] === 0n ? decimal.args[0] : decimal;
}

// A float always has an exponent, so that it reads back as a float.
export function numberText(term) {
  if (typeof term === 'bigint') return String(term);
  if (isDecimal(term)) return decimalText(term);
  const text = floatText(term);
  return text.includes('e') ? text : text + 'e0';
}

// A number as an exact fraction of integers.
function fraction(term) {
  if (typeof term === 'bigint') return [term, 1n];
  if (isDecimal(term)) return [term.args[0], 10n ** term.args[1]];
  let denominator = 1n;
  while (!Number.isInteger(term)) {
    term *= 2;
    denominator *= 2n;
  }
  return [BigInt(term), denominator];
}

// Numerical order, with a float before an equal exact number, as in LS.
export function compareNumeric(left, right) {
  const [[a, b], [c, d]] = [fraction(left), fraction(right)];
  const difference = a * d - c * b;
  if (difference !== 0n) return difference < 0n ? -1 : 1;
  return (typeof right === 'number') - (typeof left === 'number');
}

// The date a text such as 2026-12-24 names, or null when there is no such day.
export function readDate(text) {
  const [year, month, day] = text.split('-').map(Number);
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
  return year && day >= 1 && day <= days ? new Struct('$date', [year, month, day].map(BigInt)) : null;
}

export const dateText = ({ args }) => args.map((part, i) => String(part).padStart(i ? 2 : 4, '0')).join('-');

// Whether a value or calculation mentions a date.
export const hasDate = (term) => isDate(term) || (term instanceof Struct && term.args.some(hasDate));

// Whether a number or calculation can involve anything but exact integers.
// Native LS arithmetic does the rest with much shorter proofs.
export function needsDecimals(term, calculated = true) {
  if (typeof term === 'number' || isDecimal(term) || isDate(term)) return true;
  if (!calculated || typeof term === 'bigint') return false;
  if (typeof term === 'string') return true;
  if (!(term instanceof Struct)) return false;
  if (term.name === 'pow') return typeof term.args[1] !== 'bigint' || term.args[1] < 0n || needsDecimals(term.args[0]);
  return !['add', 'sub', 'mul', 'mod'].includes(term.name) || term.args.some((arg) => needsDecimals(arg));
}

// The functions of one number whose results are always floats.
const functions = ['sqrt', 'exp', 'log', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'degrees', 'radians'];

// LS arithmetic treats these the same way for integers and floats as the rules
// below, except that log also takes an integer beyond the range of floats. Mark each such part of a calculation with its variables, to calculate
// it in one step when none of them holds a decimal.
const native = new Set(['add', 'sub', 'mul', 'abs', 'floor', 'ceil', 'round', 'mod', 'atan2', ...functions.filter((op) => op !== 'log')]);
export function markNative(term) {
  if (!(term instanceof Struct) || isDecimal(term)) return term;
  const used = new Set();
  const plain = (part) => {
    if (part instanceof Var) used.add(part);
    if (!(part instanceof Struct)) return true;
    if (part.name === 'pow') return typeof part.args[1] === 'bigint' && part.args[1] >= 0n && plain(part.args[0]);
    return native.has(part.name) && part.args.every(plain);
  };
  if (plain(term)) return new Struct('md:native', [term, listFromItems([...used])]);
  return new Struct(term.name, term.args.map(markNative));
}

// Adding and subtracting days, for pages that can meet a date.
const dateRules = String.raw`
// A date is only the first or last part of a sum or difference of days.
implied_by(struct('md:apply', Op, [struct('$date', Y, M, D), B], V), struct('md:dated', Op, struct('$date', Y, M, D), B, V))
implied_by(struct('md:apply', Op, [A, struct('$date', Y, M, D)], V), [struct('md:number', A), struct('md:dated', Op, A, struct('$date', Y, M, D), V)])
implied_by(struct('md:apply', Op, [struct('$date', _, _, _)], _), raise_error('arithmetic: a date takes only + or - a whole number of days, or - another date'))
implied_by(struct('md:dated', 'sub', struct('$date', Y, M, D), struct('$date', Z, N, E), V), [struct('md:day_number', struct('$date', Y, M, D), A), struct('md:day_number', struct('$date', Z, N, E), B), is(V, sub(A, B))])
implied_by(struct('md:dated', 'sub', struct('$date', Y, M, D), N, V), [is_int(N), struct('md:day_number', struct('$date', Y, M, D), A), is(B, sub(A, N)), struct('md:day_of', B, V)])
implied_by(struct('md:dated', 'add', struct('$date', Y, M, D), N, V), [is_int(N), struct('md:day_number', struct('$date', Y, M, D), A), is(B, add(A, N)), struct('md:day_of', B, V)])
implied_by(struct('md:dated', 'add', N, struct('$date', Y, M, D), V), [is_int(N), struct('md:day_number', struct('$date', Y, M, D), A), is(B, add(A, N)), struct('md:day_of', B, V)])
implied_by(struct('md:dated', Op, A, B, _), [not(struct('md:day_step', Op, A, B)), raise_error('arithmetic: a date takes only + or - a whole number of days, or - another date')])
fact(struct('md:day_step', 'sub', struct('$date', _, _, _), struct('$date', _, _, _)))
implied_by(struct('md:day_step', 'sub', struct('$date', _, _, _), N), is_int(N))
implied_by(struct('md:day_step', 'add', struct('$date', _, _, _), N), is_int(N))
implied_by(struct('md:day_step', 'add', N, struct('$date', _, _, _)), is_int(N))
implied_by(struct('md:day_of', N, V), [struct('md:date_of', N, V), arg(1, V, Y), once(or(and(ge(Y, 1), le(Y, 9999)), raise_error('arithmetic: a date has a year from 0001 to 9999')))])
${calendarRules('md', "struct('$date', Y, M, D)")}
`.trim();

// The remainder of decimals, for pages that use mod. Stated apart, because proofs
// cite clauses by number and those of other pages must keep theirs.
export const MOD_RULES = String.raw`
implied_by(struct('md:apply', 'mod', [A, B], V), [not(or(is_float(A), is_float(B))), struct('md:parts', A, C, S), struct('md:parts', B, D, T), once(or(ne(D, 0), raise_error('arithmetic: division by zero in mod'))),
  is(U, max(S, T)), is(X, mul(C, pow(10, sub(U, S)))), is(Y, mul(D, pow(10, sub(U, T)))), is(N, mod(X, Y)), struct('md:shortest', N, U, V)])
implied_by(struct('md:apply', 'mod', [A, B], V), [once(or(is_float(A), is_float(B))), struct('md:floats', [A, B], [X, Y]), once(is(V, mod(X, Y)))])
implied_by(struct('md:parts', A, A, 0), is_int(A))
implied_by(struct('md:parts', decimal(C, S), C, S), 'true')
`.trim();

// Each calculation stands alone in once. LS sets a goal with an unbound
// variable aside when it raises an error, and a later goal could then fail
// first and hide it.
export function mdDecimalRules(dates = true) {
  // Conditions written in place, since every call of a helper is a step of a
  // proof: the value of a part, a number as coefficient and scale, and two
  // numbers A and B as the coefficients X and Y of one scale U.
  const value = (part, result) => `once(or([or(is_number(${part}), or(unify(${part}, decimal(_, _)), unify(${part}, struct('$date', _, _, _)))), unify(${result}, ${part})], struct('md:eval', ${part}, ${result})))`;
  const parts = (number, coefficient, scale) => `once(or([is_int(${number}), unify(${number}, ${coefficient}), unify(${scale}, 0)], unify(${number}, decimal(${coefficient}, ${scale}))))`;
  const aligned = `${parts('A', 'C', 'S')}, ${parts('B', 'D', 'T')}, is(U, max(S, T)), is(X, mul(C, pow(10, sub(U, S)))), is(Y, mul(D, pow(10, sub(U, T))))`;
  const arithmetic = String.raw`
implied_by(struct('md:number', V), is_number(V))
implied_by(struct('md:number', decimal(_, _)), 'true')
implied_by(struct('md:ordered', V), or(struct('md:number', V), unify(V, struct('$date', _, _, _))))
implied_by(struct('md:is', V, E), struct('md:eval', E, V))
implied_by(struct('md:eval', E, V), [not(is_compound(E)), once(is(V, E))])
implied_by(struct('md:eval', decimal(C, S), decimal(C, S)), 'true')
implied_by(struct('md:eval', struct('md:native', E, Vs), V), [struct('md:all_native', Vs), once(is(V, E))])
implied_by(struct('md:eval', struct('md:native', E, Vs), V), [not(struct('md:all_native', Vs)), struct('md:eval', E, V)])
fact(struct('md:all_native', []))
implied_by(struct('md:all_native', [A]), is_number(A))
implied_by(struct('md:all_native', [A, B, ...Vs]), [is_number(A), is_number(B), struct('md:all_native', Vs)])
implied_by(struct('md:eval', E, V), [is_compound(E), not(functor(E, 'decimal', 2)), not(functor(E, 'md:native', 2)), univ(E, [Op, ...Es]), struct('md:eval_args', Es, Vs), once(struct('md:apply', Op, Vs, V))])
implied_by(struct('md:eval_args', [E], [V]), ${value('E', 'V')})
implied_by(struct('md:eval_args', [E, F], [V, W]), [${value('E', 'V')}, ${value('F', 'W')}])
${['abs', 'floor', 'ceil', 'round'].map((op) => `implied_by(struct('md:apply', '${op}', [A], V), [not(is_float(A)), struct('md:calculate', '${op}', [A], V)])
implied_by(struct('md:apply', '${op}', [A], V), [is_float(A), once(is(V, ${op}(A)))])`).join('\n')}
${['add', 'sub', 'mul', 'div', 'min', 'max'].map((op) => `implied_by(struct('md:apply', '${op}', [A, B], V), [not(or(is_float(A), is_float(B))), struct('md:calculate', '${op}', [A, B], V)])
implied_by(struct('md:apply', '${op}', [A, B], V), [once(or(is_float(A), is_float(B))), struct('md:floats', [A, B], [X, Y]), once(is(V, ${op}(X, Y)))])`).join('\n')}
implied_by(struct('md:apply', 'pow', [A, N], V), [is_int(N), not(is_float(A)), struct('md:calculate', 'pow', [A, N], V)])
implied_by(struct('md:apply', 'pow', [A, N], V), [not(and(is_int(N), not(is_float(A)))), struct('md:floats', [A, N], [X, Y]), once(is(V, pow(X, Y)))])
${functions.map((op) => `implied_by(struct('md:apply', '${op}', [A], V), [struct('md:floats', [A], [X]), once(is(V, ${op}(X)))])`).join('\n')}
${['log', 'atan2'].map((op) => `implied_by(struct('md:apply', '${op}', [A, B], V), [struct('md:floats', [A, B], [X, Y]), once(is(V, ${op}(X, Y)))])`).join('\n')}
fact(struct('md:floats', [], []))
implied_by(struct('md:floats', [V, ...Vs], [V, ...Fs]), [is_float(V), struct('md:floats', Vs, Fs)])
implied_by(struct('md:floats', [V, ...Vs], [F, ...Fs]), [not(is_float(V)), once(struct('md:float', V, F)), struct('md:floats', Vs, Fs)])
implied_by(struct('md:float', V, F), [is_int(V), once(is(F, float(V)))])
implied_by(struct('md:float', decimal(C, S), F), [once(srl_float_value(decimal(C, S), F)), once(or(is_float(F), raise_error('arithmetic: overflow in float')))])

implied_by(struct('md:calculate', 'mul', [A, B], V), [${parts('A', 'C', 'S')}, ${parts('B', 'D', 'T')}, is(N, mul(C, D)), is(U, add(S, T)), struct('md:shortest', N, U, V)])
${['add', 'sub'].map((op) => `implied_by(struct('md:calculate', '${op}', [A, B], V), [${aligned}, is(N, ${op}(X, Y)), struct('md:shortest', N, U, V)])`).join('\n')}
implied_by(struct('md:calculate', 'div', [A, B], V), [once(or(not(identical(B, 0)), raise_error('arithmetic: division by zero in div'))), ${parts('A', 'C', 'S')}, ${parts('B', 'D', 'T')}, srl_calculate('div', decimal(C, S), decimal(D, T), decimal(N, U)), struct('md:shortest', N, U, V)])
fact(struct('md:shortest', N, 0, N))
implied_by(struct('md:shortest', N, U, decimal(N, U)), [gt(U, 0), ne(mod(N, 10), 0)])
implied_by(struct('md:shortest', N, U, V), [gt(U, 0), eq(mod(N, 10), 0), is(M, floordiv(N, 10)), is(T, sub(U, 1)), struct('md:shortest', M, T, V)])
implied_by(struct('md:calculate', 'pow', [A, N], V), [ge(N, 0), ${parts('A', 'C', 'S')}, once(is(P, pow(C, N))), is(T, mul(S, N)), struct('md:shortest', P, T, V)])
implied_by(struct('md:calculate', 'pow', [A, N], V), [lt(N, 0), is(M, neg(N)), struct('md:calculate', 'pow', [A, M], D), struct('md:calculate', 'div', [1, D], V)])
implied_by(struct('md:calculate', 'abs', [A], V), srl_unary('abs', A, V))
implied_by(struct('md:calculate', 'floor', [A], V), srl_unary('floor', A, V))
implied_by(struct('md:calculate', 'ceil', [A], V), srl_unary('ceil', A, V))
implied_by(struct('md:calculate', 'round', [A], A), is_int(A))
implied_by(struct('md:calculate', 'round', [decimal(C, S)], V), [is(D, pow(10, S)), is(H, floordiv(C, D)), is(R, mod(C, D)), srl_decimal_round(H, R, D, V)])
implied_by(struct('md:calculate', 'min', [A, B], V), [struct('md:order', A, B, O), struct('md:choose', O, A, B, V, _)])
implied_by(struct('md:calculate', 'max', [A, B], V), [struct('md:order', A, B, O), struct('md:choose', O, A, B, _, V)])
fact(struct('md:choose', '<', A, B, A, B), struct('md:choose', '=', A, A, A, A), struct('md:choose', '>', A, B, B, A))

implied_by(struct('md:compare', Op, A, B), [${value('A', 'X')}, ${value('B', 'Y')}, once(struct('md:order', X, Y, O)), struct('md:accepts', Op, O)])
implied_by(struct('md:order', X, Y, O), [is_int(X), is_int(Y), srl_compare(X, Y, O)])
implied_by(struct('md:order', X, Y, O), [is_float(X), is_float(Y), srl_compare(X, Y, O)])
implied_by(struct('md:order', X, Y, O), [once(or(is_float(X), is_float(Y))), not(and(is_float(X), is_float(Y))), struct('md:floats', [X, Y], [A, B]), srl_compare(A, B, O)])
implied_by(struct('md:order', X, Y, O), [not(or(is_float(X), is_float(Y))), not(and(is_int(X), is_int(Y))), unify([A, B], [X, Y]), ${aligned.replaceAll('X', 'P').replaceAll('Y', 'Q')}, srl_compare(P, Q, O)])
implied_by(struct('md:order', struct('$date', Y, M, D), struct('$date', Z, N, E), O), [is(A, add(mul(Y, 10000), add(mul(M, 100), D))), is(B, add(mul(Z, 10000), add(mul(N, 100), E))), srl_compare(A, B, O)])
implied_by(struct('md:order', struct('$date', _, _, _), N, _), [struct('md:number', N), raise_error('arithmetic: a date cannot be compared with a number')])
implied_by(struct('md:order', N, struct('$date', _, _, _), _), [struct('md:number', N), raise_error('arithmetic: a date cannot be compared with a number')])
fact(struct('md:accepts', 'eq', '='), struct('md:accepts', 'ne', '<'), struct('md:accepts', 'ne', '>'))
fact(struct('md:accepts', 'lt', '<'), struct('md:accepts', 'le', '<'), struct('md:accepts', 'le', '='))
fact(struct('md:accepts', 'gt', '>'), struct('md:accepts', 'ge', '>'), struct('md:accepts', 'ge', '='))
`.trim();
  // Relations of a page are named $md:NAME, so these names cannot meet them.
  return (libraryText(new Set(['srl_decimal'])) + '\n' + arithmetic + (dates ? '\n' + dateRules : '')).split('\n').map((line) =>
    line.startsWith('//') ? line : line.replace(/\b(srl_\w+)\(/g, "struct('md:$1', ")).join('\n');
}
