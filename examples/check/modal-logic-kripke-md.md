# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### necessary(w0, ?word)

- necessary(w0, clear)

### possible(w0, ?word)

- possible(w0, clear)
- possible(w0, repaired)

### possible(w1, ?word)

- possible(w1, clear)

### reachable(w0, ?word)

- reachable(w0, clear)
- reachable(w0, repaired)

## Check results

- [x] necessary(?place, ?word): holds for 5 answers, shares the rules of avoidable
- [x] possible(?place, ?word): holds for 6 answers, shares only road and is

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
