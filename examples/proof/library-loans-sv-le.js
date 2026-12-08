// Answers: each instance of a query() that holds.
struct('le:answer', 'försenade', iri('https://example.org/library#loan1'))
struct('le:answer', 'påminnelser', 'Ann')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'försenade', A), [struct('le:answer', 'försenade', iri('https://example.org/library#loan1'))])
called(struct('är_försenat_den', B, date(2026, 11, 28)), [struct('är_försenat_den', iri('https://example.org/library#loan1'), date(2026, 11, 28))])
called(struct('le:answer', 'påminnelser', C), [struct('le:answer', 'påminnelser', 'Ann')])
called(struct('får_en_påminnelse_den', D, date(2026, 11, 28)), [struct('får_en_påminnelse_den', 'Ann', date(2026, 11, 28))])
