// Answers: each instance of a query() that holds.
struct('le:answer', 'badges', 'Alice', ['badge', 'Alice'])
struct('le:answer', 'badges', 'Bob', ['badge', 'Bob'])
struct('le:answer', 'Bob', 'Bob')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'badges', A, B), [struct('le:answer', 'badges', 'Alice', ['badge', 'Alice']), struct('le:answer', 'badges', 'Bob', ['badge', 'Bob'])])
called(porte_le_badge(C, D), [porte_le_badge('Alice', ['badge', 'Alice']), porte_le_badge('Bob', ['badge', 'Bob'])])
called(struct('le:answer', 'bleu'), [])
called(porte_le_badge('Alice', 'bleu'), [])
called(struct('le:answer', 'Bob', E), [struct('le:answer', 'Bob', 'Bob')])
called(porte_le_badge(F, ['badge', 'Bob']), [porte_le_badge('Bob', ['badge', 'Bob'])])
