// SPARQL CDTs: cdt:List and cdt:Map literals, the functions on them, the
// FOLD aggregate and the UNFOLD operator, after the SPARQL-CDTs proposal
// (https://awslabs.github.io/SPARQL-CDTs/spec/latest.html).
//
// A list or map stays an RDF literal, literal(Lexical, datatype(IRI)), as
// the data holds it. The rules below read its lexical form when a function,
// a comparison or UNFOLD needs its value, and write the lexical form of a
// list or map they make, so that a compiled program stays self-contained and
// every step of a proof is an ordinary, checkable derivation. A value is
//
//   a list    [E1, ..., En], each element an RDF term or 'null'
//   a map     [[K1, V1], ..., [Kn, Vn]], keys IRIs or literals, values
//             RDF terms or 'null'
//
// with the RDF terms as the SPARQL compiler writes them. A list or map
// nested in another is the literal of its own lexical form. A blank node
// _:L of a lexical form is bnode('cdt', L). On reading a document, a blank
// node label of a list or map becomes _:x<scope>x<label>, both spelled as six
// hexadecimal digits per code point, which these rules read back as the
// document's own blank node: the same label inside and outside a literal
// names one node, as the proposal's Section 5.2 asks. An ill-formed literal
// has no value, so a function of it is an error, which is a goal that fails.

import { Struct, listFromItems } from './terms.js';

export const CDT = 'http://w3id.org/awslabs/neptune/SPARQL-CDTs/';
export const CDT_LIST = `${CDT}List`;
export const CDT_MAP = `${CDT}Map`;

const XSD = 'http://www.w3.org/2001/XMLSchema#';
const RDF = 'http://www.w3.org/1999/02/22-rdf-syntax-ns#';
const q = (text) => JSON.stringify(text);
const LIST = `datatype(${q(CDT_LIST)})`;
const MAP = `datatype(${q(CDT_MAP)})`;

// One token of a lexical form, after its leading whitespace. The groups are
// punctuation, an IRI, a blank node label, a string with its language tag or
// datatype IRI, a double, a decimal, an integer, and true, false or null.
const IRIREF = '<[^<>"{}|^\\u0060\\\\\\x00-\\x20]*>';
const STRING = String.raw`"""(?:(?:"|"")?(?:[^"\\]|\\.))*"""|'''(?:(?:'|'')?(?:[^'\\]|\\.))*'''|"(?:[^"\\\n\r]|\\.)*"|'(?:[^'\\\n\r]|\\.)*'`;
const NAME = String.raw`[\p{L}\p{N}_]`;
export const TOKEN = String.raw`^(?:([\[\]{},:])|(${IRIREF})|_:(${NAME}(?:[\p{L}\p{N}_.\-]*[\p{L}\p{N}_\-])?)|(${STRING})` +
  String.raw`(?:@([a-zA-Z]+(?:-[a-zA-Z0-9]+)*)|\^\^(${IRIREF}))?|([+-]?(?:[0-9]+\.[0-9]*[eE][+-]?[0-9]+|\.[0-9]+[eE][+-]?[0-9]+|[0-9]+[eE][+-]?[0-9]+))` +
  String.raw`|([+-]?[0-9]*\.[0-9]+)|([+-]?[0-9]+)|(true|false|null)(?!${NAME}))`;
const TOKEN_RE = new RegExp(TOKEN, 'u');
const WS = /^[ \t\r\n]*/;

// A label as six hexadecimal digits per code point.
const hex6 = (text) => [...text].map((c) => c.codePointAt(0).toString(16).padStart(6, '0')).join('');

// The lexical form of a list or map read in a document, its blank node
// labels made those of the document's blank nodes of scope, so that they
// name the same nodes; null if it is not well-formed, which keeps it as it is.
export function importCdtLexical(lexical, scope) {
  if (!lexical.includes('_:')) return lexical;
  let out = '', rest = lexical;
  for (;;) {
    const ws = WS.exec(rest)[0];
    out += ws;
    rest = rest.slice(ws.length);
    if (!rest) return out;
    const m = TOKEN_RE.exec(rest);
    if (!m) return lexical;
    out += m[3] ? `_:x${hex6(String(scope))}x${hex6(m[3])}` : m[4] && nested(m[6]) ? nestedImport(m, scope) : m[0];
    rest = rest.slice(m[0].length);
  }
}

