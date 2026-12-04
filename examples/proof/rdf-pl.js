// Answers: each instance of a query() that holds.
struct('$pl:answer', 1, ['https://example.org/Socrates'])

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(triple('https://example.org/Socrates', 'type', 'https://example.org/Mortal'), clause(3), {Thing: 'https://example.org/Socrates', Class: 'https://example.org/Human', Superclass: 'https://example.org/Mortal'}, [triple('https://example.org/Socrates', 'type', 'https://example.org/Human'), triple('https://example.org/Human', 'subclass', 'https://example.org/Mortal')])
step(triple('https://example.org/Socrates', 'type', 'https://example.org/Human'), clause(1), {}, [])
step(triple('https://example.org/Human', 'subclass', 'https://example.org/Mortal'), clause(2), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(triple(A, B, C), [triple('https://example.org/Socrates', 'type', 'https://example.org/Mortal')])
called(struct('$pl:answer', 1, [A]), [struct('$pl:answer', 1, ['https://example.org/Socrates'])])
called(triple(B, 'type', 'https://example.org/Mortal'), [triple('https://example.org/Socrates', 'type', 'https://example.org/Mortal')])
called(triple(C, 'type', D), [triple('https://example.org/Socrates', 'type', 'https://example.org/Mortal'), triple('https://example.org/Socrates', 'type', 'https://example.org/Human')])
called(triple('https://example.org/Mortal', 'subclass', E), [])
called(triple('https://example.org/Human', 'subclass', E), [triple('https://example.org/Human', 'subclass', 'https://example.org/Mortal')])
