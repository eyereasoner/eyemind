<!-- A small model of quantum teleportation, for three states and four outcomes. Shows ways that cancel in pairs, and a check that compares
     what arrives with what was sent. -->

# Does Bob get exactly what Alice had?

Alice measures, and **loses** her qubit. She tells Bob only a number from 0 to 3. Bob corrects his half of the pair.

## Facts

Three states. The third one is 0 and 1 at the same time.

- state(zero, 0)
- state(one, 1)
- state(both, 0)
- state(both, 1)

- pair(0, 0)
- pair(1, 1)

- makes(keep, 0, 0)
- makes(keep, 1, 1)
- makes(flip, 0, 1)
- makes(flip, 1, 0)
- makes(spread, 0, 0)
- makes(spread, 1, 0)
- makes(spread, 1, 1)

For each outcome, the two steps that tie Alice's qubit to her half of the pair, and the two steps of Bob that undo them.

- outcome(0, spread, flip)
- outcome(1, spread, keep)
- outcome(2, flip, keep)
- outcome(3, keep, keep)

- correction(0, flip, spread)
- correction(1, keep, spread)
- correction(2, keep, flip)
- correction(3, keep, keep)

## Rules

### measures(?outcome, ?qubit, ?half) if

- outcome(?outcome, ?first, ?second)
- makes(?first, ?qubit, ?between)
- makes(?second, ?between, ?half)

### corrects(?outcome, ?half, ?result) if

- correction(?outcome, ?first, ?second)
- makes(?first, ?half, ?between)
- makes(?second, ?between, ?result)

One way from Alice's state to what Bob holds in the end.

### way(?state, ?outcome, ?result, (?qubit, ?hers, ?his)) if

- state(?state, ?qubit)
- pair(?hers, ?his)
- measures(?outcome, ?qubit, ?hers)
- corrects(?outcome, ?his, ?result)

An even number of ways cancels.

### holds(?state, ?outcome, ?result) if

- way(?state, ?outcome, ?result, ?some)
- mod(count(way(?state, ?outcome, ?result, ?way)), 2) = 1

### received(?state, ?outcome, ?values) if

- state(?state, ?any)
- outcome(?outcome, ?a, ?b)
- ?values = list(?value for holds(?state, ?outcome, ?value))

For the check: what Alice had.

### had(?state, ?values) if

- state(?state, ?any)
- ?values = list(?value for state(?state, ?value))

## Questions

- received(?state, ?outcome, ?values)

## Checks

Bob holds what Alice had, whatever she measured.

### received(?state, ?outcome, ?values) only if

- had(?state, ?values)

## Expectations

- [x] received(zero, 0, (0))
- [x] received(one, 2, (1))
- [x] received(both, 0, (0, 1))
- [x] received(both, 3, (0, 1))
- [ ] received(zero, 1, (0, 1))
