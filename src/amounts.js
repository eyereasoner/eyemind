// Unknown amounts in cases. A comparison of sums is an atom that a case
// decides: $sum(K, terms(of(C1, Q1), ...)) says that K + C1 * Q1 + ... >= 0,
// with integers K and Ci and amounts Qi, and its denial that the sum is
// negative. A case is possible only when amounts exist for its comparisons.
//
// Fourier's elimination decides that. Adding a lower and an upper bound of an
// amount, each multiplied by a positive number, removes the amount, and the
// remaining sums have a solution exactly when the original ones have. In the
// end only numbers are left. The rules are ordinary Logic Script, so the
// proof checker replays the additions and knows nothing of amounts.
import { Struct } from './terms.js';

export const isSum = (term) => term instanceof Struct && term.name === '$sum' && term.args.length === 2;

// The goals that visit each argument of a compound term. Counting positions
// keeps the steps small, where walking a list would repeat its tails.
let serial = 0;
export const each = (term, index, value) => {
  const arity = `Arity${++serial}`;
  return `functor(${term}, _, ${arity}), struct('amounts:upto', ${arity}, ${index}), arg(${index}, ${term}, ${value})`;
};
// A sorted collection keeps repeats, so keep the items unlike the one before.
export const distinct = (list, result) => {
  const [all, i, h, item, before] = ['All', 'I', 'H', 'Item', 'Before'].map((name) => `${name}${++serial}`);
  return `univ(${all}, ['all', ...${list}]), findall(${item}, [${each(all, i, item)}, once(or(eq(${i}, 1), [is(${h}, sub(${i}, 1)), arg(${h}, ${all}, ${before}), not_identical(${item}, ${before})]))], ${result})`;
};
const sum = (constant, terms) => `struct('$sum', ${constant}, ${terms})`;
const product = (coefficient, amount) => `struct('of', ${coefficient}, ${amount})`;

// One comparison of a rule, from its products with integers and decimals to
// integers on the least common scale, with equal amounts added together. The
// constant is the product with '1'.
export const SUM_RULES = `
implied_by(struct('amounts:upto', N, I), [gt(N, 1), is(M, sub(N, 1)), struct('amounts:upto', M, I)])
implied_by(struct('amounts:upto', N, N), gt(N, 0))
fact(struct('amounts:total', [], 0), struct('amounts:total', [N], N))
implied_by(struct('amounts:total', [N, M, ...Ns], T), [is(S, add(N, M)), struct('amounts:total', [S, ...Ns], T)])
implied_by(struct('amounts:scaled', C, D, S), once(or(or([is_int(C), unify([D, S], [C, 0])], unify(C, decimal(D, S))), raise_error('arithmetic: a calculation with an unknown amount needs integers or decimals'))))
implied_by(struct('amounts:atom', Raw, ${sum('K', 'Terms')}), [findall_sorted(M, [${each('Raw', 'I', product('C', '_'))}, struct('amounts:scaled', C, _, S), is(M, neg(S))], [Least, ..._]), findall_sorted(Q, [${each('Raw', 'I', product('_', 'Q'))}], Qs0), ${distinct('Qs0', 'Qs')}, univ(Names, ['names', ...Qs]), findall(${product('T', 'Q')}, [${each('Names', 'I', 'Q')}, findall(N, [${each('Raw', 'J', product('C', 'Q'))}, struct('amounts:scaled', C, D, S), is(N, mul(D, pow(10, sub(neg(Least), S))))], Ns), struct('amounts:total', Ns, T), once(or(identical(Q, '1'), ne(T, 0)))], [${product('K', '_')}, ...Items]), univ(Terms, ['terms', ...Items])])
`.trim();

// Goals over literals: the opposite of one, and that a compound term has none
// identical to it.
export const against = (literal, result) => `once(or(unify(${literal}, never(${result})), [not_unify(${literal}, never(_)), unify(${result}, never(${literal}))]))`;
export const lacks = (term, literal) => {
  const [i, item] = [`I${++serial}`, `Item${serial}`];
  return `findall(1, [${each(term, i, item)}, identical(${item}, ${literal})], [])`;
};

