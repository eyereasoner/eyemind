// N3 built-ins as Logic Script backward rules.
//
// Each built-in predicate of a rule body becomes a goal n3_<ns>_<name>(S, O)
// whose definition is written here in Logic Script, so the compiled program
// is self-contained and every built-in step is an ordinary, checkable
// derivation. A definition lists the helpers it needs; the compiler copies
// the definitions a program uses, and their helpers, into the program.

import { RDF, XSD } from './namespaces.js';

const LOG = 'http://www.w3.org/2000/10/swap/log#';
const MATH = 'http://www.w3.org/2000/10/swap/math#';
const STRING = 'http://www.w3.org/2000/10/swap/string#';
const LIST = 'http://www.w3.org/2000/10/swap/list#';
const INVALID_IRI = '[<>"{}|^`\\\\\\x00-\\x20]';

const NUMERIC_TYPES = ['integer', 'decimal', 'double', 'float', 'int', 'long', 'short', 'byte',
  'nonNegativeInteger', 'positiveInteger', 'nonPositiveInteger', 'negativeInteger',
  'unsignedLong', 'unsignedInt', 'unsignedShort', 'unsignedByte'];

// Helpers shared by the built-ins.
export const HELPERS = {
  n3_fuse: {
    text: `contradiction(n3_fuse(literal('false', datatype('${XSD}boolean'))))`,
  },
  n3_case: {
    text: `
// n3_case(Case, G): a case, the list of what holds in it, as a formula.
implied_by(n3_case(C, graph(G)), n3_case_triples(C, G))
fact(n3_case_triples([], []))
implied_by(n3_case_triples([never(rdf(S, P, O)), ...C], [rdf(graph([rdf(S, P, O)]), iri('${LOG}never'), literal('true', datatype('${XSD}boolean'))), ...G]), n3_case_triples(C, G))
implied_by(n3_case_triples([rdf(S, P, O), ...C], [rdf(S, P, O), ...G]), n3_case_triples(C, G))`,
  },
  n3_num: {
    text: `
// n3_num(T, N): N is the numeric value of the term T: an integer, a float, or
// an exact decimal as decimal(C, S), which means C / 10^S.
implied_by(n3_num(T, N), [is_int(T), unify(N, T)])
implied_by(n3_num(T, N), [is_compound(T), unify(T, literal(L, datatype(D))), n3_numeric_type(D, K), n3_numeric_value(K, L, N)])
implied_by(n3_numeric_value('integer', L, N), [atom_chars(L, Cs), number_chars(N, Cs), is_int(N)])
implied_by(n3_numeric_value('float', L, N), [atom_chars(L, Cs), number_chars(V, Cs), is(N, float(V))])
implied_by(n3_numeric_value('decimal', L, decimal(C, S)), [regex_find('^[+]?(-?(?=[.]?[0-9])[0-9]*)(?:[.]([0-9]*))?$', L, [_, W, F]), atom_concat(W, F, A), atom_chars(A, Cs), number_chars(C, Cs), atom_length(F, S)])
${NUMERIC_TYPES.map((t) => `fact(n3_numeric_type('${XSD}${t}', '${t === 'decimal' ? t : t === 'double' || t === 'float' ? 'float' : 'integer'}'))`).join('\n')}`,
  },
  n3_operands: {
    text: `
// n3_operands(X, Y, A, B, U): two numbers promoted to one type: floats A and
// B with U float, or else the coefficients of decimals of one scale U.
implied_by(n3_operands(X, Y, A, B, U), once(or([or(is_float(X), is_float(Y)), n3_to_float(X, A), n3_to_float(Y, B), unify(U, 'float')], [n3_parts(X, C, S), n3_parts(Y, D, T), is(U, max(S, T)), is(A, mul(C, pow(10, sub(U, S)))), is(B, mul(D, pow(10, sub(U, T))))])))
implied_by(n3_parts(X, X, 0), is_int(X))
implied_by(n3_parts(decimal(C, S), C, S), 'true')
implied_by(n3_to_float(X, F), [is_number(X), is(F, float(X))])
// The nearest float of a decimal, read from its text so it rounds once.
implied_by(n3_to_float(decimal(C, S), F), [number_chars(C, Cs), atom_chars(A, Cs), is(E, neg(S)), number_chars(E, Es), atom_chars(B, Es), atom_concat(A, 'e', P), atom_concat(P, B, T), atom_chars(T, Ts), number_chars(N, Ts), is(F, float(N))])
// n3_order(X, Y, O): the order of two numbers by value.
implied_by(n3_order(X, Y, O), [is_int(X), is_int(Y), compare(O, X, Y)])
implied_by(n3_order(X, Y, O), [not(and(is_int(X), is_int(Y))), n3_operands(X, Y, A, B, _), once(or(and(lt(A, B), unify(O, '<')), and(gt(A, B), unify(O, '>')), and(eq(A, B), unify(O, '='))))])`,
  },
  n3_calculate: {
    needs: ['n3_operands', 'n3_tquot'],
    text: `
// n3_calculate(Op, X, Y, V): a function of two numbers, exact for integers
// and decimals.
implied_by(n3_calculate(Op, X, Y, V), [n3_operands(X, Y, A, B, U), n3_compute(U, Op, A, B, V)])
${['add', 'sub', 'mul', 'div', 'min', 'max'].map((op) => `implied_by(n3_compute('float', '${op}', A, B, V), is(V, ${op}(A, B)))`).join('\n')}
implied_by(n3_compute('float', 'rem', A, B, V), is(V, fmod(A, B)))
${['add', 'sub', 'min', 'max'].map((op) => `implied_by(n3_compute(U, '${op}', A, B, decimal(N, U)), [is_int(U), is(N, ${op}(A, B))])`).join('\n')}
implied_by(n3_compute(U, 'mul', A, B, decimal(N, S)), [is_int(U), is(N, mul(A, B)), is(S, mul(U, 2))])
implied_by(n3_compute(U, 'rem', A, B, decimal(N, U)), [is_int(U), n3_tquot(A, B, Q), is(N, sub(A, mul(B, Q)))])
implied_by(n3_compute(U, 'div', A, B, V), [is_int(U), n3_divide(A, B, V)])
// A quotient that ends is exact. Any other has at least 34 significant
// digits, the last one rounded to the nearest with ties to even. A quotient
// that ends has at most 4 decimals for each digit of its divisor.
implied_by(n3_divide(A, B, decimal(N, S)), [is(P, abs(A)), is(Q, abs(B)), n3_digit_count(P, NP), n3_digit_count(Q, NQ), is(T, max(0, add(34, sub(NQ, NP)))), n3_quotient(P, Q, T, mul(4, NQ), M, S), once(or(and(lt(mul(A, B), 0), is(N, neg(M))), unify(N, M)))])
implied_by(n3_digit_count(N, D), [number_chars(N, Cs), atom_chars(A, Cs), atom_length(A, D)])
implied_by(n3_quotient(P, Q, T, E, M, S), once(or([is(Z, mul(P, pow(10, T))), eq(mod(Z, Q), 0), unify(S, T), is(M, floordiv(Z, Q))], [is(S, E), is(Z, mul(P, pow(10, S))), eq(mod(Z, Q), 0), is(M, floordiv(Z, Q))], [unify(S, T), is(Z, mul(P, pow(10, S))), is(H, floordiv(Z, Q)), is(R, sub(mul(mod(Z, Q), 2), Q)), once(or(and(lt(R, 0), unify(M, H)), and(gt(R, 0), is(M, add(H, 1))), is(M, add(H, mod(H, 2)))))])))`,
  },
  n3_nums: {
    needs: ['n3_num'],
    text: `
// n3_nums(L, Ns): the numeric values of a list of terms.
implied_by(n3_nums(L, Ns), [is_nonvar(L), n3_nums_(L, Ns)])
fact(n3_nums_([], []))
implied_by(n3_nums_([T, ...R], [N, ...Ns]), [n3_num(T, N), n3_nums_(R, Ns)])`,
  },
  n3_decimal: {
    text: `
// n3_decimal(V, C, S): the shortest decimal text of a float V as C / 10^S.
implied_by(n3_decimal(V, C, S), [number_chars(V, Cs), atom_chars(A, Cs), regex_find('^(-?[0-9]+)(?:[.]([0-9]+))?(?:e([+-]?[0-9]+))?$', A, [_, W, F, X]), atom_concat(W, F, B), atom_chars(B, Bs), number_chars(N, Bs), atom_length(F, L), n3_exponent(X, E), is(C, mul(N, pow(10, max(0, sub(E, L))))), is(S, max(0, sub(L, E)))])
fact(n3_exponent('', 0))
implied_by(n3_exponent(A, E), [not_identical(A, ''), regex_replace('^[+]', A, '', B), atom_chars(B, Cs), number_chars(E, Cs)])
// n3_decimal_term(C, S, T): the xsd:decimal C / 10^S, without needless zeros.
implied_by(n3_decimal_term(C, S, literal(L, datatype('${XSD}decimal'))), [is(P, pow(10, S)), is(W, floordiv(abs(C), P)), is(R, add(P, mod(abs(C), P))), number_chars(W, Ws), atom_chars(A, Ws), number_chars(R, Rs), atom_chars(B, Rs), regex_replace('^1([0-9]+?)0*$|^1$', B, '.$1', F), once(or(and(identical(F, '.'), unify(G, '.0')), unify(G, F))), once(or(and(lt(C, 0), unify(Sign, '-')), unify(Sign, ''))), atom_concat(Sign, A, I), atom_concat(I, G, L)])`,
  },
  n3_result: {
    needs: ['n3_num', 'n3_operands'],
    text: `
// n3_result(V, O): an unbound object becomes V, a bound one must equal it
// in value, so 2 and 2.0 agree.
implied_by(n3_result(V, O), [is_var(O), unify(O, V)])
implied_by(n3_result(V, O), [is_nonvar(O), n3_num(O, N), n3_order(V, N, '=')])`,
  },
  n3_num_result: {
    needs: ['n3_result', 'n3_member', 'n3_decimal'],
    text: `
// n3_num_result(L, V, O): V computed from the numbers L. A float is an
// xsd:double when one of them is, or else an xsd:float when one of them is,
// and otherwise a decimal.
implied_by(n3_num_result(L, V, O), [is_var(O), n3_num_type(L, V, D), n3_num_term(D, V, O)])
implied_by(n3_num_result(_, V, O), [is_nonvar(O), n3_result(V, O)])
implied_by(n3_num_type(L, V, D), once(or(and(is_int(V), unify(D, 'integer')), and(is_compound(V), unify(D, 'decimal')), and(n3_member(literal(_, datatype('${XSD}double')), L), unify(D, '${XSD}double')), and(n3_member(literal(_, datatype('${XSD}float')), L), unify(D, '${XSD}float')), unify(D, 'decimal'))))
fact(n3_num_term('integer', V, V))
implied_by(n3_num_term('decimal', decimal(C, S), O), n3_decimal_term(C, S, O))
implied_by(n3_num_term('decimal', V, O), [is_float(V), n3_decimal(V, C, S), n3_decimal_term(C, S, O)])
implied_by(n3_num_term(D, V, literal(A, datatype(D))), [is_float(V), not_identical(D, 'decimal'), n3_double_text(V, A)])
// The text a double is read with: 3 for 3.0, 1e+21, 1.5e-7.
implied_by(n3_double_text(V, A), [n3_whole(V, F), n3_double_text_(F, V, A)])
implied_by(n3_whole(V, F), once(or(and(lt(abs(V), float(1e21)), eq(V, floor(V)), unify(F, 'yes')), unify(F, 'no'))))
implied_by(n3_double_text_('yes', V, A), [is(I, int(V)), number_chars(I, Cs), atom_chars(A, Cs)])
implied_by(n3_double_text_('no', V, A), [number_chars(V, Cs), atom_chars(B, Cs), regex_replace('[.]0e', B, 'e', C), regex_replace('e([0-9])', C, 'e+$1', A)])`,
  },
  n3_real_result: {
    needs: ['n3_num_result', 'n3_num', 'n3_operands'],
    text: `
// n3_real_result(L, V, O): as n3_num_result, for a function such as a cosine.
// Its float V has about 16 correct digits, so a decimal that is known already
// need only agree with V to a relative 10^-15. Floats must be equal.
implied_by(n3_real_result(L, V, O), [is_var(O), n3_num_result(L, V, O)])
implied_by(n3_real_result(L, V, O), [is_nonvar(O), n3_num(O, N), once(or([is_float(V), not(is_float(N)), n3_num_type(L, V, 'decimal'), n3_to_float(N, F), le(abs(sub(V, F)), mul(abs(V), float(1e-15)))], n3_order(V, N, '=')))])`,
  },
  n3_list_result: {
    needs: ['n3_num', 'n3_operands'],
    text: `
// A bound list result compares numeric elements by value; an unbound
// element keeps the term the input supplied.
fact(n3_list_result([], []))
implied_by(n3_list_result([X, ...Xs], [Y, ...Ys]), [once(or(unify(X, Y), and(n3_num(X, A), n3_num(Y, B), n3_order(A, B, '=')))), n3_list_result(Xs, Ys)])`,
  },
  n3_str: {
    text: `
// n3_str(T, A): A is the text of the term T: a literal's lexical form, an
// IRI, or a number's canonical spelling.
implied_by(n3_str(T, A), [is_compound(T), unify(T, literal(A, K)), not_unify(K, datatype('${XSD}decimal'))])
implied_by(n3_str(T, A), [is_compound(T), unify(T, iri(A))])
implied_by(n3_str(T, A), [is_int(T), number_chars(T, Cs), atom_chars(A, Cs)])
// A decimal with an integral value is written as an integer, 29 rather than
// 29.0, as N3 reasoners write decimals in strings.
implied_by(n3_str(T, A), [is_compound(T), unify(T, literal(L, datatype('${XSD}decimal'))), regex_replace('[.]0+$', L, '', A)])`,
  },
  n3_strs: {
    needs: ['n3_str'],
    text: `
implied_by(n3_strs(L, As), [is_nonvar(L), n3_strs_(L, As)])
fact(n3_strs_([], []))
implied_by(n3_strs_([T, ...R], [A, ...As]), [n3_str(T, A), n3_strs_(R, As)])`,
  },
  n3_pattern: {
    text: `
implied_by(n3_regex_pattern(A, P), once(or(n3_pattern(A, P), unify(A, P))))`,
  },
  n3_str_result: {
    needs: ['n3_str'],
    text: `
// n3_str_result(A, O): an unbound object becomes the string A, a bound one
// must have the text A.
implied_by(n3_str_result(A, O), [is_var(O), unify(O, literal(A, datatype('${XSD}string')))])
implied_by(n3_str_result(A, O), [is_nonvar(O), n3_str(O, A)])`,
  },
  n3_lower: {
    text: `
// n3_lower(A, L), n3_upper(A, U): Unicode case conversion; comparing lower
// cases ignores case, as 'É' and 'é' are the same letter.
implied_by(n3_lower(A, L), atom_lower(A, L))
implied_by(n3_upper(A, U), atom_upper(A, U))`,
  },
  n3_contains: {
    text: `
// n3_contains(A, B): the text B occurs in the text A.
implied_by(n3_contains(A, B), once(atom_concat(_, R, A), atom_concat(B, _, R)))`,
  },
  n3_append: {
    text: `
fact(n3_append([], L, L))
implied_by(n3_append([H, ...T], L, [H, ...R]), n3_append(T, L, R))`,
  },
  n3_in_range: {
    text: `
implied_by(n3_in_range(I, L, F), once(or(and(ge(I, 0), lt(I, L), unify(F, 'yes')), unify(F, 'no'))))`,
  },
  n3_member: {
    text: `
implied_by(n3_member(X, [X, ..._]), 'true')
implied_by(n3_member(X, [_, ...T]), n3_member(X, T))`,
  },
  n3_length: {
    text: `
fact(n3_length([], 0))
implied_by(n3_length([_, ...T], N), [n3_length(T, M), is(N, add(M, 1))])`,
  },
  n3_formulas: {
    needs: ['n3_sort', 'n3_includes'],
    text: `
// n3_formulas(A, B, F): F is yes when A and B are both formulas, else no; call
// it with F unbound, as a bound F would let the second branch answer for it.
// n3_same_formula(A, B): each triple of either is a triple of the other,
// variables and blank nodes matched by unification. Two formulas without
// unbound variables are also the same when only their own blank nodes and
// variables have other names, which their canonical forms do not show.
implied_by(n3_formulas(A, B, F), once(or(and(is_nonvar(A), is_nonvar(B), unify(A, graph(_)), unify(B, graph(_)), unify(F, 'yes')), unify(F, 'no'))))
implied_by(n3_triple_set(graph(Ts), S), n3_sort(Ts, S))
implied_by(n3_same_formula(A, B), [once(or(and(is_ground(A), is_ground(B), unify(K, 'ground')), unify(K, 'open'))), n3_same_formula_(K, A, B)])
implied_by(n3_same_formula_('open', graph(As), graph(Bs)), [n3_all_members(As, Bs), n3_all_members(Bs, As)])
implied_by(n3_same_formula_('ground', A, B), once(or([n3_same_formula_('open', A, B)], [n3_shape(A, X), n3_shape(B, Y), rdf_canonical_graph(X, C), rdf_canonical_graph(Y, C)])))
// n3_shape(T, U): the ground term T with each variable and list written as a
// graph, since a canonical form renames only the blank nodes of graphs.
implied_by(n3_shape(T, U), [once(or(and(unify(T, qvar(_)), unify(K, 'variable')), and(unify(T, [_, ..._]), unify(K, 'list')), and(unify(T, graph(_)), unify(K, 'graph')), and(unify(T, triple(_, _, _)), unify(K, 'triple')), unify(K, 'other'))), n3_shape_(K, T, U)])
implied_by(n3_shape_('other', T, T), 'true')
implied_by(n3_shape_('variable', qvar(N), graph([rdf(qbnode(variable(N)), 'variable', 'variable')])), 'true')
implied_by(n3_shape_('list', L, graph(Us)), n3_shape_items(L, 0, Us))
implied_by(n3_shape_('graph', graph(Ts), graph(Us)), n3_shape_triples(Ts, Us))
implied_by(n3_shape_('triple', triple(S, P, O), graph([rdf('triple', 'triple', 'triple'), ...Us])), n3_shape_triples([rdf(S, P, O)], Us))
fact(n3_shape_items([], _, []))
implied_by(n3_shape_items([X, ...R], I, [rdf(I, 'item', U), ...Us]), [n3_shape(X, U), is(J, add(I, 1)), n3_shape_items(R, J, Us)])
fact(n3_shape_triples([], []))
implied_by(n3_shape_triples([rdf(S, P, O), ...Ts], [rdf(A, B, C), ...Us]), [n3_shape(S, A), n3_shape(P, B), n3_shape(O, C), n3_shape_triples(Ts, Us)])`,
  },
  n3_conclusion_result: {
    needs: ['n3_sort', 'n3_formulas'],
    text: `
// n3_conclusion_result(G, O): an unbound object becomes the formula G, a
// bound one must hold the same triples.
implied_by(n3_conclusion_result(C, O), [is_var(O), unify(O, C)])
implied_by(n3_conclusion_result(graph(Ts), O), [is_nonvar(O), n3_sort(Ts, S), n3_triple_set(O, S)])`,
  },
  n3_member_at: {
    needs: ['n3_result'],
    text: `
// n3_member_at(L, K, I, X): X is at index I of L, counting from K.
implied_by(n3_member_at([X, ..._], K, I, X), n3_result(K, I))
implied_by(n3_member_at([_, ...R], K, I, X), [is(K1, add(K, 1)), n3_member_at(R, K1, I, X)])`,
  },
  n3_as_list: {
    needs: ['n3_member'],
    text: `
// n3_as_list(T, L): a collection written as rdf:first and rdf:rest triples
// from a blank node is read as the list L; any other T is L itself.
implied_by(n3_as_list(T, L), [once(n3_list_view(T, K)), n3_as_list_(K, T, L)])
implied_by(n3_list_view(T, 'as_is'), is_var(T))
implied_by(n3_list_view(bnode(_, _), 'described'), 'true')
implied_by(n3_list_view(skolem(_, _, _), 'described'), 'true')
implied_by(n3_list_view(_, 'as_is'), 'true')
implied_by(n3_as_list_('as_is', T, T), 'true')
implied_by(n3_as_list_('described', T, L), once(or(n3_described(T, [], L), unify(L, T))))
// Seen holds nodes already read (n3_seen), so a cycle is no list.
fact(n3_described([], _, []))
implied_by(n3_described(T, Seen, [X, ...R]), [not(n3_member(T, Seen)), rdf(T, iri('${RDF}first'), Y), n3_as_list(Y, X), rdf(T, iri('${RDF}rest'), N), n3_seen(T, Seen, S), n3_described(N, S, R)])
// A path of cells first comes back to its start or to a cell that is the
// rest of two others, so it only remembers those.
implied_by(n3_seen(T, [], [T]), 'true')
implied_by(n3_seen(T, [C, ...Cs], S), once(or([n3_shared(T), unify(S, [T, C, ...Cs])], unify(S, [C, ...Cs]))))
implied_by(n3_shared(T), [rdf(A, iri('${RDF}rest'), T), rdf(B, iri('${RDF}rest'), T), not_identical(A, B)])`,
  },
  n3_includes: {
    needs: ['n3_member'],
    text: `
// n3_includes(G, F): every triple of the formula F is a triple of the formula G.
implied_by(n3_includes(G, F), [is_nonvar(G), is_nonvar(F), n3_includes_(G, F)])
// No triple of F matches G, with F's unbound variables standing for any
// value: an empty collection, which unlike a negation allows them.
implied_by(n3_not_includes(G, F), [is_nonvar(G), is_nonvar(F), findall('found', n3_includes_(G, F), [])])
implied_by(n3_includes_(graph(Ts), graph(Ps)), n3_all_members(Ps, Ts))
fact(n3_all_members([], _))
implied_by(n3_all_members([P, ...Ps], Ts), [n3_member(P, Ts), n3_all_members(Ps, Ts)])`,
  },
  n3_unquote: {
    needs: ['n3_member'],
    text: `
// n3_unquote(G): the triples of the formula G hold.
implies([n3_unquote(graph(Ts)), n3_member(rdf(S, P, O), Ts)], rdf(S, P, O))`,
  },
  n3_graph_match: {
    needs: ['n3_includes', 'n3_sort', 'n3_length'],
    text: `
// n3_graph_match(G, P, Ls): the formula G holds the triples of the pattern P,
// as sets. Ls lists P's variables: e(V) its blank nodes and u(V) its
// universals, matched one to one by the formula's own, and f(V) the rule's
// variables, which no blank node of the formula can stand for. A rule's
// variable can stand for a quoted universal, as rules stated as data quote
// their variables.
implied_by(n3_graph_match(graph(Ts), graph(Ps), Ls), [n3_all_members(Ps, Ts), n3_all_members(Ts, Ps), n3_locals(Ls, [], _)])
implied_by(n3_locals([], Vs, Vs), [n3_sort(Vs, S), n3_length(Vs, N), n3_length(S, N)])
implied_by(n3_locals([e(V), ...R], A, Vs), [is_nonvar(V), unify(V, qbnode(_)), n3_locals(R, [V, ...A], Vs)])
implied_by(n3_locals([u(V), ...R], A, Vs), [is_nonvar(V), unify(V, qvar(_)), n3_locals(R, [V, ...A], Vs)])
implied_by(n3_locals([f(V), ...R], A, Vs), [once(or(is_var(V), not_unify(V, qbnode(_)))), n3_locals(R, A, Vs)])`,
  },
  n3_round: {
    needs: ['n3_tquot'],
    text: `
// n3_round(X, R): a number rounded to an integer, halves upward, so -1.5 is
// -1; an integer is itself, however large. n3_trunc(X, I) drops the fraction.
implied_by(n3_round(X, X), is_int(X))
implied_by(n3_round(X, R), [is_float(X), is(R, floor(add(X, float(0.5))))])
implied_by(n3_round(decimal(C, S), R), is(R, floordiv(add(mul(C, 2), pow(10, S)), mul(pow(10, S), 2))))
implied_by(n3_trunc(X, I), [is_number(X), is(I, int(X))])
implied_by(n3_trunc(decimal(C, S), I), [is(P, pow(10, S)), n3_tquot(C, P, I)])`,
  },
  n3_tquot: {
    text: `
// n3_tquot(X, Y, Q): integer quotient truncated toward zero.
implied_by(n3_tquot(X, Y, Q), [ge(mul(X, Y), 0), is(Q, floordiv(abs(X), abs(Y)))])
implied_by(n3_tquot(X, Y, Q), [lt(mul(X, Y), 0), is(Q, neg(floordiv(abs(X), abs(Y))))])`,
  },
  n3_sort: {
    needs: ['n3_num', 'n3_operands'],
    text: `
// n3_sort(L, S): L in the standard order, without duplicates.
fact(n3_sort([], []))
implied_by(n3_sort([X], [X]), 'true')
implied_by(n3_sort([X, Y, ...R], S), [n3_halve([X, Y, ...R], A, B), n3_sort(A, SA), n3_sort(B, SB), n3_merge(SA, SB, S)])
fact(n3_halve([], [], []))
implied_by(n3_halve([X], [X], []), 'true')
implied_by(n3_halve([X, Y, ...R], [X, ...A], [Y, ...B]), n3_halve(R, A, B))
fact(n3_merge([], L, L))
implied_by(n3_merge([X, ...R], [], [X, ...R]), 'true')
implied_by(n3_merge([X, ...R], [Y, ...T], S), [n3_cmp(O, X, Y), n3_merge_(O, X, R, Y, T, S)])
implied_by(n3_merge_('<', X, R, Y, T, [X, ...S]), n3_merge(R, [Y, ...T], S))
implied_by(n3_merge_('=', X, R, _, T, [X, ...S]), n3_merge(R, T, S))
implied_by(n3_merge_('>', X, R, Y, T, [Y, ...S]), n3_merge([X, ...R], T, S))
// Numbers come first and compare by value, other terms by the standard order.
implied_by(n3_cmp(O, X, Y), [n3_kinds(X, Y, K), n3_cmp_(K, O, X, Y)])
implied_by(n3_kinds(X, Y, K), once(or(and(is_int(X), is_int(Y), unify(K, 'terms')), [once(or(and(n3_numeric(X), unify(A, 'number')), unify(A, 'other'))), once(or(and(n3_numeric(Y), unify(B, 'number')), unify(B, 'other'))), n3_kinds_(A, B, K)])))
fact(n3_kinds_('number', 'number', 'values'), n3_kinds_('number', 'other', '<'), n3_kinds_('other', 'number', '>'), n3_kinds_('other', 'other', 'terms'))
implied_by(n3_numeric(X), or(is_int(X), and(is_compound(X), functor(X, 'literal', 2), n3_num(X, _))))
implied_by(n3_cmp_('terms', O, X, Y), compare(O, X, Y))
implied_by(n3_cmp_('values', O, X, Y), [n3_num(X, A), n3_num(Y, B), n3_order(A, B, C), once(or(and(identical(C, '='), compare(O, X, Y)), unify(O, C)))])
fact(n3_cmp_('<', '<', _, _), n3_cmp_('>', '>', _, _))`,
  },
  n3_digits: {
    text: `
// n3_fixed(X, D, A): A spells X with D digits after the point.
implied_by(n3_fixed(X, 0, A), [n3_round(X, I), number_chars(I, Cs), atom_chars(A, Cs)])
implied_by(n3_fixed(X, D, A), [gt(D, 0), n3_shift(X, D, Y), n3_round(Y, J), number_chars(J, Cs), n3_pad(Cs, D, Ps), n3_split_at_end(Ps, D, Int, Frac), n3_sign(X, J, Sign), n3_concat_chars([Sign, Int, ['.'], Frac], Out), atom_chars(A, Out)])
implied_by(n3_shift(X, D, Y), [is_number(X), is(Y, mul(abs(X), pow(10, D)))])
implied_by(n3_shift(decimal(C, S), D, decimal(N, S)), is(N, mul(abs(C), pow(10, D))))
implied_by(n3_sign(X, J, Sign), [once(or(unify(X, decimal(N, _)), unify(X, N))), once(or(and(lt(N, 0), gt(J, 0), unify(Sign, ['-'])), unify(Sign, [])))])
// n3_pad(Cs, D, Ps): Cs with leading zeros to at least D + 1 digits.
implied_by(n3_pad(Cs, D, Ps), [n3_length(Cs, N), le(N, D), n3_pad(['0', ...Cs], D, Ps)])
implied_by(n3_pad(Cs, D, Cs), [n3_length(Cs, N), gt(N, D)])
implied_by(n3_split_at_end(L, D, A, B), [n3_length(L, N), is(K, sub(N, D)), n3_take(K, L, A, B)])
implied_by(n3_take(0, L, [], L), 'true')
implied_by(n3_take(K, [X, ...R], [X, ...A], B), [gt(K, 0), is(K1, sub(K, 1)), n3_take(K1, R, A, B)])
fact(n3_concat_chars([], []))
implied_by(n3_concat_chars([L, ...Ls], R), [n3_concat_chars(Ls, R0), n3_append(L, R0, R)])`,
    needs: ['n3_round', 'n3_length', 'n3_append'],
  },
  n3_format: {
    needs: ['n3_str', 'n3_num', 'n3_operands', 'n3_digits', 'n3_length', 'n3_append'],
    text: `
// n3_format(Cs, Args, Out): printf-style formatting of %s, %d, %f, %.Nf,
// %e and %%, with an optional width and - flag for %s and %d.
fact(n3_format([], [], []))
implied_by(n3_format(['%', '%', ...R], As, ['%', ...O]), n3_format(R, As, O))
implied_by(n3_format(['%', ...R], [A, ...As], O), [n3_spec(R, Flags, Width, Prec, Conv, Rest), n3_conv(Conv, Prec, A, Cs), n3_width(Flags, Width, Cs, Ws), n3_format(Rest, As, O0), n3_append(Ws, O0, O)])
implied_by(n3_format([C, ...R], As, [C, ...O]), [not_identical(C, '%'), n3_format(R, As, O)])
// A conversion specification: flags, width, precision and the conversion.
implied_by(n3_spec(Cs, Flag, W, P, Conv, Rest), [n3_flag(Cs, Flag, Cs1), n3_int_prefix(Cs1, W, Cs2), n3_prec(Cs2, P, [Conv, ...Rest])])
implied_by(n3_flag(['-', ...R], '-', R), 'true')
implied_by(n3_flag(['0', ...R], '0', R), 'true')
implied_by(n3_flag([C, ...R], 'none', [C, ...R]), [not_identical(C, '-'), not_identical(C, '0')])
implied_by(n3_prec(['.', ...R], P, Rest), n3_int_prefix(R, P, Rest))
implied_by(n3_prec([C, ...R], 'none', [C, ...R]), not_identical(C, '.'))
implied_by(n3_int_prefix(Cs, N, Rest), [n3_digit_prefix(Cs, Ds, Rest), n3_digits_value(Ds, N)])
implied_by(n3_digit_prefix([D, ...R], [D, ...Ds], Rest), [n3_digit(D), n3_digit_prefix(R, Ds, Rest)])
implied_by(n3_digit_prefix([C, ...R], [], [C, ...R]), not(n3_digit(C)))
fact(n3_digit_prefix([], [], []))
fact(n3_digits_value([], 'none'))
implied_by(n3_digits_value([D, ...Ds], N), number_chars(N, [D, ...Ds]))
${'0123456789'.split('').map((d) => `fact(n3_digit('${d}'))`).join('\n')}
implied_by(n3_conv('s', 'none', A, Cs), [n3_str(A, T), atom_chars(T, Cs)])
implied_by(n3_conv('s', P, A, Cs), [is_int(P), n3_str(A, T), atom_chars(T, All), n3_prefix_n(All, P, Cs)])
implied_by(n3_conv('d', _, A, Cs), [n3_num(A, N), n3_round(N, I), number_chars(I, Cs)])
implied_by(n3_conv('f', 'none', A, Cs), [n3_num(A, N), n3_fixed(N, 6, T), atom_chars(T, Cs)])
implied_by(n3_conv('f', P, A, Cs), [is_int(P), n3_num(A, N), n3_fixed(N, P, T), atom_chars(T, Cs)])
implied_by(n3_conv('e', _, A, Cs), [n3_num(A, N), n3_to_float(N, F), number_chars(F, Cs)])
implied_by(n3_conv('g', _, A, Cs), [n3_num(A, N), once(or(and(is_number(N), number_chars(N, Cs)), and(n3_str(A, T), atom_chars(T, Cs))))])
implied_by(n3_conv('G', _, A, Cs), [n3_num(A, N), once(or(and(is_number(N), number_chars(N, Cs)), and(n3_str(A, T), atom_chars(T, Cs))))])
implied_by(n3_prefix_n(L, N, L), [n3_length(L, M), le(M, N)])
implied_by(n3_prefix_n(L, N, P), [n3_length(L, M), gt(M, N), n3_take(N, L, P, _)])
implied_by(n3_width(_, 'none', Cs, Cs), 'true')
implied_by(n3_width(_, W, Cs, Cs), [is_int(W), n3_length(Cs, N), ge(N, W)])
implied_by(n3_width(F, W, Cs, Ws), [is_int(W), n3_length(Cs, N), lt(N, W), is(K, sub(W, N)), n3_fill(F, K, Cs, Ws)])
implied_by(n3_fill('-', K, Cs, Ws), [n3_spaces(K, ' ', Sp), n3_append(Cs, Sp, Ws)])
implied_by(n3_fill('0', K, ['-', ...Cs], ['-', ...Ws]), [n3_spaces(K, '0', Sp), n3_append(Sp, Cs, Ws)])
implied_by(n3_fill('0', K, [C, ...Cs], Ws), [not_identical(C, '-'), n3_spaces(K, '0', Sp), n3_append(Sp, [C, ...Cs], Ws)])
implied_by(n3_fill('none', K, Cs, Ws), [n3_spaces(K, ' ', Sp), n3_append(Sp, Cs, Ws)])
fact(n3_spaces(0, _, []))
implied_by(n3_spaces(K, C, [C, ...S]), [gt(K, 0), is(K1, sub(K, 1)), n3_spaces(K1, C, S)])`,
  },
};

