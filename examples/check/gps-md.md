# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### arrives(?cities, ?time, ?money, ?belief, ?comfort)

- arrives((Gent, Brugge, Oostende), 2400, 0.01, 0.9408, 0.99)
- arrives((Gent, Kortrijk, Brugge, Oostende), 4100, 0.018, 0.903168, 0.9801)

## Check results

- [x] arrives((?first, ...?cities), ?time, ?money, ?belief, ?comfort): holds for 2 answers, shares only start

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
