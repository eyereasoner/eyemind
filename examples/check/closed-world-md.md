# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### ship(?order)

- ship([order 1])

### waits(?order, ?reason)

- waits([order 2], [address check])
- waits([order 3], payment)

## Check results

- [x] ship(?order): holds for 1 answer, shares the rules of ship and held

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[order 1]: https://example.org/orders/o1
[order 2]: https://example.org/orders/o2
[address check]: https://example.org/orders/addressCheck
[order 3]: https://example.org/orders/o3
