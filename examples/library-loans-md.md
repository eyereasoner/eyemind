<!-- A library publishes its loans as RDF: who borrowed which book, when it is
     due and what it costs. This page adds the library's own reminder policy.
     It concludes that one loan is overdue on the day the page names, who gets
     a reminder and what a lost copy would cost.
     It shows a Data section, which reads RDF properties and classes as
     relations beside the tables of the page. -->

# Reminders for overdue loans

A loan is overdue after its due date until the book comes back. The member
then gets a reminder that names the price of the book and the fee for
ordering a new copy.

## Data

The loans are published as RDF. Each item names a relation of this page and the
property or class it stands for.

- loan(?loan) is a [Loan](https://example.org/library#Loan)
- borrower(?loan, ?member) is [borrower](https://example.org/library#borrower)
- book(?loan, ?book) is [book](https://example.org/library#book)
- due(?loan, ?date) is [due on](https://example.org/library#dueOn)
- returned(?loan, ?date) is [returned on](https://example.org/library#returnedOn)
- name(?member, ?name) is [name](https://example.org/library#name)
- title(?book, ?title) is [title](https://example.org/library#title)
- price(?book, ?price) is [price](https://example.org/library#price)

## Facts

### today

| Date       |
| ---------- |
| 2026-11-28 |

### fee

| For ordering a copy |
| ------------------- |
| 2.50                |

## Rules

### back(?loan)

- returned(?loan, ?date)

### overdue(?loan)

- loan(?loan)
- due(?loan, ?date)
- today(?today)
- ?today > ?date
- not back(?loan)

### reminder(?name, ?title, ?cost)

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

## Expectations

- [x] overdue([the first loan](https://example.org/library#loan1))
- [ ] overdue([the second loan](https://example.org/library#loan2))
- [ ] overdue([the third loan](https://example.org/library#loan3))
