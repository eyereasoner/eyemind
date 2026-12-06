// Answers: each instance of a query() that holds.
struct('le:answer', 'sterfelijk', 'Socrates')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'sterfelijk', A), [struct('le:answer', 'sterfelijk', 'Socrates')])
called(is_sterfelijk(B), [is_sterfelijk('Socrates')])