// A list or map written as a string with its datatype, inside another.
const nested = (datatype) => datatype === `<${CDT_LIST}>` || datatype === `<${CDT_MAP}>`;
function nestedImport(m, scope) {
  const text = stringText(m[4]);
  const imported = importCdtLexical(text, scope);
  return imported === text ? m[0] : `"${escape(imported)}"^^${m[6]}`;
}
const stringText = (s) => {
  const quote = /^("""|''')/.test(s) ? 3 : 1;
  return unescape(s.slice(quote, -quote));
};
const escape = (text) => text.replace(/[\\"\n\r]/g, (c) => ({ '\n': '\\n', '\r': '\\r' }[c] ?? `\\${c}`));

// The value of a list or map literal as eyemind terms, for Logical English:
// { list: [...] } or { map: [[key, value], ...] }, elements as the RDF reader
// makes them and 'null' for null; null if the literal is not well-formed.
export function cdtValue(lexical, datatype) {
  const want = datatype === CDT_LIST ? '[' : datatype === CDT_MAP ? '{' : null;
  if (!want) return null;
  const tokens = [];
  let rest = lexical;
  for (;;) {
    rest = rest.slice(WS.exec(rest)[0].length);
    if (!rest) break;
    const m = TOKEN_RE.exec(rest);
    if (!m) return null;
    tokens.push(m);
    rest = rest.slice(m[0].length);
  }
  let at = 0;
  const element = () => {
    const m = tokens[at++];
    if (!m) throw new SyntaxError('end');
    if (m[1] === '[' || m[1] === '{') {
      const start = at - 1;
      const value = m[1] === '[' ? list() : map();
      const text = tokens.slice(start, at).map((t) => t[0]).join(' ');
      return { term: new Struct('literal', [text, new Struct('datatype', [m[1] === '[' ? CDT_LIST : CDT_MAP])]), value };
    }
    if (m[1]) throw new SyntaxError(m[1]);
    return { term: tokenTerm(m) };
  };
  const list = () => {
    const items = [];
    if (tokens[at]?.[1] === ']') return at++, { list: items };
    for (;;) {
      items.push(element());
      const m = tokens[at++];
      if (m?.[1] === ']') return { list: items };
      if (m?.[1] !== ',') throw new SyntaxError(',');
    }
  };
  const map = () => {
    const entries = [];
    if (tokens[at]?.[1] === '}') return at++, { map: entries };
    for (;;) {
      const key = element();
      if (key.value || key.term === 'null' || key.term.name === 'bnode' || tokens[at++]?.[1] !== ':') throw new SyntaxError(':');
      entries.push([key, element()]);
      const m = tokens[at++];
      if (m?.[1] === '}') return { map: entries };
      if (m?.[1] !== ',') throw new SyntaxError(',');
    }
  };
  try {
    if (tokens[at++]?.[1] !== want) return null;
    const value = want === '[' ? list() : map();
    return at === tokens.length ? value : null;
  } catch {
    return null;
  }
}

// A list or map value as nested eyemind lists: a list of its elements, a map
// as a list of [key, value] pairs, each element given to convert.
export function cdtTerm(value, convert) {
  const item = (e) => (e.value ? cdtTerm(e.value, convert) : e.term === 'null' ? 'null' : convert(e.term));
  if (value.list) return listFromItems(value.list.map(item));
  return listFromItems(value.map.map(([k, v]) => listFromItems([item(k), item(v)])));
}

function tokenTerm(m) {
  if (m[2]) return new Struct('iri', [m[2].slice(1, -1)]);
  if (m[3]) return blankNode(m[3]);
  if (m[4]) {
    const text = stringText(m[4]);
    if (m[5]) return new Struct('literal', [text, new Struct('lang', [m[5]])]);
    return typed(text, m[6] ? m[6].slice(1, -1) : `${XSD}string`);
  }
  if (m[7]) return typed(m[7], `${XSD}double`);
  if (m[8]) return typed(m[8], `${XSD}decimal`);
  if (m[9]) return typed(m[9], `${XSD}integer`);
  return m[10] === 'null' ? 'null' : typed(m[10], `${XSD}boolean`);
}

function typed(lexical, datatype) {
  if (datatype === `${XSD}integer` && /^(?:0|-?[1-9][0-9]*)$/.test(lexical)) return BigInt(lexical);
  return new Struct('literal', [lexical, new Struct('datatype', [datatype])]);
}

const ECHAR = { t: '\t', b: '\b', n: '\n', r: '\r', f: '\f', '"': '"', "'": "'", '\\': '\\' };
function unescape(text) {
  return text.replace(/\\(?:u([0-9A-Fa-f]{4})|U([0-9A-Fa-f]{8})|(.))/gsu, (m, u, U, c) => (u || U ? String.fromCodePoint(parseInt(u || U, 16)) : ECHAR[c] ?? m));
}

// The rules. cdt reads and writes lexical forms, compares lists and maps,
// and orders them for ORDER BY; the functions, FOLD and UNFOLD build on it.
const READ = String.raw`
// cdt_list_value(T, Items) and cdt_map_value(T, Entries): the value of a
// well-formed cdt:List or cdt:Map literal.
implied_by(cdt_list_value(literal(L, ${LIST}), Items), once([cdt_ws(L, T), cdt_next(T, p('['), R), cdt_list_rest(R, Items, R1), cdt_ws(R1, '')]))
implied_by(cdt_map_value(literal(L, ${MAP}), Es), once([cdt_ws(L, T), cdt_next(T, p('{'), R), cdt_map_rest(R, Es, R1), cdt_ws(R1, ''), cdt_unique_keys(Es)]))
implied_by(cdt_ws(T, R), [regex_find('^[ \\t\\r\\n]*', T, [W]), atom_concat(W, R, T)])
// cdt_next(T, Token, Rest): the token T starts with, p(C) for punctuation,
// t(Term) for an RDF term and 'null', and the text after it.
implied_by(cdt_next(T, Tok, Rest), once([regex_find(${q(TOKEN)}, T, [M, ...G]), atom_concat(M, Rest, T), cdt_token(G, Tok)]))
implied_by(cdt_token([P, ..._], p(P)), not_identical(P, ''))
implied_by(cdt_token(['', I, ..._], t(iri(X))), [not_identical(I, ''), cdt_strip(I, 1, X)])
implied_by(cdt_token(['', '', B, ..._], t(N)), [not_identical(B, ''), cdt_blank_node(B, N)])
implied_by(cdt_token(['', '', '', S, Lg, Dt, ..._], t(T)), [not_identical(S, ''), cdt_string(S, X), cdt_literal(X, Lg, Dt, T)])
implied_by(cdt_token(['', '', '', '', '', '', D, ..._], t(literal(D, datatype('${XSD}double')))), not_identical(D, ''))
implied_by(cdt_token(['', '', '', '', '', '', '', D, ..._], t(literal(D, datatype('${XSD}decimal')))), not_identical(D, ''))
implied_by(cdt_token(['', '', '', '', '', '', '', '', I, _], t(T)), [not_identical(I, ''), cdt_typed(I, '${XSD}integer', T)])
fact(cdt_token(['', '', '', '', '', '', '', '', '', 'null'], 'null'))
implied_by(cdt_token(['', '', '', '', '', '', '', '', '', B], t(literal(B, datatype('${XSD}boolean')))), or(identical(B, 'true'), identical(B, 'false')))
// cdt_strip(A, N, B): A without its first and last N characters.
implied_by(cdt_strip(A, N, B), [atom_length(A, L), ge(L, mul(2, N)), atom_chars(A, Cs), cdt_drop(N, Cs, Ds), cdt_reverse(Ds, Rs), cdt_drop(N, Rs, Es), cdt_reverse(Es, Fs), atom_chars(B, Fs)])
fact(cdt_drop(0, L, L))
implied_by(cdt_drop(N, [_, ...T], R), [gt(N, 0), is(M, sub(N, 1)), cdt_drop(M, T, R)])
implied_by(cdt_reverse(L, R), cdt_reverse_(L, [], R))
fact(cdt_reverse_([], R, R))
implied_by(cdt_reverse_([X, ...T], A, R), cdt_reverse_(T, [X, ...A], R))
// A blank node label: one a document's blank node was given on reading, or
// one of the literal itself.
implied_by(cdt_blank_node(B, N), once(or([regex_find('^x((?:[0-9a-f]{6})+)x((?:[0-9a-f]{6})+)$', B, [_, S, L]), cdt_unhex(S, Scope), cdt_unhex(L, Label), unify(N, bnode(Scope, Label))],
  unify(N, bnode('cdt', B)))))
implied_by(cdt_unhex(H, A), [atom_chars(H, Cs), cdt_unhex_(Cs, Codes), atom_codes(A, Codes)])
fact(cdt_unhex_([], []))
implied_by(cdt_unhex_([A, B, C, D, E, F, ...T], [N, ...Ns]), [cdt_hex_value([A, B, C, D, E, F], 0, N), cdt_unhex_(T, Ns)])
fact(cdt_hex_value([], N, N))
implied_by(cdt_hex_value([C, ...Cs], A, N), [atom_codes(C, [K]), cdt_hex_digit(K, D), is(B, add(mul(A, 16), D)), cdt_hex_value(Cs, B, N)])
implied_by(cdt_hex_digit(K, D), once(or([ge(K, 48), le(K, 57), is(D, sub(K, 48))], [ge(K, 65), le(K, 70), is(D, sub(K, 55))], [ge(K, 97), le(K, 102), is(D, sub(K, 87))])))
// A string without its quotes and with its escapes replaced.
implied_by(cdt_string(S, X), once(or([or(atom_concat('"""', _, S), atom_concat("'''", _, S)), cdt_strip(S, 3, B), cdt_unescape(B, X)], [cdt_strip(S, 1, B), cdt_unescape(B, X)])))
implied_by(cdt_unescape(B, X), once(or([not(regex_match('\\\\', B)), unify(X, B)], [atom_chars(B, Cs), cdt_unescape_(Cs, Ds), atom_chars(X, Ds)])))
fact(cdt_unescape_([], []))
implied_by(cdt_unescape_(['\\', 'u', A, B, C, D, ...T], [X, ...R]), [cdt_hex_value([A, B, C, D], 0, N), atom_codes(X, [N]), cdt_unescape_(T, R)])
implied_by(cdt_unescape_(['\\', 'U', A, B, C, D, E, F, G, H, ...T], [X, ...R]), [cdt_hex_value([A, B, C, D, E, F, G, H], 0, N), atom_codes(X, [N]), cdt_unescape_(T, R)])
implied_by(cdt_unescape_(['\\', E, ...T], [X, ...R]), [cdt_echar(E, N), atom_codes(X, [N]), cdt_unescape_(T, R)])
implied_by(cdt_unescape_([C, ...T], [C, ...R]), [not_identical(C, '\\'), cdt_unescape_(T, R)])
fact(cdt_echar('t', 9), cdt_echar('b', 8), cdt_echar('n', 10), cdt_echar('r', 13), cdt_echar('f', 12), cdt_echar('"', 34), cdt_echar("'", 39), cdt_echar('\\', 92))
implied_by(cdt_literal(X, Lg, _, literal(X, lang(Lg))), not_identical(Lg, ''))
implied_by(cdt_literal(X, '', Dt, T), [not_identical(Dt, ''), cdt_strip(Dt, 1, D), cdt_typed(X, D, T)])
fact(cdt_literal(X, '', '', literal(X, datatype('${XSD}string'))))
// An xsd:integer with a canonical lexical form is an integer.
implied_by(cdt_typed(X, D, T), once(or([identical(D, '${XSD}integer'), regex_match('^(?:0|-?[1-9][0-9]*)$', X), atom_chars(X, Cs), number_chars(T, Cs)], unify(T, literal(X, datatype(D))))))
// The elements of a list after its [, and the text after its ].
implied_by(cdt_list_rest(R, Items, Rest), [cdt_ws(R, R1), or([cdt_next(R1, p(']'), Rest), unify(Items, [])], [cdt_element(R1, E, R2), cdt_list_more(R2, Es, Rest), unify(Items, [E, ...Es])])])
implied_by(cdt_list_more(R, Es, Rest), [cdt_ws(R, R1), cdt_next(R1, Tok, R2), cdt_list_more_(Tok, R2, Es, Rest)])
fact(cdt_list_more_(p(']'), R, [], R))
implied_by(cdt_list_more_(p(','), R, [E, ...Es], Rest), [cdt_element(R, E, R1), cdt_list_more(R1, Es, Rest)])
// An element: an RDF term, null, or a nested list or map as the literal
// of its own text.
implied_by(cdt_element(R, E, Rest), [cdt_ws(R, T), cdt_next(T, Tok, R1), cdt_element_(Tok, T, R1, E, Rest)])
fact(cdt_element_(t(X), _, R, X, R), cdt_element_('null', _, R, 'null', R))
implied_by(cdt_element_(p('['), T, R, literal(S, ${LIST}), Rest), [cdt_list_rest(R, _, Rest), atom_concat(S, Rest, T)])
implied_by(cdt_element_(p('{'), T, R, literal(S, ${MAP}), Rest), [cdt_map_rest(R, _, Rest), atom_concat(S, Rest, T)])
implied_by(cdt_map_rest(R, Es, Rest), [cdt_ws(R, R1), or([cdt_next(R1, p('}'), Rest), unify(Es, [])], [cdt_entry(R1, E, R2), cdt_map_more(R2, Es1, Rest), unify(Es, [E, ...Es1])])])
implied_by(cdt_map_more(R, Es, Rest), [cdt_ws(R, R1), cdt_next(R1, Tok, R2), cdt_map_more_(Tok, R2, Es, Rest)])
fact(cdt_map_more_(p('}'), R, [], R))
implied_by(cdt_map_more_(p(','), R, [E, ...Es], Rest), [cdt_entry(R, E, R1), cdt_map_more(R1, Es, Rest)])
implied_by(cdt_entry(R, [K, V], Rest), [cdt_ws(R, T), cdt_next(T, t(K), R1), cdt_map_key(K), cdt_ws(R1, T1), cdt_next(T1, p(':'), R2), cdt_element(R2, V, Rest)])
// A map key is an IRI or a literal; two entries have different keys.
implied_by(cdt_map_key(K), once(or(unify(K, iri(_)), is_number(K), unify(K, literal(_, _)))))
implied_by(cdt_unique_keys(Es), [findall(K, srl_member([K, _], Es), Ks), srl_distinct(Ks, Ds), srl_length(Ks, N), srl_length(Ds, N)])
implied_by(cdt_blank(T), or(unify(T, bnode(_, _)), unify(T, skolem(_, _, _))))
implied_by(cdt_lookup(K, Es, V), once([srl_member([K1, V], Es), identical(K1, K)]))`;

const WRITE = String.raw`
// cdt_list_term(Items, T) and cdt_map_term(Entries, T): the literal of a
// list or map.
implied_by(cdt_list_term(Items, literal(L, ${LIST})), [cdt_texts(Items, Ts), cdt_join(Ts, B), cdt_atoms(['[', B, ']'], L)])
implied_by(cdt_map_term(Es, literal(L, ${MAP})), [cdt_entry_texts(Es, Ts), cdt_join(Ts, B), cdt_atoms(['{', B, '}'], L)])
fact(cdt_texts([], []))
implied_by(cdt_texts([E, ...Es], [T, ...Ts]), [cdt_text(E, T), cdt_texts(Es, Ts)])
fact(cdt_entry_texts([], []))
implied_by(cdt_entry_texts([[K, V], ...Es], [T, ...Ts]), [cdt_text(K, A), cdt_text(V, B), cdt_atoms([A, ': ', B], T), cdt_entry_texts(Es, Ts)])
fact(cdt_join([], ''), cdt_join([T], T))
implied_by(cdt_join([A, B, ...Ts], J), [cdt_join([B, ...Ts], R), cdt_atoms([A, ', ', R], J)])
fact(cdt_atoms([], ''))
implied_by(cdt_atoms([A, ...As], R), [cdt_atoms(As, R0), atom_concat(A, R0, R)])
// cdt_text(E, T): an element as it is written; a triple term and a literal
// with a base direction have no such text, an error.
implied_by(cdt_text(E, T), once(cdt_text_(E, T)))
fact(cdt_text_('null', 'null'))
implied_by(cdt_text_(N, T), [is_int(N), number_chars(N, Cs), atom_chars(T, Cs)])
implied_by(cdt_text_(iri(I), T), cdt_atoms(['<', I, '>'], T))
implied_by(cdt_text_(bnode('cdt', L), T), [regex_match('^[A-Za-z0-9_]+$', L), atom_concat('_:', L, T)])
implied_by(cdt_text_(bnode(S, L), T), [cdt_hex(S, A), cdt_hex(L, B), cdt_atoms(['_:x', A, 'x', B], T)])
implied_by(cdt_text_(literal(X, ${LIST}), X), 'true')
implied_by(cdt_text_(literal(X, ${MAP}), X), 'true')
implied_by(cdt_text_(literal(X, datatype('${XSD}string')), T), [cdt_escape(X, E), cdt_atoms(['"', E, '"'], T)])
implied_by(cdt_text_(literal(X, lang(Lg)), T), [cdt_escape(X, E), cdt_atoms(['"', E, '"@', Lg], T)])
implied_by(cdt_text_(literal(X, datatype(D)), T), [cdt_escape(X, E), cdt_atoms(['"', E, '"^^<', D, '>'], T)])
implied_by(cdt_hex(A, H), [atom_codes(A, Cs), cdt_hex_(Cs, Hs), cdt_atoms(Hs, H)])
fact(cdt_hex_([], []))
implied_by(cdt_hex_([C, ...Cs], [H, ...Hs]), [cdt_hex6(C, 6, [], Ds), atom_chars(H, Ds), cdt_hex_(Cs, Hs)])
fact(cdt_hex6(_, 0, Ds, Ds))
implied_by(cdt_hex6(N, K, A, Ds), [gt(K, 0), is(D, mod(N, 16)), is(M, floordiv(N, 16)), is(J, sub(K, 1)), cdt_digit(D, C), cdt_hex6(M, J, [C, ...A], Ds)])
${[...'0123456789abcdef'].map((c, i) => `fact(cdt_digit(${i}, '${c}'))`).join('\n')}
implied_by(cdt_escape(X, E), once(or([not(regex_match('["\\\\\\n\\r]', X)), unify(E, X)],
  [regex_replace('\\\\', X, '\\\\', A), regex_replace('"', A, '\\"', B), regex_replace('\\n', B, '\\n', C), regex_replace('\\r', C, '\\r', E)])))`;

const COMPARE = String.raw`
// = and the comparisons on two lists or two maps, as the proposal's
// list-equal, map-equal, list-less-than and map-less-than define them.
implied_by(srl_equal_(A, B, T), [cdt_list_value(A, X), cdt_list_value(B, Y), cdt_list_equal(X, Y, T)])
implied_by(srl_equal_(A, B, T), [cdt_map_value(A, X), cdt_map_value(B, Y), cdt_map_equal(X, Y, T)])
implied_by(cdt_list_equal(X, Y, T), [srl_length(X, N), srl_length(Y, M), or([ne(N, M), unify(T, 'false')], [eq(N, M), cdt_elements_equal(X, Y, T)])])
fact(cdt_elements_equal([], [], 'true'))
implied_by(cdt_elements_equal([X, ...Xs], [Y, ...Ys], T), [cdt_element_equal(X, Y, E), cdt_elements_equal_(E, Xs, Ys, T)])
implied_by(cdt_elements_equal_('true', Xs, Ys, T), cdt_elements_equal(Xs, Ys, T))
fact(cdt_elements_equal_('false', _, _, 'false'))
// cdt_element_equal(X, Y, E): E is 'true', 'false' or 'error'.
implied_by(cdt_element_equal(X, Y, E), once(or([identical(X, 'null'), identical(Y, 'null'), unify(E, 'true')], [or(identical(X, 'null'), identical(Y, 'null')), unify(E, 'false')],
  [cdt_blank(X), cdt_blank(Y), not_identical(X, Y), unify(E, 'error')], srl_equal(X, Y, E), unify(E, 'error'))))
implied_by(cdt_map_equal(X, Y, T), [srl_length(X, N), srl_length(Y, M), or([ne(N, M), unify(T, 'false')], [eq(N, M), cdt_entries_equal(X, Y, 'ok', T)])])
fact(cdt_entries_equal([], _, 'ok', 'true'))
implied_by(cdt_entries_equal([[K, V1], ...Es], Y, F, T), [once(or([cdt_lookup(K, Y, V2), cdt_element_equal(V2, V1, E)], unify(E, 'false'))), cdt_entries_equal_(E, Es, Y, F, T)])
implied_by(cdt_entries_equal_('true', Es, Y, F, T), cdt_entries_equal(Es, Y, F, T))
fact(cdt_entries_equal_('false', _, _, _, 'false'))
implied_by(cdt_entries_equal_('error', Es, Y, _, T), cdt_entries_equal(Es, Y, 'error', T))
// The order of two lists or maps: '<' or '>' when one is less than the
// other, '=' when they are equal, and 'unordered' otherwise.
implied_by(srl_order_(A, B, O), [cdt_list_value(A, X), cdt_list_value(B, Y), cdt_list_less(X, Y, L), cdt_list_less(Y, X, G), cdt_order(L, G, 'list', X, Y, O)])
implied_by(srl_order_(A, B, O), [cdt_map_value(A, X), cdt_map_value(B, Y), cdt_map_less(X, Y, L), cdt_map_less(Y, X, G), cdt_order(L, G, 'map', X, Y, O)])
fact(cdt_order('true', _, _, _, _, '<'))
fact(cdt_order('false', 'true', _, _, _, '>'))
implied_by(cdt_order('false', 'false', K, X, Y, O), [cdt_same(K, X, Y, E), or([identical(E, 'true'), unify(O, '=')], [identical(E, 'false'), unify(O, 'unordered')])])
implied_by(cdt_same('list', X, Y, E), cdt_list_equal(X, Y, E))
implied_by(cdt_same('map', X, Y, E), cdt_map_equal(X, Y, E))
fact(cdt_list_less([], [], 'false'), cdt_list_less([], [_, ..._], 'true'), cdt_list_less([_, ..._], [], 'false'))
implied_by(cdt_list_less([X, ...Xs], [Y, ...Ys], T), [cdt_element_less(X, Y, S), cdt_list_less_(S, Xs, Ys, T)])
fact(cdt_list_less_('true', _, _, 'true'), cdt_list_less_('false', _, _, 'false'))
implied_by(cdt_list_less_('same', Xs, Ys, T), cdt_list_less(Xs, Ys, T))
// cdt_element_less(X, Y, S): S is 'true' or 'false' when X < Y decides, 'same'
// when they are equal, and 'error'.
// Two nulls, and two equal terms that < does not order, are the same; as
// the CDT test suite decides, unlike the proposal's text.
implied_by(cdt_element_less(X, Y, S), once(or([identical(X, 'null'), identical(Y, 'null'), unify(S, 'same')], [or(identical(X, 'null'), identical(Y, 'null')), unify(S, 'error')],
  [cdt_blank(X), cdt_blank(Y), unify(S, 'error')], [srl_order(X, Y, O), cdt_less_step(O, S)], [srl_equal(X, Y, 'true'), unify(S, 'same')], unify(S, 'error'))))
fact(cdt_less_step('<', 'true'), cdt_less_step('>', 'false'), cdt_less_step('=', 'same'), cdt_less_step('unordered', 'false'))
// Map entries ordered by key: IRIs first, then literals by datatype, lexical
// form and language tag.
implied_by(cdt_map_less(X, Y, T), [cdt_sorted(X, SX), cdt_sorted(Y, SY), cdt_map_less_(SX, SY, T)])
implied_by(cdt_sorted(Es, S), findall_sorted([R, K, V], [srl_member([K, V], Es), cdt_key_rank(K, R)], S))
implied_by(cdt_key_rank(iri(I), [0, I, '', '']), 'true')
implied_by(cdt_key_rank(N, [1, '${XSD}integer', T, '']), [is_int(N), number_chars(N, Cs), atom_chars(T, Cs)])
implied_by(cdt_key_rank(literal(X, datatype(D)), [1, D, X, '']), 'true')
implied_by(cdt_key_rank(literal(X, lang(Lg)), [1, '${RDF}langString', X, Lg]), 'true')
fact(cdt_map_less_([], [], 'false'), cdt_map_less_([], [_, ..._], 'true'), cdt_map_less_([_, ..._], [], 'false'))
implied_by(cdt_map_less_([[R1, K1, V1], ...Xs], [[R2, K2, V2], ...Ys], T), or([not_identical(K1, K2), compare(O, R1, R2), cdt_key_less(O, T)],
  [identical(K1, K2), cdt_element_less(V1, V2, S), cdt_map_less_step(S, Xs, Ys, T)]))
fact(cdt_key_less('<', 'true'), cdt_key_less('=', 'false'), cdt_key_less('>', 'false'))
fact(cdt_map_less_step('true', _, _, 'true'), cdt_map_less_step('false', _, _, 'false'))
implied_by(cdt_map_less_step('same', Xs, Ys, T), cdt_map_less_(Xs, Ys, T))
// The order of ORDER BY on two lists or two maps: by their elements, or
// entries ordered by key, a null below a term; then the longer one higher;
// then their lexical forms.
implied_by(cdt_rank_order(A, B, O), [once(or([cdt_list_value(A, X), cdt_list_value(B, Y), cdt_rank_items(X, Y, O1)],
  [cdt_map_value(A, M), cdt_map_value(B, N), cdt_sorted(M, X), cdt_sorted(N, Y), cdt_rank_entries(X, Y, O1)])), cdt_rank_last(O1, A, B, O)])
implied_by(cdt_rank_last(O1, literal(L1, _), literal(L2, _), O), once(or([not_identical(O1, '='), unify(O, O1)], compare(O, L1, L2))))
fact(cdt_rank_items([], [], '='), cdt_rank_items([], [_, ..._], '<'), cdt_rank_items([_, ..._], [], '>'))
implied_by(cdt_rank_items([X, ...Xs], [Y, ...Ys], O), [cdt_rank_element(X, Y, O1), or([identical(O1, '='), cdt_rank_items(Xs, Ys, O)], [not_identical(O1, '='), unify(O, O1)])])
implied_by(cdt_rank_element(X, Y, O), once(or([identical(X, 'null'), identical(Y, 'null'), unify(O, '=')], [identical(X, 'null'), unify(O, '<')], [identical(Y, 'null'), unify(O, '>')],
  [srl_equal(X, Y, 'true'), unify(O, '=')], srl_rank_order(X, Y, O))))
fact(cdt_rank_entries([], [], '='), cdt_rank_entries([], [_, ..._], '<'), cdt_rank_entries([_, ..._], [], '>'))
implied_by(cdt_rank_entries([[R1, K1, V1], ...Xs], [[R2, K2, V2], ...Ys], O), or([not_identical(K1, K2), compare(O, R1, R2)],
  [identical(K1, K2), cdt_rank_element(V1, V2, O1), or([identical(O1, '='), cdt_rank_entries(Xs, Ys, O)], [not_identical(O1, '='), unify(O, O1)])]))`;

const FUNCTIONS = String.raw`
// The functions on lists and maps, an error being a goal that fails.
implied_by(cdt_size(C, N), once(or([cdt_list_value(C, Xs), srl_length(Xs, N)], [cdt_map_value(C, Es), srl_length(Es, N)])))
implied_by(cdt_get(C, I, V), [once(or([cdt_list_value(C, Xs), srl_num(I, 'integer', N), srl_nth(N, Xs, V)], [cdt_map_value(C, Es), cdt_lookup(I, Es, V)])), not_identical(V, 'null')])
implied_by(cdt_head(C, X), [cdt_list_value(C, [X, ..._]), not_identical(X, 'null')])
implied_by(cdt_tail(C, R), [cdt_list_value(C, [_, ...Xs]), cdt_list_term(Xs, R)])
implied_by(cdt_reverse_list(C, R), [cdt_list_value(C, Xs), cdt_reverse(Xs, Ys), cdt_list_term(Ys, R)])
// cdt_subseq(C, I, N, R): N elements from the I-th on, or all of them for 'none'.
implied_by(cdt_subseq(C, I, N, R), [cdt_list_value(C, Xs), srl_length(Xs, Len), srl_num(I, 'integer', From), ge(From, 1), le(From, add(Len, 1)),
  is(Skip, sub(From, 1)), cdt_drop(Skip, Xs, Ys), once(or([identical(N, 'none'), unify(Zs, Ys)], [srl_num(N, 'integer', K), ge(K, 0), le(K, sub(Len, Skip)), cdt_take(K, Ys, Zs)])),
  cdt_list_term(Zs, R)])
fact(cdt_take(0, _, []))
implied_by(cdt_take(N, [X, ...T], [X, ...R]), [gt(N, 0), is(M, sub(N, 1)), cdt_take(M, T, R)])
// cdt_concat(Cs, R): one list is itself; more are joined in order.
implied_by(cdt_concat([C], C), cdt_list_value(C, _))
implied_by(cdt_concat(Cs, R), [not(unify(Cs, [_])), cdt_concat_(Cs, Xs), cdt_list_term(Xs, R)])
fact(cdt_concat_([], []))
implied_by(cdt_concat_([C, ...Cs], Xs), [cdt_list_value(C, Ys), cdt_concat_(Cs, Zs), cdt_append(Ys, Zs, Xs)])
fact(cdt_append([], L, L))
implied_by(cdt_append([X, ...T], L, [X, ...R]), cdt_append(T, L, R))
// A blank node is contained as itself, as the CDT test suite decides.
implied_by(cdt_contains(C, X, R), [cdt_list_value(C, Xs), once(or([cdt_blank(X), srl_member(Y, Xs), identical(Y, X), unify(B, 'true')],
  [not(cdt_blank(X)), srl_member(Y, Xs), not_identical(Y, 'null'), srl_equal(Y, X, 'true'), unify(B, 'true')], unify(B, 'false'))), srl_bool(B, R)])
implied_by(cdt_contains_key(C, K, R), [cdt_map_value(C, Es), once(or([cdt_lookup(K, Es, _), unify(B, 'true')], unify(B, 'false'))), srl_bool(B, R)])
implied_by(cdt_keys(C, R), [cdt_map_value(C, Es), findall(K, srl_member([K, _], Es), Ks), cdt_list_term(Ks, R)])
// cdt_merge(A, B, R): the entries of A, and those of B whose key A lacks.
implied_by(cdt_merge(A, B, R), [cdt_map_value(A, X), cdt_map_value(B, Y), findall([K, V], [srl_member([K, V], Y), not(cdt_lookup(K, X, _))], Z), cdt_append(X, Z, Es), cdt_map_term(Es, R)])
// cdt_put(C, K, V, R): V is 'null' when the value is missing or an error.
implied_by(cdt_put(C, K, V, R), [cdt_map_value(C, Es), cdt_map_key(K), cdt_without(K, Es, Fs), cdt_append(Fs, [[K, V]], Gs), cdt_map_term(Gs, R)])
implied_by(cdt_remove(C, K, R), [cdt_map_value(C, Es), once(or([cdt_map_key(K), cdt_without(K, Es, Fs), cdt_map_term(Fs, R)], [not(cdt_map_key(K)), unify(R, C)]))])
implied_by(cdt_without(K, Es, Fs), findall([K1, V], [srl_member([K1, V], Es), not_identical(K1, K)], Fs))
// cdt_make_map(Pairs, R): pairs [K, V] in order, K 'error' for an error; a
// pair whose key is no map key is left out, and a later one with the same
// key replaces an earlier one.
implied_by(cdt_make_map(Ps, R), [cdt_make_map_(Ps, [], Es), cdt_map_term(Es, R)])
fact(cdt_make_map_([], Es, Es))
implied_by(cdt_make_map_([[K, V], ...Ps], A, Es), [once(or([cdt_map_key(K), cdt_without(K, A, A1), cdt_append(A1, [[K, V]], B)], unify(B, A))), cdt_make_map_(Ps, B, Es)])
// FOLD: the rows of a group, each [V] or [K, V], V 'undef' for an error.
implied_by(cdt_fold_list(Rows, R), [findall(E, [srl_member([V], Rows), cdt_null(V, E)], Items), cdt_list_term(Items, R)])
implied_by(cdt_fold_map(Rows, R), [findall([K, E], [srl_member([K, V], Rows), not_identical(K, 'undef'), not(cdt_blank(K)), cdt_null(V, E)], Ps), cdt_make_map(Ps, R)])
implied_by(cdt_null(V, E), once(or([identical(V, 'undef'), unify(E, 'null')], unify(E, V))))
// UNFOLD: a list's elements, a map's keys, or with two variables, each
// element and its position or each key and its value; 'undef' for null,
// and for an error or another term, one solution binding neither.
implied_by(cdt_unfold(X, V), or([cdt_list_value(X, Xs), srl_member(E, Xs), cdt_unnull(E, V)], [cdt_map_value(X, Es), srl_member([V, _], Es)],
  [not(cdt_list_value(X, _)), not(cdt_map_value(X, _)), unify(V, 'undef')]))
implied_by(cdt_unfold(X, V, W), or([cdt_list_value(X, Xs), cdt_indexed(Xs, 1, E, W), cdt_unnull(E, V)], [cdt_map_value(X, Es), srl_member([V, E], Es), cdt_unnull(E, W)],
  [not(cdt_list_value(X, _)), not(cdt_map_value(X, _)), unify(V, 'undef'), unify(W, 'undef')]))
implied_by(cdt_unnull(E, V), once(or([identical(E, 'null'), unify(V, 'undef')], unify(V, E))))
fact(cdt_indexed([X, ..._], I, X, I))
implied_by(cdt_indexed([_, ...T], I, X, J), [is(K, add(I, 1)), cdt_indexed(T, K, X, J)])`;

// The library entries srl-functions.js adds to its definitions.
export const CDT_DEFINITIONS = {
  cdt: { text: [READ, WRITE, COMPARE].join('\n'), needs: ['srl_member', 'srl_distinct', 'srl_length', 'srl_equal', 'srl_order', 'srl_num', 'srl_aggregates'] },
  cdt_functions: { text: FUNCTIONS, needs: ['cdt', 'srl_nth', 'srl_bool'] },
};

// Whether a program's text or data names a list or map.
export const mentionsCdt = (text) => String(text).includes(CDT);

// The calls of the functions, by local name: the fixed number of arguments,
// or for a functional form or a call of a varying number, how to compile it.
const SIMPLE = { size: 1, get: 2, head: 1, tail: 1, reverse: 1, contains: 2, containsKey: 2, keys: 1, merge: 2, remove: 2 };
const GOALS = { containsKey: 'cdt_contains_key', reverse: 'cdt_reverse_list' };

// Compile a call of a cdt: function with the compiler of srl.js: its goals
// and the variable of its value.
export function cdtCall(compiler, local, expr, scope, Failure) {
  compiler.need('cdt_functions');
  const value = compiler.fresh('R');
  const evaluated = () => expr.args.map((a) => compiler.expression(a, scope));
  // An argument whose error a functional form keeps: its value, or fallback.
  const lenient = (a, fallback) => {
    const { goals, value: v } = compiler.expression(a, scope);
    const name = compiler.fresh('A');
    return { goals: [`once(or([${[...goals, `unify(${name}, ${v})`].join(', ')}], unify(${name}, ${fallback})))`], value: name };
  };
  const arity = (min, max = min) => {
    if (expr.args.length < min || expr.args.length > max) {
      throw new Failure(`cdt:${local} takes ${min === max ? min : `${min} or ${max}`} arguments, not ${expr.args.length}`);
    }
  };
  switch (local) {
    case 'List': {
      const items = expr.args.map((a) => lenient(a, "'null'"));
      return { goals: [...items.flatMap((a) => a.goals), `cdt_list_term([${items.map((a) => a.value).join(', ')}], ${value})`], value };
    }
    case 'Map': {
      if (expr.args.length % 2) return { goals: ["'fail'"], value };
      const items = expr.args.map((a, i) => lenient(a, i % 2 ? "'null'" : "'error'"));
      const pairs = [];
      for (let i = 0; i < items.length; i += 2) pairs.push(`[${items[i].value}, ${items[i + 1].value}]`);
      return { goals: [...items.flatMap((a) => a.goals), `cdt_make_map([${pairs.join(', ')}], ${value})`], value };
    }
    case 'put': {
      arity(2, 3);
      const [map, key] = evaluated().slice(0, 2);
      const v = expr.args.length === 3 ? lenient(expr.args[2], "'null'") : { goals: [], value: "'null'" };
      return { goals: [...map.goals, ...key.goals, ...v.goals, `cdt_put(${map.value}, ${key.value}, ${v.value}, ${value})`], value };
    }
    case 'concat': {
      const lists = evaluated();
      return { goals: [...lists.flatMap((a) => a.goals), `cdt_concat([${lists.map((a) => a.value).join(', ')}], ${value})`], value };
    }
    case 'subseq': {
      arity(2, 3);
      const args = evaluated();
      const count = args[2]?.value ?? "'none'";
      return { goals: [...args.flatMap((a) => a.goals), `cdt_subseq(${args[0].value}, ${args[1].value}, ${count}, ${value})`], value };
    }
    default: {
      if (!(local in SIMPLE)) return null;
      arity(SIMPLE[local]);
      const args = evaluated();
      return { goals: [...args.flatMap((a) => a.goals), `${GOALS[local] ?? `cdt_${local}`}(${[...args.map((a) => a.value), value].join(', ')})`], value };
    }
  }
}

// The lexical form of a list or map written in a document: each blank node
// labelled by label(node), the label the document gives it elsewhere, so
// that one node keeps one label inside and outside literals (Section 5.3).
export function exportCdtLexical(lexical, label) {
  if (!lexical.includes('_:')) return lexical;
  let out = '', rest = lexical;
  for (;;) {
    const ws = WS.exec(rest)[0];
    out += ws;
    rest = rest.slice(ws.length);
    if (!rest) return out;
    const m = TOKEN_RE.exec(rest);
    if (!m) return lexical;
    if (m[3]) out += label(blankNode(m[3]));
    else if (m[4] && nested(m[6])) {
      const text = stringText(m[4]), exported = exportCdtLexical(text, label);
      out += exported === text ? m[0] : `"${escape(exported)}"^^${m[6]}`;
    } else out += m[0];
    rest = rest.slice(m[0].length);
  }
}

// The blank node a label of a lexical form names, as cdt_blank_node reads it.
function blankNode(label) {
  const m = /^x((?:[0-9a-f]{6})+)x((?:[0-9a-f]{6})+)$/.exec(label);
  const text = (hex) => String.fromCodePoint(...hex.match(/.{6}/g).map((h) => parseInt(h, 16)));
  return m ? new Struct('bnode', [text(m[1]), text(m[2])]) : new Struct('bnode', ['cdt', label]);
}
