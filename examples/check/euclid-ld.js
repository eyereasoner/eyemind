// Checked answers: these follow from the input program and are every answer of its questions.
result_rdf(iri('http://example.org/euclid#pair_1071_462'), iri('http://example.org/euclid#gcd'), 21, 'default_graph')
result_rdf(iri('http://example.org/euclid#pair_35_64'), iri('http://example.org/euclid#gcd'), 1, 'default_graph')
result_rdf(iri('http://example.org/euclid#pair_48_180'), iri('http://example.org/euclid#gcd'), 12, 'default_graph')
result_rdf(iri('http://example.org/euclid#pair_1071_462'), iri('http://example.org/euclid#lcm'), 23562, 'default_graph')
result_rdf(iri('http://example.org/euclid#pair_35_64'), iri('http://example.org/euclid#lcm'), 2240, 'default_graph')
result_rdf(iri('http://example.org/euclid#pair_48_180'), iri('http://example.org/euclid#lcm'), 720, 'default_graph')
result_rdf(iri('http://example.org/euclid#pair_35_64'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/euclid#CoprimePair'), 'default_graph')
result_rdf(iri('http://example.org/euclid#fraction_1071_462'), iri('http://example.org/euclid#lowestDenominator'), 22, 'default_graph')
result_rdf(iri('http://example.org/euclid#fraction_10_7'), iri('http://example.org/euclid#lowestDenominator'), 7, 'default_graph')
result_rdf(iri('http://example.org/euclid#fraction_17_51'), iri('http://example.org/euclid#lowestDenominator'), 3, 'default_graph')
result_rdf(iri('http://example.org/euclid#fraction_84_126'), iri('http://example.org/euclid#lowestDenominator'), 3, 'default_graph')
result_rdf(iri('http://example.org/euclid#fraction_1071_462'), iri('http://example.org/euclid#lowestNumerator'), 51, 'default_graph')
result_rdf(iri('http://example.org/euclid#fraction_10_7'), iri('http://example.org/euclid#lowestNumerator'), 10, 'default_graph')
result_rdf(iri('http://example.org/euclid#fraction_17_51'), iri('http://example.org/euclid#lowestNumerator'), 1, 'default_graph')
result_rdf(iri('http://example.org/euclid#fraction_84_126'), iri('http://example.org/euclid#lowestNumerator'), 2, 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
