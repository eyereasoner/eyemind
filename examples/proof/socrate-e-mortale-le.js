// Answers: each instance of a query() that holds.
struct('le:answer', 'mortali', 'Socrate', 'Mortale')
struct('le:answer', 'mortali', 'Socrate', 'Umano')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(struct('è_un_tipo_di', 'Socrate', 'Mortale'), clause(1), {X: 'Socrate', A: 'Umano', B: 'Mortale'}, [struct('è_un_tipo_di', 'Socrate', 'Umano'), struct('è_una_sottoclasse_di', 'Umano', 'Mortale')])
step(struct('è_un_tipo_di', 'Socrate', 'Umano'), clause(2), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(struct('è_un_tipo_di', A, B), [struct('è_un_tipo_di', 'Socrate', 'Mortale')])
called(struct('le:answer', 'mortali', A, B), [struct('le:answer', 'mortali', 'Socrate', 'Mortale'), struct('le:answer', 'mortali', 'Socrate', 'Umano')])
called(struct('è_un_tipo_di', C, D), [struct('è_un_tipo_di', 'Socrate', 'Mortale'), struct('è_un_tipo_di', 'Socrate', 'Umano')])
