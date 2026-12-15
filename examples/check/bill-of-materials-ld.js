// Checked answers: these follow from the input program and are every answer of its questions.
result_rdf(iri('http://example.org/bom#bolt'), iri('http://example.org/bom#quantity'), 9, iri('http://example.org/bom#bicycle'))
result_rdf(iri('http://example.org/bom#chain'), iri('http://example.org/bom#quantity'), 1, iri('http://example.org/bom#bicycle'))
result_rdf(iri('http://example.org/bom#chainring'), iri('http://example.org/bom#quantity'), 1, iri('http://example.org/bom#bicycle'))
result_rdf(iri('http://example.org/bom#crank-arm'), iri('http://example.org/bom#quantity'), 2, iri('http://example.org/bom#bicycle'))
result_rdf(iri('http://example.org/bom#fork'), iri('http://example.org/bom#quantity'), 1, iri('http://example.org/bom#bicycle'))
result_rdf(iri('http://example.org/bom#frame'), iri('http://example.org/bom#quantity'), 1, iri('http://example.org/bom#bicycle'))
result_rdf(iri('http://example.org/bom#headset'), iri('http://example.org/bom#quantity'), 1, iri('http://example.org/bom#bicycle'))
result_rdf(iri('http://example.org/bom#hub'), iri('http://example.org/bom#quantity'), 2, iri('http://example.org/bom#bicycle'))
result_rdf(iri('http://example.org/bom#pedal'), iri('http://example.org/bom#quantity'), 2, iri('http://example.org/bom#bicycle'))
result_rdf(iri('http://example.org/bom#rim'), iri('http://example.org/bom#quantity'), 2, iri('http://example.org/bom#bicycle'))
result_rdf(iri('http://example.org/bom#saddle'), iri('http://example.org/bom#quantity'), 1, iri('http://example.org/bom#bicycle'))
result_rdf(iri('http://example.org/bom#spoke'), iri('http://example.org/bom#quantity'), 64, iri('http://example.org/bom#bicycle'))
result_rdf(iri('http://example.org/bom#tire'), iri('http://example.org/bom#quantity'), 2, iri('http://example.org/bom#bicycle'))
result_rdf(iri('http://example.org/bom#tube'), iri('http://example.org/bom#quantity'), 2, iri('http://example.org/bom#bicycle'))
result_rdf(iri('http://example.org/bom#bicycle'), iri('http://example.org/bom#rolledUpCost'), literal('625.3', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')
result_rdf(iri('http://example.org/bom#crankset'), iri('http://example.org/bom#rolledUpCost'), literal('59.95', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')
result_rdf(iri('http://example.org/bom#drivetrain'), iri('http://example.org/bom#rolledUpCost'), literal('106.7', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')
result_rdf(iri('http://example.org/bom#frame-assembly'), iri('http://example.org/bom#rolledUpCost'), literal('273.65', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')
result_rdf(iri('http://example.org/bom#wheel-assembly'), iri('http://example.org/bom#rolledUpCost'), literal('104.98', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
