// OWL 2 RL inference, including RDFS, compiled to standalone Logic Script.
// Rule names follow W3C OWL 2 RL/RDF tables 4–9:
// https://www.w3.org/TR/owl2-profiles/#Reasoning_in_OWL_2_RL_and_RDF_Graphs
// The common graph and output clauses are supplied by rdf-logic.js.
import { Struct } from './terms.js';
import { OWL as OWL_NS, XSD } from './namespaces.js';
import { write } from './writer.js';

const COMMON = String.raw`
const r = (name) => iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#' + name);
const s = (name) => iri('http://www.w3.org/2000/01/rdf-schema#' + name);
const o = (name) => iri('http://www.w3.org/2002/07/owl#' + name);
const t = (a, p, b) => rdf(a, p, b, G);
// RDFS class/property propagation.
implies([t(P, s('domain'), C), t(X, P, Y)], t(X, r('type'), C));
implies([t(P, s('range'), C), t(X, P, Y)], t(Y, r('type'), C));
implies([t(C, s('subClassOf'), D), t(X, r('type'), C)], t(X, r('type'), D));
implies([t(C, s('subClassOf'), D), t(D, s('subClassOf'), E)], t(C, s('subClassOf'), E));
implies([t(P, s('subPropertyOf'), Q), t(X, P, Y)], t(X, Q, Y));
implies([t(P, s('subPropertyOf'), Q), t(Q, s('subPropertyOf'), R)], t(P, s('subPropertyOf'), R));
for (const property of ['domain', 'range']) {
  implies([t(P, s(property), C), t(C, s('subClassOf'), D)], t(P, s(property), D));
  implies([t(Q, s(property), C), t(P, s('subPropertyOf'), Q)], t(P, s(property), C));
}
`;

const RDFS = String.raw`
// RDFS rules over the terms present in the input; no infinite vocabulary
// axioms or datatype value-space reasoning are added.
implies(rdf(S, P, O, G), t(P, r('type'), r('Property')));
implies(rdf(S, P, O, G), [t(S, r('type'), s('Resource')), t(O, r('type'), s('Resource'))]);
implies(t(X, r('type'), C), t(C, r('type'), s('Class')));
for (const property of ['subClassOf', 'domain', 'range']) {
  implies(t(X, s(property), C), t(C, r('type'), s('Class')));
}
for (const property of ['domain', 'range']) implies(t(P, s(property), C), t(P, r('type'), r('Property')));
implies(t(C, s('subClassOf'), D), t(C, r('type'), s('Class')));
implies(t(P, s('subPropertyOf'), Q), [t(P, r('type'), r('Property')), t(Q, r('type'), r('Property'))]);
implies(t(P, r('type'), r('Property')), t(P, s('subPropertyOf'), P));
implies(t(C, r('type'), s('Class')), [t(C, s('subClassOf'), C), t(C, s('subClassOf'), s('Resource'))]);
implies(t(P, r('type'), s('ContainerMembershipProperty')), t(P, s('subPropertyOf'), s('member')));
implies(t(D, r('type'), s('Datatype')), t(D, s('subClassOf'), s('Literal')));
`;

