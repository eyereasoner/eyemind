// Checked answers: these follow from the input program and are every answer of its questions.
inf(iri('http://example.org/collection-nesting#test'), iri('http://example.org/collection-nesting#first'), 1)
inf(iri('http://example.org/collection-nesting#test'), iri('http://example.org/collection-nesting#second'), bnode('srl', 'b3'))
inf(iri('http://example.org/collection-nesting#test'), iri('http://example.org/collection-nesting#secondProperty'), iri('http://example.org/collection-nesting#q'))
inf(iri('http://example.org/collection-nesting#test'), iri('http://example.org/collection-nesting#thirdFirst'), 2)
inf(bnode('srl', 'b1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 1)
inf(bnode('srl', 'b1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), bnode('srl', 'b2'))
inf(bnode('srl', 'b3'), iri('http://example.org/collection-nesting#p'), iri('http://example.org/collection-nesting#q'))
inf(bnode('srl', 'b2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), bnode('srl', 'b3'))
inf(bnode('srl', 'b2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), bnode('srl', 'b4'))
inf(bnode('srl', 'b5'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), 2)
inf(bnode('srl', 'b5'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'))
inf(bnode('srl', 'b4'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), bnode('srl', 'b5'))
inf(bnode('srl', 'b4'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'))
inf(iri('http://example.org/collection-nesting#root'), iri('http://example.org/collection-nesting#nested'), bnode('srl', 'b1'))

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
