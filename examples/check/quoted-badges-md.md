# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### granted(?request, ?person)

| request | person |
| --- | --- |
| [request 1](https://example.org/badges#request1) | [Dave](https://example.org/badges#dave) |

### refused(?request, ?person)

| request | person |
| --- | --- |
| [request 2](https://example.org/badges#request2) | [Mallory](https://example.org/badges#mallory) |
| [request 3](https://example.org/badges#request3) | [Mallory](https://example.org/badges#mallory) |

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.
