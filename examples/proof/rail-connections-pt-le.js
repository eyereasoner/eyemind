// Answers: each instance of a query() that holds.
struct('le:answer', 'destinos', 'Centro')
struct('le:answer', 'destinos', 'Sul')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(pode_chegar_a('Norte', 'Centro'), clause(1), {A: 'Norte', B: 'Centro'}, [struct('tem_ligação_direta_com', 'Norte', 'Centro')])
step(pode_chegar_a('Centro', 'Sul'), clause(1), {A: 'Centro', B: 'Sul'}, [struct('tem_ligação_direta_com', 'Centro', 'Sul')])
step(pode_chegar_a('Oeste', 'Sul'), clause(1), {A: 'Oeste', B: 'Sul'}, [struct('tem_ligação_direta_com', 'Oeste', 'Sul')])
step(pode_chegar_a('Norte', 'Sul'), clause(2), {A: 'Norte', B: 'Centro', C: 'Sul'}, [struct('tem_ligação_direta_com', 'Norte', 'Centro'), pode_chegar_a('Centro', 'Sul')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(pode_chegar_a(A, B), [pode_chegar_a('Norte', 'Centro'), pode_chegar_a('Centro', 'Sul'), pode_chegar_a('Oeste', 'Sul'), pode_chegar_a('Norte', 'Sul')])
called(struct('le:answer', 'destinos', A), [struct('le:answer', 'destinos', 'Centro'), struct('le:answer', 'destinos', 'Sul')])
called(pode_chegar_a('Norte', B), [pode_chegar_a('Norte', 'Centro'), pode_chegar_a('Norte', 'Sul')])
called(pode_chegar_a('Centro', C), [pode_chegar_a('Centro', 'Sul')])
called(pode_chegar_a('Sul', C), [])
