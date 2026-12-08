// Answers: each instance of a query() that holds.
struct('le:answer', 'milan', 4, iri('https://example.org/study/original'))
struct('le:answer', 'milan', 6, iri('https://example.org/study/corrected'))

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'milan', A, B), [struct('le:answer', 'milan', 4, iri('https://example.org/study/original')), struct('le:answer', 'milan', 6, iri('https://example.org/study/corrected'))])
