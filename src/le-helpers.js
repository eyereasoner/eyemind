// The helper relations of Logical English as LS text: aggregates, division,
// lists, dates, abduction and graphs. le.js states those a document uses.

// The helper relations of aggregates, divisions, lists and dates. Their names
// contain ':', which no template name can, so they never meet a user's relation.
export const HELPERS = {
  'le:sum': `implied_by(struct('le:sum', [], 0), 'true')
implied_by(struct('le:sum', [H, ...T], S), [struct('le:sum', T, S0), is(S, add(S0, H))])`,
  'le:count': `implied_by(struct('le:count', [], 0), 'true')
implied_by(struct('le:count', [H, ...T], N), [struct('le:count', T, M), is(N, add(M, 1))])`,
  'le:min': `implied_by(struct('le:min', [X], X), 'true')
implied_by(struct('le:min', [X, Y, ...T], M), [struct('le:min', [Y, ...T], M0), is(M, min(X, M0))])`,
  'le:max': `implied_by(struct('le:max', [X], X), 'true')
implied_by(struct('le:max', [X, Y, ...T], M), [struct('le:max', [Y, ...T], M0), is(M, max(X, M0))])`,
  'le:average': `implied_by(struct('le:average', [X, ...T], A), [struct('le:sum', [X, ...T], S), struct('le:count', [X, ...T], N), struct('le:divide', S, N, A)])`,
  // Prolog's division: exact for integers that divide, a float otherwise.
  'le:divide': `implied_by(struct('le:divide', A, B, Q), [is(X, A), is(Y, B), struct('le:quotient', X, Y, Q)])
implied_by(struct('le:quotient', X, Y, Q), [is_int(X), is_int(Y), eq(mod(X, Y), 0), is(Q, floordiv(X, Y))])
implied_by(struct('le:quotient', X, Y, Q), [not([is_int(X), is_int(Y), eq(mod(X, Y), 0)]), is(Q, div(X, Y))])`,
  'le:reverse': `implied_by(struct('le:reverse', L, R), struct('le:reverse', L, [], R))
implied_by(struct('le:reverse', [], R, R), 'true')
implied_by(struct('le:reverse', [H, ...T], A, R), struct('le:reverse', T, [H, ...A], R))`,
  'le:append': `implied_by(struct('le:append', [], L, L), 'true')
implied_by(struct('le:append', [H, ...T], L, [H, ...R]), struct('le:append', T, L, R))`,
  // The assumptions that the facts and rules do not settle: a proved
  // sentence is not assumed, and a proved sentence cannot be assumed false.
  'le:unknowns': `implied_by(struct('le:unknowns', [], []), 'true')
implied_by(struct('le:unknowns', [G, ...T], R), [is_ground(G), findall('x', unify(G, struct('le:not', _)), []), once(struct('le:holds', G)), struct('le:unknowns', T, R)])
implied_by(struct('le:unknowns', [G, ...T], [G, ...R]), [is_ground(G), findall('x', unify(G, struct('le:not', _)), []), not(struct('le:holds', G)), struct('le:unknowns', T, R)])
implied_by(struct('le:unknowns', [struct('le:not', S), ...T], [struct('le:not', S), ...R]), [is_ground(S), not(struct('le:holds', S)), struct('le:unknowns', T, R)])
implied_by(struct('le:unknowns', [G, ...T], [G, ...R]), [findall('x', is_ground(G), []), struct('le:unknowns', T, R)])`,
  'le:coherent': `implied_by(struct('le:coherent', U), findall('x', [struct('le:member', struct('le:not', S), U), struct('le:member', S, U)], []))`,
  // For each way, in order, a negation assumes one assumption of the way
  // false, unless the way contradicts what is assumed already.
  'le:negate': `implied_by(struct('le:negate', [], A, []), 'true')
implied_by(struct('le:negate', [W, ...Ws], A, N), [findall('x', struct('le:conflicts', W, A), [X, ..._]), struct('le:negate', Ws, A, N)])
implied_by(struct('le:negate', [W, ...Ws], A, [M, ...N]), [findall('x', struct('le:conflicts', W, A), []), struct('le:member', L, W), struct('le:complement', L, M), struct('le:negate', Ws, [M, ...A], N)])
implied_by(struct('le:conflicts', W, A), [struct('le:member', L, W), struct('le:complement', L, M), struct('le:member', M, A)])
implied_by(struct('le:complement', struct('le:not', S), S), 'true')
implied_by(struct('le:complement', S, struct('le:not', S)), findall('x', unify(S, struct('le:not', _)), []))`,
  'le:choose': `implied_by(struct('le:choose', 0, _, []), 'true')
implied_by(struct('le:choose', K, [X, ...Xs], [X, ...Ys]), [gt(K, 0), is(K1, sub(K, 1)), struct('le:choose', K1, Xs, Ys)])
implied_by(struct('le:choose', K, [_, ...Xs], Ys), [gt(K, 0), struct('le:choose', K, Xs, Ys)])`,
  'le:no_empty': `implied_by(struct('le:no_empty', []), 'true')
implied_by(struct('le:no_empty', [[X, ..._], ...T]), struct('le:no_empty', T))`,
  'le:union': `implied_by(struct('le:union', [], []), 'true')
implied_by(struct('le:union', [W, ...Ws], U), [struct('le:union', Ws, U0), struct('le:append', W, U0, U)])`,
  'le:pairs': `implied_by(struct('le:pairs', [], [], []), 'true')
implied_by(struct('le:pairs', [struct('le:pair', T, W), ...Ps], [T, ...Ts], [W, ...Ws]), struct('le:pairs', Ps, Ts, Ws))`,
  // A violated constraint that one more assumption repairs is repaired.
  'le:consistent': `implied_by(struct('le:consistent', S, U, U), findall('x', struct('le:violation', S, U, _), []))
implied_by(struct('le:consistent', S, U, V), [once(struct('le:violation', S, U, F)), not_unify(F, 'none'), struct('le:consistent', S, [F, ...U], V)])`,
  'le:member': `implied_by(struct('le:member', X, [X, ..._]), 'true')
implied_by(struct('le:member', X, [_, ...T]), struct('le:member', X, T))`,
  member: `implied_by(member(X, L), struct('le:member', X, L))`,
  'le:graph_contains': `implied_by(struct('le:graph_contains', graph(T), S, P, O), [is_nonvar(T), struct('le:member', rdf(X, P, Y), T), struct('le:graph_value', X, S), struct('le:graph_value', Y, O)])
implied_by(struct('le:graph_contains', G, S, P, O), [is_nonvar(G), struct('le:payload_triple', G, X, P, Y), struct('le:graph_value', X, S), struct('le:graph_value', Y, O)])
implied_by(struct('le:graph_value', T, V), struct('le:graph_literal', T, V))
implied_by(struct('le:graph_value', T, T), not(struct('le:graph_literal', T, _)))`,
  // Days since 1970-01-01 in the proleptic Gregorian calendar, and back.
  'le:days_after': `implied_by(struct('le:days_after', A, N, B), [is_nonvar(B), is_nonvar(N), struct('le:day_number', B, K), is(J, add(K, N)), struct('le:date_of', J, A)])
implied_by(struct('le:days_after', A, N, B), [is_nonvar(A), is_nonvar(B), is_var(N), struct('le:day_number', A, J), struct('le:day_number', B, K), is(N, sub(J, K))])
implied_by(struct('le:days_after', A, N, B), [is_nonvar(A), is_nonvar(N), is_var(B), struct('le:day_number', A, J), is(K, sub(J, N)), struct('le:date_of', K, B)])
implied_by(struct('le:day_number', date(Y, M, D), N), [
  is(Y1, sub(Y, floordiv(sub(14, M), 12))), is(Era, floordiv(Y1, 400)), is(Yoe, sub(Y1, mul(Era, 400))),
  is(Doy, add(sub(floordiv(add(mul(153, mod(add(M, 9), 12)), 2), 5), 1), D)),
  is(Doe, add(sub(add(mul(Yoe, 365), floordiv(Yoe, 4)), floordiv(Yoe, 100)), Doy)),
  is(N, sub(add(mul(Era, 146097), Doe), 719468))])
implied_by(struct('le:date_of', N, date(Y, M, D)), [
  is(Z, add(N, 719468)), is(Era, floordiv(Z, 146097)), is(Doe, sub(Z, mul(Era, 146097))),
  is(Yoe, floordiv(sub(add(sub(Doe, floordiv(Doe, 1460)), floordiv(Doe, 36524)), floordiv(Doe, 146096)), 365)),
  is(Doy, sub(Doe, sub(add(mul(365, Yoe), floordiv(Yoe, 4)), floordiv(Yoe, 100)))),
  is(Mp, floordiv(add(mul(5, Doy), 2), 153)), is(D, add(sub(Doy, floordiv(add(mul(153, Mp), 2), 5)), 1)),
  is(M, sub(add(Mp, 3), mul(12, floordiv(Mp, 10)))), is(Y, add(add(Yoe, mul(Era, 400)), floordiv(sub(14, M), 12)))])`,
};
// The helpers each helper calls.
export const NEEDS = { 'le:average': ['le:sum', 'le:count', 'le:divide'], 'le:graph_contains': ['le:member'] };
