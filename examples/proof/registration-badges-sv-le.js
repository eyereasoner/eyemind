// Answers: each instance of a query() that holds.
struct('le:answer', 'brickor', 'Alice', ['badge', 'Alice'])
struct('le:answer', 'brickor', 'Bob', ['badge', 'Bob'])
struct('le:answer', 'Bob', 'Bob')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'brickor', A, B), [struct('le:answer', 'brickor', 'Alice', ['badge', 'Alice']), struct('le:answer', 'brickor', 'Bob', ['badge', 'Bob'])])
called(har_brickan(C, D), [har_brickan('Alice', ['badge', 'Alice']), har_brickan('Bob', ['badge', 'Bob'])])
called(struct('le:answer', 'blå'), [])
called(har_brickan('Alice', 'blå'), [])
called(struct('le:answer', 'Bob', E), [struct('le:answer', 'Bob', 'Bob')])
called(har_brickan(F, ['badge', 'Bob']), [har_brickan('Bob', ['badge', 'Bob'])])
