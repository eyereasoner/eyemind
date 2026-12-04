// Answers: each instance of a query() that holds.
struct('le:answer', 'three')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(is_reachable(3), clause(2), {Number: 3, OtherNumber: 2}, [is_reachable(2), is(3, add(2, 1))])
step(is_reachable(2), clause(2), {Number: 2, OtherNumber: 1}, [is_reachable(1), is(2, add(1, 1))])
step(is_reachable(1), clause(2), {Number: 1, OtherNumber: 0}, [is_reachable(0), is(1, add(0, 1))])
step(is_reachable(0), clause(1), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'three'), [struct('le:answer', 'three')])
called(is_reachable(3), [is_reachable(3)])
