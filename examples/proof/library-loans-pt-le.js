// Answers: each instance of a query() that holds.
struct('le:answer', 'atrasos', iri('https://example.org/library#loan1'))
struct('le:answer', 'avisos', 'Ann')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'atrasos', A), [struct('le:answer', 'atrasos', iri('https://example.org/library#loan1'))])
called(struct('está_em_atraso_em', B, date(2026, 11, 28)), [struct('está_em_atraso_em', iri('https://example.org/library#loan1'), date(2026, 11, 28))])
called(struct('le:answer', 'avisos', C), [struct('le:answer', 'avisos', 'Ann')])
called(recebe_um_aviso_em(D, date(2026, 11, 28)), [recebe_um_aviso_em('Ann', date(2026, 11, 28))])
