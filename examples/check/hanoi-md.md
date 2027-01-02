# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### solution(?moves)

- solution(((left, right), (left, center), (right, center), (left, right), (center, left), (center, right), (left, right)))

### number(?number)

- number(7)

## Check results

- [x] moves(?n, ?from, ?to, ?spare, ?moves): holds for 18 answers, shares the rules of pegs
- [x] solution(?moves): holds for 1 answer, shares only disks

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
