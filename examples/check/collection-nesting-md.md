# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### first(?item)

- first(1)

### second(?item, ?color)

- second([something], red)

### inner(?item)

- inner(2)

### carriage(?item)

- carriage(1)
- carriage([something])
- carriage((2))

## Check results

- [x] carriage(?item): holds for 3 answers, shares the rules of carriage and walk
- [x] second(?item, ?color): holds for 1 answer, shares only color and train
- [x] inner(?item): holds for 1 answer, shares only train

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[something]: #something
