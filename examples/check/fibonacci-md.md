# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### fibonacci(?n, ?number)

- fibonacci(10, 55)
- fibonacci(100, 354224848179261915075)
- fibonacci(300, 222232244629420445529739893461909967206666939096499764990979600)

### cassini(?n, ?difference)

- cassini(10, 1)
- cassini(100, 1)
- cassini(300, 1)

## Check results

- [x] cassini(?n, ?difference): holds for 3 answers, shares only asked
- [x] neighbors(?n, ?a, ?b): holds for 302 answers, shares only last

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
