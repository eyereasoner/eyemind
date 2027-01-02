# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### sentence(?n, ?text)

- sentence(1, (if it is, glass, then it is, fragile))
- sentence(2, (if it is, fragile, then it is, packed in paper))
- sentence(3, (if it is, heavy, then it is, on the floor))

### is(vase, ?what)

- is(vase, fragile)
- is(vase, glass)
- is(vase, packed in paper)

### chain(?n, ?m)

- chain(1, 2)

### idle(?n)

- idle(3)

## Check results

- [x] sentence(?n, ?text): holds for 3 answers, shares only rule
- [x] idle(?n): holds for 1 answer, shares the rules of is
- [x] is(?thing, ?what): holds for 3 answers, shares the rules of is

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
