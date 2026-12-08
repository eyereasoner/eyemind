// Answers: each instance of a query() that holds.
struct('le:answer', 'schön')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'schön'), [struct('le:answer', 'schön')])
called(struct('ist_schön', 'der Käfer'), [struct('ist_schön', 'der Käfer')])
called(hat_die_Eigenschaft_oder('der Käfer', A, B), [hat_die_Eigenschaft_oder('der Käfer', 'grün', 'blau')])
