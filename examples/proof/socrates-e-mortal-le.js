// Answers: each instance of a query() that holds.
struct('le:answer', 'mortais', 'Sócrates', 'Mortal')
struct('le:answer', 'mortais', 'Sócrates', 'Humano')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(struct('é_um_tipo_de', 'Sócrates', 'Mortal'), clause(1), {Coisa: 'Sócrates', Classe: 'Humano', Superclasse: 'Mortal'}, [struct('é_um_tipo_de', 'Sócrates', 'Humano'), struct('é_uma_subclasse_de', 'Humano', 'Mortal')])
step(struct('é_um_tipo_de', 'Sócrates', 'Humano'), clause(2), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(struct('é_um_tipo_de', A, B), [struct('é_um_tipo_de', 'Sócrates', 'Mortal')])
called(struct('le:answer', 'mortais', A, B), [struct('le:answer', 'mortais', 'Sócrates', 'Mortal'), struct('le:answer', 'mortais', 'Sócrates', 'Humano')])
called(struct('é_um_tipo_de', C, D), [struct('é_um_tipo_de', 'Sócrates', 'Mortal'), struct('é_um_tipo_de', 'Sócrates', 'Humano')])
