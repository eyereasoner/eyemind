// Answers: each instance of a query() that holds.
struct('le:answer', 'mortales', 'Sócrates', 'Mortal')
struct('le:answer', 'mortales', 'Sócrates', 'Humano')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(es_un_tipo_de('Sócrates', 'Mortal'), clause(1), {Cosa: 'Sócrates', Clase: 'Humano', Superclase: 'Mortal'}, [es_un_tipo_de('Sócrates', 'Humano'), es_una_subclase_de('Humano', 'Mortal')])
step(es_un_tipo_de('Sócrates', 'Humano'), clause(2), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(es_un_tipo_de(A, B), [es_un_tipo_de('Sócrates', 'Mortal')])
called(struct('le:answer', 'mortales', A, B), [struct('le:answer', 'mortales', 'Sócrates', 'Mortal'), struct('le:answer', 'mortales', 'Sócrates', 'Humano')])
called(es_un_tipo_de(C, D), [es_un_tipo_de('Sócrates', 'Mortal'), es_un_tipo_de('Sócrates', 'Humano')])
