// Answers: each instance of a query() that holds.
struct('le:answer', 'destinations', 'Centre')
struct('le:answer', 'destinations', 'Sud')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(struct('permet_d’_atteindre', 'Nord', 'Centre'), clause(1), {A: 'Nord', B: 'Centre'}, [struct('est_relié_directement_à', 'Nord', 'Centre')])
step(struct('permet_d’_atteindre', 'Centre', 'Sud'), clause(1), {A: 'Centre', B: 'Sud'}, [struct('est_relié_directement_à', 'Centre', 'Sud')])
step(struct('permet_d’_atteindre', 'Ouest', 'Sud'), clause(1), {A: 'Ouest', B: 'Sud'}, [struct('est_relié_directement_à', 'Ouest', 'Sud')])
step(struct('permet_d’_atteindre', 'Nord', 'Sud'), clause(2), {A: 'Nord', B: 'Centre', C: 'Sud'}, [struct('est_relié_directement_à', 'Nord', 'Centre'), struct('permet_d’_atteindre', 'Centre', 'Sud')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(struct('permet_d’_atteindre', A, B), [struct('permet_d’_atteindre', 'Nord', 'Centre'), struct('permet_d’_atteindre', 'Centre', 'Sud'), struct('permet_d’_atteindre', 'Ouest', 'Sud'), struct('permet_d’_atteindre', 'Nord', 'Sud')])
called(struct('le:answer', 'destinations', A), [struct('le:answer', 'destinations', 'Centre'), struct('le:answer', 'destinations', 'Sud')])
called(struct('permet_d’_atteindre', 'Nord', B), [struct('permet_d’_atteindre', 'Nord', 'Centre'), struct('permet_d’_atteindre', 'Nord', 'Sud')])
called(struct('permet_d’_atteindre', 'Centre', C), [struct('permet_d’_atteindre', 'Centre', 'Sud')])
called(struct('permet_d’_atteindre', 'Sud', C), [])
