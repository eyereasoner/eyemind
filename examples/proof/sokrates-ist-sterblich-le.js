// Answers: each instance of a query() that holds.
struct('le:answer', 'Sterblich', 'Sokrates')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'Sterblich', A), [struct('le:answer', 'Sterblich', 'Sokrates')])
called(ist_sterblich(B), [ist_sterblich('Sokrates')])
