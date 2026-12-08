// Answers: each instance of a query() that holds.
struct('le:answer', 'retards', iri('https://example.org/library#loan1'))
struct('le:answer', 'rappels', 'Ann')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'retards', A), [struct('le:answer', 'retards', iri('https://example.org/library#loan1'))])
called(est_en_retard_le(B, date(2026, 11, 28)), [est_en_retard_le(iri('https://example.org/library#loan1'), date(2026, 11, 28))])
called(struct('le:answer', 'rappels', C), [struct('le:answer', 'rappels', 'Ann')])
called(struct('reçoit_un_rappel_le', D, date(2026, 11, 28)), [struct('reçoit_un_rappel_le', 'Ann', date(2026, 11, 28))])