const OWL = String.raw`
// Equality (table 4). Generalized triples stay internal when their subject
// or predicate is a literal; RDF output only contains legal RDF triples.
implies(ent_node(X, G), t(X, o('sameAs'), X));
implies(t(X, o('sameAs'), Y), t(Y, o('sameAs'), X));
implies([t(X, o('sameAs'), Y), t(Y, o('sameAs'), Z)], t(X, o('sameAs'), Z));
implies([t(X, o('sameAs'), Y), t(X, P, Z)], t(Y, P, Z));
implies([t(P, o('sameAs'), Q), t(X, P, Y)], t(X, Q, Y));
implies([t(X, o('sameAs'), Y), t(Z, P, X)], t(Z, P, Y));
// eq-diff1
contradiction([t(X, o('sameAs'), Y), t(X, o('differentFrom'), Y)]);

// Finite, positive list relations also terminate on cyclic rdf:rest data.
implies(ent_graph(G), ent_list(r('nil'), G));
implies([t(L, r('first'), X), t(L, r('rest'), R), ent_list(R, G)], ent_list(L, G));
implies([ent_list(L, G), t(L, r('first'), X)], ent_member(L, X, G));
implies([ent_list(L, G), t(L, r('rest'), R), ent_member(R, X, G)], ent_member(L, X, G));
implies([ent_list(L, G), t(L, r('first'), X), t(L, r('rest'), R), ent_member(R, Y, G)], ent_pair(L, X, Y, G));
implies([ent_list(L, G), t(L, r('rest'), R), ent_pair(R, X, Y, G)], ent_pair(L, X, Y, G));
// eq-diff2, eq-diff3
for (const property of ['members', 'distinctMembers']) {
  contradiction([t(A, r('type'), o('AllDifferent')), t(A, o(property), L), ent_pair(L, X, Y, G), t(X, o('sameAs'), Y)]);
}

// Property axioms (table 5).
for (const property of [s('label'), s('comment'), s('seeAlso'), s('isDefinedBy'),
  o('deprecated'), o('versionInfo'), o('priorVersion'), o('backwardCompatibleWith'), o('incompatibleWith')]) {
  implies(ent_graph(G), t(property, r('type'), o('AnnotationProperty')));
}
implies([t(P, r('type'), o('FunctionalProperty')), t(X, P, Y), t(X, P, Z)], t(Y, o('sameAs'), Z));
implies([t(P, r('type'), o('InverseFunctionalProperty')), t(X, P, Z), t(Y, P, Z)], t(X, o('sameAs'), Y));
implies([t(P, r('type'), o('SymmetricProperty')), t(X, P, Y)], t(Y, P, X));
implies([t(P, r('type'), o('TransitiveProperty')), t(X, P, Y), t(Y, P, Z)], t(X, P, Z));
// prp-irp, prp-asyp, prp-pdw, prp-adp
contradiction([t(P, r('type'), o('IrreflexiveProperty')), t(X, P, X)]);
contradiction([t(P, r('type'), o('AsymmetricProperty')), t(X, P, Y), t(Y, P, X)]);
contradiction([t(P, o('propertyDisjointWith'), Q), t(X, P, Y), t(X, Q, Y)]);
contradiction([t(A, r('type'), o('AllDisjointProperties')), t(A, o('members'), L), ent_pair(L, P, Q, G), t(X, P, Y), t(X, Q, Y)]);
implies([t(P, o('inverseOf'), Q), t(X, P, Y)], t(Y, Q, X));
implies([t(P, o('inverseOf'), Q), t(X, Q, Y)], t(Y, P, X));
implies([t(L, r('first'), P), t(L, r('rest'), r('nil')), t(X, P, Y)], ent_chain(L, X, Y, G));
implies([t(L, r('first'), P), t(L, r('rest'), R), t(X, P, Y), ent_chain(R, Y, Z, G)], ent_chain(L, X, Z, G));
implies([t(P, o('propertyChainAxiom'), L), ent_chain(L, X, Y, G)], t(X, P, Y));
implies([t(C, o('hasKey'), L), t(X, r('type'), C), t(Y, r('type'), C)], ent_key_candidate(L, X, Y, G));
implies([ent_key_candidate(L, X, Y, G), t(L, r('rest'), R)], ent_key_candidate(R, X, Y, G));
implies(ent_key_candidate(r('nil'), X, Y, G), ent_key(r('nil'), X, Y, G));
implies([ent_key_candidate(L, X, Y, G), t(L, r('first'), P), t(L, r('rest'), R), t(X, P, V), t(Y, P, V), ent_key(R, X, Y, G)],
  ent_key(L, X, Y, G));
implies([t(C, o('hasKey'), L), t(X, r('type'), C), t(Y, r('type'), C), ent_key(L, X, Y, G)], t(X, o('sameAs'), Y));
// prp-npa1, prp-npa2
for (const property of ['targetIndividual', 'targetValue']) {
  contradiction([t(A, o('sourceIndividual'), X), t(A, o('assertionProperty'), P), t(A, o(property), Y), t(X, P, Y)]);
}

// Class expressions and class axioms (tables 6–7).
implies(ent_graph(G), [t(o('Thing'), r('type'), o('Class')), t(o('Nothing'), r('type'), o('Class'))]);
contradiction(t(X, r('type'), o('Nothing'))); // cls-nothing2
implies(ent_node(X, G), ent_all(r('nil'), X, G));
implies([t(L, r('first'), C), t(L, r('rest'), R), t(X, r('type'), C), ent_all(R, X, G)], ent_all(L, X, G));
implies([t(C, o('intersectionOf'), L), ent_list(L, G), ent_all(L, X, G)], t(X, r('type'), C));
implies([t(C, o('intersectionOf'), L), ent_member(L, D, G)], t(C, s('subClassOf'), D));
implies([t(C, o('unionOf'), L), ent_member(L, D, G)], t(D, s('subClassOf'), C));
implies([t(C, o('oneOf'), L), ent_member(L, X, G)], t(X, r('type'), C));
// cls-com, cax-dw
for (const property of ['complementOf', 'disjointWith']) {
  contradiction([t(C, o(property), D), t(X, r('type'), C), t(X, r('type'), D)]);
}
// cax-adc
contradiction([t(A, r('type'), o('AllDisjointClasses')), t(A, o('members'), L), ent_pair(L, C, D, G), t(X, r('type'), C), t(X, r('type'), D)]);
implies([t(C, o('someValuesFrom'), D), t(C, o('onProperty'), P), t(X, P, Y), t(Y, r('type'), D)], t(X, r('type'), C));
implies([t(C, o('someValuesFrom'), o('Thing')), t(C, o('onProperty'), P), t(X, P, Y)], t(X, r('type'), C));
implies([t(C, o('allValuesFrom'), D), t(C, o('onProperty'), P), t(X, r('type'), C), t(X, P, Y)], t(Y, r('type'), D));
implies([t(C, o('hasValue'), Y), t(C, o('onProperty'), P), t(X, r('type'), C)], t(X, P, Y));
implies([t(C, o('hasValue'), Y), t(C, o('onProperty'), P), t(X, P, Y)], t(X, r('type'), C));
for (const n of [0, 1]) {
  fact(ent_cardinality(n, n));
  implied_by(ent_cardinality(literal(V, datatype('http://www.w3.org/2001/XMLSchema#nonNegativeInteger')), n),
    regex_match('^[ \\t\\r\\n]*' + (n === 0 ? '[+-]?0+' : '[+]?0*1') + '[ \\t\\r\\n]*$', V));
}
// cls-maxc1
contradiction([t(C, o('maxCardinality'), N), ent_cardinality(N, 0), t(C, o('onProperty'), P), t(X, r('type'), C), t(X, P, Y)]);
implies([t(C, o('maxCardinality'), N), ent_cardinality(N, 1), t(C, o('onProperty'), P), t(X, r('type'), C), t(X, P, Y), t(X, P, Z)],
  t(Y, o('sameAs'), Z));
implies([t(C, o('maxQualifiedCardinality'), N), ent_cardinality(N, K), t(C, o('onProperty'), P), t(C, o('onClass'), D),
  t(X, r('type'), C), t(X, P, Y), t(Y, r('type'), D)], ent_qualified(C, K, X, P, Y, G));
implies([t(C, o('maxQualifiedCardinality'), N), ent_cardinality(N, K), t(C, o('onProperty'), P), t(C, o('onClass'), o('Thing')),
  t(X, r('type'), C), t(X, P, Y)], ent_qualified(C, K, X, P, Y, G));
contradiction(ent_qualified(C, 0, X, P, Y, G)); // cls-maxqc1, cls-maxqc2
implies([ent_qualified(C, 1, X, P, Y, G), ent_qualified(C, 1, X, P, Z, G)], t(Y, o('sameAs'), Z));

// Schema vocabulary (table 9).
implies(t(C, r('type'), o('Class')), [t(C, s('subClassOf'), C), t(C, o('equivalentClass'), C),
  t(C, s('subClassOf'), o('Thing')), t(o('Nothing'), s('subClassOf'), C)]);
for (const [equivalent, sub] of [['equivalentClass', 'subClassOf'], ['equivalentProperty', 'subPropertyOf']]) {
  implies(t(C, o(equivalent), D), [t(C, s(sub), D), t(D, s(sub), C)]);
  implies([t(C, s(sub), D), t(D, s(sub), C)], t(C, o(equivalent), D));
}
for (const kind of ['ObjectProperty', 'DatatypeProperty']) {
  implies(t(P, r('type'), o(kind)), [t(P, s('subPropertyOf'), P), t(P, o('equivalentProperty'), P)]);
}
for (const kind of ['hasValue', 'someValuesFrom', 'allValuesFrom']) {
  if (kind !== 'hasValue') implies([t(C, o(kind), Y), t(C, o('onProperty'), P), t(D, o(kind), Z),
    t(D, o('onProperty'), P), t(Y, s('subClassOf'), Z)], t(C, s('subClassOf'), D));
  implies([t(C, o(kind), Y), t(C, o('onProperty'), P), t(D, o(kind), Y), t(D, o('onProperty'), Q), t(P, s('subPropertyOf'), Q)],
    kind === 'allValuesFrom' ? t(D, s('subClassOf'), C) : t(C, s('subClassOf'), D));
}
`;

