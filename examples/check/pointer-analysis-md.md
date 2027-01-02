# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### points(?name, ?object)

- points(q, b)
- points(r, b)
- points(x, a)
- points(y, a)
- points(z, b)

### holds(?object, ?value)

- holds(a, b)

### same(x, ?other, ?object)

- same(x, y, a)

## Check results

- [x] points(?name, ?object): holds for 5 answers, shares only address
- [x] same(?one, ?other, ?object): holds for 8 answers, shares the rules of points, same and holds

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
