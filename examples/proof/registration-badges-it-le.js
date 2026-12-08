// Answers: each instance of a query() that holds.
struct('le:answer', 'tesserini', 'Alice', ['badge', 'Alice'])
struct('le:answer', 'tesserini', 'Bob', ['badge', 'Bob'])
struct('le:answer', 'Bob', 'Bob')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'tesserini', A, B), [struct('le:answer', 'tesserini', 'Alice', ['badge', 'Alice']), struct('le:answer', 'tesserini', 'Bob', ['badge', 'Bob'])])
called(ha_il_tesserino(C, D), [ha_il_tesserino('Alice', ['badge', 'Alice']), ha_il_tesserino('Bob', ['badge', 'Bob'])])
called(struct('le:answer', 'blu'), [])
called(ha_il_tesserino('Alice', 'blu'), [])
called(struct('le:answer', 'Bob', E), [struct('le:answer', 'Bob', 'Bob')])
called(ha_il_tesserino(F, ['badge', 'Bob']), [ha_il_tesserino('Bob', ['badge', 'Bob'])])
