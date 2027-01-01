# Science books for the reading list

*A page reads what SKOS adds to a library's topics and what SHACL reports about its records, to choose science books for a school.*

[reading-list-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/reading-list-md.md) · [data/reading-list-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/reading-list-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reading-list-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reading-list-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reading-list-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=reading-list-md)

## The question

A school asks for books on science. The library files a book under its own
topic, such as whales. Which books belong on the list, and which records does
the library have to repair first?

## Intuitive answer

*Counting Stars* and *Moby Whale* belong on it, and *Rivers of Ice* must wait for its author. No record says
"science". But whales fall under biology, and biology under science, so you can climb from the one to the other. A
book gets on the list when its theme fits and its card is complete.

## Historical background

Librarians have long arranged subjects from broad to narrow. In 2008 Ed Summers, Antoine Isaac, Clay
Redding and Dan Krech described in
[LCSH, SKOS and Linked Data](https://arxiv.org/abs/0805.2855) how to convert the
subject headings of the Library of Congress to SKOS and offer them as linked
data on the web. A program can then follow the step from a narrow heading to a broader one, as this page
does from whales to science.

## What we tell eyemind

The data holds four books, their topics and the shape of a complete record:

```turtle
t:biology skos:broader t:science .
t:whales skos:broader t:biology .
```

`--skos` adds that whales fall under science, two steps up. `--shacl` checks every
record and reports the ones without an author. The page reads both as relations:

```markdown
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
```

## What eyemind concludes

```text
### onList(?title)

- onList(Counting Stars)
- onList(Moby Whale)

### waiting(?title, ?reason)

- waiting(Rivers of Ice, Name an author.)
```

The page also has checks, which look at the results in a second way:

```text
- [x] onList(?title): holds for 2 answers, shares the rules of suitable
- [x] report(?problem, ?book): holds for 1 answer, shares only report
```

No record mentions science. *Moby Whale* is on the list because whales fall
under biology and biology under science. *Rivers of Ice* suits the theme too, but its record names no
author, so it waits. *Bread for Beginners* has a complete record and another theme.

## What the proof establishes

The proof is **checked** against the page, the data and the rules of both profiles. It
replays the steps up the thesaurus and the validation of every record. That no report
mentions *Moby Whale* is established for this data and these shapes only. A shape
that nobody wrote reports nothing.

## Try it

```sh
node bin/eyemind.js --skos --shacl examples/reading-list-md.md examples/data/reading-list-md.ttl
node bin/eyemind.js --explain --skos --shacl examples/reading-list-md.md examples/data/reading-list-md.ttl
node bin/eyemind.js --check-proof examples/proof/reading-list-md.md --to md --skos --shacl examples/reading-list-md.md examples/data/reading-list-md.ttl
```

Leave out `--skos` and the expectation about *Moby Whale* fails, because no topic is then known to fall
under science. Give *Rivers of Ice* a `dct:creator`, and it belongs on the list, so the empty box beside it no longer holds.
