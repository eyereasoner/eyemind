// Answers: each instance of a query() that holds.
struct('le:answer', 'Mål', 'Mitt')
struct('le:answer', 'Mål', 'Syd')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(struct('når', 'Nord', 'Mitt'), clause(1), {A: 'Nord', B: 'Mitt'}, [struct('har_en_direktförbindelse_till', 'Nord', 'Mitt')])
step(struct('når', 'Mitt', 'Syd'), clause(1), {A: 'Mitt', B: 'Syd'}, [struct('har_en_direktförbindelse_till', 'Mitt', 'Syd')])
step(struct('når', 'Väst', 'Syd'), clause(1), {A: 'Väst', B: 'Syd'}, [struct('har_en_direktförbindelse_till', 'Väst', 'Syd')])
step(struct('når', 'Nord', 'Syd'), clause(2), {A: 'Nord', B: 'Mitt', C: 'Syd'}, [struct('har_en_direktförbindelse_till', 'Nord', 'Mitt'), struct('når', 'Mitt', 'Syd')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(struct('når', A, B), [struct('når', 'Nord', 'Mitt'), struct('når', 'Mitt', 'Syd'), struct('når', 'Väst', 'Syd'), struct('når', 'Nord', 'Syd')])
called(struct('le:answer', 'Mål', A), [struct('le:answer', 'Mål', 'Mitt'), struct('le:answer', 'Mål', 'Syd')])
called(struct('når', 'Nord', B), [struct('når', 'Nord', 'Mitt'), struct('når', 'Nord', 'Syd')])
called(struct('når', 'Mitt', C), [struct('når', 'Mitt', 'Syd')])
called(struct('når', 'Syd', C), [])
