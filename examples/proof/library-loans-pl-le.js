// Answers: each instance of a query() that holds.
struct('le:answer', 'po-terminie', iri('https://example.org/library#loan1'))
struct('le:answer', 'przypomnienia', 'Ann')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'po-terminie', A), [struct('le:answer', 'po-terminie', iri('https://example.org/library#loan1'))])
called(jest_po_terminie_dnia(B, date(2026, 11, 28)), [jest_po_terminie_dnia(iri('https://example.org/library#loan1'), date(2026, 11, 28))])
called(struct('le:answer', 'przypomnienia', C), [struct('le:answer', 'przypomnienia', 'Ann')])
called(otrzymuje_przypomnienie_dnia(D, date(2026, 11, 28)), [otrzymuje_przypomnienie_dnia('Ann', date(2026, 11, 28))])
