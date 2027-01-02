# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### friend(?person)

- friend(Milo)

### friend(Luna)

No.

### likes(?person, Luna)

- likes(Milo, Luna)

### likes(Milo, ?pet)

- likes(Milo, Luna)

## Check results

- [x] friend(?person): holds for 1 answer, shares only likes and cat

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
