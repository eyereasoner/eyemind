// Answers: each instance of a query() that holds.
struct('le:answer', 'bestemmingen', 'Centrum')
struct('le:answer', 'bestemmingen', 'Zuid')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(kan_bereiken('Noord', 'Centrum'), clause(4), {A: 'Noord', B: 'Centrum'}, [heeft_een_rechtstreekse_trein_naar('Noord', 'Centrum')])
step(kan_bereiken('Centrum', 'Zuid'), clause(4), {A: 'Centrum', B: 'Zuid'}, [heeft_een_rechtstreekse_trein_naar('Centrum', 'Zuid')])
step(kan_bereiken('West', 'Zuid'), clause(4), {A: 'West', B: 'Zuid'}, [heeft_een_rechtstreekse_trein_naar('West', 'Zuid')])
step(kan_bereiken('Noord', 'Zuid'), clause(5), {A: 'Noord', B: 'Centrum', C: 'Zuid'}, [heeft_een_rechtstreekse_trein_naar('Noord', 'Centrum'), kan_bereiken('Centrum', 'Zuid')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(kan_bereiken(A, B), [kan_bereiken('Noord', 'Centrum'), kan_bereiken('Centrum', 'Zuid'), kan_bereiken('West', 'Zuid'), kan_bereiken('Noord', 'Zuid')])
called(struct('le:answer', 'bestemmingen', A), [struct('le:answer', 'bestemmingen', 'Centrum'), struct('le:answer', 'bestemmingen', 'Zuid')])
called(kan_bereiken('Noord', B), [kan_bereiken('Noord', 'Centrum'), kan_bereiken('Noord', 'Zuid')])
called(kan_bereiken('Centrum', C), [kan_bereiken('Centrum', 'Zuid')])
called(kan_bereiken('Zuid', C), [])
