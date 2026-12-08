// Answers: each instance of a query() that holds.
struct('le:answer', 'sterfelijk', 'Socrates', 'Sterfelijk')
struct('le:answer', 'sterfelijk', 'Socrates', 'Mens')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(is_een_type_van('Socrates', 'Sterfelijk'), clause(1), {Ding: 'Socrates', Klasse: 'Mens', AndereKlasse: 'Sterfelijk'}, [is_een_type_van('Socrates', 'Mens'), is_een_deelklasse_van('Mens', 'Sterfelijk')])
step(is_een_type_van('Socrates', 'Mens'), clause(2), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(is_een_type_van(A, B), [is_een_type_van('Socrates', 'Sterfelijk')])
called(struct('le:answer', 'sterfelijk', A, B), [struct('le:answer', 'sterfelijk', 'Socrates', 'Sterfelijk'), struct('le:answer', 'sterfelijk', 'Socrates', 'Mens')])
called(is_een_type_van(C, D), [is_een_type_van('Socrates', 'Sterfelijk'), is_een_type_van('Socrates', 'Mens')])
