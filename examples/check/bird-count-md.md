# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### increase(?garden, ?bird, ?before, ?after)

- increase(Courtyard, Robin, 1, 4)
- increase(Orchard, Blue tit, 2, 5)

### increase(Orchard, Robin, ?before, ?after)

No answers.

## Check results

- [x] increase(?garden, ?bird, ?before, ?after): holds for 2 answers, shares only sighting

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
