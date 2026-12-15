// Checked answers: these follow from the input program and are every answer of its questions.
rdf(iri('https://example.org/family#Bob'), iri('https://example.org/family#parent'), iri('https://example.org/family#Charles'), 'default_graph')
rdf(iri('https://example.org/family#Bob'), iri('https://example.org/family#parent'), iri('https://example.org/family#Charlie'), 'default_graph')
rdf(iri('https://example.org/family#Charles'), iri('https://example.org/family#child'), iri('https://example.org/family#Bob'), 'default_graph')
rdf(iri('https://example.org/family#Charlie'), iri('https://example.org/family#child'), iri('https://example.org/family#Bob'), 'default_graph')
rdf(iri('https://example.org/family#Bob'), iri('https://example.org/family#child'), iri('https://example.org/family#Alice'), 'default_graph')
rdf(iri('https://example.org/family#Bob'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/family#Person'), 'default_graph')
rdf(iri('https://example.org/family#Alice'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/family#Person'), 'default_graph')
rdf(iri('https://example.org/family#Charles'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/family#Person'), 'default_graph')
rdf(iri('https://example.org/family#Charlie'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/family#Person'), 'default_graph')
rdf(iri('https://example.org/family#Alice'), iri('https://example.org/family#grandparent'), iri('https://example.org/family#Charles'), 'default_graph')
rdf(iri('https://example.org/family#Alice'), iri('https://example.org/family#grandparent'), iri('https://example.org/family#Charlie'), 'default_graph')
rdf(iri('https://example.org/family#Charles'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/family#Charlie'), 'default_graph')
rdf(iri('https://example.org/family#Charlie'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/family#Charles'), 'default_graph')
rdf(skolem(22, 'W_1', [iri('https://example.org/family#Charles'), iri('https://example.org/family#Charlie')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('https://example.org/family#Conflict'), 'default_graph')
rdf(skolem(22, 'W_1', [iri('https://example.org/family#Charles'), iri('https://example.org/family#Charlie')]), iri('https://example.org/family#left'), iri('https://example.org/family#Charles'), 'default_graph')
rdf(skolem(22, 'W_1', [iri('https://example.org/family#Charles'), iri('https://example.org/family#Charlie')]), iri('https://example.org/family#right'), iri('https://example.org/family#Charlie'), 'default_graph')
rdf(skolem(22, 'W_1', [iri('https://example.org/family#Charles'), iri('https://example.org/family#Charlie')]), iri('https://example.org/family#rule'), literal('eq-diff1', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
