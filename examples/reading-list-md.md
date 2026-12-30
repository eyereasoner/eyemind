<!-- A library describes its books and topics in RDF, with shapes that say what
     a complete record has. This page lists the books on science for a school.
     It concludes that the books on astronomy and on whales belong on the
     list, although neither record mentions science, and that one book has to
     wait because its record names no author.
     It shows a page that reads what SKOS adds to the data and what SHACL
     reports about them, when it runs with the SKOS and SHACL profiles. -->

# Science books for the reading list

A book belongs on the list when its topic falls under one of the school's
themes, directly or through broader topics. A book with an incomplete record
waits until the library has repaired it.

## Data

- title(?book, ?title) is [title]
- topic(?book, ?topic) is [subject]
- under(?topic, ?theme) is [falls under]
- report(?problem, ?book) is [focus node]
- reason(?problem, ?text) is [message]

## Facts

- theme([science])

## Rules

### suitable(?book) if

- topic(?book, ?topic)
- under(?topic, ?theme)
- theme(?theme)

### incomplete(?book) if

- report(?problem, ?book)

### onList(?title) if

- suitable(?book)
- title(?book, ?title)
- not incomplete(?book)

### waiting(?title, ?reason) if

- suitable(?book)
- title(?book, ?title)
- report(?problem, ?book)
- reason(?problem, ?reason)

## Questions

- onList(?title)
- waiting(?title, ?reason)

## Checks

A book on the list has nothing to wait for.

### onList(?title) only if

- 0 = count(waiting(?title, ?reason))

Every problem in the report is a reason to wait.

### report(?problem, ?book) only if

- title(?book, ?title)
- reason(?problem, ?reason)
- waiting(?title, ?reason)

## Expectations

- [x] onList(Moby Whale)
- [ ] onList(Rivers of Ice)
- [ ] onList(Bread for Beginners)

[title]: http://purl.org/dc/terms/title
[subject]: http://purl.org/dc/terms/subject
[falls under]: http://www.w3.org/2004/02/skos/core#broaderTransitive
[focus node]: http://www.w3.org/ns/shacl#focusNode
[message]: http://www.w3.org/ns/shacl#resultMessage
[science]: https://example.org/topics#science
