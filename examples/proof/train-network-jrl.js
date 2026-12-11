// Answers: each instance of a query() that holds.
jrl_result(reaches('Amsterdam', 'Amsterdam'))
jrl_result(reaches('Amsterdam', 'Brussels'))
jrl_result(reaches('Amsterdam', 'Lyon'))
jrl_result(reaches('Amsterdam', 'Paris'))
jrl_result(unreachable('Amsterdam', 'London'))

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(reaches('Amsterdam', 'Amsterdam'), clause(13), {V_from: 'Amsterdam', V_to: 'Amsterdam', V_via: 'Brussels'}, [reaches('Amsterdam', 'Brussels'), train('Brussels', 'Amsterdam')])
step(reaches('Amsterdam', 'Brussels'), clause(12), {V_from: 'Amsterdam', V_to: 'Brussels'}, [train('Amsterdam', 'Brussels')])
step(reaches('Amsterdam', 'Lyon'), clause(13), {V_from: 'Amsterdam', V_to: 'Lyon', V_via: 'Paris'}, [reaches('Amsterdam', 'Paris'), train('Paris', 'Lyon')])
step(reaches('Amsterdam', 'Paris'), clause(13), {V_from: 'Amsterdam', V_to: 'Paris', V_via: 'Brussels'}, [reaches('Amsterdam', 'Brussels'), train('Brussels', 'Paris')])

// Certificate: the derived facts and every answer of each call the questions make.
called(jrl_result(A), [jrl_result(reaches('Amsterdam', 'Amsterdam')), jrl_result(reaches('Amsterdam', 'Brussels')), jrl_result(reaches('Amsterdam', 'Lyon')), jrl_result(reaches('Amsterdam', 'Paris')), jrl_result(unreachable('Amsterdam', 'London'))])
called(reaches('Amsterdam', B), [reaches('Amsterdam', 'Amsterdam'), reaches('Amsterdam', 'Brussels'), reaches('Amsterdam', 'Lyon'), reaches('Amsterdam', 'Paris')])
called(reaches('Amsterdam', 'Brussels'), [reaches('Amsterdam', 'Brussels')])
called(reaches('Amsterdam', 'Amsterdam'), [reaches('Amsterdam', 'Amsterdam')])
called(reaches('Amsterdam', 'London'), [])
called(reaches('Amsterdam', 'Paris'), [reaches('Amsterdam', 'Paris')])
called(reaches('Amsterdam', 'Lyon'), [reaches('Amsterdam', 'Lyon')])
