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

- title(?book, ?title) is [title](http://purl.org/dc/terms/title)
- topic(?book, ?topic) is [subject](http://purl.org/dc/terms/subject)
- under(?topic, ?theme) is [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive)
- report(?problem, ?book) is [focus node](http://www.w3.org/ns/shacl#focusNode)
- reason(?problem, ?text) is [message](http://www.w3.org/ns/shacl#resultMessage)

## Facts

### theme

| Topic                                         |
| --------------------------------------------- |
| [science](https://example.org/topics#science) |

## Rules

### suitable(?book)

- topic(?book, ?topic)
- under(?topic, ?theme)
- theme(?theme)

### incomplete(?book)

- report(?problem, ?book)

### onList(?title)

- suitable(?book)
- title(?book, ?title)
- not incomplete(?book)

### waiting(?title, ?reason)

- suitable(?book)
- title(?book, ?title)
- report(?problem, ?book)
- reason(?problem, ?reason)

## Questions

- onList(?title)
- waiting(?title, ?reason)

## Expectations

- [x] onList(Moby Whale)
- [ ] onList(Rivers of Ice)
- [ ] onList(Bread for Beginners)