// Built-in predicates: IRI -> { goal, needs, text }.
export const BUILTINS = new Map();

function def(iri, goal, text, needs = []) {
  BUILTINS.set(iri, { goal, text, needs });
}

// math: two-operand functions over a list (A B).
def(`${MATH}difference`, 'n3_math_difference', `
implied_by(n3_math_difference([A, B], O), [n3_num(A, X), n3_num(B, Y), once(or([is_int(X), is_int(Y), is(V, sub(X, Y))], n3_calculate('sub', X, Y, V))), n3_num_result([A, B], V, O)])`, ['n3_num', 'n3_calculate', 'n3_num_result']);
for (const [name, fn] of [['atan2', 'atan2'], ['logarithm', 'log']]) {
  def(`${MATH}${name}`, `n3_math_${name}`, `
implied_by(n3_math_${name}([A, B], O), [n3_num(A, X), n3_num(B, Y), n3_to_float(X, F), n3_to_float(Y, G), is(V, ${fn}(F, G)), n3_real_result([A, B], V, O)])`, ['n3_num', 'n3_operands', 'n3_real_result']);
}
def(`${MATH}exponentiation`, 'n3_math_exponentiation', `
implied_by(n3_math_exponentiation([A, B], O), [is_nonvar(B), n3_num(A, X), n3_num(B, Y), once(n3_power(X, Y, V)), n3_real_result([A, B], V, O)])
// (A B) math:exponentiation C with B unknown solves for it.
implied_by(n3_math_exponentiation([A, B], O), [is_var(B), n3_num(A, X), n3_num(O, Z), n3_to_float(X, F), n3_to_float(Z, G), is(V, log(G, F)), n3_num_result([A, O], V, B)])
// An integer power of an exact number is exact, other powers are floats.
implied_by(n3_power(X, N, V), [is_int(X), is_int(N), ge(N, 0), is(V, pow(X, N))])
implied_by(n3_power(decimal(C, S), N, decimal(D, T)), [is_int(N), ge(N, 0), is(D, pow(C, N)), is(T, mul(S, N))])
implied_by(n3_power(X, N, V), [not(is_float(X)), is_int(N), lt(N, 0), is(M, neg(N)), n3_power(X, M, W), n3_operands(1, W, A, B, _), ne(B, 0), n3_divide(A, B, V)])
implied_by(n3_power(X, Y, V), [or(is_float(X), not(is_int(Y))), n3_to_float(X, F), n3_to_float(Y, G), is(V, pow(F, G))])`, ['n3_num', 'n3_operands', 'n3_calculate', 'n3_real_result']);

