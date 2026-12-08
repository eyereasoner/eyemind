// Answers: each instance of a query() that holds.
struct('le:answer', 'propiedad', 'verde')
struct('le:answer', 'agradable')
struct('le:answer', 'propiedad', 'agradable')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(tiene_la_propiedad('el Escarabajo', 'verde'), clause(8), {X: 'el Escarabajo', Y: 'verde', Z: 'azul'}, [tiene_la_propiedad_o('el Escarabajo', 'verde', 'azul'), excluye_la_propiedad('el Escarabajo', 'azul')])
step(tiene_la_propiedad_o('el Escarabajo', 'verde', 'azul'), clause(5), {X: 'el Escarabajo'}, [es_un_coche('el Escarabajo')])
step(excluye_la_propiedad('el Escarabajo', 'azul'), clause(7), {Y: 'azul', Z: 'bello', X: 'el Escarabajo'}, [implica('azul', 'bello'), excluye_la_propiedad('el Escarabajo', 'bello')])
step(excluye_la_propiedad('el Escarabajo', 'bello'), clause(6), {X: 'el Escarabajo'}, [es_un_coche('el Escarabajo')])
step(tiene_la_propiedad('el Escarabajo', 'agradable'), clause(8), {X: 'el Escarabajo', Y: 'agradable', Z: 'bonito'}, [tiene_la_propiedad_o('el Escarabajo', 'agradable', 'bonito'), excluye_la_propiedad('el Escarabajo', 'bonito')])
step(tiene_la_propiedad_o('el Escarabajo', 'agradable', 'bonito'), clause(10), {X: 'el Escarabajo', W: 'verde', Y: 'agradable', Z: 'bonito'}, [tiene_la_propiedad('el Escarabajo', 'verde'), implica_o('verde', 'agradable', 'bonito')])
step(excluye_la_propiedad('el Escarabajo', 'bonito'), clause(7), {Y: 'bonito', Z: 'bello', X: 'el Escarabajo'}, [implica('bonito', 'bello'), excluye_la_propiedad('el Escarabajo', 'bello')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(tiene_la_propiedad(A, B), [tiene_la_propiedad('el Escarabajo', 'verde'), tiene_la_propiedad('el Escarabajo', 'agradable')])
derived(tiene_la_propiedad_o(A, B, C), [tiene_la_propiedad_o('el Escarabajo', 'verde', 'azul'), tiene_la_propiedad_o('el Escarabajo', 'agradable', 'bonito')])
derived(excluye_la_propiedad(A, B), [excluye_la_propiedad('el Escarabajo', 'bello'), excluye_la_propiedad('el Escarabajo', 'bonito'), excluye_la_propiedad('el Escarabajo', 'azul')])
called(struct('le:answer', 'agradable'), [struct('le:answer', 'agradable')])
called(es_agradable('el Escarabajo'), [es_agradable('el Escarabajo')])
called(tiene_la_propiedad('el Escarabajo', 'agradable'), [tiene_la_propiedad('el Escarabajo', 'agradable')])
called(tiene_la_propiedad_o(A, B, C), [tiene_la_propiedad_o('el Escarabajo', 'verde', 'azul'), tiene_la_propiedad_o('el Escarabajo', 'agradable', 'bonito')])
called(excluye_la_propiedad('el Escarabajo', 'azul'), [excluye_la_propiedad('el Escarabajo', 'azul')])
called(excluye_la_propiedad('el Escarabajo', 'bonito'), [excluye_la_propiedad('el Escarabajo', 'bonito')])
called(excluye_la_propiedad('el Escarabajo', 'verde'), [])
called(excluye_la_propiedad('el Escarabajo', 'agradable'), [])
called(tiene_la_propiedad(D, E), [tiene_la_propiedad('el Escarabajo', 'verde'), tiene_la_propiedad('el Escarabajo', 'agradable')])
called(excluye_la_propiedad(F, 'bello'), [excluye_la_propiedad('el Escarabajo', 'bello')])
called(struct('le:answer', 'propiedad', G), [struct('le:answer', 'propiedad', 'verde'), struct('le:answer', 'propiedad', 'agradable')])
called(tiene_la_propiedad('el Escarabajo', H), [tiene_la_propiedad('el Escarabajo', 'verde'), tiene_la_propiedad('el Escarabajo', 'agradable')])
