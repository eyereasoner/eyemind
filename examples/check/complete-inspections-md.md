# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### ready(workshop, ?answer)

- ready(workshop, no)

### lacking(?machine)

- lacking([lift])

## Check results

- [x] ready(workshop, no): holds for 1 answer, shares the rules of passed
- [x] lacking(?machine): holds for 1 answer, shares only inspected and result

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[lift]: https://example.org/workshop#lift
