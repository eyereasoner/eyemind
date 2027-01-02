# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### means(?n, ?meaning, ?rest)

- means(1, (open, door), ())
- means(2, (close, window), (please))

### command(?n, ?meaning)

- command(1, (open, door))

### puzzling(?n, ?words)

- puzzling(3, (door, open))

## Check results

- [x] means(?n, (?verb, ?noun), ?rest): holds for 2 answers, shares only said, verb and noun
- [x] command(?n, ?meaning): holds for 1 answer, shares only said

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
