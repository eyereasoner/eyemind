// Answers: each instance of a query() that holds.
struct('le:answer', 'smuk')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'smuk'), [struct('le:answer', 'smuk')])
called(er_smuk('Boblen'), [er_smuk('Boblen')])
called(har_egenskaben_eller('Boblen', A, B), [har_egenskaben_eller('Boblen', 'grøn', 'blå')])