def(`${MATH}sum`, 'n3_math_sum', `
implied_by(n3_math_sum(L, O), [n3_nums(L, Ns), n3_sum_kind(Ns, K), n3_sum_value(K, Ns, V), n3_num_result(L, V, O)])
// Decimal inputs add integer coefficients; float and double use binary64.
implied_by(n3_sum_kind(Ns, K), once(or(and(n3_integers(Ns), unify(K, 'integer')), and(n3_member(F, Ns), is_float(F), unify(K, 'binary')), unify(K, 'decimal'))))
fact(n3_integers([]))
implied_by(n3_integers([N, ...Ns]), [is_int(N), n3_integers(Ns)])
implied_by(n3_sum_value('integer', Ns, V), n3_sum(Ns, 0, V))
implied_by(n3_sum_value('binary', Ns, V), [n3_floats(Ns, Fs), n3_sum(Fs, 0, V)])
implied_by(n3_sum_value('decimal', Ns, V), n3_decimal_sum(Ns, 0, 0, V))
fact(n3_floats([], []))
implied_by(n3_floats([N, ...Ns], [F, ...Fs]), [n3_to_float(N, F), n3_floats(Ns, Fs)])
fact(n3_decimal_sum([], C, S, decimal(C, S)))
implied_by(n3_decimal_sum([N, ...Ns], C, S, V), [n3_operands(decimal(C, S), N, A, B, U), is(D, add(A, B)), n3_decimal_sum(Ns, D, U, V)])
fact(n3_sum([], V, V))
implied_by(n3_sum([N], 0, N), 'true')
implied_by(n3_sum([N, M, ...R], 0, V), [is(A, add(N, M)), n3_sum(R, A, V)])
implied_by(n3_sum([N, ...R], A, V), [not_identical(A, 0), is(B, add(A, N)), n3_sum(R, B, V)])`, ['n3_nums', 'n3_num_result', 'n3_member', 'n3_operands']);
def(`${MATH}product`, 'n3_math_product', `
implied_by(n3_math_product(L, O), [n3_nums(L, [N, ...Ns]), n3_product(Ns, N, V), n3_num_result(L, V, O)])
implied_by(n3_math_product([], O), n3_result(1, O))
fact(n3_product([], V, V))
implied_by(n3_product([N, ...R], A, V), [once(or([is_int(A), is_int(N), is(B, mul(A, N))], n3_calculate('mul', A, N, B))), n3_product(R, B, V)])`, ['n3_nums', 'n3_result', 'n3_num_result', 'n3_calculate']);
def(`${MATH}quotient`, 'n3_math_quotient', `
// Integers that divide exactly give an integer.
implied_by(n3_math_quotient([A, B], O), [n3_num(A, X), n3_num(B, Y), n3_nonzero(Y), once(or([is_int(X), is_int(Y), eq(mod(X, Y), 0), is(V, floordiv(X, Y))], n3_calculate('div', X, Y, V))), n3_num_result([A, B], V, O)])`, ['n3_num', 'n3_nonzero', 'n3_calculate', 'n3_num_result']);
HELPERS.n3_nonzero = { text: `
implied_by(n3_nonzero(X), once(or([is_number(X), ne(X, 0)], [unify(X, decimal(C, _)), ne(C, 0)])))` };
def(`${MATH}integerQuotient`, 'n3_math_integerQuotient', `
implied_by(n3_math_integerQuotient([A, B], O), [n3_num(A, X0), n3_num(B, Y0), n3_trunc(X0, X), n3_trunc(Y0, Y), ne(Y, 0), n3_tquot(X, Y, V), n3_result(V, O)])`, ['n3_num', 'n3_result', 'n3_round', 'n3_tquot']);
def(`${MATH}remainder`, 'n3_math_remainder', `
implied_by(n3_math_remainder([A, B], O), [n3_num(A, X), n3_num(B, Y), is_int(X), is_int(Y), ne(Y, 0), n3_tquot(X, Y, Q), is(V, sub(X, mul(Y, Q))), n3_result(V, O)])
implied_by(n3_math_remainder([A, B], O), [n3_num(A, X), n3_num(B, Y), not(and(is_int(X), is_int(Y))), n3_nonzero(Y), n3_calculate('rem', X, Y, V), n3_num_result([A, B], V, O)])`, ['n3_num', 'n3_result', 'n3_num_result', 'n3_nonzero', 'n3_calculate', 'n3_tquot']);

