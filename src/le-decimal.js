// LE and LN decimals share SRL's coefficient and scale arithmetic. The
// adapters below are ordinary Logic Script, so proofs check their work.
import { libraryText } from './srl-functions.js';
import { EyemindError, Struct, listFromItems, variables } from './terms.js';

const st = (name, ...args) => new Struct(name, args);

export function decimalTerm(text) {
  const parsed = /^([+-]?)(\d*)(?:\.(\d*))?$/.exec(text.trim());
  if (!parsed) return null;
  const [, sign, whole, fraction = ''] = parsed;
  if (!whole && !fraction) return null;
  const places = fraction.replace(/0+$/, '');
  return st('decimal', BigInt(sign + (whole + places || '0')), BigInt(places.length));
}

export function decimalText(term) {
  if (!(term instanceof Struct) || term.name !== 'decimal' || term.args.length !== 2) return null;
  const [coefficient, scale] = term.args;
  if (typeof coefficient !== 'bigint' || typeof scale !== 'bigint' || scale < 0n) return null;
  const negative = coefficient < 0n, sign = negative ? '-' : '';
  const digits = String(negative ? -coefficient : coefficient);
  if (scale === 0n) return `${sign}${digits}.0`;
  if (scale > 20_000_000n) throw new EyemindError('arithmetic resource: decimal scale is too large to write');
  const width = Number(scale), padded = digits.padStart(width + 1, '0');
  return `${sign}${padded.slice(0, -width)}.${padded.slice(-width)}`;
}

// Scenario expectations may round a displayed number to fewer places.
export function matchesDecimal(expected, actual, places) {
  const parsed = decimalTerm(actual);
  if (parsed === null) return Number(actual).toFixed(places) === expected;
  const [coefficient, scale] = parsed.args, target = BigInt(places);
  if (scale <= target) {
    return decimalText(st('decimal', coefficient * 10n ** (target - scale), target)) === expected;
  }
  const magnitude = coefficient < 0n ? -coefficient : coefficient;
  const unit = 10n ** (scale - target), rounded = (2n * magnitude + unit) / (2n * unit);
  const digits = decimalText(st('decimal', rounded, target));
  return (coefficient < 0n ? '-' + digits : digits) === expected;
}

// Keep native LS arithmetic in programs that never state a decimal or a
// rounding mode. Transform goals only, leaving quoted sentences intact.
export function usesDecimals(term) {
  return term instanceof Struct && ((term.name === 'decimal' && term.args.length === 2) ||
    (term.name === 'round' && term.args.length === 3) || term.args.some(usesDecimals));
}

const comparisons = new Set(['eq', 'ne', 'lt', 'le', 'gt', 'ge']);

export function decimalGoal(goal) {
  if (!(goal instanceof Struct)) return goal;
  const { name, args } = goal;
  if (name === 'is' && args.length === 2) return st('le:is', ...args);
  if (comparisons.has(name) && args.length === 2) return st('le:numeric_compare', name, ...args);
  if ((name === 'and' || name === 'or') && args.length === 2) return st(name, ...args.map(decimalGoal));
  if ((name === 'not' || name === 'once') && args.length === 1) return st(name, decimalGoal(args[0]));
  if ((name === 'findall' || name === 'findall_sorted') && args.length === 3) return st(name, args[0], decimalGoal(args[1]), args[2]);
  return goal;
}

// A clause body with exact decimal arithmetic. Native arithmetic waits on
// its own for inputs a later goal binds (LS-SPEC Section 8.1); the decimal
// rules would raise an error instead, so arithmetic whose inputs no goal
// before it binds becomes when_ground([Inputs], Goal), which waits for them.
// Every other goal counts as binding its variables, and a backward rule's
// head as bound by its caller.
export function decimalBody(body, given = []) {
  const bound = new Set(given);
  return body.map((goal) => {
    const exact = decimalGoal(goal);
    const inputs = goal instanceof Struct && goal.args.length === 2 && (goal.name === 'is' || comparisons.has(goal.name))
      ? [...variables(goal.name === 'is' ? goal.args[1] : goal).values()] : [];
    if (inputs.some((variable) => !bound.has(variable.name))) return st('when_ground', listFromItems([listFromItems(inputs)]), exact);
    for (const name of variables(goal).keys()) bound.add(name);
    return exact;
  });
}

