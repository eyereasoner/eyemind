// Answers: each instance of a query() that holds.
struct('le:answer', 'badges', 'Alice', ['badge', 'Alice'])
struct('le:answer', 'badges', 'Bob', ['badge', 'Bob'])
struct('le:answer', 'Bob', 'Bob')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'badges', A, B), [struct('le:answer', 'badges', 'Alice', ['badge', 'Alice']), struct('le:answer', 'badges', 'Bob', ['badge', 'Bob'])])
called(heeft_badge(C, D), [heeft_badge('Alice', ['badge', 'Alice']), heeft_badge('Bob', ['badge', 'Bob'])])
called(struct('le:answer', 'blauw'), [])
called(heeft_badge('Alice', 'blauw'), [])
called(struct('le:answer', 'Bob', E), [struct('le:answer', 'Bob', 'Bob')])
called(heeft_badge(F, ['badge', 'Bob']), [heeft_badge('Bob', ['badge', 'Bob'])])
