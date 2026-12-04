// Answers: each instance of a query() that holds.
struct('$pl:answer', 1, ['demo', 3.90625])
struct('$pl:answer', 2, ['demo'])
struct('$pl:check', 3)
struct('$pl:check', 4)
struct('$pl:check', 5)

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(deflection_mm('demo', 3.90625), clause(2), {Beam: 'demo', Force: 1200.0, Length: 2.5, Modulus: 200000000000.0, Moment: 8e-06, _0: 5.0, _1: 1200.0, _2: 2.5, _3: 200000000000.0, _4: 8e-06, _5: 1200.0, _6: 2.5, _7: 15.625, _8: 200000000000.0, _9: 8e-06, Delta: 3.90625}, [beam('demo', 1200.0, 2.5, 200000000000.0, 8e-06, 5.0), once(or(and(is_number(1200.0), unify(1200.0, 1200.0)), struct('$pl:eval', 1200.0, 1200.0))), ge(1200.0, 0), once(or(and(is_number(2.5), unify(2.5, 2.5)), struct('$pl:eval', 2.5, 2.5))), gt(2.5, 0), once(or(and(is_number(200000000000.0), unify(200000000000.0, 200000000000.0)), struct('$pl:eval', 200000000000.0, 200000000000.0))), gt(200000000000.0, 0), once(or(and(is_number(8e-06), unify(8e-06, 8e-06)), struct('$pl:eval', 8e-06, 8e-06))), gt(8e-06, 0), once(or(and(is_number(1200.0), unify(1200.0, 1200.0)), struct('$pl:eval', 1200.0, 1200.0))), once(or(and(is_number(2.5), unify(2.5, 2.5)), struct('$pl:eval', 2.5, 2.5))), struct('$pl:real_power', 2.5, 3, 15.625), once(or(and(is_number(200000000000.0), unify(200000000000.0, 200000000000.0)), struct('$pl:eval', 200000000000.0, 200000000000.0))), once(or(and(is_number(8e-06), unify(8e-06, 8e-06)), struct('$pl:eval', 8e-06, 8e-06))), is(3.90625, div(mul(mul(1000, 1200.0), 15.625), mul(mul(3, 200000000000.0), 8e-06)))])
step(within_limit('demo'), clause(3), {Beam: 'demo', Delta: 3.90625, _0: 1200.0, _1: 2.5, _2: 200000000000.0, _3: 8e-06, Limit: 5.0, _4: 3.90625, _5: 5.0}, [deflection_mm('demo', 3.90625), beam('demo', 1200.0, 2.5, 200000000000.0, 8e-06, 5.0), once(or(and(is_number(3.90625), unify(3.90625, 3.90625)), struct('$pl:eval', 3.90625, 3.90625))), once(or(and(is_number(5.0), unify(5.0, 5.0)), struct('$pl:eval', 5.0, 5.0))), le(3.90625, 5.0)])

// Certificate: the derived facts and every answer of each call the questions make.
derived(deflection_mm(A, B), [deflection_mm('demo', 3.90625)])
derived(within_limit(A), [within_limit('demo')])
called(struct('$pl:answer', 1, [A, B]), [struct('$pl:answer', 1, ['demo', 3.90625])])
called(deflection_mm(C, D), [deflection_mm('demo', 3.90625)])
called(struct('$pl:real_power', 2.5, 3, _4), [struct('$pl:real_power', 2.5, 3, 15.625)])
called(struct('$pl:real_pow', float(2.5), 3, F), [struct('$pl:real_pow', float(2.5), 3, 15.625)])
called(struct('$pl:answer', 2, [G]), [struct('$pl:answer', 2, ['demo'])])
called(within_limit(H), [within_limit('demo')])
called(struct('$pl:check', 3), [struct('$pl:check', 3)])
called(deflection_mm('demo', 3.90625), [deflection_mm('demo', 3.90625)])
called(struct('$pl:check', 4), [struct('$pl:check', 4)])
called(within_limit('demo'), [within_limit('demo')])
called(struct('$pl:check', 5), [struct('$pl:check', 5)])
called(deflection_mm('demo', I), [deflection_mm('demo', 3.90625)])
