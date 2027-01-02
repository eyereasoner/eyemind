# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### card(?item, ?title)

- card([interview], Dockside interview)
- card([harbor map], Harbor map)

### address(?item, ?address)

- address([harbor map], [the copy])

## Check results

- [x] card(?item, ?title): holds for 2 answers, shares only public and collection
- [x] address(?item, ?address): holds for 1 answer, shares only public

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[interview]: https://example.org/catalog#dockInterview
[harbor map]: https://example.org/catalog#harborMap
[the copy]: https://example.org/library/harbor-map
