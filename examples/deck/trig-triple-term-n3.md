# Accepting a named-graph claim

*A triple term inside a named graph, asserted in a formula named for the graph that holds the claim.*

[data/trig-triple-term-n3.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/trig-triple-term-n3.trig) · [trig-triple-term-n3.n3](https://github.com/eyereasoner/eyemind/blob/main/examples/trig-triple-term-n3.n3) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/trig-triple-term-n3.n3) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/trig-triple-term-n3.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/trig-triple-term-n3.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=trig-triple-term-n3)

---

## The question

Where does an accepted claim belong when its source is a named graph?

---

## Intuitive answer

In that same graph. If a claim stands in the notebook of one source and we accept it, we write it in that notebook
too. So it becomes a fact *according to that source*, and not a fact for everybody.

---

## Historical background

A name for a graph came before a compact name for a statement. Jeremy
Carroll and others defined named graphs in 2005, and Chris Bizer and Richard
Cyganiak designed the TriG syntax for them, a Recommendation since 2014. RDF
1.2 adds triple terms. This example needs both: the claim is a triple term,
and the source that makes it is a named graph.
[Named graph](https://en.wikipedia.org/wiki/Named_graph) · [TriG](https://www.w3.org/TR/2014/REC-trig-20140225/) · [RDF 1.2 Concepts](https://www.w3.org/TR/2026/CRD-rdf12-concepts-20261111/)

---

## What the program says

`data/trig-triple-term-n3.trig`:

```trig
# The claims named graph records Alice's claim that Bob knows Carol.
# The loader quotes that graph in a graph:content formula. Accepting its
# claim concludes the relationship in another formula with the same graph
# name, preserving its separation from default-graph assertions.
@prefix : <https://example.org/> .

:claimsGraph {
  :alice :claims <<( :bob :knows :carol )>> .
}
```

`trig-triple-term-n3.n3`:

```n3
# The claims named graph records Alice's claim that Bob knows Carol.
# The loader quotes that graph in a graph:content formula. Accepting its
# claim concludes the relationship in another formula with the same graph
# name, preserving its separation from default-graph assertions.
@prefix : <https://example.org/> .
@prefix graph: <https://eyereasoner.github.io/eyemind/graph#> .
@prefix log: <http://www.w3.org/2000/10/swap/log#> .

{
  ?g graph:content ?data .
  ?data log:includes { ?claimant :claims <<( ?s :knows ?o )>> } .
} => { ?g graph:content { ?s :knows ?o } } .
```

---

## What eyemind concludes

The command writes these conclusions in its native output format:

```n3
@prefix : <https://example.org/> .
@prefix graph: <https://eyereasoner.github.io/eyemind/graph#> .

:claimsGraph graph:content { :bob :knows :carol } .
```

The loader quotes the claimsGraph contents as a graph:content formula. The rule matches the claim inside that formula and concludes Bob knows Carol in a new formula attached to claimsGraph. It preserves the graph name and does not assert the enclosed relationship in the default graph.

The check report records the corresponding claims as JavaScript expressions:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
rdf(iri('https://example.org/claimsGraph'), iri('https://eyereasoner.github.io/eyemind/graph#content'), graph([rdf(iri('https://example.org/bob'), iri('https://example.org/knows'), iri('https://example.org/carol'))]))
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
node bin/eyemind.js examples/data/trig-triple-term-n3.trig examples/trig-triple-term-n3.n3
node bin/eyemind.js --proof examples/data/trig-triple-term-n3.trig examples/trig-triple-term-n3.n3
node bin/eyemind.js --check-proof examples/proof/trig-triple-term-n3.jsonld examples/data/trig-triple-term-n3.trig examples/trig-triple-term-n3.n3
```
