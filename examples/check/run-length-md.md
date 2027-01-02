# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### runs(?name, ?runs)

- runs(alone, ((busy, 1)))
- runs(example, ((idle, 3), (busy, 2), (idle, 1)))
- runs(nothing, ())

### restored(?name, ?samples)

- restored(alone, (busy))
- restored(example, (idle, idle, idle, busy, busy, idle))
- restored(nothing, ())

## Check results

- [x] restored(?name, ?samples): holds for 3 answers, shares only log
- [x] runs(?name, ?runs): holds for 3 answers, shares only log

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
