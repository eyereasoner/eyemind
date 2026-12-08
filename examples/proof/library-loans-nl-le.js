// Answers: each instance of a query() that holds.
struct('le:answer', 'te-laat', iri('https://example.org/library#loan1'))
struct('le:answer', 'herinneringen', 'Ann')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'te-laat', A), [struct('le:answer', 'te-laat', iri('https://example.org/library#loan1'))])
called(is_te_laat_op(B, date(2026, 11, 28)), [is_te_laat_op(iri('https://example.org/library#loan1'), date(2026, 11, 28))])
called(struct('le:answer', 'herinneringen', C), [struct('le:answer', 'herinneringen', 'Ann')])
called(krijgt_een_herinnering_op(D, date(2026, 11, 28)), [krijgt_een_herinnering_op('Ann', date(2026, 11, 28))])
