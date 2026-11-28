// Answers: each instance of a query() that holds.
struct('le:answer', 'overdue', iri('https://example.org/library#loan1'))
struct('le:answer', 'reminders', 'Ann')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'overdue', A), [struct('le:answer', 'overdue', iri('https://example.org/library#loan1'))])
called(is_overdue_on(B, date(2026, 11, 28)), [is_overdue_on(iri('https://example.org/library#loan1'), date(2026, 11, 28))])
called(struct('le:answer', 'reminders', C), [struct('le:answer', 'reminders', 'Ann')])
called(gets_a_reminder_on(D, date(2026, 11, 28)), [gets_a_reminder_on('Ann', date(2026, 11, 28))])
