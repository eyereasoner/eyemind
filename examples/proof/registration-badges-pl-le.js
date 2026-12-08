// Answers: each instance of a query() that holds.
struct('le:answer', 'identyfikatory', 'Alice', ['badge', 'Alice'])
struct('le:answer', 'identyfikatory', 'Bob', ['badge', 'Bob'])
struct('le:answer', 'Bob', 'Bob')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'identyfikatory', A, B), [struct('le:answer', 'identyfikatory', 'Alice', ['badge', 'Alice']), struct('le:answer', 'identyfikatory', 'Bob', ['badge', 'Bob'])])
called(ma_identyfikator(C, D), [ma_identyfikator('Alice', ['badge', 'Alice']), ma_identyfikator('Bob', ['badge', 'Bob'])])
called(struct('le:answer', 'niebieski'), [])
called(ma_identyfikator('Alice', 'niebieski'), [])
called(struct('le:answer', 'Bob', E), [struct('le:answer', 'Bob', 'Bob')])
called(ma_identyfikator(F, ['badge', 'Bob']), [ma_identyfikator('Bob', ['badge', 'Bob'])])