const ADDITIONS = String.raw`
// Explicit differences, disjoint lists and reflexive properties also yield
// useful positive consequences.
implies(t(X, o('differentFrom'), Y), t(Y, o('differentFrom'), X));
implies([t(P, r('type'), o('ReflexiveProperty')), ent_node(X, G), ent_resource(X)], t(X, P, X));
for (const property of ['members', 'distinctMembers']) {
  implies([t(A, r('type'), o('AllDifferent')), t(A, o(property), L), ent_pair(L, X, Y, G)],
    [t(X, o('differentFrom'), Y), t(Y, o('differentFrom'), X)]);
}
implies([t(A, r('type'), o('AllDisjointClasses')), t(A, o('members'), L), ent_pair(L, X, Y, G)],
  [t(X, o('disjointWith'), Y), t(Y, o('disjointWith'), X)]);
implies([t(A, r('type'), o('AllDisjointProperties')), t(A, o('members'), L), ent_pair(L, X, Y, G)],
  [t(X, o('propertyDisjointWith'), Y), t(Y, o('propertyDisjointWith'), X)]);
implies([t(P, o('propertyDisjointWith'), Q), t(X, P, V), t(Y, Q, V)], t(X, o('differentFrom'), Y));
implies([t(P, o('propertyDisjointWith'), Q), t(X, P, V), t(X, Q, W)], t(V, o('differentFrom'), W));
implies([t(P, r('type'), o('FunctionalProperty')), t(X, P, V), t(V, o('differentFrom'), W), t(Y, P, W)], t(X, o('differentFrom'), Y));
// The datatype map (dt-type1): every supported datatype, and rdfs:Literal.
implies([ent_graph(G), rv_supported(D)], t(D, r('type'), s('Datatype')));
implies(ent_graph(G), t(s('Literal'), r('type'), s('Datatype')));
implies([rdf(_, _, T, G), rv_literal(T)], ent_literal(T, G));
// A literal is an instance of its own datatype and of every supported
// datatype whose value space holds its value (dt-type2), and a literal typed
// with a supported datatype that does not hold its value is a contradiction.
implies([ent_literal(T, G), rv_datatype(T, D), rv_valid(T)], t(T, r('type'), D));
implies([ent_literal(T, G), rv_supported(D), rv_member(T, D)], t(T, r('type'), D));
// dt-not-type
contradiction([ent_literal(T, G), rdf(T, r('type'), D, G), rv_supported(D), not(rv_member(T, D))]);
`;

