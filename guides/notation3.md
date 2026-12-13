# Notation3 rules

*Updated 13 December 2026*

![Quill holds an N3 rule card, braces around a human pattern and an arrow to a mortal pattern, and says: braces hold a graph. An arrow leads to Mind, who holds the implies rule it compiles to and says: a rule, with a proof.](../assets/guides/notation3/01-rule.svg)

<p aria-hidden="true"><em>Quill holds an N3 rule card, braces around a human pattern and an arrow to a mortal pattern, and says: braces hold a graph. An arrow leads to Mind, who holds the implies rule it compiles to and says: a rule, with a proof.</em></p>

[Notation3](https://w3c.github.io/N3/spec/) (N3) extends Turtle with
rules: a graph between braces is a formula, and `=>` says that whenever the
first formula holds, so does the second. eyemind compiles a `.n3` file to a
Logic Script program, with the N3 built-ins it uses written as Logic Script
rules, and writes its conclusions back as N3, with a checked proof like
every other input.

```text
@prefix : <https://example.org/> .
:socrates a :Human .
{ ?x a :Human } => { ?x a :Mortal } .
```

```sh
eyemind socrates.n3       # :socrates a :Mortal .
eyemind -c socrates.n3    # with a checked proof
```

`=>` becomes `implies`, `<=` `implied_by`, and `{ ... } => false` a
contradiction. Backward rules and `log:query` work too, as in the family
example, and `log:semantics` reads the documents a rule names before the
program is compiled.
[Family](https://eyereasoner.github.io/eyemind/examples/deck/family-n3)

A built-in may be written before the triples that bind its inputs:
`{ (?p 1) math:sum ?t. ?item :price ?p } => { ?item :total ?t }` adds once
`?p` is known. The compiled rule wraps such a built-in in Logic Script's
`when_ground`, which lets it wait for its inputs within the premise; one
that also runs backward, such as `list:append` or `math:negation`, waits for
either side. A backward rule's conclusion counts as bound by its caller, so
a built-in on it runs where it is written, in the direction the call allows.
[Goals that wait](logic-script.md#how-eyemind-reasons)

## Historical background

Tim Berners-Lee and Dan Connolly submitted Notation3 to the W3C as a Team
Submission in January 2008, and updated it in March 2011. The
specification eyemind follows is the later community draft linked above.
[Notation3 Team Submission](https://www.w3.org/TeamSubmission/n3/)

## Graphs as terms

A quoted formula is a graph term, as in D. Arndt and P.-A. Champin,
["Notation3: Graph Terms for RDF"](https://arxiv.org/abs/2610.31266): it can
be the subject or object of a triple without being asserted, two formulas
are the same when they differ only in the names of their blank nodes, and a
universal inside a quote stays inside it. RDF named graphs from TriG join N3
the same way, as `graph:content` formulas, so N3 rules read who said what in
which graph.
[Graph terms](https://eyereasoner.github.io/eyemind/examples/deck/graph-terms-n3) ·
[A TriG named graph](https://eyereasoner.github.io/eyemind/examples/deck/trig-named-graph-n3)

## Applying a stored rule

Patrick's example uses `?x` twice. Inside the stored rule it ranges over
cats. In the outer premise it holds the whole rule formula.

```text
@prefix log: <http://www.w3.org/2000/10/swap/log#> .
@prefix : <http://example.org/ns#> .

:reading :rule { { ?x a :Cat } => { ?x a :Animal } }.

{
  :reading :rule ?x .
  ( { :Koko a :Cat } ?x ) log:conjunction ?all .
  ?all log:conclusion ?result .
  ?result log:includes { :Koko a :Animal } .
} => { :passed :my :test } .
```

`log:conjunction` combines the quoted fact and rule. `log:conclusion`
applies the rule inside that combined formula. The outer rule finds
`:Koko a :Animal` there and derives only `:passed :my :test`. Renaming
the outer `?x` to `?rule` gives the same answer.

eyemind also closes ground formulas produced by inference. During
compilation it follows the program's reasoning, adds a source fact for
each newly encountered closure and restarts the search with that fact
available. A later rule can use the result to build another formula and
close that one too. Goals supplied with `--goal` take part in this
search. The proof checks the outer reasoning against the
compiled program, which supplies the closures as facts.

## Scoped negation

![Three orders: order1 paid and shipped, order2 paid but on hold for an address check, order3 still open. Mind says: ship what is paid and has no hold. Checker says: once every hold is known.](../assets/guides/notation3/02-negation.svg)

<p aria-hidden="true"><em>Three orders: order1 paid and shipped, order2 paid but on hold for an address check, order3 still open. Mind says: ship what is paid and has no hold. Checker says: once every hold is known.</em></p>

`log:notIncludes` asks what a formula does not contain, and with `[]` as its
subject, what the reasoner's own conclusions do not contain. eyemind waits
until everything that could add to those conclusions has been derived:

```text
{ ?order :status :paid . [] log:notIncludes { ?order :hold ?reason } } => { ?order :action :ship } .
{ ?order :address :unverified } => { ?order :hold :addressCheck } .
```

Order 2 is paid, but its address is unverified, so a hold is derived and only
order 1 ships. Checker confirms it: the proof lists the holds, and that
listing must be closed under the rules, so a hold left out fails the check.
[Scoped negation](https://eyereasoner.github.io/eyemind/examples/deck/scoped-negation-n3)

## A witness only where none is known

![Jo's card points to Bob, a known father. Ann has none on record, so Mind writes a new name card for her father and says: a witness only where none is known.](../assets/guides/notation3/03-witness.svg)

<p aria-hidden="true"><em>Jo's card points to Bob, a known father. Ann has none on record, so Mind writes a new name card for her father and says: a witness only where none is known.</em></p>

A rule with a blank node in its conclusion says that something exists. An
unrestricted reasoner would make a new node every time the rule fires. eyemind
runs such a rule as a restricted rule: it makes a Skolem witness only where
no known node already does the job. In the restricted chase example, Jo's
father is Bob, who is on record, and Ann gets a new, stable name for hers.
[Restricted chase](https://eyereasoner.github.io/eyemind/examples/deck/restricted-chase-n3) ·
[Existentials](https://eyereasoner.github.io/eyemind/examples/deck/existential-n3)

## The test suite

Every case of the [Notation3 test suite](https://codeberg.org/phochste/notation3tests)
passes, and `npm test` runs it.
[Test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md) ·
[Standards and formats](standards.md)
