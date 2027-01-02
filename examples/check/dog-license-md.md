# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### dogs(?person, ?number)

- dogs(Alice, 5)
- dogs(Bob, 2)
- dogs(Carol, 0)

### license(?person)

- license(Alice)

## Check results

- [x] license(?person): holds for 1 answer, shares only owner and owns
- [x] dogs(?person, ?number): holds for 3 answers, shares only owner and owns

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
