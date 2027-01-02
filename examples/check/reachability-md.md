# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### reach(?from, ?to)

- reach(a, a)
- reach(a, b)
- reach(a, c)
- reach(a, d)
- reach(b, a)
- reach(b, b)
- reach(b, c)
- reach(b, d)
- reach(c, a)
- reach(c, b)
- reach(c, c)
- reach(c, d)

### pairs(?number)

- pairs(12)

## Check results

- [x] reach(?from, ?to): holds for 12 answers, shares only road

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
