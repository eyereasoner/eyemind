# Graph terms

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/graph-terms.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/graph-terms.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/graph-terms.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/graph-terms.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=graph-terms)

## The question

Bob says that Alice likes pizza and pasta, and everything Bob says is true.
Lois Lane knows that Superman can fly, and Superman is Clark Kent. A graph
term says that someone knows `ex:p` and that `ex:p` calls someone a genius.
Everyone says of themselves that they are wise. What does Alice like, is
Lois Lane's knowledge about Clark Kent, which other graph terms are the
same as the first, and what did Tom say?

## Intuitive answer

Alice likes pizza and pasta, and also spaghetti. Bob says the first two, and what Bob says is true, so the quotation
marks come off. What Lois knows stays as she would put it: she knows that *Superman* can fly, and nobody told her that
he is Clark Kent. Two quotes are the same when they differ only in the names of their own unknowns. And Tom said that
Tom is wise, because that is what everyone says of themselves.

## Historical background

Notation3 extended RDF with rules and with graphs used as terms. Dörthe
Arndt and Pierre-Antoine Champin observe that its original, informal
semantics left the meaning of such graph terms open, and gave them a formal
semantics: a graph term is closed, it stands for itself up to a renaming of
its own blank nodes, and it is opaque. The statements of this example are
theirs: Bob's claims, Lois Lane's knowledge of Superman, and the graph term
G1 of their Section 4.4, with its renaming G2 and its variant G3. This
program ports the Notation3 example that states them.
[Arndt and Champin, Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266) ·
[Notation3 version](https://eyereasoner.github.io/eyemind/examples/deck/graph-terms-n3)

## What we tell eyemind

Two `Fact` statements write the graph terms with `quote`. In the last
fact, `var:x` stands for anyone, inside the graph term too, so everyone
says of themselves that they are wise. In Notation3 text the two `_:x` of
G1 are two blank nodes, one in each graph term; JSON-LD names one blank
node per label, so the port writes the inner one as `_:w`.

The first rule unquotes: `{"unquote": "var:claim"}` states the triples of
each graph term Bob says. A second rule gives pasta lovers spaghetti. Two
rules ask whether Lois Lane's knowledge is about Clark Kent or about
Superman, two ask whether G1 matches G2 or G3, and the last repeats what
Tom says.
[Logic Script specification, Section 17.6](https://eyereasoner.github.io/eyemind/LS-SPEC#176-graph-terms)

## What eyemind concludes

Alice likes pizza and pasta because Bob says so, and spaghetti because she
likes pasta. Bob is wise: everyone says so of themselves, and Bob is always
right. Lois Lane's knowledge stays about Superman, since graph terms are
opaque to `owl:sameAs`. G1 is the same graph term as G2, which only renames
its own blank nodes, but not as G3, which has a blank node where G1 has
`ex:Genius`. Tom said the graph term that he is wise. These are the seven
conclusions of the Notation3 example.

```js
rdf(iri('http://example.org/bob'), iri('http://example.org/is'), iri('http://example.org/wise'), 'default_graph')
rdf(iri('http://example.org/tom'), iri('http://example.org/said'), graph([rdf(iri('http://example.org/tom'), iri('http://example.org/is'), iri('http://example.org/wise'))]), 'default_graph')
rdf(iri('http://example.org/loisLane'), iri('http://example.org/knowsAbout'), iri('http://example.org/superman'), 'default_graph')
rdf(iri('http://example.org/g1'), iri('http://example.org/isomorphicTo'), iri('http://example.org/g2'), 'default_graph')
```

## What the proof establishes

Each unquoted triple replays the unquoting clause with the graph term Bob
says, and each comparison replays the match of the graph terms as sets,
their own blank nodes one to one. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/graph-terms.jsonld
node bin/eyemind.js --proof examples/graph-terms.jsonld
node bin/eyemind.js --check-proof examples/proof/graph-terms.jsonld examples/graph-terms.jsonld
```
