// Answers: each instance of a query() that holds.
struct('le:answer', 'kort', 'Alice', ['badge', 'Alice'])
struct('le:answer', 'kort', 'Bob', ['badge', 'Bob'])
struct('le:answer', 'Bob', 'Bob')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'kort', A, B), [struct('le:answer', 'kort', 'Alice', ['badge', 'Alice']), struct('le:answer', 'kort', 'Bob', ['badge', 'Bob'])])
called(har_kortet(C, D), [har_kortet('Alice', ['badge', 'Alice']), har_kortet('Bob', ['badge', 'Bob'])])
called(struct('le:answer', 'blåt'), [])
called(har_kortet('Alice', 'blåt'), [])
called(struct('le:answer', 'Bob', E), [struct('le:answer', 'Bob', 'Bob')])
called(har_kortet(F, ['badge', 'Bob']), [har_kortet('Bob', ['badge', 'Bob'])])
