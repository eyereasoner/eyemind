// Answers: each instance of a query() that holds.
struct('le:answer', 'egenskab', 'grøn')
struct('le:answer', 'rar')
struct('le:answer', 'egenskab', 'rar')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(har_egenskaben('Boblen', 'grøn'), clause(8), {X: 'Boblen', Y: 'grøn', Z: 'blå'}, [har_egenskaben_eller('Boblen', 'grøn', 'blå'), udelukker_egenskaben('Boblen', 'blå')])
step(har_egenskaben_eller('Boblen', 'grøn', 'blå'), clause(5), {X: 'Boblen'}, [er_en_bil('Boblen')])
step(udelukker_egenskaben('Boblen', 'blå'), clause(7), {Y: 'blå', Z: 'smuk', X: 'Boblen'}, [implicerer('blå', 'smuk'), udelukker_egenskaben('Boblen', 'smuk')])
step(udelukker_egenskaben('Boblen', 'smuk'), clause(6), {X: 'Boblen'}, [er_en_bil('Boblen')])
step(har_egenskaben('Boblen', 'rar'), clause(8), {X: 'Boblen', Y: 'rar', Z: 'nydelig'}, [har_egenskaben_eller('Boblen', 'rar', 'nydelig'), udelukker_egenskaben('Boblen', 'nydelig')])
step(har_egenskaben_eller('Boblen', 'rar', 'nydelig'), clause(10), {X: 'Boblen', W: 'grøn', Y: 'rar', Z: 'nydelig'}, [har_egenskaben('Boblen', 'grøn'), implicerer_eller('grøn', 'rar', 'nydelig')])
step(udelukker_egenskaben('Boblen', 'nydelig'), clause(7), {Y: 'nydelig', Z: 'smuk', X: 'Boblen'}, [implicerer('nydelig', 'smuk'), udelukker_egenskaben('Boblen', 'smuk')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(har_egenskaben(A, B), [har_egenskaben('Boblen', 'grøn'), har_egenskaben('Boblen', 'rar')])
derived(har_egenskaben_eller(A, B, C), [har_egenskaben_eller('Boblen', 'grøn', 'blå'), har_egenskaben_eller('Boblen', 'rar', 'nydelig')])
derived(udelukker_egenskaben(A, B), [udelukker_egenskaben('Boblen', 'smuk'), udelukker_egenskaben('Boblen', 'nydelig'), udelukker_egenskaben('Boblen', 'blå')])
called(struct('le:answer', 'rar'), [struct('le:answer', 'rar')])
called(er_rar('Boblen'), [er_rar('Boblen')])
called(har_egenskaben('Boblen', 'rar'), [har_egenskaben('Boblen', 'rar')])
called(har_egenskaben_eller(A, B, C), [har_egenskaben_eller('Boblen', 'grøn', 'blå'), har_egenskaben_eller('Boblen', 'rar', 'nydelig')])
called(udelukker_egenskaben('Boblen', 'blå'), [udelukker_egenskaben('Boblen', 'blå')])
called(udelukker_egenskaben('Boblen', 'nydelig'), [udelukker_egenskaben('Boblen', 'nydelig')])
called(udelukker_egenskaben('Boblen', 'grøn'), [])
called(udelukker_egenskaben('Boblen', 'rar'), [])
called(har_egenskaben(D, E), [har_egenskaben('Boblen', 'grøn'), har_egenskaben('Boblen', 'rar')])
called(udelukker_egenskaben(F, 'smuk'), [udelukker_egenskaben('Boblen', 'smuk')])
called(struct('le:answer', 'egenskab', G), [struct('le:answer', 'egenskab', 'grøn'), struct('le:answer', 'egenskab', 'rar')])
called(har_egenskaben('Boblen', H), [har_egenskaben('Boblen', 'grøn'), har_egenskaben('Boblen', 'rar')])
