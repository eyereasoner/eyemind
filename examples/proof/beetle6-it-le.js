// Answers: each instance of a query() that holds.
struct('le:answer', 'proprietà', 'verde')
struct('le:answer', 'simpatico')
struct('le:answer', 'proprietà', 'simpatico')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(struct('ha_la_proprietà', 'il Maggiolino', 'verde'), clause(8), {X: 'il Maggiolino', Y: 'verde', Z: 'blu'}, [struct('ha_la_proprietà_o', 'il Maggiolino', 'verde', 'blu'), struct('esclude_la_proprietà', 'il Maggiolino', 'blu')])
step(struct('ha_la_proprietà_o', 'il Maggiolino', 'verde', 'blu'), clause(5), {X: 'il Maggiolino'}, [struct('è_un’_automobile', 'il Maggiolino')])
step(struct('esclude_la_proprietà', 'il Maggiolino', 'blu'), clause(7), {Y: 'blu', Z: 'bello', X: 'il Maggiolino'}, [implica('blu', 'bello'), struct('esclude_la_proprietà', 'il Maggiolino', 'bello')])
step(struct('esclude_la_proprietà', 'il Maggiolino', 'bello'), clause(6), {X: 'il Maggiolino'}, [struct('è_un’_automobile', 'il Maggiolino')])
step(struct('ha_la_proprietà', 'il Maggiolino', 'simpatico'), clause(8), {X: 'il Maggiolino', Y: 'simpatico', Z: 'carino'}, [struct('ha_la_proprietà_o', 'il Maggiolino', 'simpatico', 'carino'), struct('esclude_la_proprietà', 'il Maggiolino', 'carino')])
step(struct('ha_la_proprietà_o', 'il Maggiolino', 'simpatico', 'carino'), clause(10), {X: 'il Maggiolino', W: 'verde', Y: 'simpatico', Z: 'carino'}, [struct('ha_la_proprietà', 'il Maggiolino', 'verde'), implica_o('verde', 'simpatico', 'carino')])
step(struct('esclude_la_proprietà', 'il Maggiolino', 'carino'), clause(7), {Y: 'carino', Z: 'bello', X: 'il Maggiolino'}, [implica('carino', 'bello'), struct('esclude_la_proprietà', 'il Maggiolino', 'bello')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(struct('ha_la_proprietà', A, B), [struct('ha_la_proprietà', 'il Maggiolino', 'verde'), struct('ha_la_proprietà', 'il Maggiolino', 'simpatico')])
derived(struct('ha_la_proprietà_o', A, B, C), [struct('ha_la_proprietà_o', 'il Maggiolino', 'verde', 'blu'), struct('ha_la_proprietà_o', 'il Maggiolino', 'simpatico', 'carino')])
derived(struct('esclude_la_proprietà', A, B), [struct('esclude_la_proprietà', 'il Maggiolino', 'bello'), struct('esclude_la_proprietà', 'il Maggiolino', 'carino'), struct('esclude_la_proprietà', 'il Maggiolino', 'blu')])
called(struct('le:answer', 'simpatico'), [struct('le:answer', 'simpatico')])
called(struct('è_simpatico', 'il Maggiolino'), [struct('è_simpatico', 'il Maggiolino')])
called(struct('ha_la_proprietà', 'il Maggiolino', 'simpatico'), [struct('ha_la_proprietà', 'il Maggiolino', 'simpatico')])
called(struct('ha_la_proprietà_o', A, B, C), [struct('ha_la_proprietà_o', 'il Maggiolino', 'verde', 'blu'), struct('ha_la_proprietà_o', 'il Maggiolino', 'simpatico', 'carino')])
called(struct('esclude_la_proprietà', 'il Maggiolino', 'blu'), [struct('esclude_la_proprietà', 'il Maggiolino', 'blu')])
called(struct('esclude_la_proprietà', 'il Maggiolino', 'carino'), [struct('esclude_la_proprietà', 'il Maggiolino', 'carino')])
called(struct('esclude_la_proprietà', 'il Maggiolino', 'verde'), [])
called(struct('esclude_la_proprietà', 'il Maggiolino', 'simpatico'), [])
called(struct('ha_la_proprietà', D, E), [struct('ha_la_proprietà', 'il Maggiolino', 'verde'), struct('ha_la_proprietà', 'il Maggiolino', 'simpatico')])
called(struct('esclude_la_proprietà', F, 'bello'), [struct('esclude_la_proprietà', 'il Maggiolino', 'bello')])
called(struct('le:answer', 'proprietà', G), [struct('le:answer', 'proprietà', 'verde'), struct('le:answer', 'proprietà', 'simpatico')])
called(struct('ha_la_proprietà', 'il Maggiolino', H), [struct('ha_la_proprietà', 'il Maggiolino', 'verde'), struct('ha_la_proprietà', 'il Maggiolino', 'simpatico')])
