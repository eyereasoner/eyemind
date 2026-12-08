// Answers: each instance of a query() that holds.
struct('le:answer', 'Überfällig', iri('https://example.org/library#loan1'))
struct('le:answer', 'Erinnerungen', 'Ann')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'Überfällig', A), [struct('le:answer', 'Überfällig', iri('https://example.org/library#loan1'))])
called(struct('ist_an_dem_Tag_überfällig', B, date(2026, 11, 28)), [struct('ist_an_dem_Tag_überfällig', iri('https://example.org/library#loan1'), date(2026, 11, 28))])
called(struct('le:answer', 'Erinnerungen', C), [struct('le:answer', 'Erinnerungen', 'Ann')])
called(struct('erhält_an_dem_Tag_eine_Erinnerung', D, date(2026, 11, 28)), [struct('erhält_an_dem_Tag_eine_Erinnerung', 'Ann', date(2026, 11, 28))])
