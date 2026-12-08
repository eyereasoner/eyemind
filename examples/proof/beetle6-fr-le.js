// Answers: each instance of a query() that holds.
struct('le:answer', 'propriété', 'verte')
struct('le:answer', 'sympathique')
struct('le:answer', 'propriété', 'sympathique')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(struct('possède_la_propriété', 'la Coccinelle', 'verte'), clause(8), {X: 'la Coccinelle', Y: 'verte', Z: 'bleue'}, [struct('possède_la_propriété_ou', 'la Coccinelle', 'verte', 'bleue'), struct('exclut_la_propriété', 'la Coccinelle', 'bleue')])
step(struct('possède_la_propriété_ou', 'la Coccinelle', 'verte', 'bleue'), clause(5), {X: 'la Coccinelle'}, [est_une_voiture('la Coccinelle')])
step(struct('exclut_la_propriété', 'la Coccinelle', 'bleue'), clause(7), {Y: 'bleue', Z: 'belle', X: 'la Coccinelle'}, [implique('bleue', 'belle'), struct('exclut_la_propriété', 'la Coccinelle', 'belle')])
step(struct('exclut_la_propriété', 'la Coccinelle', 'belle'), clause(6), {X: 'la Coccinelle'}, [est_une_voiture('la Coccinelle')])
step(struct('possède_la_propriété', 'la Coccinelle', 'sympathique'), clause(8), {X: 'la Coccinelle', Y: 'sympathique', Z: 'jolie'}, [struct('possède_la_propriété_ou', 'la Coccinelle', 'sympathique', 'jolie'), struct('exclut_la_propriété', 'la Coccinelle', 'jolie')])
step(struct('possède_la_propriété_ou', 'la Coccinelle', 'sympathique', 'jolie'), clause(10), {X: 'la Coccinelle', W: 'verte', Y: 'sympathique', Z: 'jolie'}, [struct('possède_la_propriété', 'la Coccinelle', 'verte'), implique_ou('verte', 'sympathique', 'jolie')])
step(struct('exclut_la_propriété', 'la Coccinelle', 'jolie'), clause(7), {Y: 'jolie', Z: 'belle', X: 'la Coccinelle'}, [implique('jolie', 'belle'), struct('exclut_la_propriété', 'la Coccinelle', 'belle')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(struct('possède_la_propriété', A, B), [struct('possède_la_propriété', 'la Coccinelle', 'verte'), struct('possède_la_propriété', 'la Coccinelle', 'sympathique')])
derived(struct('possède_la_propriété_ou', A, B, C), [struct('possède_la_propriété_ou', 'la Coccinelle', 'verte', 'bleue'), struct('possède_la_propriété_ou', 'la Coccinelle', 'sympathique', 'jolie')])
derived(struct('exclut_la_propriété', A, B), [struct('exclut_la_propriété', 'la Coccinelle', 'belle'), struct('exclut_la_propriété', 'la Coccinelle', 'jolie'), struct('exclut_la_propriété', 'la Coccinelle', 'bleue')])
called(struct('le:answer', 'sympathique'), [struct('le:answer', 'sympathique')])
called(est_sympathique('la Coccinelle'), [est_sympathique('la Coccinelle')])
called(struct('possède_la_propriété', 'la Coccinelle', 'sympathique'), [struct('possède_la_propriété', 'la Coccinelle', 'sympathique')])
called(struct('possède_la_propriété_ou', A, B, C), [struct('possède_la_propriété_ou', 'la Coccinelle', 'verte', 'bleue'), struct('possède_la_propriété_ou', 'la Coccinelle', 'sympathique', 'jolie')])
called(struct('exclut_la_propriété', 'la Coccinelle', 'bleue'), [struct('exclut_la_propriété', 'la Coccinelle', 'bleue')])
called(struct('exclut_la_propriété', 'la Coccinelle', 'jolie'), [struct('exclut_la_propriété', 'la Coccinelle', 'jolie')])
called(struct('exclut_la_propriété', 'la Coccinelle', 'verte'), [])
called(struct('exclut_la_propriété', 'la Coccinelle', 'sympathique'), [])
called(struct('possède_la_propriété', D, E), [struct('possède_la_propriété', 'la Coccinelle', 'verte'), struct('possède_la_propriété', 'la Coccinelle', 'sympathique')])
called(struct('exclut_la_propriété', F, 'belle'), [struct('exclut_la_propriété', 'la Coccinelle', 'belle')])
called(struct('le:answer', 'propriété', G), [struct('le:answer', 'propriété', 'verte'), struct('le:answer', 'propriété', 'sympathique')])
called(struct('possède_la_propriété', 'la Coccinelle', H), [struct('possède_la_propriété', 'la Coccinelle', 'verte'), struct('possède_la_propriété', 'la Coccinelle', 'sympathique')])
