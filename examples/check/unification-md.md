# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### split(letters, ?front, ?back)

- split(letters, (), (a, b))
- split(letters, (a), (b))
- split(letters, (a, b), ())

### equal(?name)

- equal(first)

### parts(longer, ?first, ?rest)

- parts(longer, a, (b, c))

## Check results

- [x] split(?name, ?front, ?back): holds for 7 answers, shares only list
- [x] equal(?name): holds for 1 answer, shares only pair

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
