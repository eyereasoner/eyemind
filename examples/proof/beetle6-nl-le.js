// Answers: each instance of a query() that holds.
struct('le:answer', 'eigenschap', 'groen')
struct('le:answer', 'leuk')
struct('le:answer', 'eigenschap', 'leuk')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(heeft_de_eigenschap('de Kever', 'groen'), clause(8), {X: 'de Kever', Y: 'groen', Z: 'blauw'}, [heeft_de_eigenschap_undefined('de Kever', 'groen', 'blauw'), sluit_de_eigenschap_uit('de Kever', 'blauw')])
step(heeft_de_eigenschap_undefined('de Kever', 'groen', 'blauw'), clause(5), {X: 'de Kever'}, [is_een_auto('de Kever')])
step(sluit_de_eigenschap_uit('de Kever', 'blauw'), clause(7), {Y: 'blauw', Z: 'mooi', X: 'de Kever'}, [impliceert('blauw', 'mooi'), sluit_de_eigenschap_uit('de Kever', 'mooi')])
step(sluit_de_eigenschap_uit('de Kever', 'mooi'), clause(6), {X: 'de Kever'}, [is_een_auto('de Kever')])
step(heeft_de_eigenschap('de Kever', 'leuk'), clause(8), {X: 'de Kever', Y: 'leuk', Z: 'aardig'}, [heeft_de_eigenschap_undefined('de Kever', 'leuk', 'aardig'), sluit_de_eigenschap_uit('de Kever', 'aardig')])
step(heeft_de_eigenschap_undefined('de Kever', 'leuk', 'aardig'), clause(10), {X: 'de Kever', W: 'groen', Y: 'leuk', Z: 'aardig'}, [heeft_de_eigenschap('de Kever', 'groen'), impliceert_undefined('groen', 'leuk', 'aardig')])
step(sluit_de_eigenschap_uit('de Kever', 'aardig'), clause(7), {Y: 'aardig', Z: 'mooi', X: 'de Kever'}, [impliceert('aardig', 'mooi'), sluit_de_eigenschap_uit('de Kever', 'mooi')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(heeft_de_eigenschap(A, B), [heeft_de_eigenschap('de Kever', 'groen'), heeft_de_eigenschap('de Kever', 'leuk')])
derived(heeft_de_eigenschap_undefined(A, B, C), [heeft_de_eigenschap_undefined('de Kever', 'groen', 'blauw'), heeft_de_eigenschap_undefined('de Kever', 'leuk', 'aardig')])
derived(sluit_de_eigenschap_uit(A, B), [sluit_de_eigenschap_uit('de Kever', 'mooi'), sluit_de_eigenschap_uit('de Kever', 'aardig'), sluit_de_eigenschap_uit('de Kever', 'blauw')])
called(struct('le:answer', 'leuk'), [struct('le:answer', 'leuk')])
called(is_leuk('de Kever'), [is_leuk('de Kever')])
called(heeft_de_eigenschap('de Kever', 'leuk'), [heeft_de_eigenschap('de Kever', 'leuk')])
called(heeft_de_eigenschap_undefined(A, B, C), [heeft_de_eigenschap_undefined('de Kever', 'groen', 'blauw'), heeft_de_eigenschap_undefined('de Kever', 'leuk', 'aardig')])
called(sluit_de_eigenschap_uit('de Kever', 'blauw'), [sluit_de_eigenschap_uit('de Kever', 'blauw')])
called(sluit_de_eigenschap_uit('de Kever', 'aardig'), [sluit_de_eigenschap_uit('de Kever', 'aardig')])
called(sluit_de_eigenschap_uit('de Kever', 'groen'), [])
called(sluit_de_eigenschap_uit('de Kever', 'leuk'), [])
called(heeft_de_eigenschap(D, E), [heeft_de_eigenschap('de Kever', 'groen'), heeft_de_eigenschap('de Kever', 'leuk')])
called(sluit_de_eigenschap_uit(F, 'mooi'), [sluit_de_eigenschap_uit('de Kever', 'mooi')])
called(struct('le:answer', 'eigenschap', G), [struct('le:answer', 'eigenschap', 'groen'), struct('le:answer', 'eigenschap', 'leuk')])
called(heeft_de_eigenschap('de Kever', H), [heeft_de_eigenschap('de Kever', 'groen'), heeft_de_eigenschap('de Kever', 'leuk')])