// math: one-operand functions, S math:f O, solved forward and, where an
// inverse exists, backward.
for (const [name, expr, inverse] of [
  ['negation', 'neg(X)', 'neg(Y)'], ['absoluteValue', 'abs(X)'], ['floor', 'floor(X)'], ['ceiling', 'ceil(X)'],
  ['sin', 'sin(X)', 'asin(Y)'], ['cos', 'cos(X)', 'acos(Y)'], ['tan', 'tan(X)', 'atan(Y)'],
  ['asin', 'asin(X)', 'sin(Y)'], ['acos', 'acos(X)', 'cos(Y)'], ['atan', 'atan(X)', 'tan(Y)'],
  ['sinh', 'sinh(X)', 'log(add(Y, sqrt(add(mul(Y, Y), 1))))'], ['cosh', 'cosh(X)', 'log(add(Y, sqrt(sub(mul(Y, Y), 1))))'],
  ['tanh', 'tanh(X)', 'mul(float(0.5), log(div(add(1, Y), sub(1, Y))))'],
  ['degrees', 'degrees(X)', 'radians(Y)'], ['radians', 'radians(X)', 'degrees(Y)'],
  ['sqrt', 'sqrt(X)'], ['exp', 'exp(X)'], ['ln', 'log(X)'],
]) {
  // These are exact for decimals; the others compute with floats.
  const exact = { negation: 'neg(C)', absoluteValue: 'abs(C)', floor: 'floordiv(C, pow(10, S))', ceiling: 'neg(floordiv(neg(C), pow(10, S)))' }[name];
  const goal = `n3_math_${name}`, integral = name === 'floor' || name === 'ceiling';
  const apply = (from, to, value) => exact ? `once(or([is_number(${from}), is(${to}, ${value})], [unify(${from}, decimal(C, S)), is(N, ${exact}), unify(${to}, ${integral ? 'N' : 'decimal(N, S)'})]))`
    : `n3_to_float(${from}, F), is(${to}, ${value.replaceAll(from, 'F')})`;
  let text = `
implied_by(${goal}(S0, O), [is_nonvar(S0), n3_num(S0, X), ${apply('X', 'V', expr)}, ${integral ? 'n3_result(V, O)' : exact ? 'n3_num_result([S0], V, O)' : 'n3_real_result([S0], V, O)'}])`;
  if (inverse) text += `
implied_by(${goal}(S0, O), [is_var(S0), n3_num(O, Y), ${apply('Y', 'V', inverse)}, n3_num_result([O], V, S0)])`;
  def(`${MATH}${name}`, goal, text, ['n3_num', 'n3_operands', exact ? 'n3_num_result' : 'n3_real_result']);
}
def(`${MATH}rounded`, 'n3_math_rounded', `
implied_by(n3_math_rounded(S, O), [n3_num(S, X), n3_round(X, V), n3_result(V, O)])`, ['n3_num', 'n3_result', 'n3_round']);
for (const [name, fn] of [['min', 'min'], ['max', 'max']]) {
  def(`${MATH}${name}`, `n3_math_${name}`, `
implied_by(n3_math_${name}(L, O), [n3_nums(L, [N, ...Ns]), n3_${name}(Ns, N, V), n3_num_result(L, V, O)])
fact(n3_${name}([], V, V))
implied_by(n3_${name}([N, ...R], A, V), [once(or([is_int(A), is_int(N), is(B, ${fn}(A, N))], n3_calculate('${fn}', A, N, B))), n3_${name}(R, B, V)])`, ['n3_nums', 'n3_num_result', 'n3_calculate']);
}
// Comparisons with "INF" or "-INF" as xsd:float or xsd:double, which
// eyemind numbers cannot hold, order [Rank, Value] pairs: -INF ranks 0, a
// number 1, INF 2.
HELPERS.n3_infinite = {
  needs: ['n3_num'],
  text: `
implied_by(n3_extended(T, [1, V]), n3_num(T, V))
implied_by(n3_extended(literal('INF', datatype(D)), [2, 0]), n3_float_type(D))
implied_by(n3_extended(literal('-INF', datatype(D)), [0, 0]), n3_float_type(D))
fact(n3_float_type('${XSD}float'), n3_float_type('${XSD}double'))
implied_by(n3_infinite_order(S, O, C), [is_nonvar(S), is_nonvar(O), n3_extended(S, [R1, V1]), n3_extended(O, [R2, V2]), once(or(ne(R1, 1), ne(R2, 1))), compare(C, [R1, V1], [R2, V2])])`,
};
for (const [name, op, orders] of [['greaterThan', 'gt', ['>']], ['lessThan', 'lt', ['<']], ['notGreaterThan', 'le', ['<', '=']],
  ['notLessThan', 'ge', ['>', '=']], ['equalTo', 'eq', ['=']], ['notEqualTo', 'ne', ['<', '>']]]) {
  def(`${MATH}${name}`, `n3_math_${name}`, `
implied_by(n3_math_${name}(S, O), [n3_num(S, X), n3_num(O, Y), once(or([is_int(X), is_int(Y), ${op}(X, Y)], [n3_operands(X, Y, A, B, _), ${op}(A, B)]))])
implied_by(n3_math_${name}(S, O), [n3_infinite_order(S, O, C), ${orders.length === 1 ? `unify(C, '${orders[0]}')` : `or(unify(C, '${orders[0]}'), unify(C, '${orders[1]}'))`}])
// (A B) math:${name} true compares A and B.
implied_by(n3_math_${name}([A, B], literal('true', datatype('${XSD}boolean'))), [n3_num(A, X), n3_num(B, Y), once(or([is_int(X), is_int(Y), ${op}(X, Y)], [n3_operands(X, Y, C, D, _), ${op}(C, D)]))])`, ['n3_num', 'n3_operands', 'n3_infinite']);
}

