// Answers: each instance of a query() that holds.
struct('le:answer', 'Mål', 'Midt')
struct('le:answer', 'Mål', 'Syd')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(struct('når', 'Nord', 'Midt'), clause(1), {A: 'Nord', B: 'Midt'}, [har_en_direkte_forbindelse_til('Nord', 'Midt')])
step(struct('når', 'Midt', 'Syd'), clause(1), {A: 'Midt', B: 'Syd'}, [har_en_direkte_forbindelse_til('Midt', 'Syd')])
step(struct('når', 'Vest', 'Syd'), clause(1), {A: 'Vest', B: 'Syd'}, [har_en_direkte_forbindelse_til('Vest', 'Syd')])
step(struct('når', 'Nord', 'Syd'), clause(2), {A: 'Nord', B: 'Midt', C: 'Syd'}, [har_en_direkte_forbindelse_til('Nord', 'Midt'), struct('når', 'Midt', 'Syd')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(struct('når', A, B), [struct('når', 'Nord', 'Midt'), struct('når', 'Midt', 'Syd'), struct('når', 'Vest', 'Syd'), struct('når', 'Nord', 'Syd')])
called(struct('le:answer', 'Mål', A), [struct('le:answer', 'Mål', 'Midt'), struct('le:answer', 'Mål', 'Syd')])
called(struct('når', 'Nord', B), [struct('når', 'Nord', 'Midt'), struct('når', 'Nord', 'Syd')])
called(struct('når', 'Midt', C), [struct('når', 'Midt', 'Syd')])
called(struct('når', 'Syd', C), [])
