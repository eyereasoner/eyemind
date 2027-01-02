# Counting runs in a sensor log in Logic Markdown

*Write a log of busy and idle moments as three runs, and restore it from them.*

[run-length-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/run-length-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/run-length-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/run-length-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/run-length-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=run-length-md)

## The question

How can we record stretches of equal sensor samples and still recover their
original order?

## Intuitive answer

Write down what you see and how often: three times idle, twice busy, once idle. It is how you read out a phone number:
"double four, three times seven". Because the stretches stay in their order, you can write the whole row out again. So
the two stretches of idle must not be added together.

## Historical background

The 1992 TIFF 6.0 specification includes Apple's PackBits scheme, which
can replace a stretch of equal bytes in an image row with a repeat count
and the byte. The example applies that principle to sample states and
represents the runs as Prolog terms. The running count is an accumulator,
a technique taught in Sterling and Shapiro's *The Art of Prolog*.
[TIFF 6.0, section 9](https://www.itu.int/itudoc/itu-t/com16/tiff-fx/docs/tiff6.pdf#page=42) ·
[*The Art of Prolog*, MIT Press](https://mitpress.mit.edu/9780262691055/the-art-of-prolog/)

## What we tell eyemind

The rules `read` go through the log once and close a run when the state changes. The rules `write` go back, one sample at a time.

```markdown
<!-- A sensor log has the states idle and busy. Equal neighbors become one run with a count, and
     expanding the runs restores the log. Shows lists that are taken apart at the front and
     built at the end, with a counter for the samples. -->

# How do you write a long log in a few words?

Three times idle, twice busy, once idle. That says it all, and it is shorter.

## Facts

- log(example, (idle, idle, idle, busy, busy, idle))
- log(alone, (busy))
- log(nothing, ())

- most(100)

## Rules

Keep the samples still to read, the runs so far, and the run we are in.

### read(?name, 1, ?rest, (), ?state, 1) if

- log(?name, (?state, ...?rest))

The same state again makes the run longer.

### read(?name, ?next, ?rest, ?runs, ?state, ?more) if

- read(?name, ?n, (?state, ...?rest), ?runs, ?state, ?count)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?more = ?count + 1

Another state closes the run and starts a new one.

### read(?name, ?next, ?rest, (...?runs, (?state, ?count)), ?new, 1) if

- read(?name, ?n, (?new, ...?rest), ?runs, ?state, ?count)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?new != ?state

### runs(?name, (...?runs, (?state, ?count))) if

- read(?name, ?n, (), ?runs, ?state, ?count)

### runs(?name, ()) if

- log(?name, ())

Now the other way. Take one sample from the first run until it is empty.

### write(?name, 0, ?runs, ()) if

- runs(?name, ?runs)

### write(?name, ?next, ((?state, ?left), ...?rest), (...?samples, ?state)) if

- write(?name, ?n, ((?state, ?count), ...?rest), ?samples)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?count > 1
- ?left = ?count - 1

### write(?name, ?next, ?rest, (...?samples, ?state)) if

- write(?name, ?n, ((?state, 1), ...?rest), ?samples)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

### restored(?name, ?samples) if

- write(?name, ?n, (), ?samples)

## Questions

- runs(?name, ?runs)
- restored(?name, ?samples)

## Checks

What comes back is the log itself.

### restored(?name, ?samples) only if

- log(?name, ?samples)

There are never more runs than samples.

### runs(?name, ?runs) only if

- log(?name, ?samples)
- length(?runs) <= length(?samples)

## Expectations

- [x] runs(example, ((idle, 3), (busy, 2), (idle, 1)))
- [ ] runs(example, ((idle, 1), (idle, 1), (idle, 1), (busy, 1), (busy, 1), (idle, 1)))
- [x] restored(example, (idle, idle, idle, busy, busy, idle))
- [x] restored(nothing, ())
- [x] restored(alone, (busy))
```

## What eyemind concludes

```text
### runs(?name, ?runs)

- runs(alone, ((busy, 1)))
- runs(example, ((idle, 3), (busy, 2), (idle, 1)))
- runs(nothing, ())

### restored(?name, ?samples)

- restored(alone, (busy))
- restored(example, (idle, idle, idle, busy, busy, idle))
- restored(nothing, ())
```

Six samples become three runs, in the same order, and the way back gives the log again.

## What the proof establishes

The verdict is **checked**. The checker repeats each step in both directions. The first check says what matters most: nothing got lost.

## Try it

```sh
node bin/eyemind.js examples/run-length-md.md
node bin/eyemind.js --prove-and-check --to md examples/run-length-md.md
```

Change the log to one without any two equal neighbors, such as `(idle, busy, idle)`, and remove the expectations about it. It has as many runs as samples, so this way of writing makes it longer.
