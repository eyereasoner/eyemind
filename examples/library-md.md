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
