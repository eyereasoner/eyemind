// Answers: each instance of a query() that holds.
struct('le:answer', 'três')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(struct('é_alcançável', 3), clause(2), {A: 3, B: 2}, [struct('é_alcançável', 2), is(3, add(2, 1))])
step(struct('é_alcançável', 2), clause(2), {A: 2, B: 1}, [struct('é_alcançável', 1), is(2, add(1, 1))])
step(struct('é_alcançável', 1), clause(2), {A: 1, B: 0}, [struct('é_alcançável', 0), is(1, add(0, 1))])
step(struct('é_alcançável', 0), clause(1), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'três'), [struct('le:answer', 'três')])
called(struct('é_alcançável', 3), [struct('é_alcançável', 3)])
