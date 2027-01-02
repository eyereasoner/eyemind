# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### child(?child, ?parent)

- child(Bob, Alice)
- child(Carol, Alice)

### allowed(?child)

- allowed(Carol)

### children(?parent, ?list)

- children(Alice, (Bob, Carol))

## Check results

- [x] allowed(?child): holds for 1 answer, shares only parent and blocked
- [x] children(?parent, ?list): holds for 1 answer, shares only parent

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
