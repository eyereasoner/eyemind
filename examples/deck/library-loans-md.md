# Reminders for overdue loans

*Published loans in RDF join the fee on a page, which finds the overdue loan and what a lost copy would cost.*

[library-loans-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/library-loans-md.md) · [data/library-loans-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/library-loans-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/library-loans-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/library-loans-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/library-loans-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=library-loans-md)

## The question

A library publishes its loans as RDF. Which loan is overdue on 28 November
2026, whom does the library remind, and what would a lost copy cost?

## Intuitive answer

Loan 1 is overdue, Ann gets the reminder, and a lost copy would cost 15.45. A loan is overdue when its due date has
passed and the book is not back, and that is so only for Ann's. The library publishes the price of the book, 12.95,
and the page adds its own fee of 2.50.

## Historical background

In 2006 Tim Berners-Lee wrote down the rules of
[Linked Data](https://www.w3.org/DesignIssues/LinkedData.html). Things have
web addresses for names, and data about one thing links to others. The
addresses in this page do that work. The library decides
what `dueOn` means and publishes the dates once, and the reminder policy
refers to that property without copying a single loan.

## What we tell eyemind

The data holds three loans with their borrowers, books and dates:

```turtle
lib:loan1 a lib:Loan ;
    lib:borrower lib:ann ; lib:book lib:emma ;
    lib:dueOn "2026-11-20"^^xsd:date .
```

The `## Data` section names a relation of the page for each property, and
`loan(?loan) is a` for the members of a class. The day and the fee are facts of the page
itself.

```markdown
<!-- A library publishes its loans as RDF: who borrowed which book, when it is
     due and what it costs. This page adds the library's own reminder policy.
     It concludes that one loan is overdue on the day the page names, who gets
     a reminder and what a lost copy would cost.
     It shows a Data section, which reads RDF properties and classes as
     relations beside the facts of the page. -->

# Reminders for overdue loans

A loan is overdue after its due date until the book comes back. The member
then gets a reminder that names the price of the book and the fee for
ordering a new copy.

## Data

The loans are published as RDF. Each item names a relation of this page and the
property or class it stands for.

- loan(?loan) is a [Loan]
- borrower(?loan, ?member) is [borrower]
- book(?loan, ?book) is [book]
- due(?loan, ?date) is [due on]
- returned(?loan, ?date) is [returned on]
- name(?member, ?name) is [name]
- title(?book, ?title) is [title]
- price(?book, ?price) is [price]

## Facts

- today(2026-11-28)

The fee is for ordering a copy.

- fee(2.50)

## Rules

### back(?loan) if

- returned(?loan, ?date)

### overdue(?loan) if

- loan(?loan)
- due(?loan, ?date)
- today(?today)
- ?today > ?date
- not back(?loan)

### reminder(?name, ?title, ?cost) if

- overdue(?loan)
- borrower(?loan, ?member)
- name(?member, ?name)
- book(?loan, ?book)
- title(?book, ?title)
- price(?book, ?price)
- fee(?fee)
- ?cost = ?price + ?fee

## Questions

- overdue(?loan)
- reminder(?name, ?title, ?cost)

## Checks

An overdue loan is at least one day late, and nothing says that it came back.

### overdue(?loan) only if

- today(?today)
- due(?loan, ?date)
- ?today - ?date >= 1
- 0 = count(returned(?loan, ?day))

There are as many reminders as overdue loans.

### overdue(?loan) only if

- count(reminder(?name, ?title, ?cost)) = count(overdue(?any))

Without the fee, the reminder names the price of the book.

### reminder(?name, ?title, ?cost) only if

- title(?book, ?title)
- price(?book, ?price)
- fee(?fee)
- ?cost - ?fee = ?price

## Expectations

- [x] overdue([the first loan])
- [ ] overdue([the second loan])
- [ ] overdue([the third loan])

[Loan]: https://example.org/library#Loan
[borrower]: https://example.org/library#borrower
[book]: https://example.org/library#book
[due on]: https://example.org/library#dueOn
[returned on]: https://example.org/library#returnedOn
[name]: https://example.org/library#name
[title]: https://example.org/library#title
[price]: https://example.org/library#price
[the first loan]: https://example.org/library#loan1
[the second loan]: https://example.org/library#loan2
[the third loan]: https://example.org/library#loan3
```

## What eyemind concludes

```text
### reminder(?name, ?title, ?cost)

- reminder(Ann, Emma, 15.45)
```

The page also has checks, which look at the results in a second way:

```text
- [x] overdue(?loan): holds for 1 answer, shares only today, due and returned
- [x] overdue(?loan): holds for 1 answer, shares the rules of overdue and back
- [x] reminder(?name, ?title, ?cost): holds for 1 answer, shares only title, price and fee
```

Ann's loan was due on 20 November and is still out. The price of 12.95 comes
from the library and the fee of 2.50 from the page, and the sum is exact. Ben returned
one book in time and the other is not due yet.

## What the proof establishes

The proof is **checked** against the page and the data together. Each selected triple is a
fact of the program, so a proof made from other loans does not check. The absence of a return
date is established for these data only. A return that the
library has not yet published still counts as a loan that is out.

## Try it

```sh
node bin/eyemind.js examples/library-loans-md.md examples/data/library-loans-md.ttl
node bin/eyemind.js --explain examples/library-loans-md.md examples/data/library-loans-md.ttl
node bin/eyemind.js --check-proof examples/proof/library-loans-md.md --to md examples/library-loans-md.md examples/data/library-loans-md.ttl
```

The explanation names the data file behind each published fact. Remove the return date of the second loan, and the
box beside it no longer holds.