// The splitting of cases.js for clauses and comparisons together. A set of
// clauses is set(c(L, ...), ...). Clauses of one literal are settled all at
// once, since the bounds of amounts are many such clauses, and the case is a
// list of the lists settled. A row is row(K, S, C1, ..., Cn) for
// K + C1 * Q1 + ... >= 0, or > 0 when S > 0: adding multiples of rows adds S too.
export const AMOUNT_HELPERS = `
implies([struct('cases:clause', ${sum('K', 'T')}, C), ${each('T', 'I', product('_', 'Q'))}], struct('cases:clause', Q, C))
implies([struct('cases:clause', never(${sum('K', 'T')}), C), ${each('T', 'I', product('_', 'Q'))}], struct('cases:clause', Q, C))
implies([struct('cases:possible', ${sum('K', 'T')}), ${each('T', 'I', product('_', 'Q'))}], struct('cases:bounds', Q, ${sum('K', 'T')}))
contradiction([struct('cases:possible', ${sum('K', 'T')}), findall(B, [${each('T', 'I', product('_', 'Q'))}, struct('cases:bounds', Q, B), compare('<', B, ${sum('K', 'T')})], []), struct('cases:connected', ${sum('K', 'T')}, Cs), struct('cases:solve', Cs, 'none')])
implied_by(certain(A), [struct('cases:possible', A), struct('cases:connected', A, Cs), struct('cases:solve', [[never(A)], ...Cs], 'none')])
implied_by(certain(never(A)), [struct('cases:possible', A), struct('cases:connected', A, Cs), struct('cases:solve', [[A], ...Cs], 'none')])
implied_by(open_case(A, Case), [struct('cases:possible', A), struct('cases:connected', A, Cs), struct('cases:solve', [[never(A)], ...Cs], struct('cases:open', Ps)), struct('cases:shown', Ps, Case)])
implied_by(open_case(never(A), Case), [struct('cases:possible', A), struct('cases:connected', A, Cs), struct('cases:solve', [[A], ...Cs], struct('cases:open', Ps)), struct('cases:shown', Ps, Case)])
implied_by(struct('cases:shown', Ps, Case), [univ(All, ['all', ...Ps]), findall_sorted(L, [${each('All', 'I', 'P')}, univ(Part, ['part', ...P]), ${each('Part', 'J', 'L')}, not_unify(L, ${sum('_', '_')}), not_unify(L, never(${sum('_', '_')}))], Case)])

implied_by(struct('cases:connected', A, Cs), [findall_sorted(C, or(struct('cases:clause', A, C), struct('cases:clause', never(A), C)), Cs0), ${distinct('Cs0', 'Start')}, struct('cases:grow', Start, Cs)])
implied_by(struct('cases:grow', Cs, Ds), [univ(All, ['all', ...Cs]), findall_sorted(A, [${each('All', 'I', 'C')}, univ(Parts, ['c', ...C]), ${each('Parts', 'J', 'L')}, once(or(unify(L, never(B)), unify(L, B))), or(unify(A, B), [unify(B, ${sum('_', 'T')}), ${each('T', 'H', product('_', 'A'))}])], As0), ${distinct('As0', 'As')}, univ(Atoms, ['atoms', ...As]), findall_sorted(C, [${each('Atoms', 'I', 'A')}, or(struct('cases:clause', A, C), struct('cases:clause', never(A), C))], Next0), ${distinct('Next0', 'Next')}, once(or([identical(Next, Cs), unify(Ds, Cs)], struct('cases:grow', Next, Ds)))])

implied_by(struct('cases:solve', Cs, R), [univ(All, ['all', ...Cs]), findall(D, [${each('All', 'I', 'C')}, univ(D, ['c', ...C])], Ds), univ(Set, ['set', ...Ds]), struct('cases:search', Set, [], R)])
implied_by(struct('cases:search', Set, Sums, R), [findall_sorted(L, [${each('Set', 'I', 'C')}, functor(C, _, 1), arg(1, C, L)], Us0), ${distinct('Us0', 'Us')}, struct('cases:step', Us, Set, Sums, R)])
implied_by(struct('cases:step', [], 'set', Sums, R), struct('cases:amounts', Sums, R))
implied_by(struct('cases:step', [], Set, Sums, R), [functor(Set, _, N), gt(N, 0), ${lacks('Set', "'c'")}, arg(1, Set, C), arg(1, C, L), struct('cases:fit', Sums, F), struct('cases:divide', F, L, Set, Sums, R)])
implied_by(struct('cases:step', Us, Set, _, 'none'), or([not_identical(Us, []), struct('cases:clash', Us)], once([${each('Set', 'I', 'C')}, identical(C, 'c')])))
implied_by(struct('cases:step', [U, ...Us], Set, Sums, R), [${lacks('Set', "'c'")}, not(struct('cases:clash', [U, ...Us])), struct('cases:branch', [U, ...Us], Set, Sums, R)])
implied_by(struct('cases:clash', Us), once([univ(All, ['all', ...Us]), ${each('All', 'I', 'never(A)')}, ${each('All', 'J', 'B')}, identical(A, B)]))
fact(struct('cases:divide', 'no', _, _, _, 'none'))
implied_by(struct('cases:divide', 'yes', L, Set, Sums, R), [struct('cases:branch', [L], Set, Sums, S), struct('cases:otherwise', S, L, Set, Sums, R)])
fact(struct('cases:otherwise', struct('cases:open', Ps), _, _, _, struct('cases:open', Ps)))
implied_by(struct('cases:otherwise', 'none', L, Set, Sums, R), [${against('L', 'M')}, struct('cases:branch', [M], Set, Sums, R)])
implied_by(struct('cases:branch', Us, Set, Sums, R), [struct('cases:settle', Us, Set, Rest), univ(All, ['all', ...Us]), univ(Old, ['old', ...Sums]), findall(L, or([${each('All', 'I', 'L')}, once(or(unify(L, ${sum('_', '_')}), unify(L, never(${sum('_', '_')}))))], [${each('Old', 'I', 'L')}]), More), struct('cases:search', Rest, More, S), once(or([unify(S, 'none'), unify(R, 'none')], [unify(S, struct('cases:open', Ps)), unify(R, struct('cases:open', [Us, ...Ps]))]))])
implied_by(struct('cases:settle', Us, Set, Rest), [univ(All, ['all', ...Us]), findall(D, [${each('Set', 'I', 'C')}, findall(1, [${each('C', 'J', 'L')}, ${each('All', 'H', 'U')}, identical(L, U)], []), findall(L, [${each('C', 'J', 'L')}, ${against('L', 'M')}, ${lacks('All', 'M')}], Ls), univ(D, ['c', ...Ls])], Ds), univ(Rest, ['set', ...Ds])])

fact(struct('cases:fit', [], 'yes'))
implied_by(struct('cases:fit', [L, ...Ls], F), [struct('cases:rows', [L, ...Ls], _, Rows), struct('cases:exist', Rows, F)])
fact(struct('cases:amounts', [], struct('cases:open', [])))
implied_by(struct('cases:amounts', [L, ...Ls], R), [struct('cases:rows', [L, ...Ls], Names, Rows), struct('cases:exist', Rows, F), struct('cases:found', F, Names, Rows, R)])
fact(struct('cases:found', 'no', _, _, 'none'))
implied_by(struct('cases:found', 'yes', Names, Rows, struct('cases:open', [Values])), [struct('cases:point', Rows, [D, ...Ns]), univ(Point, ['point', ...Ns]), findall(struct('$equals', Q, struct('quotient', N, E)), [${each('Names', 'I', 'Q')}, arg(I, Point, M), is(G, gcd(M, D)), is(N, floordiv(M, G)), is(E, floordiv(D, G))], Values)])
implied_by(struct('cases:sign', ${sum('K', 'T')}, K, T, 1, 0), 'true')
implied_by(struct('cases:sign', never(${sum('K', 'T')}), K, T, -1, 1), 'true')
implied_by(struct('cases:rows', Ls, Names, Rows), [univ(All, ['all', ...Ls]), findall_sorted(Q, [${each('All', 'I', 'L')}, struct('cases:sign', L, _, T, _, _), ${each('T', 'J', product('_', 'Q'))}], Qs0), ${distinct('Qs0', 'Qs')}, univ(Names, ['names', ...Qs]), findall_sorted(Row, [${each('All', 'I', 'L')}, struct('cases:sign', L, K, T, P, S), findall(N, [${each('Names', 'J', 'Q')}, findall(C, [${each('T', 'H', product('C', 'Q'))}], Found), once(or(unify(Found, [C]), unify(C, 0))), is(N, mul(P, C))], Ns), is(M, mul(P, K)), univ(Row, ['row', M, S, ...Ns])], Rs0), ${distinct('Rs0', 'Rs')}, univ(Rows, ['rows', ...Rs])])

implied_by(struct('cases:exist', Rows, F), [struct('cases:table', Rows, End), once(or([unify(End, 'none'), unify(F, 'no')], unify(F, 'yes')))])
implied_by(struct('cases:table', Rows, End), [arg(1, Rows, First), findall(N, [${each('First', 'I', '_')}, gt(I, 2), is(N, sub(I, 2))], Ns), univ(Cols, ['cols', ...Ns]), functor(Cols, _, W), findall(R, [${each('Rows', 'I', 'Row')}, univ(Row, [_, K, S, ...Cs]), is(B, add(W, I)), is(E, neg(S)), univ(R, ['r', B, K, E, ...Cs])], Rs), univ(Table, ['rows', ...Rs]), struct('cases:run', 1, Cols, Table, End)])
implied_by(struct('cases:run', D, Cols, Rows, End), [functor(Cols, _, W), findall_sorted([B, I], [${each('Rows', 'I', 'R')}, arg(1, R, B), gt(B, W), arg(2, R, K), arg(3, R, E), once(or(lt(K, 0), [eq(K, 0), lt(E, 0)]))], Bad), once(or([unify(Bad, []), unify(End, struct('table', D, Cols, Rows))], [unify(Bad, [[_, I], ..._]), arg(I, Rows, R), findall_sorted([V, J], [${each('Cols', 'J', 'V')}, is(H, add(J, 3)), arg(H, R, A), once(or(gt(A, 0), [le(V, W), lt(A, 0)]))], Free), or([unify(Free, []), unify(End, 'none')], [unify(Free, [[_, J], ..._]), struct('cases:pivot', I, J, D, Cols, Rows, D1, Cols1, Rows1), struct('cases:run', D1, Cols1, Rows1, End)])]))])
implied_by(struct('cases:pivot', I, J, D, Cols, Rows, D1, Cols1, Rows1), [arg(I, Rows, R), is(H, add(J, 3)), arg(H, R, P), arg(1, R, B), arg(J, Cols, V), is(D1, abs(P)), is(G, floordiv(P, D1)), findall(X, [${each('Cols', 'L', 'Y')}, once(or([eq(L, J), unify(X, B)], unify(X, Y)))], Xs), univ(Cols1, ['cols', ...Xs]), findall(Q, [${each('Rows', 'L', 'T')}, arg(H, T, M), findall(X, [${each('T', 'C', 'Y')}, once(or(or([eq(L, I), once(or(or([eq(C, 1), unify(X, V)], [eq(C, H), is(X, mul(G, D))]), is(X, neg(mul(G, Y)))))], [eq(C, 1), unify(X, Y)]), or([eq(C, H), is(X, mul(G, M))], [arg(C, R, Z), is(X, mul(G, floordiv(sub(mul(Y, P), mul(M, Z)), D)))])))], Qs), univ(Q, ['r', ...Qs])], Ts), univ(Rows1, ['rows', ...Ts])])
implied_by(struct('cases:point', Rows, [N, ...Xs]), [struct('cases:table', Rows, struct('table', D, Cols, Table)), functor(Cols, _, W), findall([K, F], [${each('Table', 'I', 'R')}, arg(1, R, B), gt(B, W), arg(2, R, K), arg(3, R, E), lt(E, 0), is(F, neg(E))], Limits), struct('cases:least', [[1, 1], ...Limits], [A, C]), is(N, mul(D, C)), findall(X, [struct('amounts:upto', W, V), findall(Y, [${each('Table', 'I', 'R')}, arg(1, R, V), arg(2, R, K), arg(3, R, E), is(Y, add(mul(K, C), mul(E, A)))], Ys), once(or(unify(Ys, [X]), unify(X, 0)))], Xs)])
fact(struct('cases:least', [B], B))
implied_by(struct('cases:least', [[N, D], [M, E], ...Bs], B), [once(or([le(mul(N, E), mul(M, D)), unify(K, [N, D])], unify(K, [M, E]))), struct('cases:least', [K, ...Bs], B)])
`;
