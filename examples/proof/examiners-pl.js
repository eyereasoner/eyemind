// Answers: each instance of a query() that holds.
struct('$pl:answer', 1, ['philosophy', 'russell'])
struct('$pl:answer', 2, ['philosophy', 1])

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(examiner('philosophy', 'russell'), clause(5), {Course: 'philosophy', Person: 'russell'}, [teacher('philosophy', 'russell'), not(student('russell'))])
step(student('wittgenstein'), clause(4), {Course: 'philosophy', Person: 'wittgenstein'}, [participant('philosophy', 'wittgenstein')])
step(examiners('philosophy', 1), clause(7), {Course: 'philosophy', Person: 'wittgenstein', 'Examiner#0': A, _1: [['russell']], _2: [['russell']], _3: 1, Count: 1}, [participant('philosophy', 'wittgenstein'), findall_sorted([A], examiner('philosophy', A), [['russell']]), struct('$pl:distinct', [['russell']], [['russell']]), struct('$pl:count', [['russell']], 1), unify(1, 1)])

// Certificate: the derived facts and every answer of each call the questions make.
derived(examiner(B, C), [examiner('philosophy', 'russell')])
derived(student(B), [student('wittgenstein')])
derived(examiners(B, C), [examiners('philosophy', 1)])
called(struct('$pl:answer', 1, [A, B]), [struct('$pl:answer', 1, ['philosophy', 'russell'])])
called(examiner(C, D), [examiner('philosophy', 'russell')])
called(student('russell'), [])
called(student('wittgenstein'), [student('wittgenstein')])
called(examiner('philosophy', _4), [examiner('philosophy', 'russell')])
called(struct('$pl:answer', 2, [F, G]), [struct('$pl:answer', 2, ['philosophy', 1])])
called(examiners(H, I), [examiners('philosophy', 1)])
called(examiner('philosophy', J), [examiner('philosophy', 'russell')])
called(struct('$pl:distinct', [['russell']], _10), [struct('$pl:distinct', [['russell']], [['russell']])])
called(struct('$pl:count', [['russell']], _11), [struct('$pl:count', [['russell']], 1)])
called(struct('$pl:count', [['russell']], 0, M), [struct('$pl:count', [['russell']], 0, 1)])
called(struct('$pl:count', [], 1, N), [struct('$pl:count', [], 1, 1)])
