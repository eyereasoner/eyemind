# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### go(?request)

- go([ready])

### bring(?request, ?duty)

- bring([pending], [credit])

### outside(?request, ?constraint)

- outside([marketing], [scope])

## Check results

- [x] go(?request): holds for 1 answer, shares the rules of go
- [x] bring(?request, ?duty): holds for 1 answer, shares nothing

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[ready]: https://example.org/research-snapshot#ready
[pending]: https://example.org/research-snapshot#pending
[credit]: https://example.org/research-snapshot#credit
[marketing]: https://example.org/research-snapshot#marketing
[scope]: https://example.org/research-snapshot#scope
