// Answers: each instance of a query() that holds.
struct('le:answer', 'belo')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'belo'), [struct('le:answer', 'belo')])
called(struct('é_belo', 'o Carocha'), [struct('é_belo', 'o Carocha')])
called(tem_a_propriedade_ou('o Carocha', A, B), [tem_a_propriedade_ou('o Carocha', 'verde', 'azul')])