export function leDecimalRules() {
  const arithmetic = `
implied_by(struct('le:is', V, E), struct('le:eval', E, V))
implied_by(struct('le:eval', E, V), [is_var(E), is(V, E)])
implied_by(struct('le:eval', E, V), [is_nonvar(E), not(is_compound(E)), is(V, E)])
implied_by(struct('le:eval', decimal(C, S), decimal(C, S)), 'true')
implied_by(struct('le:eval', round(E, D, M), V), [struct('le:eval', E, X), struct('le:eval', D, N), struct('le:round_value', X, N, M, V)])
implied_by(struct('le:eval', E, V), [is_compound(E), not(functor(E, 'decimal', 2)), not(functor(E, 'round', 3)), univ(E, [Op, ...Es]), struct('le:eval_args', Es, Rs), struct('le:numeric_kind', Rs, K), struct('le:apply', K, Op, Rs, V)])
fact(struct('le:eval_args', [], []))
implied_by(struct('le:eval_args', [E, ...Es], [V, ...Vs]), [struct('le:eval', E, V), struct('le:eval_args', Es, Vs)])
implied_by(struct('le:has_decimal', [decimal(_, _), ..._]), 'true')
implied_by(struct('le:has_decimal', [_, ...T]), struct('le:has_decimal', T))
implied_by(struct('le:has_float', [F, ..._]), is_float(F))
implied_by(struct('le:has_float', [_, ...T]), struct('le:has_float', T))
implied_by(struct('le:numeric_kind', Vs, 'decimal'), [once(struct('le:has_decimal', Vs)), not(struct('le:has_float', Vs))])
implied_by(struct('le:numeric_kind', Vs, 'float'), [once(struct('le:has_decimal', Vs)), once(struct('le:has_float', Vs))])
implied_by(struct('le:numeric_kind', Vs, 'ls'), not(struct('le:has_decimal', Vs)))
implied_by(struct('le:apply', 'ls', Op, Args, R), [univ(E, [Op, ...Args]), is(R, E)])
implied_by(struct('le:apply', 'float', Op, Args, R), [struct('le:convert_floats', Args, Fs), struct('le:apply', 'ls', Op, Fs, R)])
fact(struct('le:convert_floats', [], []))
implied_by(struct('le:convert_floats', [decimal(C, S), ...T], [F, ...R]), [srl_float_value(decimal(C, S), F), struct('le:convert_floats', T, R)])
implied_by(struct('le:convert_floats', [N, ...T], [N, ...R]), [is_number(N), struct('le:convert_floats', T, R)])

fact(struct('le:decimal_operation', 'add'), struct('le:decimal_operation', 'sub'), struct('le:decimal_operation', 'mul'), struct('le:decimal_operation', 'div'))
fact(struct('le:decimal_unary', 'neg'), struct('le:decimal_unary', 'abs'), struct('le:decimal_unary', 'floor'), struct('le:decimal_unary', 'ceil'), struct('le:decimal_unary', 'trunc'))
fact(struct('le:decimal_special', 'round'), struct('le:decimal_special', 'pos'), struct('le:decimal_special', 'int'), struct('le:decimal_special', 'min'), struct('le:decimal_special', 'max'), struct('le:decimal_special', 'mod'), struct('le:decimal_special', 'floordiv'), struct('le:decimal_special', 'pow'))
implied_by(struct('le:apply', 'decimal', Op, [A, B], R), [struct('le:decimal_operation', Op), srl_decimal_value(A, X), srl_decimal_value(B, Y), struct('le:nonzero_divisor', Op, Y), srl_calculate(Op, X, Y, V), srl_decimal_normal(V, R)])
implied_by(struct('le:nonzero_divisor', 'div', decimal(C, _)), [eq(C, 0), raise_error('arithmetic: division by zero in div')])
implied_by(struct('le:nonzero_divisor', 'div', decimal(C, _)), ne(C, 0))
implied_by(struct('le:nonzero_divisor', Op, _), not(identical(Op, 'div')))
implied_by(struct('le:apply', 'decimal', Op, [D], R), [struct('le:decimal_unary', Op), srl_unary(Op, D, V), struct('le:normalize_number', V, R)])
implied_by(struct('le:normalize_number', D, R), srl_decimal_normal(D, R))
implied_by(struct('le:normalize_number', N, N), is_number(N))
implied_by(struct('le:apply', 'decimal', 'pos', [D], D), 'true')
implied_by(struct('le:apply', 'decimal', 'int', [D], R), srl_unary('trunc', D, R))
implied_by(struct('le:apply', 'decimal', 'round', [D], R), struct('le:round_value', D, 0, 'half_up', R))
implied_by(struct('le:apply', 'decimal', 'round', [D, N], R), struct('le:round_value', D, N, 'half_up', R))
implied_by(struct('le:apply', 'decimal', 'mod', [A, B], R), [struct('le:aligned', A, B, X, Y, S), is(C, mod(X, Y)), srl_decimal_normal(decimal(C, S), R)])
implied_by(struct('le:apply', 'decimal', 'floordiv', [A, B], R), [struct('le:aligned', A, B, X, Y, _), is(R, floordiv(X, Y))])
implied_by(struct('le:apply', 'decimal', 'pow', [A, B], R), [srl_decimal_value(B, decimal(N, S)), struct('le:power', A, N, S, R)])
implied_by(struct('le:power', A, N, 0, R), [ge(N, 0), srl_decimal_value(A, decimal(C, S)), is(P, pow(C, N)), is(T, mul(S, N)), srl_decimal_normal(decimal(P, T), R)])
implied_by(struct('le:power', A, N, 0, R), [lt(N, 0), is(E, neg(N)), struct('le:power', A, E, 0, D), struct('le:apply', 'decimal', 'div', [1, D], R)])
implied_by(struct('le:power', A, N, S, R), [gt(S, 0), struct('le:apply', 'float', 'pow', [A, decimal(N, S)], R)])
implied_by(struct('le:aligned', A, B, X, Y, S), [srl_decimal_value(A, DA), srl_decimal_value(B, DB), srl_decimal_align(DA, DB, X, Y, S)])
implied_by(struct('le:apply', 'decimal', 'min', Vs, R), struct('le:extreme', Vs, '>', R))
implied_by(struct('le:apply', 'decimal', 'max', Vs, R), struct('le:extreme', Vs, '<', R))
implied_by(struct('le:extreme', [V], _, V), 'true')
implied_by(struct('le:extreme', [V, W, ...T], Replace, R), [struct('le:extreme', [W, ...T], Replace, D), struct('le:compare_numbers', V, D, O), struct('le:choose_extreme', O, Replace, V, D, R)])
implied_by(struct('le:choose_extreme', O, O, _, D, D), 'true')
implied_by(struct('le:choose_extreme', O, Replace, V, _, V), not(identical(O, Replace)))
implied_by(struct('le:apply', 'decimal', Op, Args, R), [not(struct('le:decimal_operation', Op)), not(struct('le:decimal_unary', Op)), not(struct('le:decimal_special', Op)), struct('le:apply', 'float', Op, Args, R)])

implied_by(struct('le:numeric_compare', Op, A, B), [struct('le:eval', A, X), struct('le:eval', B, Y), struct('le:compare_numbers', X, Y, O), struct('le:accepted_order', Op, O)])
implied_by(struct('le:compare_numbers', X, Y, O), [struct('le:numeric_kind', [X, Y], K), struct('le:compare_as', K, X, Y, O)])
implied_by(struct('le:compare_as', 'ls', X, Y, O), srl_compare(X, Y, O))
implied_by(struct('le:compare_as', 'float', X, Y, O), [struct('le:convert_floats', [X, Y], [A, B]), srl_compare(A, B, O)])
implied_by(struct('le:compare_as', 'decimal', X, Y, O), [srl_decimal_value(X, A), srl_decimal_value(Y, B), srl_value_compare(A, B, O)])
fact(struct('le:accepted_order', 'eq', '='), struct('le:accepted_order', 'ne', '<'), struct('le:accepted_order', 'ne', '>'))
fact(struct('le:accepted_order', 'lt', '<'), struct('le:accepted_order', 'le', '<'), struct('le:accepted_order', 'le', '='))
fact(struct('le:accepted_order', 'gt', '>'), struct('le:accepted_order', 'ge', '>'), struct('le:accepted_order', 'ge', '='))

implied_by(struct('le:round_value', X, N, M, R), [is_number(X), is(R, round(X, N, M))])
implied_by(struct('le:round_value', decimal(C, S), N, M, R), [once(or(is_int(N), raise_error('round needs an integer number of digits'))), is(K, sub(S, N)), struct('le:round_coefficient', C, K, M, Q), struct('le:round_result', Q, S, N, R)])
implied_by(struct('le:round_coefficient', C, K, _, C), le(K, 0))
implied_by(struct('le:round_coefficient', C, K, M, Q), [gt(K, 0), is(D, pow(10, K)), is(A, abs(C)), is(H, floordiv(A, D)), is(R, mod(A, D)), struct('le:round_magnitude', M, H, R, D, V), srl_decimal_quotient_sign(C, 1, V, Q)])
implied_by(struct('le:round_magnitude', 'half_even', H, R, D, Q), srl_decimal_round(H, R, D, Q))
implied_by(struct('le:round_magnitude', 'half_up', H, R, D, Q), is(Q, add(H, floordiv(mul(R, 2), D))))
implied_by(struct('le:round_magnitude', 'up', H, R, D, Q), is(Q, add(H, floordiv(add(R, sub(D, 1)), D))))
implied_by(struct('le:round_magnitude', 'down', H, _, _, H), 'true')
implied_by(struct('le:round_result', Q, _, N, R), [le(N, 0), is(R, mul(Q, pow(10, neg(N))))])
implied_by(struct('le:round_result', Q, S, N, R), [gt(N, 0), is(T, min(S, N)), srl_decimal_normal(decimal(Q, T), R)])
`.trim();
  // SRL helper names are ordinary identifiers in the shared rule strings.
  // Qualify their calls so LE and LN templates cannot shadow them.
  return (libraryText(new Set(['srl_decimal'])) + '\n' + arithmetic).split('\n').map((line) =>
    line.startsWith('//') ? line : line.replace(/\b(srl_\w+)\(/g, "struct('le:$1', ")).join('\n');
}