// string: regular expressions, eyemind's ECMAScript patterns.
def(`${STRING}matches`, 'n3_string_matches', `
implied_by(n3_string_matches(S, O), [n3_str(S, A), n3_str(O, P), regex_match(P, A)])`, ['n3_str']);
def(`${STRING}notMatches`, 'n3_string_notMatches', `
implied_by(n3_string_notMatches(S, O), [n3_str(S, A), n3_str(O, P), not(regex_match(P, A))])`, ['n3_str']);
def(`${STRING}replace`, 'n3_string_replace', `
// (Text Pattern Replacement) string:replace Result, every match replaced.
implied_by(n3_string_replace([S, P0, R0], O), [n3_str(S, A), n3_str(P0, Raw), n3_regex_pattern(Raw, P), n3_str(R0, R), atom_chars(R, Cs), n3_replacement(Cs, Ds), atom_chars(D, Ds), regex_replace(P, A, D, B), n3_str_result(B, O)])
// A backslash escapes a dollar sign or backslash in N3 replacements;
// ECMAScript spells a literal dollar sign as $$.
fact(n3_replacement([], []))
implied_by(n3_replacement([${JSON.stringify('\\')}, '$', ...R], ['$', '$', ...U]), n3_replacement(R, U))
implied_by(n3_replacement([${JSON.stringify('\\')}, ${JSON.stringify('\\')}, ...R], [${JSON.stringify('\\')}, ...U]), n3_replacement(R, U))
implied_by(n3_replacement([C, ...R], [C, ...U]), [not_unify([C, ...R], [${JSON.stringify('\\')}, '$', ..._]), not_unify([C, ...R], [${JSON.stringify('\\')}, ${JSON.stringify('\\')}, ..._]), n3_replacement(R, U)])`, ['n3_str', 'n3_str_result', 'n3_pattern']);
def(`${STRING}scrape`, 'n3_string_scrape', `
// (Text Pattern) string:scrape Group: the first group of the first match.
implied_by(n3_string_scrape([S, P0], O), [n3_str(S, A), n3_str(P0, P), once(regex_find(P, A, [_, G, ..._])), n3_str_result(G, O)])`, ['n3_str', 'n3_str_result']);

