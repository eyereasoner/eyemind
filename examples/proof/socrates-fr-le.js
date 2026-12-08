// Answers: each instance of a query() that holds.
struct('le:answer', 'mortels', 'Socrate', 'Mortel')
struct('le:answer', 'mortels', 'Socrate', 'Humain')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(struct('appartient_à', 'Socrate', 'Mortel'), clause(1), {Chose: 'Socrate', Classe: 'Humain', Superclasse: 'Mortel'}, [struct('appartient_à', 'Socrate', 'Humain'), struct('est_une_sous-classe_de', 'Humain', 'Mortel')])
step(struct('appartient_à', 'Socrate', 'Humain'), clause(2), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(struct('appartient_à', A, B), [struct('appartient_à', 'Socrate', 'Mortel')])
called(struct('le:answer', 'mortels', A, B), [struct('le:answer', 'mortels', 'Socrate', 'Mortel'), struct('le:answer', 'mortels', 'Socrate', 'Humain')])
called(struct('appartient_à', C, D), [struct('appartient_à', 'Socrate', 'Mortel'), struct('appartient_à', 'Socrate', 'Humain')])
