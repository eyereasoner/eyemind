// Answers: each instance of a query() that holds.
struct('$pl:answer', 1, ['filter1', 15.91549431])
struct('$pl:answer', 2, ['filter1', 0.01])
struct('$pl:check', 3)
struct('$pl:check', 4)
struct('$pl:check', 5)

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(cutoff_hz('filter1', 15.91549431), clause(3), {Filter: 'filter1', _0: 0.01, Raw: 15.915494309189533, _1: 15.915494309189533, _2: 1591549430.9189534, _3: 1591549431, Rounded: 15.91549431}, [response('filter1', 0.01, 15.915494309189533), once(or(and(is_number(15.915494309189533), unify(15.915494309189533, 15.915494309189533)), struct('$pl:eval', 15.915494309189533, 15.915494309189533))), is(1591549430.9189534, mul(15.915494309189533, 100000000)), struct('$pl:round', 1591549430.9189534, 1591549431), is(15.91549431, div(1591549431, 100000000))])
step(response('filter1', 0.01, 15.915494309189533), clause(2), {Filter: 'filter1', R: 10000.0, C: 1e-06, _0: 10000.0, _1: 1e-06, _2: 10000.0, _3: 1e-06, Tau: 0.01, _4: 0.01, Cutoff: 15.915494309189533}, [components('filter1', 10000.0, 1e-06), once(or(and(is_number(10000.0), unify(10000.0, 10000.0)), struct('$pl:eval', 10000.0, 10000.0))), gt(10000.0, 0), once(or(and(is_number(1e-06), unify(1e-06, 1e-06)), struct('$pl:eval', 1e-06, 1e-06))), gt(1e-06, 0), once(or(and(is_number(10000.0), unify(10000.0, 10000.0)), struct('$pl:eval', 10000.0, 10000.0))), once(or(and(is_number(1e-06), unify(1e-06, 1e-06)), struct('$pl:eval', 1e-06, 1e-06))), is(0.01, mul(10000.0, 1e-06)), once(or(and(is_number(0.01), unify(0.01, 0.01)), struct('$pl:eval', 0.01, 0.01))), is(15.915494309189533, div(1, mul(mul(2, 'pi'), 0.01)))])

// Certificate: the derived facts and every answer of each call the questions make.
derived(cutoff_hz(A, B), [cutoff_hz('filter1', 15.91549431)])
derived(response(A, B, C), [response('filter1', 0.01, 15.915494309189533)])
called(struct('$pl:answer', 1, [A, B]), [struct('$pl:answer', 1, ['filter1', 15.91549431])])
called(cutoff_hz(C, D), [cutoff_hz('filter1', 15.91549431)])
called(response(E, _5, G), [response('filter1', 0.01, 15.915494309189533)])
called(struct('$pl:round', 1591549430.9189534, _7), [struct('$pl:round', 1591549430.9189534, 1591549431)])
called(struct('$pl:real', 1591549430.9189534), [struct('$pl:real', 1591549430.9189534)])
called(struct('$pl:answer', 2, [I, J]), [struct('$pl:answer', 2, ['filter1', 0.01])])
called(response(K, L, _12), [response('filter1', 0.01, 15.915494309189533)])
called(struct('$pl:check', 3), [struct('$pl:check', 3)])
called(response('filter1', 0.01, _13), [response('filter1', 0.01, 15.915494309189533)])
called(struct('$pl:check', 4), [struct('$pl:check', 4)])
called(response('filter1', O, P), [response('filter1', 0.01, 15.915494309189533)])
called(struct('$pl:check', 5), [struct('$pl:check', 5)])
called(response('filter1', _16, R), [response('filter1', 0.01, 15.915494309189533)])
