// Checked answers: these follow from the input program and are every answer of its questions.
result_rdf(iri('http://example.org/city-data#asthma-risk-map'), iri('http://example.org/city-data#dependsOnRestricted'), iri('http://example.org/city-data#hospital-admissions'), 'default_graph')
result_rdf(iri('http://example.org/city-data#risk-dashboard'), iri('http://example.org/city-data#dependsOnRestricted'), iri('http://example.org/city-data#hospital-admissions'), 'default_graph')
result_rdf(iri('http://example.org/city-data#asthma-risk-map'), iri('http://example.org/city-data#inheritsLicence'), iri('http://example.org/city-data#restricted-health-licence'), 'default_graph')
result_rdf(iri('http://example.org/city-data#risk-dashboard'), iri('http://example.org/city-data#inheritsLicence'), iri('http://example.org/city-data#restricted-health-licence'), 'default_graph')
result_rdf(iri('http://example.org/city-data#asthma-risk-map'), iri('http://example.org/city-data#responsibleAgent'), iri('http://example.org/city-data#open-data-team'), 'default_graph')
result_rdf(iri('http://example.org/city-data#risk-dashboard'), iri('http://example.org/city-data#responsibleAgent'), iri('http://example.org/city-data#press-office'), 'default_graph')
result_rdf(iri('http://example.org/city-data#asthma-risk-map'), iri('http://example.org/city-data#responsibleAgent'), iri('http://example.org/city-data#ben'), 'default_graph')
result_rdf(iri('http://example.org/city-data#risk-dashboard'), iri('http://example.org/city-data#responsibleAgent'), iri('http://example.org/city-data#cleo'), 'default_graph')
result_rdf(iri('http://example.org/city-data#monthly-air-report'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/city-data#ClearForRelease'), 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
