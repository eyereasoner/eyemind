# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### means(?name, ?meaning)

- means(ambiguous, (scene, ranger, (spots, (child, with, binoculars))))
- means(ambiguous, (scene, ranger, (using, binoculars, (spots, child))))
- means(plain, (scene, ranger, (spots, child)))

### clear(?name)

- clear(plain)

## Check results

- [x] means(?name, (scene, ?who, ?action)): holds for 3 answers, shares only said
- [x] clear(?name): holds for 1 answer, shares only said

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
