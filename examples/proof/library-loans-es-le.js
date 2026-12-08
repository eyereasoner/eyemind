// Answers: each instance of a query() that holds.
struct('le:answer', 'atrasos', iri('https://example.org/library#loan1'))
struct('le:answer', 'avisos', 'Ann')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'atrasos', A), [struct('le:answer', 'atrasos', iri('https://example.org/library#loan1'))])
called(struct('está_atrasado_el', B, date(2026, 11, 28)), [struct('está_atrasado_el', iri('https://example.org/library#loan1'), date(2026, 11, 28))])
called(struct('le:answer', 'avisos', C), [struct('le:answer', 'avisos', 'Ann')])
called(recibe_un_aviso_el(D, date(2026, 11, 28)), [recibe_un_aviso_el('Ann', date(2026, 11, 28))])
