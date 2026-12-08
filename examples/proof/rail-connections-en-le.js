// Answers: each instance of a query() that holds.
struct('le:answer', 'destinations', 'Central')
struct('le:answer', 'destinations', 'South')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(can_reach('North', 'Central'), clause(4), {A: 'North', B: 'Central'}, [has_a_direct_train_to('North', 'Central')])
step(can_reach('Central', 'South'), clause(4), {A: 'Central', B: 'South'}, [has_a_direct_train_to('Central', 'South')])
step(can_reach('West', 'South'), clause(4), {A: 'West', B: 'South'}, [has_a_direct_train_to('West', 'South')])
step(can_reach('North', 'South'), clause(5), {A: 'North', B: 'Central', C: 'South'}, [has_a_direct_train_to('North', 'Central'), can_reach('Central', 'South')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(can_reach(A, B), [can_reach('North', 'Central'), can_reach('Central', 'South'), can_reach('West', 'South'), can_reach('North', 'South')])
called(struct('le:answer', 'destinations', A), [struct('le:answer', 'destinations', 'Central'), struct('le:answer', 'destinations', 'South')])
called(can_reach('North', B), [can_reach('North', 'Central'), can_reach('North', 'South')])
called(can_reach('Central', C), [can_reach('Central', 'South')])
called(can_reach('South', C), [])
