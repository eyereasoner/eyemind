// Answers: each instance of a query() that holds.
struct('le:answer', 'crachás', 'Alice', ['badge', 'Alice'])
struct('le:answer', 'crachás', 'Bob', ['badge', 'Bob'])
struct('le:answer', 'Bob', 'Bob')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'crachás', A, B), [struct('le:answer', 'crachás', 'Alice', ['badge', 'Alice']), struct('le:answer', 'crachás', 'Bob', ['badge', 'Bob'])])
called(struct('tem_o_crachá', C, D), [struct('tem_o_crachá', 'Alice', ['badge', 'Alice']), struct('tem_o_crachá', 'Bob', ['badge', 'Bob'])])
called(struct('le:answer', 'azul'), [])
called(struct('tem_o_crachá', 'Alice', 'azul'), [])
called(struct('le:answer', 'Bob', E), [struct('le:answer', 'Bob', 'Bob')])
called(struct('tem_o_crachá', F, ['badge', 'Bob']), [struct('tem_o_crachá', 'Bob', ['badge', 'Bob'])])
