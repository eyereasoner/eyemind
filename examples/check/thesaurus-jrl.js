// Checked answers: these follow from the input program and are every answer of its questions.
rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('https://example.org/transport#scheme'), 'default_graph')
rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/transport#activeTravel'), 'default_graph')
rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('https://example.org/transport#cycling'), 'default_graph')
rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/transport#travel'), 'default_graph')
rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/transport#activeTravel'), 'default_graph')
rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('https://example.org/transport#travel'), 'default_graph')
rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/transport#activeTravel'), 'default_graph')
rdf(iri('https://example.org/transport#activeTravel'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/transport#cycling'), 'default_graph')
rdf(iri('https://example.org/transport#travel'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('https://example.org/transport#cycling'), 'default_graph')
rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#related'), iri('https://example.org/transport#walking'), 'default_graph')
rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#biking'), 'default_graph')
rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#cycling'), 'default_graph')
rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#cycling'), 'default_graph')
rdf(iri('https://example.org/transport#bikeTravel'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')
rdf(iri('https://example.org/transport#biking'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#biking'), 'default_graph')
rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#cycling'), 'default_graph')
rdf(iri('https://example.org/transport#cycling'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/transport#bikeTravel'), 'default_graph')
rdf(iri('https://example.org/transport#activeModes'), iri('http://www.w3.org/2004/02/skos/core#member'), iri('https://example.org/transport#cycling'), 'default_graph')
rdf(iri('https://example.org/transport#activeModes'), iri('http://www.w3.org/2004/02/skos/core#member'), iri('https://example.org/transport#walking'), 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
