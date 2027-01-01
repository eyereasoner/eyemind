# Reading a nested collection

*Property paths read nested RDF lists and a blank node property.*

[collection-nesting-srl.srl](https://github.com/eyereasoner/eyemind/blob/main/examples/collection-nesting-srl.srl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/collection-nesting-srl.ttl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/collection-nesting-srl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/collection-nesting-srl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=collection-nesting-srl)

---

## The question

What can a rule recover from a list containing a number, a described blank node and another list?

---

## Intuitive answer

Everything in it: the 1, the property of the thing without a name, and the 2 inside the inner list. A list is like a
train. Look into the first carriage, or walk on to the next. When you find another train inside a carriage, you do the
same there.

---

## Historical background

John McCarthy began developing Lisp at MIT in 1958. Its lists are built from
pairs, a first item and the rest, and an item can be a list itself. RDF
Schema's `rdf:first` and `rdf:rest` still follow that pattern. SPARQL 1.1
added property paths in 2013, so that a pattern can walk down such a chain,
as the rules here do.
[Lisp](https://en.wikipedia.org/wiki/Lisp_(programming_language)) · [RDF Schema collections](https://www.w3.org/TR/2014/REC-rdf-schema-20140225/#ch_collectionvocab) · [SPARQL 1.1 property paths](https://www.w3.org/TR/sparql11-query/#propertypaths)

---

## What the program says

`collection-nesting-srl.srl`:

```srl
# A nested RDF list holds a number, a described blank node and another list.
# Property paths recover the first item, the blank node property and the
# number in the inner list, showing list cells and nested collection syntax.

PREFIX : <http://example.org/collection-nesting#>

DATA {
  :root :nested ( 1 [ :p :q ] ( 2 ) ) .
}

RULE { :test :first ?first }
WHERE { :root :nested/rdf:first ?first }

RULE { :test :second ?second }
WHERE { :root :nested/rdf:rest/rdf:first ?second }

RULE { :test :secondProperty ?object }
WHERE { :root :nested/rdf:rest/rdf:first/:p ?object }

RULE { :test :thirdFirst ?item }
WHERE { :root :nested/rdf:rest/rdf:rest/rdf:first/rdf:first ?item }
```

---

## What eyemind concludes

The Turtle output contains the supplied DATA and the rule conclusions:

```ttl
PREFIX : <http://example.org/collection-nesting#>
PREFIX rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#>

_:b0 rdf:first 1 .
_:b0 rdf:rest _:b1 .
_:b2 :p :q .
_:b1 rdf:first _:b2 .
_:b1 rdf:rest _:b3 .
_:b4 rdf:first 2 .
_:b4 rdf:rest rdf:nil .
_:b3 rdf:first _:b4 .
_:b3 rdf:rest rdf:nil .
:root :nested _:b0 .
:test :first 1 .
:test :second _:b2 .
:test :secondProperty :q .
:test :thirdFirst 2 .
```

The first item is 1. The second is a blank node whose p property is q. The third item is itself a list whose first item is 2. Property paths follow the RDF first and rest links to each value.

The check report records, among its claims:

```js
inf(iri('http://example.org/collection-nesting#test'), iri('http://example.org/collection-nesting#first'), 1)
inf(iri('http://example.org/collection-nesting#test'), iri('http://example.org/collection-nesting#secondProperty'), iri('http://example.org/collection-nesting#q'))
inf(iri('http://example.org/collection-nesting#test'), iri('http://example.org/collection-nesting#thirdFirst'), 2)
```

---

## What the proof establishes

The rule set is compiled to a Logic Script (LS) program, and its proof cites that
program's clauses, with each triple written `rdf(S, P, O)` and each inference
`inf(S, P, O)`. After the claims come the steps: one `step(Goal, clause(N),
Bindings, Uses)` per inferred triple, naming the compiled rule, the values of
its variables (`V__path0`, `V__path1`, … are the list nodes the property
paths pass through) and the triples it used, and one for each data triple
those uses rest on, citing its source clause. Then comes the certificate:
the `derived(Pattern, Facts)` listings of every `inf` and `rdf` triple the
rules derived, and one `called(Call, Answers)` table per call, such as the
call that follows `rdf:first` from `_:b2` to the blank node whose `p` is
`q`.

The checker follows that certificate without calling the reasoning engine:
it answers the original questions from the call tables, expanding each call
one level against the compiled program, requires each listing to be closed
under the rules, replays each listed triple's recorded firing, and requires
the claims to be exactly the answers. A step, table or listing the check
does not use fails it. The saved report ends with `verdict('checked')`: the
claims follow from the rule set and its data, and they are every answer of
its questions.

---

## Try it

From the repository root:

```sh
node bin/eyemind.js examples/collection-nesting-srl.srl
node bin/eyemind.js --proof examples/collection-nesting-srl.srl
node bin/eyemind.js --check-proof examples/proof/collection-nesting-srl.jsonld examples/collection-nesting-srl.srl
```
