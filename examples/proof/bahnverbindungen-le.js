// Answers: each instance of a query() that holds.
struct('le:answer', 'Ziele', 'Mitte')
struct('le:answer', 'Ziele', 'Süd')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(erreicht('Nord', 'Mitte'), clause(1), {A: 'Nord', B: 'Mitte'}, [hat_eine_Direktverbindung_nach('Nord', 'Mitte')])
step(erreicht('Mitte', 'Süd'), clause(1), {A: 'Mitte', B: 'Süd'}, [hat_eine_Direktverbindung_nach('Mitte', 'Süd')])
step(erreicht('West', 'Süd'), clause(1), {A: 'West', B: 'Süd'}, [hat_eine_Direktverbindung_nach('West', 'Süd')])
step(erreicht('Nord', 'Süd'), clause(2), {A: 'Nord', B: 'Mitte', C: 'Süd'}, [hat_eine_Direktverbindung_nach('Nord', 'Mitte'), erreicht('Mitte', 'Süd')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(erreicht(A, B), [erreicht('Nord', 'Mitte'), erreicht('Mitte', 'Süd'), erreicht('West', 'Süd'), erreicht('Nord', 'Süd')])
called(struct('le:answer', 'Ziele', A), [struct('le:answer', 'Ziele', 'Mitte'), struct('le:answer', 'Ziele', 'Süd')])
called(erreicht('Nord', B), [erreicht('Nord', 'Mitte'), erreicht('Nord', 'Süd')])
called(erreicht('Mitte', C), [erreicht('Mitte', 'Süd')])
called(erreicht('Süd', C), [])
