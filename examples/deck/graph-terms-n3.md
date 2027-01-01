# Graph terms

*Quoted formulas are values: opaque, unquotable, and the same up to renaming.*

[graph-terms-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/graph-terms-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/graph-terms-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/graph-terms-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/graph-terms-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=graph-terms-n3)

---

## The question

Notation3 quotes graphs with `{ ... }` and uses them as terms. D. Arndt and
P.-A. Champin, "Notation3: Graph Terms for RDF" (arXiv:2610.31266), give
these graph terms a semantics, with examples that this program states. When
does a quoted statement become true? Does `owl:sameAs` reach into a quote?
When are two graph terms the same? And whom does a `?x` inside a quote
stand for?

---

## Intuitive answer

A quoted statement is like a sentence between quotation marks: it becomes true only when a rule takes the marks off,
as for Bob, who is always right. `owl:sameAs` stays outside. Lois knows that Superman can fly, and it would be wrong
to say that she knows it of Clark Kent. Two quotes are the same when they differ only in the names of their own
unknowns. And a `?x` inside a quote stands for whatever the rule around it fills in.

---

## Historical background

In 1892 Gottlob Frege asked why it can be news that the morning star is the
evening star, when both names stand for the planet Venus. Frege's answer was
that a name has a *sense* besides its reference: the way in which it
presents the thing. A quoted graph keeps the names as they were written.
`owl:sameAs` outside the quote changes nothing inside it.
[Sense and reference](https://en.wikipedia.org/wiki/Sense_and_reference) · [Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

---

## What the N3 says

```n3
:bob :says { :alice :likes :pizza, :pasta } .
{ :bob :says ?x } => ?x .
{ ?x :likes :pasta } => { ?x :likes :spaghetti } .

:superman owl:sameAs :clarkKent .
:loisLane :knows { :superman :can :fly } .

:g1 :is { _:x :knows :p . :p :says { _:x a :Genius } } .
{ :g1 :is { _:y :knows :p . :p :says { _:x a :Genius } } } => { :g1 :isomorphicTo :g2 } .
{ :g1 :is { _:y :knows :p . :p :says { _:x a _:z } } } => { :g1 :isomorphicTo :g3 } .

?x :says { ?x :is :wise } .
{ :tom :says ?g } => { :tom :said ?g } .
```

The rule `{ :bob :says ?x } => ?x` concludes the graph its premise binds:
everything Bob says is true. Two further rules ask whether Lois Lane's
knowledge is about Clark Kent or about Superman.

---

## What gets compiled

```js
implies(rdf(iri("http://example.org/bob"), iri("http://example.org/says"), X), n3_unquote(X))
fact(rdf(X, iri("http://example.org/says"), graph([rdf(X, iri("http://example.org/is"), iri("http://example.org/wise"))])))
```

A rule whose conclusion is a variable asserts the triples of the formula it
is bound to. A `?x` of a fact belongs to the whole document, so the last
statement is a fact for everyone, inside its graph term too. A graph term in
a rule's premise matches a formula as a set of triples, its own blank nodes
mapped one to one to the formula's own blank nodes.

---

## What eyemind concludes

```n3
:loisLane :knowsAbout :superman .
:g1 :isomorphicTo :g2 .
:tom :said { :tom :is :wise } .
:alice :likes :pizza .
:alice :likes :pasta .
:bob :is :wise .
:alice :likes :spaghetti .
```

The check report records these among its answers:

```js
rdf(iri('http://example.org/loisLane'), iri('http://example.org/knowsAbout'), iri('http://example.org/superman'))
rdf(iri('http://example.org/g1'), iri('http://example.org/isomorphicTo'), iri('http://example.org/g2'))
rdf(iri('http://example.org/bob'), iri('http://example.org/is'), iri('http://example.org/wise'))
```

Alice likes pizza and pasta because Bob says so, and spaghetti because she
likes pasta. Lois Lane's knowledge stays about Superman: graph terms are
opaque, so `owl:sameAs` does not rewrite them. G1 and G2 differ only in the
names of their own blank nodes, so they are the same graph term; G3 has a
blank node where G1 has `:Genius`, so it is a different one. Bob is wise:
everyone says of themselves that they are wise, so Bob does, and everything
Bob says is true.

---

## What the proof establishes

The proof cites the clauses of the compiled program. Its 14 steps record the
firings behind the derived triples, including the unquoting rule and the
matching of graph terms; its certificate holds 2 `derived` listings and 65
`called` tables, every answer of each call the questions make. The checker
answers the questions from those tables, expanding each call one level
against the compiled clauses, and replays each derived triple's firing, so
the graph matching and unquoting helpers run again in source order. The
report ends with `verdict('checked')`: the claims follow from the rules and
are every answer of their questions.

---

## Try it

```sh
node bin/eyemind.js examples/graph-terms-n3.n3
node bin/eyemind.js --program examples/graph-terms-n3.n3 > /tmp/graph-terms.js
node bin/eyemind.js --check-proof examples/proof/graph-terms-n3.jsonld examples/graph-terms-n3.n3
```
