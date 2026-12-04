// Answers: each instance of a query() that holds.
struct('$pl:answer', 1, ['cara'])
struct('$pl:answer', 1, ['ben'])
struct('$pl:answer', 2, [])
struct('$pl:check', 4)
struct('$pl:check', 5)
struct('$pl:check', 6)
struct('$pl:check', 3)

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(reaches('ada', 'ben'), clause(4), {From: 'ada', To: 'ben'}, [follows('ada', 'ben')])
step(reaches('ben', 'cara'), clause(4), {From: 'ben', To: 'cara'}, [follows('ben', 'cara')])
step(reaches('cara', 'ada'), clause(4), {From: 'cara', To: 'ada'}, [follows('cara', 'ada')])
step(reaches('ben', 'ada'), clause(5), {From: 'ben', Via: 'cara'}, [reaches('ben', 'cara'), follows('cara', 'ada')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(reaches(A, B), [reaches('ada', 'ben'), reaches('ben', 'cara'), reaches('cara', 'ada'), reaches('ben', 'ada')])
called(struct('$pl:answer', 1, [A]), [struct('$pl:answer', 1, ['cara']), struct('$pl:answer', 1, ['ben'])])
called(reaches(B, 'ada'), [reaches('cara', 'ada'), reaches('ben', 'ada')])
called(reaches(C, D), [reaches('ada', 'ben'), reaches('ben', 'cara'), reaches('cara', 'ada'), reaches('ben', 'ada')])
called(struct('$pl:answer', 2, []), [struct('$pl:answer', 2, [])])
called(reaches('ben', 'ada'), [reaches('ben', 'ada')])
called(struct('$pl:check', 3), [struct('$pl:check', 3)])
called(reaches('ada', 'ada'), [])
called(struct('$pl:check', 4), [struct('$pl:check', 4)])
called(struct('$pl:check', 5), [struct('$pl:check', 5)])
called(reaches('cara', 'ada'), [reaches('cara', 'ada')])
called(struct('$pl:check', 6), [struct('$pl:check', 6)])
called(reaches('ben', 'cara'), [reaches('ben', 'cara')])
