# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### ancestor([Ann], ?who)

- ancestor([Ann], [Bob])
- ancestor([Ann], <http://example.org/family#cat>)
- ancestor([Ann], [Dan])

## Check results

- [x] ancestor(?a, ?b): holds for 6 answers, shares only parent

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[Ann]: http://example.org/family#ann
[Bob]: http://example.org/family#bob
[Dan]: http://example.org/family#dan