// string:
def(`${STRING}concatenation`, 'n3_string_concatenation', `
implied_by(n3_string_concatenation(L, O), [n3_strs(L, As), n3_concat(As, A), n3_str_result(A, O)])
fact(n3_concat([], ''))
implied_by(n3_concat([A, ...R], C), [n3_concat(R, B), atom_concat(A, B, C)])`, ['n3_strs', 'n3_str_result']);
def(`${STRING}length`, 'n3_string_length', `
implied_by(n3_string_length(S, O), [n3_str(S, A), atom_length(A, N), n3_result(N, O)])`, ['n3_str', 'n3_result']);
def(`${STRING}contains`, 'n3_string_contains', `
implied_by(n3_string_contains(S, O), [n3_str(S, A), n3_str(O, B), n3_contains(A, B)])`, ['n3_str', 'n3_contains']);
def(`${STRING}containsIgnoringCase`, 'n3_string_containsIgnoringCase', `
implied_by(n3_string_containsIgnoringCase(S, O), [n3_str(S, A0), n3_str(O, B0), n3_lower(A0, A), n3_lower(B0, B), n3_contains(A, B)])`, ['n3_str', 'n3_contains', 'n3_lower']);
def(`${STRING}startsWith`, 'n3_string_startsWith', `
implied_by(n3_string_startsWith(S, O), [n3_str(S, A), n3_str(O, B), once(atom_concat(B, _, A))])`, ['n3_str']);
def(`${STRING}endsWith`, 'n3_string_endsWith', `
implied_by(n3_string_endsWith(S, O), [n3_str(S, A), n3_str(O, B), once(atom_concat(_, B, A))])`, ['n3_str']);
def(`${STRING}equalIgnoringCase`, 'n3_string_equalIgnoringCase', `
implied_by(n3_string_equalIgnoringCase(S, O), [n3_str(S, A0), n3_str(O, B0), n3_lower(A0, A), n3_lower(B0, A)])`, ['n3_str', 'n3_lower']);
def(`${STRING}notEqualIgnoringCase`, 'n3_string_notEqualIgnoringCase', `
implied_by(n3_string_notEqualIgnoringCase(S, O), [n3_str(S, A0), n3_str(O, B0), n3_lower(A0, A), n3_lower(B0, B), not_identical(A, B)])`, ['n3_str', 'n3_lower']);
def(`${STRING}upperCase`, 'n3_string_upperCase', `
implied_by(n3_string_upperCase(S, O), [n3_str(S, A), n3_upper(A, U), n3_str_result(U, O)])`, ['n3_str', 'n3_lower', 'n3_str_result']);
def(`${STRING}lowerCase`, 'n3_string_lowerCase', `
implied_by(n3_string_lowerCase(S, O), [n3_str(S, A), n3_lower(A, L), n3_str_result(L, O)])`, ['n3_str', 'n3_lower', 'n3_str_result']);
for (const [name, test] of [['lessThan', "unify(C, '<')"], ['greaterThan', "unify(C, '>')"], ['notLessThan', "not_identical(C, '<')"],
  ['notGreaterThan', "not_identical(C, '>')"], ['equalTo', "unify(C, '=')"], ['notEqualTo', "not_identical(C, '=')"]]) {
  def(`${STRING}${name}`, `n3_string_${name}`, `
implied_by(n3_string_${name}(S, O), [n3_str(S, A), n3_str(O, B), compare(C, A, B), ${test}])`, ['n3_str']);
}
def(`${STRING}substring`, 'n3_string_substring', `
// (S Start Length) string:substring O, counting from 1.
implied_by(n3_string_substring([S, I], O), [n3_str(S, A), atom_length(A, N), n3_num(I, I1), n3_trunc(I1, I0), is(L, sub(add(N, 1), I0)), n3_string_substring([S, I, L], O)])
implied_by(n3_string_substring([S, I, L], O), [n3_str(S, A), n3_num(I, I1), n3_trunc(I1, I0), n3_num(L, L1), n3_trunc(L1, L0), atom_chars(A, Cs), is(K, max(0, sub(I0, 1))), n3_take(K, Cs, _, Rest), n3_prefix_n(Rest, L0, Sub), atom_chars(T, Sub), n3_str_result(T, O)])`, ['n3_str', 'n3_num', 'n3_str_result', 'n3_digits', 'n3_format']);
// (S I) string:charAt C and (S I C) string:setCharAt T, counting from 0; an
// index out of range gives "" and leaves S as it is.
def(`${STRING}charAt`, 'n3_string_charAt', `
implied_by(n3_string_charAt([S, I0], O), [n3_str(S, A), n3_num(I0, N), n3_trunc(N, I), atom_chars(A, Cs), n3_char_at(Cs, I, C), n3_str_result(C, O)])
implied_by(n3_char_at(Cs, I, C), [n3_length(Cs, L), n3_in_range(I, L, F), n3_char_at_(F, Cs, I, C)])
implied_by(n3_char_at_('yes', Cs, I, C), n3_take(I, Cs, _, [C, ..._]))
implied_by(n3_char_at_('no', _, _, ''), 'true')`,
['n3_in_range', 'n3_str', 'n3_num', 'n3_str_result', 'n3_length', 'n3_digits']);
def(`${STRING}setCharAt`, 'n3_string_setCharAt', `
implied_by(n3_string_setCharAt([S, I0, C0], O), [n3_str(S, A), n3_num(I0, N), n3_trunc(N, I), n3_str(C0, C), atom_chars(A, Cs), atom_chars(C, Ds), n3_length(Cs, L), n3_in_range(I, L, F), n3_set_at(F, Cs, I, Ds, Out), atom_chars(T, Out), n3_str_result(T, O)])
implied_by(n3_set_at('no', Cs, _, _, Cs), 'true')
implied_by(n3_set_at('yes', Cs, I, Ds, Out), [n3_take(I, Cs, Pre, [_, ...Post]), n3_first_char(Ds, Fs), n3_append(Fs, Post, Rest), n3_append(Pre, Rest, Out)])
fact(n3_first_char([], []))
implied_by(n3_first_char([D, ..._], [D]), 'true')`,
['n3_in_range', 'n3_str', 'n3_num', 'n3_str_result', 'n3_length', 'n3_digits', 'n3_append']);

