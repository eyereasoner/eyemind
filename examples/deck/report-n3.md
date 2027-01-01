# A text invoice

*A formatted text report of fruit quantities, prices and costs.*

[report-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/report-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/report-n3.txt) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/report-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/report-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=report-n3)

---

## The question

How can numeric calculations become an ordered text report?

---

## Intuitive answer

Calculate first and write afterwards. Each product gives a line: six times 0.50 is 3.00. Put a number on each line
that says where it belongs, like page numbers on loose sheets. It no longer matters in which order the lines are
found, because they are sorted at the end.

---

## Historical background

Notation3 is the product of Tim Berners-Lee; the W3C Team Submission by
him and Dan Connolly describes it as the product of experience with working
code since 2000. That code includes cwm, a forward-chaining reasoner in
Python whose `--strings` option dumps each string `:s` to standard output
ordered by `:k` wherever `:k log:outputString :s` holds. This example's
report is built the same way, one string per subject.
[Notation3 (N3): A readable RDF syntax, W3C](https://www.w3.org/TeamSubmission/n3/) · [Cwm, W3C](https://www.w3.org/2000/10/swap/doc/cwm.html) · [Cwm command line help](https://www.w3.org/2000/10/swap/doc/CwmHelp)

---

## What the program says

`report-n3.n3`:

```n3
# A text report: string:format and math:product build the lines, and
# log:outputString writes them in the order of their subjects.
@prefix math: <http://www.w3.org/2000/10/swap/math#>.
@prefix string: <http://www.w3.org/2000/10/swap/string#>.
@prefix : <http://example.org/shop#>.

:apple :price 0.5; :qty 6.
:pear :price 0.75; :qty 4.

:a log:outputString "Order\n".
{ ?item :price ?p; :qty ?q.
  (?p ?q) math:product ?cost.
  ?item log:uri ?u.
  ("- %s: %d x %.2f = %.2f\n" ?u ?q ?p ?cost) string:format ?line
} => { ?u log:outputString ?line }.
```

---

## What eyemind concludes

The command writes these conclusions in its native output format:

```text
Order
- http://example.org/shop#apple: 6 x 0.50 = 3.00
- http://example.org/shop#pear: 4 x 0.75 = 3.00
```

Both the apples and pears cost 3.00. string:format constructs each line; log:outputString orders the lines after the given heading. The saved output is text, while the proof certifies the two derived outputString triples.

The check report records the corresponding claims as JavaScript expressions:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
rdf(literal('http://example.org/shop#apple', datatype('http://www.w3.org/2001/XMLSchema#string')), iri('http://www.w3.org/2000/10/swap/log#outputString'), literal('- http://example.org/shop#apple: 6 x 0.50 = 3.00\n', datatype('http://www.w3.org/2001/XMLSchema#string')))
rdf(literal('http://example.org/shop#pear', datatype('http://www.w3.org/2001/XMLSchema#string')), iri('http://www.w3.org/2000/10/swap/log#outputString'), literal('- http://example.org/shop#pear: 4 x 0.75 = 3.00\n', datatype('http://www.w3.org/2001/XMLSchema#string')))
```

---

## What the proof establishes

The saved report ends with `verdict('checked')`.

The checker reads the clauses from the compiled program, not from the
proof, and never calls the reasoning engine. It answers the original
questions from the proof's call tables, checking each table by expanding its
call one level against the program; it requires each `derived` listing to be
closed under the forward rules; and it replays the recorded firing of each
listed fact, computing primitives again. A step, table or listing the check
does not use fails it.

The verdict establishes that the displayed claims follow from the compiled
program and are every answer of its original questions.

---

## Try it

From the repository root:

```sh
node bin/eyemind.js examples/report-n3.n3
node bin/eyemind.js --proof examples/report-n3.n3
node bin/eyemind.js --check-proof examples/proof/report-n3.jsonld examples/report-n3.n3
```
