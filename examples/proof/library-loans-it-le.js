// Answers: each instance of a query() that holds.
struct('le:answer', 'ritardi', iri('https://example.org/library#loan1'))
struct('le:answer', 'promemoria', 'Ann')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'ritardi', A), [struct('le:answer', 'ritardi', iri('https://example.org/library#loan1'))])
called(struct('è_in_ritardo_il', B, date(2026, 11, 28)), [struct('è_in_ritardo_il', iri('https://example.org/library#loan1'), date(2026, 11, 28))])
called(struct('le:answer', 'promemoria', C), [struct('le:answer', 'promemoria', 'Ann')])
called(riceve_un_promemoria_il(D, date(2026, 11, 28)), [riceve_un_promemoria_il('Ann', date(2026, 11, 28))])
