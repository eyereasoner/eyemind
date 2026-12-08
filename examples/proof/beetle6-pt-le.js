// Answers: each instance of a query() that holds.
struct('le:answer', 'propriedade', 'verde')
struct('le:answer', 'agradável')
struct('le:answer', 'propriedade', 'agradável')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(tem_a_propriedade('o Carocha', 'verde'), clause(8), {X: 'o Carocha', Y: 'verde', Z: 'azul'}, [tem_a_propriedade_ou('o Carocha', 'verde', 'azul'), exclui_a_propriedade('o Carocha', 'azul')])
step(tem_a_propriedade_ou('o Carocha', 'verde', 'azul'), clause(5), {X: 'o Carocha'}, [struct('é_um_automóvel', 'o Carocha')])
step(exclui_a_propriedade('o Carocha', 'azul'), clause(7), {Y: 'azul', Z: 'belo', X: 'o Carocha'}, [implica('azul', 'belo'), exclui_a_propriedade('o Carocha', 'belo')])
step(exclui_a_propriedade('o Carocha', 'belo'), clause(6), {X: 'o Carocha'}, [struct('é_um_automóvel', 'o Carocha')])
step(tem_a_propriedade('o Carocha', 'agradável'), clause(8), {X: 'o Carocha', Y: 'agradável', Z: 'bonito'}, [tem_a_propriedade_ou('o Carocha', 'agradável', 'bonito'), exclui_a_propriedade('o Carocha', 'bonito')])
step(tem_a_propriedade_ou('o Carocha', 'agradável', 'bonito'), clause(10), {X: 'o Carocha', W: 'verde', Y: 'agradável', Z: 'bonito'}, [tem_a_propriedade('o Carocha', 'verde'), implica_ou('verde', 'agradável', 'bonito')])
step(exclui_a_propriedade('o Carocha', 'bonito'), clause(7), {Y: 'bonito', Z: 'belo', X: 'o Carocha'}, [implica('bonito', 'belo'), exclui_a_propriedade('o Carocha', 'belo')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(tem_a_propriedade(A, B), [tem_a_propriedade('o Carocha', 'verde'), tem_a_propriedade('o Carocha', 'agradável')])
derived(tem_a_propriedade_ou(A, B, C), [tem_a_propriedade_ou('o Carocha', 'verde', 'azul'), tem_a_propriedade_ou('o Carocha', 'agradável', 'bonito')])
derived(exclui_a_propriedade(A, B), [exclui_a_propriedade('o Carocha', 'belo'), exclui_a_propriedade('o Carocha', 'bonito'), exclui_a_propriedade('o Carocha', 'azul')])
called(struct('le:answer', 'agradável'), [struct('le:answer', 'agradável')])
called(struct('é_agradável', 'o Carocha'), [struct('é_agradável', 'o Carocha')])
called(tem_a_propriedade('o Carocha', 'agradável'), [tem_a_propriedade('o Carocha', 'agradável')])
called(tem_a_propriedade_ou(A, B, C), [tem_a_propriedade_ou('o Carocha', 'verde', 'azul'), tem_a_propriedade_ou('o Carocha', 'agradável', 'bonito')])
called(exclui_a_propriedade('o Carocha', 'azul'), [exclui_a_propriedade('o Carocha', 'azul')])
called(exclui_a_propriedade('o Carocha', 'bonito'), [exclui_a_propriedade('o Carocha', 'bonito')])
called(exclui_a_propriedade('o Carocha', 'verde'), [])
called(exclui_a_propriedade('o Carocha', 'agradável'), [])
called(tem_a_propriedade(D, E), [tem_a_propriedade('o Carocha', 'verde'), tem_a_propriedade('o Carocha', 'agradável')])
called(exclui_a_propriedade(F, 'belo'), [exclui_a_propriedade('o Carocha', 'belo')])
called(struct('le:answer', 'propriedade', G), [struct('le:answer', 'propriedade', 'verde'), struct('le:answer', 'propriedade', 'agradável')])
called(tem_a_propriedade('o Carocha', H), [tem_a_propriedade('o Carocha', 'verde'), tem_a_propriedade('o Carocha', 'agradável')])
