// Answers: each instance of a query() that holds.
struct('le:answer', 'cechę', 'zielony')
struct('le:answer', 'sympatyczny')
struct('le:answer', 'cechę', 'sympatyczny')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(struct('ma_cechę', 'Garbus', 'zielony'), clause(8), {X: 'Garbus', Y: 'zielony', Z: 'niebieski'}, [struct('ma_cechę_lub', 'Garbus', 'zielony', 'niebieski'), struct('wyklucza_cechę', 'Garbus', 'niebieski')])
step(struct('ma_cechę_lub', 'Garbus', 'zielony', 'niebieski'), clause(5), {X: 'Garbus'}, [jest_samochodem('Garbus')])
step(struct('wyklucza_cechę', 'Garbus', 'niebieski'), clause(7), {Y: 'niebieski', Z: 'piękny', X: 'Garbus'}, [implikuje('niebieski', 'piękny'), struct('wyklucza_cechę', 'Garbus', 'piękny')])
step(struct('wyklucza_cechę', 'Garbus', 'piękny'), clause(6), {X: 'Garbus'}, [jest_samochodem('Garbus')])
step(struct('ma_cechę', 'Garbus', 'sympatyczny'), clause(8), {X: 'Garbus', Y: 'sympatyczny', Z: 'ładny'}, [struct('ma_cechę_lub', 'Garbus', 'sympatyczny', 'ładny'), struct('wyklucza_cechę', 'Garbus', 'ładny')])
step(struct('ma_cechę_lub', 'Garbus', 'sympatyczny', 'ładny'), clause(10), {X: 'Garbus', W: 'zielony', Y: 'sympatyczny', Z: 'ładny'}, [struct('ma_cechę', 'Garbus', 'zielony'), implikuje_lub('zielony', 'sympatyczny', 'ładny')])
step(struct('wyklucza_cechę', 'Garbus', 'ładny'), clause(7), {Y: 'ładny', Z: 'piękny', X: 'Garbus'}, [implikuje('ładny', 'piękny'), struct('wyklucza_cechę', 'Garbus', 'piękny')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(struct('ma_cechę', A, B), [struct('ma_cechę', 'Garbus', 'zielony'), struct('ma_cechę', 'Garbus', 'sympatyczny')])
derived(struct('ma_cechę_lub', A, B, C), [struct('ma_cechę_lub', 'Garbus', 'zielony', 'niebieski'), struct('ma_cechę_lub', 'Garbus', 'sympatyczny', 'ładny')])
derived(struct('wyklucza_cechę', A, B), [struct('wyklucza_cechę', 'Garbus', 'piękny'), struct('wyklucza_cechę', 'Garbus', 'ładny'), struct('wyklucza_cechę', 'Garbus', 'niebieski')])
called(struct('le:answer', 'sympatyczny'), [struct('le:answer', 'sympatyczny')])
called(jest_sympatyczny('Garbus'), [jest_sympatyczny('Garbus')])
called(struct('ma_cechę', 'Garbus', 'sympatyczny'), [struct('ma_cechę', 'Garbus', 'sympatyczny')])
called(struct('ma_cechę_lub', A, B, C), [struct('ma_cechę_lub', 'Garbus', 'zielony', 'niebieski'), struct('ma_cechę_lub', 'Garbus', 'sympatyczny', 'ładny')])
called(struct('wyklucza_cechę', 'Garbus', 'niebieski'), [struct('wyklucza_cechę', 'Garbus', 'niebieski')])
called(struct('wyklucza_cechę', 'Garbus', 'ładny'), [struct('wyklucza_cechę', 'Garbus', 'ładny')])
called(struct('wyklucza_cechę', 'Garbus', 'zielony'), [])
called(struct('wyklucza_cechę', 'Garbus', 'sympatyczny'), [])
called(struct('ma_cechę', D, E), [struct('ma_cechę', 'Garbus', 'zielony'), struct('ma_cechę', 'Garbus', 'sympatyczny')])
called(struct('wyklucza_cechę', F, 'piękny'), [struct('wyklucza_cechę', 'Garbus', 'piękny')])
called(struct('le:answer', 'cechę', G), [struct('le:answer', 'cechę', 'zielony'), struct('le:answer', 'cechę', 'sympatyczny')])
called(struct('ma_cechę', 'Garbus', H), [struct('ma_cechę', 'Garbus', 'zielony'), struct('ma_cechę', 'Garbus', 'sympatyczny')])