const QUALIFIED = String.raw`
// Qualified datatype restrictions use value-space membership as well.
implies([t(C, o('maxQualifiedCardinality'), N), ent_cardinality(N, K), t(C, o('onProperty'), P), t(C, o('onDataRange'), D),
  t(X, r('type'), C), t(X, P, V), rv_member(V, D)], ent_qualified(C, K, X, P, V, G));
`;

const KEYED_LITERALS = String.raw`
// Literals with the same value (dt-eq) meet through a key: identical terms
// for equal values. So their number of pairs does not matter.
implies([rdf(_, _, T, G), ent_value(T, K)], ent_keyed(K, T, G));
implies([ent_keyed(K, A, G), ent_keyed(K, B, G), not_identical(A, B)], t(A, o('sameAs'), B));
implied_by(ent_value(T, ent_number(N)), [rv_exact(T), srl_num(T, _, V), srl_decimal_value(V, D), srl_decimal_normal(D, N)]);
implied_by(ent_value(T, ent_boolean(V)), rv_boolean(T, V));
implied_by(ent_value(T, ent_text(V)), rv_text_value(T, V));
implied_by(ent_value(T, ent_other(Space, K)), [rv_value(T, Space, V), ent_value_key(Space, V, K)]);
implied_by(ent_value_key(Space, V, K), [rv_binary_type(Space), or([eq(V, 0), unify(K, 0)], [ne(V, 0), unify(K, V)])]);
implied_by(ent_value_key(temporal(_, _), V, K), [srl_decimal_value(V, D), srl_decimal_normal(D, K)]);
implied_by(ent_value_key(Space, V, V), rv_identity_space(Space));
// Values of one space with different keys differ, but NaN differs from none.
implied_by(ent_apart(ent_number(V), ent_number(W)), not_identical(V, W));
implied_by(ent_apart(ent_boolean(V), ent_boolean(W)), not_identical(V, W));
implied_by(ent_apart(ent_text(V), ent_text(W)), not_identical(V, W));
implied_by(ent_apart(ent_other(Space, V), ent_other(Space, W)), [not_identical(V, W), ent_comparable(Space, V), ent_comparable(Space, W)]);
implied_by(ent_comparable(Space, V), [rv_binary_type(Space), eq(V, V)]);
implied_by(ent_comparable(Space, _), rv_identity_space(Space));
fact(ent_comparable(temporal(_, _), _));
// Almost all literals have different values (dt-diff), so that is concluded
// only where a rule can use it: for literals that are the same, for one that
// a resource is the same as, and for the values of a functional property.
// What the other pairs would add is that owl:differentFrom is a property.
// Only literals of the input are tried for that: once takes the first pair,
// and a proof can establish the order of the input's facts in any program.
implies([ent_base(_, _, T, G), ent_value(T, K)], ent_stated(K, G));
implies([ent_graph(G), once([ent_stated(K, G), ent_stated(L, G), ent_apart(K, L)])], t(o('differentFrom'), r('type'), r('Property')));
implies([t(A, o('sameAs'), B), ent_keyed(K, A, G), ent_keyed(L, B, G), ent_apart(K, L)], t(A, o('differentFrom'), B));
implies([t(X, o('sameAs'), A), ent_resource(X), ent_keyed(K, A, G), ent_keyed(L, B, G), ent_apart(K, L)], t(A, o('differentFrom'), B));
implies([t(P, r('type'), o('FunctionalProperty')), t(X, P, V), ent_keyed(K, V, G), t(Y, P, W), ent_keyed(L, W, G), ent_apart(K, L)], t(V, o('differentFrom'), W));
`;

