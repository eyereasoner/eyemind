// Answers: each instance of a query() that holds.
struct('le:answer', 'mortais', 'Sócrates')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'mortais', A), [struct('le:answer', 'mortais', 'Sócrates')])
called(struct('é_mortal', B), [struct('é_mortal', 'Sócrates')])
