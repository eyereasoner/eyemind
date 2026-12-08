// Answers: each instance of a query() that holds.
struct('le:answer', 'bello')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'bello'), [struct('le:answer', 'bello')])
called(es_bello('el Escarabajo'), [es_bello('el Escarabajo')])
called(tiene_la_propiedad_o('el Escarabajo', A, B), [tiene_la_propiedad_o('el Escarabajo', 'verde', 'azul')])