export const owl2rlRules = COMMON + RDFS + OWL + ADDITIONS + KEYED_LITERALS + QUALIFIED;

// The OWL terms that constrain or define something and that no rule above
// reads, since the profile leaves them out: properties, and the empty
// properties, which also matter as the object of a triple.
const UNREAD = new Set(['cardinality', 'minCardinality', 'qualifiedCardinality', 'minQualifiedCardinality', 'hasSelf', 'disjointUnionOf',
  'onProperties', 'onDatatype', 'withRestrictions', 'datatypeComplementOf']);
const EMPTY_PROPERTIES = new Set(['bottomObjectProperty', 'bottomDataProperty']);
const MAXIMA = new Set(['maxCardinality', 'maxQualifiedCardinality']);
const owlName = (term) => (term instanceof Struct && term.name === 'iri' && term.args[0].startsWith(OWL_NS) ? term.args[0].slice(OWL_NS.length) : null);

// Whether ent_cardinality reads this value as 0 or 1.
const zeroOrOne = (term) => term === 0n || term === 1n || (term instanceof Struct && term.name === 'literal' &&
  term.args[1]?.name === 'datatype' && term.args[1].args[0] === `${XSD}nonNegativeInteger` && /^[ \t\r\n]*(?:[+-]?0+|\+?0*1)[ \t\r\n]*$/.test(term.args[0]));

// A warning for each of these terms the data uses, so that nobody takes a
// constraint to be in force that is not.
export function owl2rlWarnings(quads) {
  const found = new Set();
  for (const [, predicate, object] of quads) {
    const name = owlName(predicate), value = owlName(object);
    if (UNREAD.has(name) || EMPTY_PROPERTIES.has(name)) found.add(`owl:${name}`);
    else if (MAXIMA.has(name) && !zeroOrOne(object)) {
      const literal = object instanceof Struct && object.name === 'literal' ? JSON.stringify(object.args[0]) : write(object);
      const datatype = object instanceof Struct && object.name === 'literal' && object.args[1]?.name === 'datatype' ? `^^${object.args[1].args[0].replace(XSD, 'xsd:')}` : '';
      found.add(`owl:${name} with the value ${literal}${datatype}`);
    }
    if (EMPTY_PROPERTIES.has(value)) found.add(`owl:${value}`);
  }
  return [...found].map((term) => `--owl2rl has no rule for ${term}, so its meaning is not applied`);
}
