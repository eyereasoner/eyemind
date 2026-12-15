// Checked answers: these follow from the input program and are every answer of its questions.
result_rdf(iri('http://example.org/map#Belgium'), iri('http://example.org/map#color'), iri('http://example.org/map#yellow'), 'default_graph')
result_rdf(iri('http://example.org/map#Netherlands'), iri('http://example.org/map#color'), iri('http://example.org/map#green'), 'default_graph')
result_rdf(iri('http://example.org/map#Luxemburg'), iri('http://example.org/map#color'), iri('http://example.org/map#green'), 'default_graph')
result_rdf(iri('http://example.org/map#France'), iri('http://example.org/map#color'), iri('http://example.org/map#blue'), 'default_graph')
result_rdf(iri('http://example.org/map#Germany'), iri('http://example.org/map#color'), iri('http://example.org/map#red'), 'default_graph')
result_rdf(iri('http://example.org/map#Italy'), iri('http://example.org/map#color'), iri('http://example.org/map#red'), 'default_graph')
result_rdf(iri('http://example.org/map#Denmark'), iri('http://example.org/map#color'), iri('http://example.org/map#green'), 'default_graph')
result_rdf(iri('http://example.org/map#Ireland'), iri('http://example.org/map#color'), iri('http://example.org/map#red'), 'default_graph')
result_rdf(iri('http://example.org/map#Greece'), iri('http://example.org/map#color'), iri('http://example.org/map#red'), 'default_graph')
result_rdf(iri('http://example.org/map#Spain'), iri('http://example.org/map#color'), iri('http://example.org/map#green'), 'default_graph')
result_rdf(iri('http://example.org/map#Portugal'), iri('http://example.org/map#color'), iri('http://example.org/map#red'), 'default_graph')
result_rdf(iri('http://example.org/map#Austria'), iri('http://example.org/map#color'), iri('http://example.org/map#yellow'), 'default_graph')
result_rdf(iri('http://example.org/map#Sweden'), iri('http://example.org/map#color'), iri('http://example.org/map#green'), 'default_graph')
result_rdf(iri('http://example.org/map#Finland'), iri('http://example.org/map#color'), iri('http://example.org/map#red'), 'default_graph')
result_rdf(iri('http://example.org/map#Cyprus'), iri('http://example.org/map#color'), iri('http://example.org/map#red'), 'default_graph')
result_rdf(iri('http://example.org/map#Malta'), iri('http://example.org/map#color'), iri('http://example.org/map#red'), 'default_graph')
result_rdf(iri('http://example.org/map#Poland'), iri('http://example.org/map#color'), iri('http://example.org/map#blue'), 'default_graph')
result_rdf(iri('http://example.org/map#Hungary'), iri('http://example.org/map#color'), iri('http://example.org/map#blue'), 'default_graph')
result_rdf(iri('http://example.org/map#Czech_Republic'), iri('http://example.org/map#color'), iri('http://example.org/map#green'), 'default_graph')
result_rdf(iri('http://example.org/map#Slovakia'), iri('http://example.org/map#color'), iri('http://example.org/map#red'), 'default_graph')
result_rdf(iri('http://example.org/map#Slovenia'), iri('http://example.org/map#color'), iri('http://example.org/map#green'), 'default_graph')
result_rdf(iri('http://example.org/map#Estonia'), iri('http://example.org/map#color'), iri('http://example.org/map#red'), 'default_graph')
result_rdf(iri('http://example.org/map#Latvia'), iri('http://example.org/map#color'), iri('http://example.org/map#green'), 'default_graph')
result_rdf(iri('http://example.org/map#Lithuania'), iri('http://example.org/map#color'), iri('http://example.org/map#red'), 'default_graph')
result_rdf(iri('http://example.org/map#Bulgaria'), iri('http://example.org/map#color'), iri('http://example.org/map#green'), 'default_graph')
result_rdf(iri('http://example.org/map#Romania'), iri('http://example.org/map#color'), iri('http://example.org/map#red'), 'default_graph')
result_rdf(iri('http://example.org/map#Croatia'), iri('http://example.org/map#color'), iri('http://example.org/map#red'), 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