def(`${STRING}format`, 'n3_string_format', `
implied_by(n3_string_format([F, ...Args], O), [n3_str(F, A), atom_chars(A, Cs), n3_format(Cs, Args, Out), atom_chars(T, Out), n3_str_result(T, O)])`, ['n3_str', 'n3_str_result', 'n3_format']);

// list:
def(`${LIST}first`, 'n3_list_first', `
implied_by(n3_list_first(L, X), [is_nonvar(L), unify(L, [X, ..._])])`);
def(`${LIST}rest`, 'n3_list_rest', `
implied_by(n3_list_rest(L, R), [is_nonvar(L), unify(L, [_, ...R])])`);
def(`${LIST}firstRest`, 'n3_list_firstRest', `
implied_by(n3_list_firstRest([X, ...R], [X, R]), 'true')`);
def(`${LIST}last`, 'n3_list_last', `
implied_by(n3_list_last(L, X), [is_nonvar(L), n3_last(L, X)])
implied_by(n3_last([X], X), 'true')
implied_by(n3_last([_, Y, ...R], X), n3_last([Y, ...R], X))`);
def(`${LIST}length`, 'n3_list_length', `
implied_by(n3_list_length(L, O), [is_nonvar(L), n3_length(L, N), n3_integer_result(N, O)])
implied_by(n3_integer_result(N, O), [is_var(O), unify(O, N)])
implied_by(n3_integer_result(N, O), [is_nonvar(O), n3_num(O, V), is_int(V), eq(N, V)])`, ['n3_length', 'n3_num']);
def(`${LIST}member`, 'n3_list_member', `
implied_by(n3_list_member(L, X), [is_nonvar(L), n3_member(X, L)])`, ['n3_member']);
def(`${LIST}in`, 'n3_list_in', `
implied_by(n3_list_in(X, L), [is_nonvar(L), n3_member(X, L)])`, ['n3_member']);
def(`${LIST}notMember`, 'n3_list_notMember', `
implied_by(n3_list_notMember(L, X), not(n3_member(X, L)))`, ['n3_member']);
def(`${LIST}append`, 'n3_list_append', `
// (L1 ... Ln) list:append L; with L given and two lists, every split.
implied_by(n3_list_append(Ls, L), [is_ground(Ls), n3_appends(Ls, R), n3_list_result(R, L)])
implied_by(n3_list_append(Ls, L), [is_nonvar(Ls), unify(Ls, [A, B]), n3_ground_flag([A, B], F), unify(F, 'no'), is_nonvar(L), n3_append(A, B, L)])
// n3_ground_flag(T, F): F is yes or no as T is ground, decided without
// negation, which needs bound variables.
implied_by(n3_ground_flag(T, F), once(or(and(is_ground(T), unify(F, 'yes')), unify(F, 'no'))))
fact(n3_appends([], []))
implied_by(n3_appends([L, ...Ls], R), [n3_appends(Ls, R0), n3_append(L, R0, R)])`, ['n3_append', 'n3_list_result']);
def(`${LIST}memberAt`, 'n3_list_memberAt', `
// (L I) list:memberAt X, counting from 0.
implied_by(n3_list_memberAt([L, I], X), [is_nonvar(L), n3_member_at(L, 0, I, X)])`, ['n3_member_at']);
def(`${LIST}iterate`, 'n3_list_iterate', `
// L list:iterate (I X): X is at index I, counting from 0.
implied_by(n3_list_iterate(L, [I, X]), [is_nonvar(L), n3_member_at(L, 0, I, X)])`, ['n3_member_at']);
def(`${LIST}remove`, 'n3_list_remove', `
// (L X) list:remove R: R is L without any element equal to X.
implied_by(n3_list_remove([L, X], R), [is_ground(L), n3_remove(L, X, R)])
fact(n3_remove([], _, []))
implied_by(n3_remove([Y, ...T], X, R), [unify(X, Y), n3_remove(T, X, R)])
implied_by(n3_remove([Y, ...T], X, [Y, ...R]), [not_unify(X, Y), n3_remove(T, X, R)])`);
def(`${LIST}reverse`, 'n3_list_reverse', `
implied_by(n3_list_reverse(L, R), [is_nonvar(L), n3_reverse(L, [], R)])
fact(n3_reverse([], A, A))
implied_by(n3_reverse([X, ...T], A, R), n3_reverse(T, [X, ...A], R))`);
def(`${LIST}sort`, 'n3_list_sort', `
implied_by(n3_list_sort(L, S), [is_nonvar(L), n3_sort(L, S)])`, ['n3_sort']);
def(`${LIST}unique`, 'n3_list_unique', `
implied_by(n3_list_unique(L, S), [is_nonvar(L), n3_unique(L, [], S)])
fact(n3_unique([], _, []))
implied_by(n3_unique([X, ...T], Seen, R), [n3_member(X, Seen), n3_unique(T, Seen, R)])
implied_by(n3_unique([X, ...T], Seen, [X, ...R]), [not(n3_member(X, Seen)), n3_unique(T, [X, ...Seen], R)])`, ['n3_member']);

// rdf:first and rdf:rest also take a collection apart.
def(`${RDF}first`, 'n3_rdf_first', `
implied_by(n3_rdf_first(S, O), rdf(S, iri('${RDF}first'), O))
implied_by(n3_rdf_first(S, O), [is_compound(S), unify(S, [O, ..._])])`);
def(`${RDF}rest`, 'n3_rdf_rest', `
implied_by(n3_rdf_rest(S, O), rdf(S, iri('${RDF}rest'), O))
implied_by(n3_rdf_rest(S, O), [is_compound(S), unify(S, [_, ...O])])`);

