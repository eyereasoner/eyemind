# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### handBack(?item, ?person)

- handBack([umbrella with a wooden handle], Nora)

### disputed(?item)

- disputed([umbrella with a torn edge])

### keep(?item)

- keep([scarf])

## Check results

- [x] handBack(?item, ?person): holds for 1 answer, shares the rules of candidate
- [x] keep(?item): holds for 1 answer, shares the rules of candidate
- [x] found(?item, ?kind, ?colour, ?place): holds for 3 answers, shares only found

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[umbrella with a wooden handle]: #umbrella-1
[umbrella with a torn edge]: #umbrella-2
[scarf]: #scarf
