# Reported claims

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/reported-claims.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reported-claims.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reported-claims.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reported-claims.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=reported-claims)

## The question

A newsroom keeps track of what its sources say. A trusted wire and a blog
both report that Acme acquired WidgetCo, and the blog adds that WidgetCo
acquired GadgetInc. A tabloid says that someone, unnamed, leaked a memo.
The data also records that Acme is the same company as Acme Corporation.
What does the newsroom accept as fact, and what does it only know as
somebody's claim?

## Intuitive answer

Only that Acme acquired WidgetCo, because the trusted wire says so. The blog confirms it, but what the blog adds about
GadgetInc remains something the blog said. The newsroom keeps every claim between quotation marks and takes them off
only for a source it trusts. So "someone leaked a memo" also stays what a tabloid wrote.

## Historical background

Notation3 extended RDF with rules and with statements about graphs, written
as graphs in braces and used as terms. Dörthe Arndt and Pierre-Antoine
Champin note that the original, informal semantics left the meaning of such
graph terms open, and in 2026 they gave them a formal semantics: a graph
term is closed, it stands for itself up to a renaming of its own blank
nodes, and it is opaque. Their argument for opacity uses Lois Lane: from
"Superman is Clark Kent" and "Lois believes Superman can fly" it should not
follow that Lois believes Clark Kent can fly.
[Arndt and Champin, Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

The W3C Notation3 Community Group's semantics document gives graph terms
the same meaning, mapping each graph term to an isomorphic copy of itself,
so that two graph terms that are not isomorphic never mean the same thing.
This example follows both: its Acme Corporation rule is the Lois Lane test
in a newsroom.
[Notation3 Semantics](https://w3c-cg.github.io/N3/spec/semantics)

## What we tell eyemind

One `Fact` statement records each source's claims as graph terms, written
with `quote`: the triples inside are quoted, not asserted. The wire is a
trusted source. Five rules read the claims.

- The first unquotes: an acquisition that a trusted source reports holds,
  so the rule states its triple.
- The second matches the tabloid's claim by its shape. Its blank node
  `_:leaker` matches the tabloid's unnamed leaker one to one.
- The third asks for a named leaker with `var:who`. A variable takes only
  closed values, never a blank node that belongs to the claim, so the
  tabloid's claim does not match.
- The fourth asks for a claim about `ex:acmeCorporation`. The `owl:sameAs`
  triple does not reach inside a graph term, so no claim matches.
- The fifth finds two sources that make the same claim.

The sources and their claims are invented.
[Logic Script specification, Section 17.6](https://eyereasoner.github.io/eyemind/LS-SPEC#176-graph-terms)

## What eyemind concludes

The wire and the blog corroborate each other, Acme acquired WidgetCo, and
the tabloid reports a leak of the memo. The blog's claim that WidgetCo
acquired GadgetInc stays a claim, no leaker is named, and no source said
anything about Acme Corporation.

```js
rdf(iri('http://example.org/news#wire'), iri('http://example.org/news#corroboratedBy'), iri('http://example.org/news#blog'), 'default_graph')
rdf(iri('http://example.org/news#blog'), iri('http://example.org/news#corroboratedBy'), iri('http://example.org/news#wire'), 'default_graph')
rdf(iri('http://example.org/news#acme'), iri('http://example.org/news#acquired'), iri('http://example.org/news#widgetCo'), 'default_graph')
rdf(iri('http://example.org/news#tabloid'), iri('http://example.org/news#reportsLeakOf'), iri('http://example.org/news#memo'), 'default_graph')
```

## What the proof establishes

Each conclusion replays its rule against the claims of the `Fact`
statement, with the graph-term match decided as the run decided it: the
tabloid's leaker bound one to one to the rule's blank node, and the
wire's claim matched as a whole. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/reported-claims.jsonld
node bin/eyemind.js --proof examples/reported-claims.jsonld
node bin/eyemind.js --check-proof examples/proof/reported-claims.jsonld examples/reported-claims.jsonld
```
