// Answers: each instance of a query() that holds.
struct('$pl:answer', 1, ['cell1', 100000.0])
struct('$pl:answer', 2, ['cell1', 'near_atmospheric'])
struct('$pl:check', 3)
struct('$pl:check', 4)
struct('$pl:check', 5)

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(pressure('cell1', 100000.0), clause(4), {Cell: 'cell1', Moles: 1.0, GasConstant: 8.0, Temperature: 300.0, Volume: 0.024, _0: 1.0, _1: 8.0, NR: 8.0, _2: 8.0, _3: 300.0, NRT: 2400.0, _4: 2400.0, _5: 0.024, Pressure: 100000.0}, [gas_cell('cell1', 1.0, 8.0, 300.0, 0.024), once(or(and(is_number(1.0), unify(1.0, 1.0)), struct('$pl:eval', 1.0, 1.0))), once(or(and(is_number(8.0), unify(8.0, 8.0)), struct('$pl:eval', 8.0, 8.0))), is(8.0, mul(1.0, 8.0)), once(or(and(is_number(8.0), unify(8.0, 8.0)), struct('$pl:eval', 8.0, 8.0))), once(or(and(is_number(300.0), unify(300.0, 300.0)), struct('$pl:eval', 300.0, 300.0))), is(2400.0, mul(8.0, 300.0)), once(or(and(is_number(2400.0), unify(2400.0, 2400.0)), struct('$pl:eval', 2400.0, 2400.0))), once(or(and(is_number(0.024), unify(0.024, 0.024)), struct('$pl:eval', 0.024, 0.024))), is(100000.0, div(2400.0, 0.024))])
step(status('cell1', 'near_atmospheric'), clause(7), {Cell: 'cell1'}, [near_atmospheric('cell1')])
step(near_atmospheric('cell1'), clause(5), {Cell: 'cell1', Pressure: 100000.0, Low: 95000.0, High: 105000.0, _0: 100000.0, _1: 95000.0, _2: 100000.0, _3: 105000.0}, [pressure('cell1', 100000.0), pressure_limit('cell1', 'low_Pa', 95000.0), pressure_limit('cell1', 'high_Pa', 105000.0), once(or(and(is_number(100000.0), unify(100000.0, 100000.0)), struct('$pl:eval', 100000.0, 100000.0))), once(or(and(is_number(95000.0), unify(95000.0, 95000.0)), struct('$pl:eval', 95000.0, 95000.0))), gt(100000.0, 95000.0), once(or(and(is_number(100000.0), unify(100000.0, 100000.0)), struct('$pl:eval', 100000.0, 100000.0))), once(or(and(is_number(105000.0), unify(105000.0, 105000.0)), struct('$pl:eval', 105000.0, 105000.0))), lt(100000.0, 105000.0)])

// Certificate: the derived facts and every answer of each call the questions make.
derived(pressure(A, B), [pressure('cell1', 100000.0)])
derived(status(A, B), [status('cell1', 'near_atmospheric')])
derived(near_atmospheric(A), [near_atmospheric('cell1')])
called(struct('$pl:answer', 1, [A, B]), [struct('$pl:answer', 1, ['cell1', 100000.0])])
called(pressure(C, D), [pressure('cell1', 100000.0)])
called(struct('$pl:answer', 2, [E, F]), [struct('$pl:answer', 2, ['cell1', 'near_atmospheric'])])
called(status(G, H), [status('cell1', 'near_atmospheric')])
called(near_atmospheric(I), [near_atmospheric('cell1')])
called(struct('$pl:check', 3), [struct('$pl:check', 3)])
called(pressure('cell1', 100000.0), [pressure('cell1', 100000.0)])
called(struct('$pl:check', 4), [struct('$pl:check', 4)])
called(near_atmospheric('cell1'), [near_atmospheric('cell1')])
called(struct('$pl:check', 5), [struct('$pl:check', 5)])
called(struct('$pl:distinct', [['cell1', 'near_atmospheric']], _9), [struct('$pl:distinct', [['cell1', 'near_atmospheric']], [['cell1', 'near_atmospheric']])])
called(struct('$pl:count', [['cell1', 'near_atmospheric']], _10), [struct('$pl:count', [['cell1', 'near_atmospheric']], 1)])
called(struct('$pl:count', [['cell1', 'near_atmospheric']], 0, L), [struct('$pl:count', [['cell1', 'near_atmospheric']], 0, 1)])
called(struct('$pl:count', [], 1, M), [struct('$pl:count', [], 1, 1)])
