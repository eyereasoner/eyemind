// Answers: each instance of a query() that holds.
struct('le:answer', 'Mål', 'Midt')
struct('le:answer', 'Mål', 'Sør')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(har_forbindelse_til('Nord', 'Midt'), clause(1), {A: 'Nord', B: 'Midt'}, [har_en_direkteforbindelse_til('Nord', 'Midt')])
step(har_forbindelse_til('Midt', 'Sør'), clause(1), {A: 'Midt', B: 'Sør'}, [har_en_direkteforbindelse_til('Midt', 'Sør')])
step(har_forbindelse_til('Vest', 'Sør'), clause(1), {A: 'Vest', B: 'Sør'}, [har_en_direkteforbindelse_til('Vest', 'Sør')])
step(har_forbindelse_til('Nord', 'Sør'), clause(2), {A: 'Nord', B: 'Midt', C: 'Sør'}, [har_en_direkteforbindelse_til('Nord', 'Midt'), har_forbindelse_til('Midt', 'Sør')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(har_forbindelse_til(A, B), [har_forbindelse_til('Nord', 'Midt'), har_forbindelse_til('Midt', 'Sør'), har_forbindelse_til('Vest', 'Sør'), har_forbindelse_til('Nord', 'Sør')])
called(struct('le:answer', 'Mål', A), [struct('le:answer', 'Mål', 'Midt'), struct('le:answer', 'Mål', 'Sør')])
called(har_forbindelse_til('Nord', B), [har_forbindelse_til('Nord', 'Midt'), har_forbindelse_til('Nord', 'Sør')])
called(har_forbindelse_til('Midt', C), [har_forbindelse_til('Midt', 'Sør')])
called(har_forbindelse_til('Sør', C), [])
