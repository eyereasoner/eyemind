// Answers: each instance of a query() that holds.
struct('$pl:answer', 1, ['socrates'])
struct('$pl:check', 2)

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(mortal('socrates'), clause(2), {Person: 'socrates'}, [human('socrates')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(mortal(A), [mortal('socrates')])
called(struct('$pl:answer', 1, [A]), [struct('$pl:answer', 1, ['socrates'])])
called(mortal(B), [mortal('socrates')])
called(struct('$pl:check', 2), [struct('$pl:check', 2)])
called(mortal('socrates'), [mortal('socrates')])
