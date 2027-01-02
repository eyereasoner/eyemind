# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### status(?name, ?status)

- status(all different, triangle)
- status(all the same, triangle)
- status(decimals, triangle)
- status(flat, line)
- status(no side, impossible)
- status(right angle, triangle)
- status(too long, impossible)
- status(two the same, triangle)

### area(?name, ?area)

- area(all different, 26.832816)
- area(all the same, 0.433013)
- area(decimals, 5.846052)
- area(flat, 0)
- area(right angle, 6)
- area(two the same, 12)

## Check results

- [x] product(?name, ?product): holds for 7 answers, shares only sides
- [x] area(?name, ?area): holds for 6 answers, shares the rules of product
- [x] sides(?name, ?a, ?b, ?c): holds for 8 answers, shares only sides

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
