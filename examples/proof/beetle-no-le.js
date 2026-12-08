// Answers: each instance of a query() that holds.
struct('le:answer', 'vakker')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'vakker'), [struct('le:answer', 'vakker')])
called(er_vakker('Bobla'), [er_vakker('Bobla')])
called(har_egenskapen_eller('Bobla', A, B), [har_egenskapen_eller('Bobla', 'grønn', 'blå')])
