// Answers: each instance of a query() that holds.
struct('le:answer', 'εκπρόθεσμοι', iri('https://example.org/library#loan1'))
struct('le:answer', 'υπενθυμίσεις', 'Ann')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'εκπρόθεσμοι', A), [struct('le:answer', 'εκπρόθεσμοι', iri('https://example.org/library#loan1'))])
called(struct('είναι_εκπρόθεσμος_στις', B, date(2026, 11, 28)), [struct('είναι_εκπρόθεσμος_στις', iri('https://example.org/library#loan1'), date(2026, 11, 28))])
called(struct('le:answer', 'υπενθυμίσεις', C), [struct('le:answer', 'υπενθυμίσεις', 'Ann')])
called(struct('λαμβάνει_υπενθύμιση_στις', D, date(2026, 11, 28)), [struct('λαμβάνει_υπενθύμιση_στις', 'Ann', date(2026, 11, 28))])
