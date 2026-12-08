// Answers: each instance of a query() that holds.
struct('le:answer', 'Dødelig', 'Sokrates', 'Dødelig')
struct('le:answer', 'Dødelig', 'Sokrates', 'Menneske')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(er_en_instans_av('Sokrates', 'Dødelig'), clause(1), {Ting: 'Sokrates', Klasse: 'Menneske', Overklasse: 'Dødelig'}, [er_en_instans_av('Sokrates', 'Menneske'), er_en_underklasse_av('Menneske', 'Dødelig')])
step(er_en_instans_av('Sokrates', 'Menneske'), clause(2), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(er_en_instans_av(A, B), [er_en_instans_av('Sokrates', 'Dødelig')])
called(struct('le:answer', 'Dødelig', A, B), [struct('le:answer', 'Dødelig', 'Sokrates', 'Dødelig'), struct('le:answer', 'Dødelig', 'Sokrates', 'Menneske')])
called(er_en_instans_av(C, D), [er_en_instans_av('Sokrates', 'Dødelig'), er_en_instans_av('Sokrates', 'Menneske')])
