// Halted: a contradiction() holds; the facts derived until then, ending with 'false'.
'false'

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step('false', clause(5), {V_account: iri('http://example.org/bank#bob'), V_balance: -5}, [rdf(iri('http://example.org/bank#bob'), iri('http://example.org/bank#balance'), -5, 'default_graph'), rdf(iri('http://example.org/bank#bob'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/bank#Account'), 'default_graph'), lt(-5, 0)])
