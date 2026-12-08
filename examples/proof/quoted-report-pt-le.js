// Answers: each instance of a query() that holds.
struct('le:answer', 'rapport', iri('https://example.org/study/original'))
struct('le:answer', 'mesure', 6)

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'rapport', A), [struct('le:answer', 'rapport', iri('https://example.org/study/original'))])
called(struct('afirma_que_a_pontuação_de_marcha_é_para', B, 4, iri('https://example.org/study/milan')), [struct('afirma_que_a_pontuação_de_marcha_é_para', iri('https://example.org/study/original'), 4, iri('https://example.org/study/milan'))])
called(struct('le:graph_contains', graph([rdf(iri('https://example.org/study/milan'), iri('https://example.org/study/walkingScore'), 4)]), iri('https://example.org/study/milan'), iri('https://example.org/study/walkingScore'), 4), [struct('le:graph_contains', graph([rdf(iri('https://example.org/study/milan'), iri('https://example.org/study/walkingScore'), 4)]), iri('https://example.org/study/milan'), iri('https://example.org/study/walkingScore'), 4)])
called(struct('le:member', rdf(C, iri('https://example.org/study/walkingScore'), D), [rdf(iri('https://example.org/study/milan'), iri('https://example.org/study/walkingScore'), 4)]), [struct('le:member', rdf(iri('https://example.org/study/milan'), iri('https://example.org/study/walkingScore'), 4), [rdf(iri('https://example.org/study/milan'), iri('https://example.org/study/walkingScore'), 4)])])
called(struct('le:member', rdf(E, iri('https://example.org/study/walkingScore'), F), []), [])
called(struct('le:graph_value', iri('https://example.org/study/milan'), iri('https://example.org/study/milan')), [struct('le:graph_value', iri('https://example.org/study/milan'), iri('https://example.org/study/milan'))])
called(struct('le:graph_value', 4, 4), [struct('le:graph_value', 4, 4)])
called(struct('le:graph_contains', graph([rdf(iri('https://example.org/study/milan'), iri('https://example.org/study/walkingScore'), 6)]), iri('https://example.org/study/milan'), iri('https://example.org/study/walkingScore'), 4), [])
called(struct('le:member', rdf(G, iri('https://example.org/study/walkingScore'), H), [rdf(iri('https://example.org/study/milan'), iri('https://example.org/study/walkingScore'), 6)]), [struct('le:member', rdf(iri('https://example.org/study/milan'), iri('https://example.org/study/walkingScore'), 6), [rdf(iri('https://example.org/study/milan'), iri('https://example.org/study/walkingScore'), 6)])])
called(struct('le:graph_value', 6, 4), [])
called(struct('le:answer', 'mesure', I), [struct('le:answer', 'mesure', 6)])
