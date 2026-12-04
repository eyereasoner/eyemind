// Answers: each instance of a query() that holds.
struct('$pl:answer', 1, ['milo'])
struct('$pl:answer', 2, ['milo'])
struct('$pl:answer', 3, ['luna'])
struct('$pl:check', 4)
struct('$pl:check', 5)
struct('$pl:check', 6)

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(is_a('milo', 'friend'), clause(3), {Person: 'milo', Friend: 'luna'}, [likes('milo', 'luna'), is_a('luna', 'cat')])
step(is_a('luna', 'cat'), clause(2), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(is_a(A, B), [is_a('milo', 'friend')])
called(struct('$pl:answer', 1, [A]), [struct('$pl:answer', 1, ['milo'])])
called(is_a(B, 'friend'), [is_a('milo', 'friend')])
called(is_a('luna', 'cat'), [is_a('luna', 'cat')])
called(struct('$pl:answer', 2, [C]), [struct('$pl:answer', 2, ['milo'])])
called(struct('$pl:answer', 3, [D]), [struct('$pl:answer', 3, ['luna'])])
called(struct('$pl:check', 4), [struct('$pl:check', 4)])
called(is_a('milo', 'friend'), [is_a('milo', 'friend')])
called(struct('$pl:check', 5), [struct('$pl:check', 5)])
called(struct('$pl:distinct', [['milo']], _4), [struct('$pl:distinct', [['milo']], [['milo']])])
called(struct('$pl:count', [['milo']], _5), [struct('$pl:count', [['milo']], 1)])
called(struct('$pl:count', [['milo']], 0, G), [struct('$pl:count', [['milo']], 0, 1)])
called(struct('$pl:count', [], 1, H), [struct('$pl:count', [], 1, 1)])
called(struct('$pl:check', 6), [struct('$pl:check', 6)])
called(is_a('luna', 'friend'), [])
