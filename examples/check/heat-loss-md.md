# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### difference(?wall, ?degrees)

- difference(wall1, 25)

### leak(?wall, ?watts)

- leak(wall1, 48)

### loss(?wall, ?watts)

- loss(wall1, 1200)

### excessive(?wall)

- excessive(wall1)

## Check results

- [x] loss(?wall, ?watts): holds for 1 answer, shares only inside, thickness, area, conducts and outside

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
