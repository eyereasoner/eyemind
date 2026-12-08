// Answers: each instance of a query() that holds.
struct('le:answer', 'Ausweise', 'Alice', ['badge', 'Alice'])
struct('le:answer', 'Ausweise', 'Bob', ['badge', 'Bob'])
struct('le:answer', 'Bob', 'Bob')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'Ausweise', A, B), [struct('le:answer', 'Ausweise', 'Alice', ['badge', 'Alice']), struct('le:answer', 'Ausweise', 'Bob', ['badge', 'Bob'])])
called(struct('trägt_den_Ausweis', C, D), [struct('trägt_den_Ausweis', 'Alice', ['badge', 'Alice']), struct('trägt_den_Ausweis', 'Bob', ['badge', 'Bob'])])
called(struct('le:answer', 'blau'), [])
called(struct('trägt_den_Ausweis', 'Alice', 'blau'), [])
called(struct('le:answer', 'Bob', E), [struct('le:answer', 'Bob', 'Bob')])
called(struct('trägt_den_Ausweis', F, ['badge', 'Bob']), [struct('trägt_den_Ausweis', 'Bob', ['badge', 'Bob'])])
