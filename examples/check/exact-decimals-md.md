# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### total(?invoice, ?total)

- total([the invoice], 0.3)
- total([the large invoice], 9007199254740993.3)

### measured(?sensor, ?sum)

- measured(<https://example.org/numbers/measurement>, 0.30000000000000004e0)

### ratio(?ratio, ?value)

- ratio([an eighth], 0.125)
- ratio(<https://example.org/numbers/third>, 0.3333333333333333333333333333333333)

## Check results

- [x] total(?invoice, ?total): holds for 2 answers, shares only price
- [x] measured(?sensor, ?sum): holds for 1 answer, shares nothing
- [x] ratio(?ratio, ?value): holds for 2 answers, shares only top and bottom

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[the invoice]: https://example.org/numbers/invoice
[the large invoice]: https://example.org/numbers/largeInvoice
[an eighth]: https://example.org/numbers/eighth
