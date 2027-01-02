## Answers

### conforms(?report, ?answer)

- conforms(*blank node 1*, false)

### correct(?who, ?box, ?text)

- correct([Bob], [age], The directory requires adults.)
- correct([Bob], [name], Supply one name.)

### missing(?who, ?box)

- missing([Bob], [name])

### fine(?who)

- fine([Alice])

## Check results

- [x] correct(?who, ?box, ?text): holds for 2 answers, shares the rules of correct
- [x] missing(?who, ?box): holds for 1 answer, shares only focus and where

[Bob]: https://example.org/directory#Bob
[age]: https://example.org/directory#age
[name]: https://example.org/directory#name
[Alice]: https://example.org/directory#Alice
