// Answers: each instance of a query() that holds.
struct('$pl:answer', 1, ['socrates', 'mortal'])
struct('$pl:answer', 1, ['socrates', 'human'])
struct('$pl:check', 2)

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(type('socrates', 'mortal'), clause(3), {S: 'socrates', A: 'human', B: 'mortal'}, [type('socrates', 'human'), subclass_of('human', 'mortal')])
step(type('socrates', 'human'), clause(1), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(type(A, B), [type('socrates', 'mortal')])
called(struct('$pl:answer', 1, [A, B]), [struct('$pl:answer', 1, ['socrates', 'mortal']), struct('$pl:answer', 1, ['socrates', 'human'])])
called(type(C, D), [type('socrates', 'mortal'), type('socrates', 'human')])
called(struct('$pl:check', 2), [struct('$pl:check', 2)])
called(type('socrates', 'mortal'), [type('socrates', 'mortal')])