// time: the parts of an xsd:dateTime or xsd:date, YYYY-MM-DDThh:mm:ss.
const TIME = 'http://www.w3.org/2000/10/swap/time#';
for (const [name, from, length] of [['year', 0, 4], ['month', 5, 2], ['day', 8, 2], ['hour', 11, 2], ['minute', 14, 2], ['second', 17, 2]]) {
  def(`${TIME}${name}`, `n3_time_${name}`, `
implied_by(n3_time_${name}(S, O), [n3_str(S, A), atom_chars(A, Cs), n3_take(${from}, Cs, _, R), n3_take(${length}, R, Ds, _), number_chars(N, Ds), n3_result(N, O)])`,
  ['n3_str', 'n3_result', 'n3_digits']);
}
def(`${TIME}timeZone`, 'n3_time_timeZone', `
implied_by(n3_time_timeZone(S, O), [n3_str(S, A), atom_chars(A, Cs), n3_take(19, Cs, _, R), n3_zone(R, Z), atom_chars(T, Z), n3_str_result(T, O)])
implied_by(n3_zone(['.', ...R], Z), [n3_digit_prefix(R, _, Rest), n3_zone(Rest, Z)])
implied_by(n3_zone([C, ...R], [C, ...R]), not_identical(C, '.'))`, ['n3_str', 'n3_str_result', 'n3_digits', 'n3_format']);

// crypto: digests of a string's UTF-8 bytes, in lowercase hexadecimal.
const CRYPTO = 'http://www.w3.org/2000/10/swap/crypto#';
for (const [name, algorithm] of [['md5', 'md5'], ['sha', 'sha1'], ['sha1', 'sha1'], ['sha256', 'sha256'], ['sha512', 'sha512']]) {
  def(`${CRYPTO}${name}`, `n3_crypto_${name}`, `
implied_by(n3_crypto_${name}(S, O), [n3_str(S, A), digest('${algorithm}', A, H), n3_str_result(H, O)])`, ['n3_str', 'n3_str_result']);
}

// log:skolem names a ground term by the SHA-256 of its canonical text, so the
// same term always gets the same IRI and different terms different ones.
def(`${LOG}skolem`, 'n3_log_skolem', `
implied_by(n3_log_skolem(S, O), [is_ground(S), term_text(S, T), digest('sha256', T, H),
  atom_concat('https://eyereasoner.github.io/.well-known/genid/', H, I), unify(O, iri(I))])`);

// F log:conclusion C: C is the deductive closure of F, worked out while
// compiling for stated formulas and ground inputs reached in inference;
// a formula only built while reasoning has none.
def(`${LOG}conclusion`, 'n3_log_conclusion', `
implied_by(n3_log_conclusion(F, O), [is_ground(F), n3_conclusion_of(F, C), n3_conclusion_result(C, O)])`, ['n3_conclusion_result']);

// The documents a program names, read before compiling: their formula,
// text, or the error that kept them from being read.
def(`${LOG}semantics`, 'n3_log_semantics', `
implied_by(n3_log_semantics(S, O), [is_nonvar(S), n3_semantics(S, G), n3_conclusion_result(G, O)])`, ['n3_conclusion_result']);
def(`${LOG}semanticsOrError`, 'n3_log_semanticsOrError', `
implied_by(n3_log_semanticsOrError(S, O), [is_nonvar(S), n3_semantics(S, G), n3_conclusion_result(G, O)])
implied_by(n3_log_semanticsOrError(S, O), [is_nonvar(S), n3_document_error(S, E), unify(O, literal(E, datatype('${XSD}string')))])`, ['n3_conclusion_result']);
def(`${LOG}parsedAsN3`, 'n3_log_parsedAsN3', `
implied_by(n3_log_parsedAsN3(S, O), [is_nonvar(S), n3_parsed(S, G), n3_conclusion_result(G, O)])`, ['n3_conclusion_result']);
def(`${LOG}content`, 'n3_log_content', `
implied_by(n3_log_content(S, O), [is_nonvar(S), n3_content(S, T), n3_str_result(T, O)])`, ['n3_str_result']);

// (F1 ... Fn) log:conjunction F: F holds the triples of every Fi, once each.
def(`${LOG}conjunction`, 'n3_log_conjunction', `
implied_by(n3_log_conjunction(L, O), [is_ground(L), n3_conj(L, Ts), n3_sort(Ts, S), n3_conj_result(S, O)])
fact(n3_conj([], []))
implied_by(n3_conj([graph(Ts), ...R], All), [n3_conj(R, Rest), n3_append(Ts, Rest, All)])
implied_by(n3_conj([literal('true', datatype('${XSD}boolean')), ...R], All), n3_conj(R, All))
implied_by(n3_conj_result(S, O), [is_var(O), unify(O, graph(S))])
implied_by(n3_conj_result(S, O), [is_nonvar(O), n3_triple_set(O, S)])`, ['n3_sort', 'n3_append', 'n3_formulas']);

// log:
// Formulas are equal when they hold the same triples, in any order.
def(`${LOG}equalTo`, 'n3_log_equalTo', `
implied_by(n3_log_equalTo(A, B), [n3_formulas(A, B, F), n3_equal(F, A, B)])
implied_by(n3_equal('yes', A, B), n3_same_formula(A, B))
implied_by(n3_equal('no', A, B), unify(A, B))`, ['n3_formulas']);
def(`${LOG}notEqualTo`, 'n3_log_notEqualTo', `
implied_by(n3_log_notEqualTo(A, B), [n3_formulas(A, B, F), n3_not_equal(F, A, B)])
// An empty collection rather than a negation, so a formula's own variables
// need not be bound.
implied_by(n3_not_equal('yes', A, B), findall('same', n3_same_formula(A, B), []))
implied_by(n3_not_equal('no', A, B), not_unify(A, B))`, ['n3_formulas']);
def(`${LOG}uri`, 'n3_log_uri', `
implied_by(n3_log_uri(S, O), [is_nonvar(S), unify(S, iri(U)), n3_str_result(U, O)])
implied_by(n3_log_uri(S, O), [is_var(S), n3_str(O, U), not(regex_match(${JSON.stringify(INVALID_IRI)}, U)), unify(S, iri(U))])`, ['n3_str', 'n3_str_result']);
def(`${LOG}rawType`, 'n3_log_rawType', `
implied_by(n3_log_rawType(S, O), [is_nonvar(S), once(n3_raw_type(S, T)), unify(O, iri(T))])
implied_by(n3_raw_type(graph(_), '${LOG}Formula'), 'true')
implied_by(n3_raw_type(literal(_, _), '${LOG}Literal'), 'true')
implied_by(n3_raw_type(S, '${LOG}Literal'), is_int(S))
implied_by(n3_raw_type([], '${RDF}List'), 'true')
implied_by(n3_raw_type([_, ..._], '${RDF}List'), 'true')
implied_by(n3_raw_type(iri(_), '${LOG}Other'), 'true')
implied_by(n3_raw_type(bnode(_, _), '${LOG}LabeledBlankNode'), 'true')
implied_by(n3_raw_type(skolem(_, _, _), '${LOG}UnlabeledBlankNode'), 'true')`);
def(`${LOG}dtlit`, 'n3_log_dtlit', `
// (Lexical Datatype) log:dtlit Literal.
implied_by(n3_log_dtlit([S, iri(D)], O), [is_nonvar(S), n3_str(S, A), n3_typed(A, D, O)])
implied_by(n3_log_dtlit([L, D], O), [is_nonvar(O), n3_lit_parts(O, A, U), unify(L, literal(A, datatype('${XSD}string'))), unify(D, iri(U))])
// A number with a valid lexical form is written as when it is read.
implied_by(n3_typed(A, D, O), [n3_number_type(D), n3_num(literal(A, datatype(D)), N), n3_num_type([literal(A, datatype(D))], N, K), n3_num_term(K, N, O)])
implied_by(n3_typed(A, D, literal(A, datatype(D))), not(and(n3_number_type(D), n3_num(literal(A, datatype(D)), _1))))
fact(n3_number_type('${XSD}integer'), n3_number_type('${XSD}decimal'), n3_number_type('${XSD}double'), n3_number_type('${XSD}float'))
implied_by(n3_lit_parts(literal(A, datatype(U)), A, U), 'true')
implied_by(n3_lit_parts(literal(A, lang(_)), A, '${RDF}langString'), 'true')
implied_by(n3_lit_parts(literal(A, lang(_, _)), A, '${RDF}dirLangString'), 'true')
implied_by(n3_lit_parts(N, A, '${XSD}integer'), [is_int(N), number_chars(N, Cs), atom_chars(A, Cs)])`, ['n3_str', 'n3_num', 'n3_num_result']);
def(`${LOG}langlit`, 'n3_log_langlit', `
// (Lexical Language) log:langlit Literal.
implied_by(n3_log_langlit([S, T], O), [is_nonvar(S), n3_str(S, A), n3_str(T, L), unify(O, literal(A, lang(L)))])
implied_by(n3_log_langlit([S, T], O), [is_var(S), unify(O, literal(A, lang(L))), unify(S, literal(A, datatype('${XSD}string'))), unify(T, literal(L, datatype('${XSD}string')))])`, ['n3_str']);

// Built-ins that need what eyemind deliberately leaves out: clocks and printing.
export const UNSUPPORTED = new Map([
  [`${LOG}trace`, 'printing while reasoning'],
]);
for (const name of ['localTime', 'gmTime', 'currentTime']) UNSUPPORTED.set(`http://www.w3.org/2000/10/swap/time#${name}`, 'clock');
