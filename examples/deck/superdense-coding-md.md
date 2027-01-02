# Superdense coding in Logic Markdown

*Send two bits with one qubit: wrong readings cancel each other.*

[superdense-coding-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/superdense-coding-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/superdense-coding-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/superdense-coding-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/superdense-coding-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=superdense-coding-md)

## The question

A *bit* is a 0 or a 1. Two bits give four possible messages: 0, 1, 2, 3.
Normally, sending two bits means sending two things.

*Superdense coding* is a quantum trick. Alice and Bob each hold one half of a
specially linked (*entangled*) pair of quantum bits, *qubits*. Alice applies
one of four operations to her half, one per message, and hands it to Bob. Bob
measures both halves and reads a message. So Alice sends **two bits by handing
over just one qubit**.

**Does Bob always read exactly the message Alice sent, and never another?**

## Intuitive answer

Yes, always. Think of waves that strengthen or cancel each other. In this simple model a reading counts only when it
can be reached in an odd number of ways. The right message can be reached in one way. A wrong one is reached in two
ways, which cancel, or in none at all.

## Historical background

Charles Bennett and Stephen Wiesner described superdense coding in 1992.
Pre-shared entanglement lets four operations on one member of the pair
represent four messages. The example follows that protocol in a discrete model
where interference is computed by counting paths modulo two.
[Bennett and Wiesner's original paper](https://doi.org/10.1103/PhysRevLett.69.2881)

## What we tell eyemind

The rule `way` finds each way from a message to a reading. Then it is only a matter of counting: odd stays, even goes.

```markdown
<!-- A small model of superdense coding. Shows a count of the ways that lead to a reading, in which an even number of ways means that
     they cancel. -->

# How do two bits fit in one qubit?

Alice has four messages and hands over **one** qubit. Bob already has the other half of the pair, and reads both.

## Facts

The shared pair: both 0, or both 1.

- pair(0, 0)
- pair(1, 1)

What a step can make of a qubit. `keep` leaves it, `flip` turns it, and `spread` makes two things of a 1.

- makes(keep, 0, 0)
- makes(keep, 1, 1)
- makes(flip, 0, 1)
- makes(flip, 1, 0)
- makes(spread, 0, 0)
- makes(spread, 1, 0)
- makes(spread, 1, 1)

For each message, the two steps of Alice, and the two steps that Bob looks for.

- alice(0, keep, keep)
- alice(1, flip, keep)
- alice(2, keep, spread)
- alice(3, flip, spread)

- bob(0, spread, flip)
- bob(1, spread, keep)
- bob(2, keep, flip)
- bob(3, keep, keep)

## Rules

### encodes(?message, ?in, ?out) if

- alice(?message, ?first, ?second)
- makes(?first, ?in, ?between)
- makes(?second, ?between, ?out)

### decodes(?message, ?in, ?out) if

- bob(?message, ?first, ?second)
- makes(?first, ?in, ?between)
- makes(?second, ?between, ?out)

One way for a message to arrive: the pair, what Alice makes of her half, and what Bob reads.

### way(?sent, ?read, (?hers, ?his, ?changed)) if

- pair(?hers, ?his)
- encodes(?sent, ?hers, ?changed)
- decodes(?read, ?changed, ?his)

### ways(?sent, ?read, ?number) if

- alice(?sent, ?a, ?b)
- bob(?read, ?c, ?d)
- ?number = count(way(?sent, ?read, ?way))

An even number of ways cancels.

### reads(?sent, ?read) if

- ways(?sent, ?read, ?number)
- mod(?number, 2) = 1

## Questions

- reads(?sent, ?read)
- ways(0, ?read, ?number)

## Checks

Bob reads exactly what Alice sent, and nothing else.

### reads(?sent, ?read) only if

- ?sent = ?read
- count(reads(?sent, ?any)) = 1

Every message arrives.

### alice(?message, ?a, ?b) only if

- reads(?message, ?message)

## Expectations

- [x] reads(0, 0)
- [x] reads(1, 1)
- [x] reads(2, 2)
- [x] reads(3, 3)
- [ ] reads(0, 3)
```

## What eyemind concludes

```text
### reads(?sent, ?read)

- reads(0, 0)
- reads(1, 1)
- reads(2, 2)
- reads(3, 3)

### ways(0, ?read, ?number)

- ways(0, 0, 1)
- ways(0, 1, 2)
- ways(0, 2, 0)
- ways(0, 3, 2)
```

Each message arrives as itself. When Alice sends 0, Bob can get to 3 in two ways, and these cancel each other.

## What the proof establishes

The verdict is **checked**. The checker confirms that each count of ways is complete, because one forgotten way would turn even into odd.

## Try it

```sh
node bin/eyemind.js examples/superdense-coding-md.md
node bin/eyemind.js --prove-and-check --to md examples/superdense-coding-md.md
```

Change `alice(0, keep, keep)` to `alice(0, flip, keep)` and remove the expectations. Now 0 arrives as 1, and the checks say so.
