# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### certain killed(?who)

- certain killed(Agatha)

### certain never killed(?who)

- certain never killed(Charles)
- certain never killed(butler)

### certain richer(?who)

- certain richer(butler)

### open richer(?who)

- open richer(Agatha): richer(butler), hates(butler, Agatha), never killed(butler), never richer(Agatha), never hates(butler, butler)
- open richer(Charles): richer(butler), hates(butler, Charles), never killed(butler), never richer(Charles), never hates(butler, butler)

## Check results

- [x] lives(?who): holds for 3 answers, shares only lives

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.
