// Answers: each instance of a query() that holds.
struct('le:answer', 'mortali', 'Socrate')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'mortali', A), [struct('le:answer', 'mortali', 'Socrate')])
called(struct('è_mortale', B), [struct('è_mortale', 'Socrate')])
