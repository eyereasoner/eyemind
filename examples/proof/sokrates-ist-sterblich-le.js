// Answers: each instance of a query() that holds.
struct('le:answer', 'Sterblich', 'Sokrates', 'Sterblich')
struct('le:answer', 'Sterblich', 'Sokrates', 'Mensch')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(ist_eine_Instanz_von('Sokrates', 'Sterblich'), clause(1), {Ding: 'Sokrates', Klasse: 'Mensch', Oberklasse: 'Sterblich'}, [ist_eine_Instanz_von('Sokrates', 'Mensch'), ist_eine_Unterklasse_von('Mensch', 'Sterblich')])
step(ist_eine_Instanz_von('Sokrates', 'Mensch'), clause(2), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(ist_eine_Instanz_von(A, B), [ist_eine_Instanz_von('Sokrates', 'Sterblich')])
called(struct('le:answer', 'Sterblich', A, B), [struct('le:answer', 'Sterblich', 'Sokrates', 'Sterblich'), struct('le:answer', 'Sterblich', 'Sokrates', 'Mensch')])
called(ist_eine_Instanz_von(C, D), [ist_eine_Instanz_von('Sokrates', 'Sterblich'), ist_eine_Instanz_von('Sokrates', 'Mensch')])
