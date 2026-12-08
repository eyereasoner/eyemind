// Answers: each instance of a query() that holds.
struct('le:answer', 'Eigenschaft', 'grün')
struct('le:answer', 'nett')
struct('le:answer', 'Eigenschaft', 'nett')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(hat_die_Eigenschaft('der Käfer', 'grün'), clause(8), {X: 'der Käfer', Y: 'grün', Z: 'blau'}, [hat_die_Eigenschaft_oder('der Käfer', 'grün', 'blau'), struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'blau')])
step(hat_die_Eigenschaft_oder('der Käfer', 'grün', 'blau'), clause(5), {X: 'der Käfer'}, [ist_ein_Auto('der Käfer')])
step(struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'blau'), clause(7), {Y: 'blau', Z: 'schön', X: 'der Käfer'}, [impliziert('blau', 'schön'), struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'schön')])
step(struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'schön'), clause(6), {X: 'der Käfer'}, [ist_ein_Auto('der Käfer')])
step(hat_die_Eigenschaft('der Käfer', 'nett'), clause(8), {X: 'der Käfer', Y: 'nett', Z: 'hübsch'}, [hat_die_Eigenschaft_oder('der Käfer', 'nett', 'hübsch'), struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'hübsch')])
step(hat_die_Eigenschaft_oder('der Käfer', 'nett', 'hübsch'), clause(10), {X: 'der Käfer', W: 'grün', Y: 'nett', Z: 'hübsch'}, [hat_die_Eigenschaft('der Käfer', 'grün'), impliziert_oder('grün', 'nett', 'hübsch')])
step(struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'hübsch'), clause(7), {Y: 'hübsch', Z: 'schön', X: 'der Käfer'}, [impliziert('hübsch', 'schön'), struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'schön')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(hat_die_Eigenschaft(A, B), [hat_die_Eigenschaft('der Käfer', 'grün'), hat_die_Eigenschaft('der Käfer', 'nett')])
derived(hat_die_Eigenschaft_oder(A, B, C), [hat_die_Eigenschaft_oder('der Käfer', 'grün', 'blau'), hat_die_Eigenschaft_oder('der Käfer', 'nett', 'hübsch')])
derived(struct('schließt_die_Eigenschaft_aus', A, B), [struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'schön'), struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'hübsch'), struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'blau')])
called(struct('le:answer', 'nett'), [struct('le:answer', 'nett')])
called(ist_nett('der Käfer'), [ist_nett('der Käfer')])
called(hat_die_Eigenschaft('der Käfer', 'nett'), [hat_die_Eigenschaft('der Käfer', 'nett')])
called(hat_die_Eigenschaft_oder(A, B, C), [hat_die_Eigenschaft_oder('der Käfer', 'grün', 'blau'), hat_die_Eigenschaft_oder('der Käfer', 'nett', 'hübsch')])
called(struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'blau'), [struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'blau')])
called(struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'hübsch'), [struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'hübsch')])
called(struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'grün'), [])
called(struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'nett'), [])
called(hat_die_Eigenschaft(D, E), [hat_die_Eigenschaft('der Käfer', 'grün'), hat_die_Eigenschaft('der Käfer', 'nett')])
called(struct('schließt_die_Eigenschaft_aus', F, 'schön'), [struct('schließt_die_Eigenschaft_aus', 'der Käfer', 'schön')])
called(struct('le:answer', 'Eigenschaft', G), [struct('le:answer', 'Eigenschaft', 'grün'), struct('le:answer', 'Eigenschaft', 'nett')])
called(hat_die_Eigenschaft('der Käfer', H), [hat_die_Eigenschaft('der Käfer', 'grün'), hat_die_Eigenschaft('der Käfer', 'nett')])
