// Answers: each instance of a query() that holds.
struct('le:answer', 'mooi')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'mooi'), [struct('le:answer', 'mooi')])
called(is_mooi('de Kever'), [is_mooi('de Kever')])
called(heeft_de_eigenschap_undefined('de Kever', A, B), [heeft_de_eigenschap_undefined('de Kever', 'groen', 'blauw')])
