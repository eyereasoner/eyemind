// Answers: each instance of a query() that holds.
struct('$pl:answer', 1, ['demo', 2.0, 20.0, 60.0])
struct('$pl:check', 2)
struct('$pl:check', 3)

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(decay('demo', 2.0, 20.0, 60.0), clause(2), {Sample: 'demo', Initial: 80.0, HalfLife: 8.0, Elapsed: 16.0, _0: 80.0, _1: 8.0, _2: 16.0, _3: 16.0, _4: 8.0, HalfLives: 2.0, _5: 80.0, _6: 2.0, _7: 0.25, Remaining: 20.0, _8: 80.0, _9: 20.0, Decayed: 60.0}, [sample('demo', 80.0, 8.0, 16.0), once(or(and(is_number(80.0), unify(80.0, 80.0)), struct('$pl:eval', 80.0, 80.0))), ge(80.0, 0), once(or(and(is_number(8.0), unify(8.0, 8.0)), struct('$pl:eval', 8.0, 8.0))), gt(8.0, 0), once(or(and(is_number(16.0), unify(16.0, 16.0)), struct('$pl:eval', 16.0, 16.0))), ge(16.0, 0), once(or(and(is_number(16.0), unify(16.0, 16.0)), struct('$pl:eval', 16.0, 16.0))), once(or(and(is_number(8.0), unify(8.0, 8.0)), struct('$pl:eval', 8.0, 8.0))), is(2.0, div(16.0, 8.0)), once(or(and(is_number(80.0), unify(80.0, 80.0)), struct('$pl:eval', 80.0, 80.0))), once(or(and(is_number(2.0), unify(2.0, 2.0)), struct('$pl:eval', 2.0, 2.0))), struct('$pl:real_power', 0.5, 2.0, 0.25), is(20.0, mul(80.0, 0.25)), once(or(and(is_number(80.0), unify(80.0, 80.0)), struct('$pl:eval', 80.0, 80.0))), once(or(and(is_number(20.0), unify(20.0, 20.0)), struct('$pl:eval', 20.0, 20.0))), is(60.0, sub(80.0, 20.0))])

// Certificate: the derived facts and every answer of each call the questions make.
derived(decay(A, B, C, D), [decay('demo', 2.0, 20.0, 60.0)])
called(struct('$pl:answer', 1, [A, B, C, D]), [struct('$pl:answer', 1, ['demo', 2.0, 20.0, 60.0])])
called(decay(E, F, G, H), [decay('demo', 2.0, 20.0, 60.0)])
called(struct('$pl:real_power', 0.5, 2.0, _8), [struct('$pl:real_power', 0.5, 2.0, 0.25)])
called(struct('$pl:real_pow', float(0.5), 2.0, J), [struct('$pl:real_pow', float(0.5), 2.0, 0.25)])
called(struct('$pl:check', 2), [struct('$pl:check', 2)])
called(decay('demo', 2.0, 20.0, 60.0), [decay('demo', 2.0, 20.0, 60.0)])
called(struct('$pl:check', 3), [struct('$pl:check', 3)])
called(decay('demo', _10, L, M), [decay('demo', 2.0, 20.0, 60.0)])
