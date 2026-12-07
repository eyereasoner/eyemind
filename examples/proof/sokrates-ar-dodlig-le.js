// Answers: each instance of a query() that holds.
struct('le:answer', 'Dödlig', 'Sokrates', 'Dödlig')
struct('le:answer', 'Dödlig', 'Sokrates', 'Människa')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(struct('är_en_instans_av', 'Sokrates', 'Dödlig'), clause(1), {Sak: 'Sokrates', Klass: 'Människa', 'Överklass': 'Dödlig'}, [struct('är_en_instans_av', 'Sokrates', 'Människa'), struct('är_en_underklass_till', 'Människa', 'Dödlig')])
step(struct('är_en_instans_av', 'Sokrates', 'Människa'), clause(2), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(struct('är_en_instans_av', A, B), [struct('är_en_instans_av', 'Sokrates', 'Dödlig')])
called(struct('le:answer', 'Dödlig', A, B), [struct('le:answer', 'Dödlig', 'Sokrates', 'Dödlig'), struct('le:answer', 'Dödlig', 'Sokrates', 'Människa')])
called(struct('är_en_instans_av', C, D), [struct('är_en_instans_av', 'Sokrates', 'Dödlig'), struct('är_en_instans_av', 'Sokrates', 'Människa')])
