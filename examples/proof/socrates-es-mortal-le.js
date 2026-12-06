// Answers: each instance of a query() that holds.
struct('le:answer', 'mortales', 'Sócrates')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'mortales', A), [struct('le:answer', 'mortales', 'Sócrates')])
called(es_mortal(B), [es_mortal('Sócrates')])
