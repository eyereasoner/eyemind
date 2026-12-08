// Answers: each instance of a query() that holds.
struct('le:answer', 'destinazioni', 'Centro')
struct('le:answer', 'destinazioni', 'Sud')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(struct('può_raggiungere', 'Nord', 'Centro'), clause(1), {A: 'Nord', B: 'Centro'}, [ha_un_collegamento_diretto_con('Nord', 'Centro')])
step(struct('può_raggiungere', 'Centro', 'Sud'), clause(1), {A: 'Centro', B: 'Sud'}, [ha_un_collegamento_diretto_con('Centro', 'Sud')])
step(struct('può_raggiungere', 'Ovest', 'Sud'), clause(1), {A: 'Ovest', B: 'Sud'}, [ha_un_collegamento_diretto_con('Ovest', 'Sud')])
step(struct('può_raggiungere', 'Nord', 'Sud'), clause(2), {A: 'Nord', B: 'Centro', C: 'Sud'}, [ha_un_collegamento_diretto_con('Nord', 'Centro'), struct('può_raggiungere', 'Centro', 'Sud')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(struct('può_raggiungere', A, B), [struct('può_raggiungere', 'Nord', 'Centro'), struct('può_raggiungere', 'Centro', 'Sud'), struct('può_raggiungere', 'Ovest', 'Sud'), struct('può_raggiungere', 'Nord', 'Sud')])
called(struct('le:answer', 'destinazioni', A), [struct('le:answer', 'destinazioni', 'Centro'), struct('le:answer', 'destinazioni', 'Sud')])
called(struct('può_raggiungere', 'Nord', B), [struct('può_raggiungere', 'Nord', 'Centro'), struct('può_raggiungere', 'Nord', 'Sud')])
called(struct('può_raggiungere', 'Centro', C), [struct('può_raggiungere', 'Centro', 'Sud')])
called(struct('può_raggiungere', 'Sud', C), [])
