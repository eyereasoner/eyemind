# Library loans in JSON-LD Rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/library-loans-jrl.jrl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/library-loans-jrl.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/library-loans-jrl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/library-loans-jrl.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/library-loans-jrl.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=library-loans-jrl)

## The question

A library keeps its loans as RDF. Which loan is overdue on 28 November 2026,
and whom does the library remind?

## Historical background

Robert Kowalski and Marek Sergot applied logic programming to legal
reasoning; their 1986 paper "The British Nationality Act as a Logic
Program", with Fariba Sadri and others, received the inaugural CodeX Prize
in 2021. Kowalski has since developed Logical English as syntactic sugar
for Prolog and other logic programming languages, easy to read with a
basic knowledge of English. The Logical English version of this example
states the library's rules as such sentences; here the same rules are
JSON-LD graph patterns over the same data.
[Robert Kowalski](https://en.wikipedia.org/wiki/Robert_Kowalski)

## What we tell eyemind

The JSON-LD data holds the three loans of the Turtle data, with their
borrowers, due dates and return dates as `xsd:date` literals, and the
members' names. A loan is overdue on a day when the day comes after its
due date, which `rdf_order` decides for two dates, and no return date
is recorded: a negation over the graph pattern `{"@id": "var:loan",
"returnedOn": "var:_"}`, whose anonymous variable stands for any date.
The queries report the overdue loan and, for its borrower, the name and
the day of the reminder.
[Logical English version](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-en-le)

## What eyemind concludes

On 28 November 2026 loan 1 is overdue, and Ann, who borrowed it, gets a
reminder: the answers of the Logical English example. The second loan came
back before it was due, and the third is not due yet.

```js
result_rdf(iri('https://example.org/library#loan1'), iri('https://example.org/library#overdueOn'), literal('2026-11-28', datatype('http://www.w3.org/2001/XMLSchema#date')), 'default_graph')
result_rdf(iri('https://example.org/library#ann'), iri('https://example.org/library#name'), literal('Ann', datatype('http://www.w3.org/2001/XMLSchema#string')), 'default_graph')
```

## What the proof establishes

The proof records the date comparisons, which the checker computes again
with the RDF function rules, and the empty answer to the search for a
return date of loan 1. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/library-loans-jrl.jrl examples/data/library-loans-jrl.jsonld
node bin/eyemind.js --proof examples/library-loans-jrl.jrl examples/data/library-loans-jrl.jsonld
node bin/eyemind.js --check-proof examples/proof/library-loans-jrl.js examples/library-loans-jrl.jrl examples/data/library-loans-jrl.jsonld
```
