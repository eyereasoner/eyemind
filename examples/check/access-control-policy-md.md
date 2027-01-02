# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### accepted(?request, ?policy)

- accepted(test 1, PolicyX)

### passes(test 1, ?demand)

- passes(test 1, all of)
- passes(test 1, any of)
- passes(test 1, none of)

## Check results

- [x] accepted(?request, ?policy): holds for 1 answer, shares only asks, allOf, has and noneOf

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
