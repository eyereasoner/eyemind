// Checked answers: these follow from the input program and are every answer of its questions.
result_rdf(iri('http://example.org/euler#v1'), iri('http://example.org/euler#degree'), 1, iri('http://example.org/euler#openChain'))
result_rdf(iri('http://example.org/euler#v1'), iri('http://example.org/euler#degree'), 4, iri('http://example.org/euler#sixVertices'))
result_rdf(iri('http://example.org/euler#v1'), iri('http://example.org/euler#degree'), 2, iri('http://example.org/euler#twoTriangles'))
result_rdf(iri('http://example.org/euler#v2'), iri('http://example.org/euler#degree'), 2, iri('http://example.org/euler#openChain'))
result_rdf(iri('http://example.org/euler#v2'), iri('http://example.org/euler#degree'), 4, iri('http://example.org/euler#sixVertices'))
result_rdf(iri('http://example.org/euler#v2'), iri('http://example.org/euler#degree'), 2, iri('http://example.org/euler#twoTriangles'))
result_rdf(iri('http://example.org/euler#v3'), iri('http://example.org/euler#degree'), 2, iri('http://example.org/euler#twoTriangles'))
result_rdf(iri('http://example.org/euler#v3'), iri('http://example.org/euler#degree'), 4, iri('http://example.org/euler#sixVertices'))
result_rdf(iri('http://example.org/euler#v4'), iri('http://example.org/euler#degree'), 4, iri('http://example.org/euler#sixVertices'))
result_rdf(iri('http://example.org/euler#v4'), iri('http://example.org/euler#degree'), 2, iri('http://example.org/euler#twoTriangles'))
result_rdf(iri('http://example.org/euler#v5'), iri('http://example.org/euler#degree'), 2, iri('http://example.org/euler#twoTriangles'))
result_rdf(iri('http://example.org/euler#v6'), iri('http://example.org/euler#degree'), 2, iri('http://example.org/euler#twoTriangles'))
result_rdf(iri('http://example.org/euler#v5'), iri('http://example.org/euler#degree'), 2, iri('http://example.org/euler#sixVertices'))
result_rdf(iri('http://example.org/euler#v6'), iri('http://example.org/euler#degree'), 4, iri('http://example.org/euler#sixVertices'))
result_rdf(iri('http://example.org/euler#v3'), iri('http://example.org/euler#degree'), 1, iri('http://example.org/euler#openChain'))
result_rdf(iri('http://example.org/euler#twoTriangles'), iri('http://example.org/euler#verdict'), iri('http://example.org/euler#disconnected'), 'default_graph')
result_rdf(iri('http://example.org/euler#openChain'), iri('http://example.org/euler#verdict'), iri('http://example.org/euler#oddDegree'), 'default_graph')
result_rdf(iri('http://example.org/euler#sixVertices'), iri('http://example.org/euler#verdict'), iri('http://example.org/euler#circuitExists'), 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
