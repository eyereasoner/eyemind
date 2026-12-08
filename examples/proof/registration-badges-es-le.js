// Answers: each instance of a query() that holds.
struct('le:answer', 'credenciales', 'Alice', ['badge', 'Alice'])
struct('le:answer', 'credenciales', 'Bob', ['badge', 'Bob'])
struct('le:answer', 'Bob', 'Bob')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'credenciales', A, B), [struct('le:answer', 'credenciales', 'Alice', ['badge', 'Alice']), struct('le:answer', 'credenciales', 'Bob', ['badge', 'Bob'])])
called(tiene_la_credencial(C, D), [tiene_la_credencial('Alice', ['badge', 'Alice']), tiene_la_credencial('Bob', ['badge', 'Bob'])])
called(struct('le:answer', 'azul'), [])
called(tiene_la_credencial('Alice', 'azul'), [])
called(struct('le:answer', 'Bob', E), [struct('le:answer', 'Bob', 'Bob')])
called(tiene_la_credencial(F, ['badge', 'Bob']), [tiene_la_credencial('Bob', ['badge', 'Bob'])])
