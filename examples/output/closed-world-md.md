## Answers

### ship(?order)

- ship([order 1])

### waits(?order, ?reason)

- waits([order 2], [address check])
- waits([order 3], payment)

## Check results

- [x] ship(?order): holds for 1 answer, shares the rules of ship and held

[order 1]: https://example.org/orders/o1
[order 2]: https://example.org/orders/o2
[address check]: https://example.org/orders/addressCheck
[order 3]: https://example.org/orders/o3
