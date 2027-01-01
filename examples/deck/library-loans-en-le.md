# Library loans over RDF data

*Logical English rules over a library's loans in RDF find the overdue loan and the member to remind, with RDF dates and names.*

[library-loans-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/library-loans-en.le) · [data/library-loans-en.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/library-loans-en.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/library-loans-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/library-loans-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/library-loans-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=library-loans-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-pl-le)

## The question

A library keeps its loans as RDF. Which loan is overdue on 28 November 2026,
and whom does the library remind?

## Intuitive answer

Loan 1 is overdue, and Ann gets the reminder. A loan is overdue when its due date has passed and the book is not back.
The second book is back. The third one still has time. Only Ann's loan fails on both counts.

## Historical background

Robert Kowalski and Marek Sergot applied logic programming to legal
reasoning; their 1986 paper "The British Nationality Act as a Logic
Program" received the CodeX Prize in 2021. Kowalski has since developed
Logical English as syntactic sugar for Prolog and other logic programming
languages: writing it takes training, but reading it needs only a reading
knowledge of English. Here such sentences decide overdue loans from RDF
data.
[Robert Kowalski](https://en.wikipedia.org/wiki/Robert_Kowalski)

## What we tell eyemind

`data/library-loans-en.ttl` holds three loans, with their borrowers, due
dates and return dates, and the members' names:

```turtle
lib:loan1 lib:borrower lib:ann ;
    lib:dueOn "2026-11-20"^^xsd:date .
```

`library-loans-en.le` is [Logical English](https://eyereasoner.github.io/eyemind/LE-SPEC).
`the prefixes are:` declares `lib`, and `the RDF properties are:` binds
templates to RDF properties, so that each triple of a property is a sentence
of its template, subject first:

```text
*a loan* is due on *a date* is lib:dueOn.
```

An `xsd:date` literal is an LE date, a string is text, and an IRI is a
prefixed name. The rules read like the other LE examples: a loan is overdue
after its due date until it is returned, and the borrower of an overdue loan
gets a reminder.

## What eyemind concludes

```text
% query overdue
lib:loan1 is overdue on 2026-11-28.

% query reminders
Ann gets a reminder on 2026-11-28.
```

The second loan came back before it was due, and the third is not due yet.
The JavaScript check report holds the same answers as LS terms:

```js
struct('le:answer', 'overdue', iri('https://example.org/library#loan1'))
struct('le:answer', 'reminders', 'Ann')
```

## What the proof establishes

The saved proof is **checked** against the compiled LS program, in which the
RDF triples of the bound properties are facts of their templates, such as
`is_due_on(iri('https://example.org/library#loan1'), date(2026, 11, 20))`.
`--explain` writes each answer with what it rests on, in English.

## Try it

```sh
node bin/eyemind.js examples/library-loans-en.le examples/data/library-loans-en.ttl
node bin/eyemind.js --explain examples/library-loans-en.le examples/data/library-loans-en.ttl
node bin/eyemind.js --check-proof examples/proof/library-loans-en-le.jsonld examples/library-loans-en.le examples/data/library-loans-en.ttl
```

Remove the return date of the second loan, and Ben gets a reminder too.
