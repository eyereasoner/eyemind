// Answers: each instance of a query() that holds.
struct('le:answer', 'egenskap', 'grön')
struct('le:answer', 'trevlig')
struct('le:answer', 'egenskap', 'trevlig')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(har_egenskapen('Bubblan', 'grön'), clause(8), {X: 'Bubblan', Y: 'grön', Z: 'blå'}, [har_egenskapen_eller('Bubblan', 'grön', 'blå'), utesluter_egenskapen('Bubblan', 'blå')])
step(har_egenskapen_eller('Bubblan', 'grön', 'blå'), clause(5), {X: 'Bubblan'}, [struct('är_en_bil', 'Bubblan')])
step(utesluter_egenskapen('Bubblan', 'blå'), clause(7), {Y: 'blå', Z: 'vacker', X: 'Bubblan'}, [implicerar('blå', 'vacker'), utesluter_egenskapen('Bubblan', 'vacker')])
step(utesluter_egenskapen('Bubblan', 'vacker'), clause(6), {X: 'Bubblan'}, [struct('är_en_bil', 'Bubblan')])
step(har_egenskapen('Bubblan', 'trevlig'), clause(8), {X: 'Bubblan', Y: 'trevlig', Z: 'söt'}, [har_egenskapen_eller('Bubblan', 'trevlig', 'söt'), utesluter_egenskapen('Bubblan', 'söt')])
step(har_egenskapen_eller('Bubblan', 'trevlig', 'söt'), clause(10), {X: 'Bubblan', W: 'grön', Y: 'trevlig', Z: 'söt'}, [har_egenskapen('Bubblan', 'grön'), implicerar_eller('grön', 'trevlig', 'söt')])
step(utesluter_egenskapen('Bubblan', 'söt'), clause(7), {Y: 'söt', Z: 'vacker', X: 'Bubblan'}, [implicerar('söt', 'vacker'), utesluter_egenskapen('Bubblan', 'vacker')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(har_egenskapen(A, B), [har_egenskapen('Bubblan', 'grön'), har_egenskapen('Bubblan', 'trevlig')])
derived(har_egenskapen_eller(A, B, C), [har_egenskapen_eller('Bubblan', 'grön', 'blå'), har_egenskapen_eller('Bubblan', 'trevlig', 'söt')])
derived(utesluter_egenskapen(A, B), [utesluter_egenskapen('Bubblan', 'vacker'), utesluter_egenskapen('Bubblan', 'söt'), utesluter_egenskapen('Bubblan', 'blå')])
called(struct('le:answer', 'trevlig'), [struct('le:answer', 'trevlig')])
called(struct('är_trevlig', 'Bubblan'), [struct('är_trevlig', 'Bubblan')])
called(har_egenskapen('Bubblan', 'trevlig'), [har_egenskapen('Bubblan', 'trevlig')])
called(har_egenskapen_eller(A, B, C), [har_egenskapen_eller('Bubblan', 'grön', 'blå'), har_egenskapen_eller('Bubblan', 'trevlig', 'söt')])
called(utesluter_egenskapen('Bubblan', 'blå'), [utesluter_egenskapen('Bubblan', 'blå')])
called(utesluter_egenskapen('Bubblan', 'söt'), [utesluter_egenskapen('Bubblan', 'söt')])
called(utesluter_egenskapen('Bubblan', 'grön'), [])
called(utesluter_egenskapen('Bubblan', 'trevlig'), [])
called(har_egenskapen(D, E), [har_egenskapen('Bubblan', 'grön'), har_egenskapen('Bubblan', 'trevlig')])
called(utesluter_egenskapen(F, 'vacker'), [utesluter_egenskapen('Bubblan', 'vacker')])
called(struct('le:answer', 'egenskap', G), [struct('le:answer', 'egenskap', 'grön'), struct('le:answer', 'egenskap', 'trevlig')])
called(har_egenskapen('Bubblan', H), [har_egenskapen('Bubblan', 'grön'), har_egenskapen('Bubblan', 'trevlig')])
