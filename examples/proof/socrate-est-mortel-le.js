// Answers: each instance of a query() that holds.
struct('le:answer', 'mortels', 'Socrate')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'mortels', A), [struct('le:answer', 'mortels', 'Socrate')])
called(est_mortel(B), [est_mortel('Socrate')])
