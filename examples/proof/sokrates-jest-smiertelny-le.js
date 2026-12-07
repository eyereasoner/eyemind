// Answers: each instance of a query() that holds.
struct('le:answer', 'Śmiertelni', 'Sokrates', 'Śmiertelnik')
struct('le:answer', 'Śmiertelni', 'Sokrates', 'Człowiek')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(struct('jest_instancją_klasy', 'Sokrates', 'Śmiertelnik'), clause(1), {Rzecz: 'Sokrates', Klasa: 'Człowiek', Nadklasa: 'Śmiertelnik'}, [struct('jest_instancją_klasy', 'Sokrates', 'Człowiek'), struct('jest_podklasą_klasy', 'Człowiek', 'Śmiertelnik')])
step(struct('jest_instancją_klasy', 'Sokrates', 'Człowiek'), clause(2), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(struct('jest_instancją_klasy', A, B), [struct('jest_instancją_klasy', 'Sokrates', 'Śmiertelnik')])
called(struct('le:answer', 'Śmiertelni', A, B), [struct('le:answer', 'Śmiertelni', 'Sokrates', 'Śmiertelnik'), struct('le:answer', 'Śmiertelni', 'Sokrates', 'Człowiek')])
called(struct('jest_instancją_klasy', C, D), [struct('jest_instancją_klasy', 'Sokrates', 'Śmiertelnik'), struct('jest_instancją_klasy', 'Sokrates', 'Człowiek')])
