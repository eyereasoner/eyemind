// Answers: each instance of a query() that holds.
struct('le:answer', 'vacker')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'vacker'), [struct('le:answer', 'vacker')])
called(struct('är_vacker', 'Bubblan'), [struct('är_vacker', 'Bubblan')])
called(har_egenskapen_eller('Bubblan', A, B), [har_egenskapen_eller('Bubblan', 'grön', 'blå')])
