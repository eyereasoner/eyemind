# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### ancestor(?a, ?b, [family])

- ancestor([Alice], [Bob], [family])
- ancestor([Alice], [Carol], [family])
- ancestor([Bob], [Carol], [family])

### added(?a, ?b, ?graph)

- added([Alice], [Carol], [family])

## Check results

- [x] added(?a, ?b, ?graph): holds for 1 answer, shares the rules of ancestor

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[family]: https://example.org/family
[Alice]: https://example.org/alice
[Bob]: https://example.org/bob
[Carol]: https://example.org/carol
