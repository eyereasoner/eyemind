// Answers: each instance of a query() that holds.
struct('le:answer', 'egenskap', 'grønn')
struct('le:answer', 'trivelig')
struct('le:answer', 'egenskap', 'trivelig')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(har_egenskapen('Bobla', 'grønn'), clause(8), {X: 'Bobla', Y: 'grønn', Z: 'blå'}, [har_egenskapen_eller('Bobla', 'grønn', 'blå'), utelukker_egenskapen('Bobla', 'blå')])
step(har_egenskapen_eller('Bobla', 'grønn', 'blå'), clause(5), {X: 'Bobla'}, [er_en_bil('Bobla')])
step(utelukker_egenskapen('Bobla', 'blå'), clause(7), {Y: 'blå', Z: 'vakker', X: 'Bobla'}, [impliserer('blå', 'vakker'), utelukker_egenskapen('Bobla', 'vakker')])
step(utelukker_egenskapen('Bobla', 'vakker'), clause(6), {X: 'Bobla'}, [er_en_bil('Bobla')])
step(har_egenskapen('Bobla', 'trivelig'), clause(8), {X: 'Bobla', Y: 'trivelig', Z: 'pen'}, [har_egenskapen_eller('Bobla', 'trivelig', 'pen'), utelukker_egenskapen('Bobla', 'pen')])
step(har_egenskapen_eller('Bobla', 'trivelig', 'pen'), clause(10), {X: 'Bobla', W: 'grønn', Y: 'trivelig', Z: 'pen'}, [har_egenskapen('Bobla', 'grønn'), impliserer_eller('grønn', 'trivelig', 'pen')])
step(utelukker_egenskapen('Bobla', 'pen'), clause(7), {Y: 'pen', Z: 'vakker', X: 'Bobla'}, [impliserer('pen', 'vakker'), utelukker_egenskapen('Bobla', 'vakker')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(har_egenskapen(A, B), [har_egenskapen('Bobla', 'grønn'), har_egenskapen('Bobla', 'trivelig')])
derived(har_egenskapen_eller(A, B, C), [har_egenskapen_eller('Bobla', 'grønn', 'blå'), har_egenskapen_eller('Bobla', 'trivelig', 'pen')])
derived(utelukker_egenskapen(A, B), [utelukker_egenskapen('Bobla', 'vakker'), utelukker_egenskapen('Bobla', 'pen'), utelukker_egenskapen('Bobla', 'blå')])
called(struct('le:answer', 'trivelig'), [struct('le:answer', 'trivelig')])
called(er_trivelig('Bobla'), [er_trivelig('Bobla')])
called(har_egenskapen('Bobla', 'trivelig'), [har_egenskapen('Bobla', 'trivelig')])
called(har_egenskapen_eller(A, B, C), [har_egenskapen_eller('Bobla', 'grønn', 'blå'), har_egenskapen_eller('Bobla', 'trivelig', 'pen')])
called(utelukker_egenskapen('Bobla', 'blå'), [utelukker_egenskapen('Bobla', 'blå')])
called(utelukker_egenskapen('Bobla', 'pen'), [utelukker_egenskapen('Bobla', 'pen')])
called(utelukker_egenskapen('Bobla', 'grønn'), [])
called(utelukker_egenskapen('Bobla', 'trivelig'), [])
called(har_egenskapen(D, E), [har_egenskapen('Bobla', 'grønn'), har_egenskapen('Bobla', 'trivelig')])
called(utelukker_egenskapen(F, 'vakker'), [utelukker_egenskapen('Bobla', 'vakker')])
called(struct('le:answer', 'egenskap', G), [struct('le:answer', 'egenskap', 'grønn'), struct('le:answer', 'egenskap', 'trivelig')])
called(har_egenskapen('Bobla', H), [har_egenskapen('Bobla', 'grønn'), har_egenskapen('Bobla', 'trivelig')])
