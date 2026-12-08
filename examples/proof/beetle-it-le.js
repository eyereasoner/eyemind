// Answers: each instance of a query() that holds.
struct('le:answer', 'bello')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'bello'), [struct('le:answer', 'bello')])
called(struct('è_bello', 'il Maggiolino'), [struct('è_bello', 'il Maggiolino')])
called(struct('ha_la_proprietà_o', 'il Maggiolino', A, B), [struct('ha_la_proprietà_o', 'il Maggiolino', 'verde', 'blu')])
