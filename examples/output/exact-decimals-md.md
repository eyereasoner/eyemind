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

[the invoice]: https://example.org/numbers/invoice
[the large invoice]: https://example.org/numbers/largeInvoice
[an eighth]: https://example.org/numbers/eighth
