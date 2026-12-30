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
