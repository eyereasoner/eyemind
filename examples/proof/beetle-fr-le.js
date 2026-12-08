// Answers: each instance of a query() that holds.
struct('le:answer', 'belle')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'belle'), [struct('le:answer', 'belle')])
called(est_belle('la Coccinelle'), [est_belle('la Coccinelle')])
called(struct('possède_la_propriété_ou', 'la Coccinelle', A, B), [struct('possède_la_propriété_ou', 'la Coccinelle', 'verte', 'bleue')])
