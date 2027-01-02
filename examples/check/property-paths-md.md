# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### grandparent(?old, ?young)

- grandparent([Alice], [Carol])

### child(?child, ?parent)

- child([Bob], [Alice])
- child([Carol], [Bob])

## Check results

- [x] grandparent(?old, ?young): holds for 1 answer, shares only parent
- [x] child(?child, ?parent): holds for 2 answers, shares the rules of child

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[Alice]: http://example.org/property-paths#alice
[Carol]: http://example.org/property-paths#carol
[Bob]: http://example.org/property-paths#bob
