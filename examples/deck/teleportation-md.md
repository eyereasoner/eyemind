# Teleportation in Logic Markdown

*Two ordinary bits are enough to put Alice's qubit in Bob's hands.*

[teleportation-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/teleportation-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/teleportation-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/teleportation-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/teleportation-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=teleportation-md)

## The question

In *quantum teleportation*, Alice wants to give Bob a *qubit* (a quantum
bit) without sending the qubit itself. They share a linked (*entangled*)
pair of qubits in advance: Alice holds one half, Bob the other. Alice makes a
measurement on her qubit and her half of the pair, tells Bob the outcome (one
of four, 0 to 3, which fits in two ordinary bits), and Bob applies a
correction that depends on the outcome. Neither of them ever learns the
state itself.

**Does Bob always end up with exactly the state Alice had, for every state
and every outcome?**

## Intuitive answer

Yes, in all twelve cases. Nothing flies across. The pair they share beforehand does half of the work, and the outcome
that Alice tells does the other half. It says how Bob's qubit differs from hers: not at all, or turned in one of three
ways. Bob turns it back.

## Historical background

Charles Bennett and colleagues proposed quantum teleportation in 1993. Their
scheme used a shared entangled pair and a classical message to transfer an
unknown state. The example follows the measurement and correction steps in a
finite model where every possible input state and outcome can be checked.
[Bennett and colleagues' original paper](https://doi.org/10.1103/PhysRevLett.70.1895)

## What we tell eyemind

Each outcome ties the two halves together in its own way. Bob's correction takes that away again. What is left over in two ways cancels.

```markdown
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
```

## What eyemind concludes

```text
### received(?state, ?outcome, ?values)

- received(both, 0, (0, 1))
- received(both, 1, (0, 1))
- received(both, 2, (0, 1))
- received(both, 3, (0, 1))
- received(one, 0, (1))
- received(one, 1, (1))
- received(one, 2, (1))
- received(one, 3, (1))
- received(zero, 0, (0))
- received(zero, 1, (0))
- received(zero, 2, (0))
- received(zero, 3, (0))
```

In all twelve cases Bob holds the state that Alice had.

## What the proof establishes

The verdict is **checked**. The checker confirms that every way is counted, for three states and four outcomes.

## Try it

```sh
node bin/eyemind.js examples/teleportation-md.md
node bin/eyemind.js --prove-and-check --to md examples/teleportation-md.md
```

Change `correction(2, keep, flip)` to `correction(2, keep, keep)` and remove the expectations. After outcome 2 Bob does not turn his qubit, and the check reports that 0 arrives as 1.
