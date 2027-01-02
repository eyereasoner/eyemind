## Answers

### grandparent(?who, ?old)

- grandparent([Alice], [Charles])
- grandparent([Alice], [Charlie])

### child(?parent, ?who)

- child([Bob], [Alice])
- child([Charles], [Bob])
- child([Charlie], [Bob])

### person(?who)

- person([Alice])
- person([Bob])
- person([Charles])
- person([Charlie])

### same(?a, ?b)

- same([Charles], [Charlie])
- same([Charlie], [Charles])

### conflict(?a, ?b)

- conflict([Charles], [Charlie])

## Check results

- [x] grandparent(?who, ?old): holds for 2 answers, shares the rules of parent
- [x] conflict(?a, ?b): holds for 1 answer, shares the rules of same
- [x] same(?a, ?b): holds for 2 answers, shares the rules of same
- [x] person(?who): holds for 4 answers, shares the rules of person and parent

[Alice]: https://example.org/family#Alice
[Charles]: https://example.org/family#Charles
[Charlie]: https://example.org/family#Charlie
[Bob]: https://example.org/family#Bob
