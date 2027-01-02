# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### answer(?name, ?type)

- answer(branch, integer)
- answer(call identity, integer)
- answer(compose, ((t1, to, t2), to, ((t0, to, t1), to, (t0, to, t2))))
- answer(constant, (t0, to, (t1, to, t0)))
- answer(first of pair, boolean)
- answer(identity, (t0, to, t0))

### refused(?name)

- refused(mistake)

## Check results

- [x] answer(?name, ?type): holds for 6 answers, shares the rules of answer, type, part and search

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
