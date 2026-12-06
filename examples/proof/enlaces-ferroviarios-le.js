// Answers: each instance of a query() that holds.
struct('le:answer', 'destinos', 'Centro')
struct('le:answer', 'destinos', 'Sur')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(puede_llegar_a('Norte', 'Centro'), clause(1), {A: 'Norte', B: 'Centro'}, [struct('tiene_conexión_directa_con', 'Norte', 'Centro')])
step(puede_llegar_a('Centro', 'Sur'), clause(1), {A: 'Centro', B: 'Sur'}, [struct('tiene_conexión_directa_con', 'Centro', 'Sur')])
step(puede_llegar_a('Oeste', 'Sur'), clause(1), {A: 'Oeste', B: 'Sur'}, [struct('tiene_conexión_directa_con', 'Oeste', 'Sur')])
step(puede_llegar_a('Norte', 'Sur'), clause(2), {A: 'Norte', B: 'Centro', C: 'Sur'}, [struct('tiene_conexión_directa_con', 'Norte', 'Centro'), puede_llegar_a('Centro', 'Sur')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(puede_llegar_a(A, B), [puede_llegar_a('Norte', 'Centro'), puede_llegar_a('Centro', 'Sur'), puede_llegar_a('Oeste', 'Sur'), puede_llegar_a('Norte', 'Sur')])
called(struct('le:answer', 'destinos', A), [struct('le:answer', 'destinos', 'Centro'), struct('le:answer', 'destinos', 'Sur')])
called(puede_llegar_a('Norte', B), [puede_llegar_a('Norte', 'Centro'), puede_llegar_a('Norte', 'Sur')])
called(puede_llegar_a('Centro', C), [puede_llegar_a('Centro', 'Sur')])
called(puede_llegar_a('Sur', C), [])
