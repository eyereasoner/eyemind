// Answers: each instance of a query() that holds.
struct('le:answer', 'mortal', 'Socrates', 'Mortal')
struct('le:answer', 'mortal', 'Socrates', 'Human')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(is_a_type_of('Socrates', 'Mortal'), clause(1), {Thing: 'Socrates', Class: 'Human', OtherClass: 'Mortal'}, [is_a_type_of('Socrates', 'Human'), is_a_subclass_of('Human', 'Mortal')])
step(is_a_type_of('Socrates', 'Human'), clause(2), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(is_a_type_of(A, B), [is_a_type_of('Socrates', 'Mortal')])
called(struct('le:answer', 'mortal', A, B), [struct('le:answer', 'mortal', 'Socrates', 'Mortal'), struct('le:answer', 'mortal', 'Socrates', 'Human')])
called(is_a_type_of(C, D), [is_a_type_of('Socrates', 'Mortal'), is_a_type_of('Socrates', 'Human')])
