# Who borrowed which book? in Logic Markdown

*The loans know the number of a book, the catalog knows its title, and together they tell what is overdue.*

[library-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/library-md.md) · [data/library-md.rdf](https://github.com/eyereasoner/eyemind/blob/main/examples/data/library-md.rdf) · [data/library-md.jsonld](https://github.com/eyereasoner/eyemind/blob/main/examples/data/library-md.jsonld) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/library-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/library-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/library-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=library-md)

## The question

A library keeps its catalog in RDF/XML and its loans in JSON-LD. Which member
has borrowed which title, and which loans are overdue on 28 November 2026?

## Intuitive answer

Ada borrowed *Dune* and *Good Omens*, and both are overdue. Grace borrowed *Solaris*, which has time until December.
The loans know only the number of a book, and the catalog knows the title that goes with the number. Lay the two side
by side, and the number joins them. It does not matter that one file is XML and the other JSON.

## Historical background

RDF's original W3C Recommendation in 1999 paired the graph model with an XML
syntax. JSON-LD became a W3C Recommendation in 2014, giving the same kind of
linked data a JSON representation. The catalog and the loans here use those
two approaches and can be joined once both are read into RDF.
[Original RDF Model and Syntax](https://www.w3.org/TR/1999/REC-rdf-syntax-19990222/) · [W3C, JSON-LD Recommendation announcement](https://www.w3.org/news/2014/json-ld-is-a-w3c-recommendation/)

## What we tell eyemind

The page does not say which file is which. It names four properties, and eyemind reads both files into one graph.

```markdown
<!-- A catalog in RDF/XML and loans in JSON-LD. This page reads both, joins them by the book, and finds the loans that are
     overdue. Shows data from two files in two formats, and a comparison of dates. -->

# Which books should be back by now?

The loans know only the number of a book. The catalog knows its title. **Put them side by side.**

## Data

- title(?book, ?title) is [title](http://purl.org/dc/terms/title)
- loan(?loan, ?book) is [book](https://example.org/library#book)
- borrower(?loan, ?member) is [borrower](https://example.org/library#borrower)
- due(?loan, ?day) is [due](https://example.org/library#due)

## Facts

- today(2026-11-28)

## Rules

### borrowed(?member, ?title) if

- borrower(?loan, ?member)
- loan(?loan, ?book)
- title(?book, ?title)

### overdue(?loan, ?title) if

- loan(?loan, ?book)
- title(?book, ?title)
- due(?loan, ?day)
- today(?today)
- ?day < ?today

## Questions

- borrowed(?member, ?title)
- overdue(?loan, ?title)

## Checks

Count the days between.

### overdue(?loan, ?title) only if

- due(?loan, ?day)
- 2026-11-28 - ?day > 0
- borrower(?loan, ?member)
- borrowed(?member, ?title)

Every loan shows up with a title.

### borrowed(?member, ?title) only if

- count(borrowed(?m, ?t)) = count(loan(?loan, ?book))

## Expectations

- [x] borrowed([Ada], Dune)
- [x] borrowed([Grace], Solaris)
- [x] overdue([loan 1], Dune)
- [x] overdue([loan 3], Good Omens)
- [ ] overdue([loan 2], Solaris)

[Ada]: https://example.org/members/ada
[Grace]: https://example.org/members/grace
[loan 1]: https://example.org/loans/1
[loan 2]: https://example.org/loans/2
[loan 3]: https://example.org/loans/3
```

## What eyemind concludes

```text
### borrowed(?member, ?title)

- borrowed([Ada], Dune)
- borrowed([Ada], Good Omens)
- borrowed([Grace], Solaris)

### overdue(?loan, ?title)

- overdue([loan 1], Dune)
- overdue([loan 3], Good Omens)
```

Ada has Dune and Good Omens, and both are overdue. Grace has Solaris until December.

## What the proof establishes

The verdict is **checked**. The checker joins each loan with its title again and compares the dates with 28 November.

## Try it

```sh
node bin/eyemind.js examples/library-md.md examples/data/library-md.rdf examples/data/library-md.jsonld
node bin/eyemind.js --prove-and-check --to md examples/library-md.md examples/data/library-md.rdf examples/data/library-md.jsonld
```

Change `today` to 2026-12-05 and remove the expectations and the first check. Solaris is overdue as well.
