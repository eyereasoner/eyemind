// Answers: each instance of a query() that holds.
struct('le:answer', 'piękny')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'piękny'), [struct('le:answer', 'piękny')])
called(struct('jest_piękny', 'Garbus'), [struct('jest_piękny', 'Garbus')])
called(struct('ma_cechę_lub', 'Garbus', A, B), [struct('ma_cechę_lub', 'Garbus', 'zielony', 'niebieski')])
