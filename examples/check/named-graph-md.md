# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### ancestor(?a, ?b, ?graph)

- ancestor([Alice], [Bob], [family])
- ancestor([Alice], [Carol], [family])
- ancestor([Bob], [Carol], [family])
- ancestor([Bob], [Dan], [neighbors])

## Check results

- [x] ancestor(?a, ?b, ?graph): holds for 4 answers, shares only parent

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[Alice]: https://example.org/alice
[Bob]: https://example.org/bob
[family]: https://example.org/family
[Carol]: https://example.org/carol
[Dan]: https://example.org/dan
[neighbors]: https://example.org/neighbors
