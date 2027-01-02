# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### calculated(?route, ?km)

- calculated([Ghent to Bruges], 48)
- calculated([Ghent to Brussels], 56)

### distance(?route, ?km)

- distance([Ghent to Antwerp], 60)
- distance([Ghent to Bruges], 48)
- distance([Ghent to Brussels], 56)

## Check results

- [x] calculated(?route, ?km): holds for 2 answers, shares only miles
- [x] distance(?route, ?km): holds for 3 answers, shares the rules of distance, calculated and signed

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[Ghent to Bruges]: http://example.org/routes#ghent-bruges
[Ghent to Brussels]: http://example.org/routes#ghent-brussels
[Ghent to Antwerp]: http://example.org/routes#ghent-antwerp
