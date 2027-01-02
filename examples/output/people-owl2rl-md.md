## Answers

### person(?who)

- person([Alice])
- person([Bob])

### staff(?who)

- staff([Alice])

### contact(?who, ?other)

- contact([Alice], [Bob])

### unsure(?who)

- unsure([Bob])

## Check results

- [x] staff(?who): holds for 1 answer, shares the rules of staff
- [x] contact(?who, ?other): holds for 1 answer, shares nothing

[Alice]: https://example.org/people#Alice
[Bob]: https://example.org/people#Bob
