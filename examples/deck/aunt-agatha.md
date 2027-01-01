# Who killed Aunt Agatha

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/aunt-agatha.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/aunt-agatha.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/aunt-agatha.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/aunt-agatha.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/aunt-agatha.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=aunt-agatha)

## The question

Someone who lives in Dreadbury Mansion killed Aunt Agatha. Agatha, the
butler and Charles live there, and nobody else does. A killer hates the
victim and is never richer. Charles hates no one Agatha hates. Agatha hates
everyone except the butler. The butler hates everyone not richer than
Agatha and everyone Agatha hates. No one hates everyone, and Agatha is not
the butler. Who did it, and does the answer hold whatever else is true?

## Intuitive answer

Agatha did it herself, and that holds whatever else is true. Strike out the others. A killer hates the victim. Agatha
hates herself, and Charles hates nobody she hates, so it was not Charles. Suppose it was the butler. Then the butler
is not richer than Agatha, and so hates himself, and also Agatha and Charles. But nobody hates everyone. Only Agatha
is left.

## Historical background

Francis Jeffry Pelletier collected the Dreadbury Mansion puzzle as problem
55 of his 1986 *Seventy-five Problems for Testing Automatic Theorem
Provers*. The TPTP library keeps it as PUZ001, "Who killed Aunt Agatha",
with the conclusion that Agatha killed herself and the status Theorem. A
theorem must hold in every situation the clues allow, so this example finds
every such situation and checks the killer in each.
[TPTP problem PUZ001+1](https://seetptp.tptp.org/file/TPTPWorld/TPTP/Problems/PUZ/PUZ001+1.p)

## What we tell eyemind

The JSON-LD data lists the three residents of Dreadbury Mansion. A model
answers yes or no to the nine questions of who hates whom and the three of
who is richer than Agatha; no clue compares anyone else's wealth. A
backward rule states the clues as goals over those twelve answers, with the
killer matched from the residents by a graph pattern. Logical facts look up
one answer, and small tables of connectives fix each open answer to a
different value per clause. A labelling rule recurses over a `list` with a
`tail` and tries both truth values for each answer still open, so every model
is found once. A forward rule counts the models per suspect with
`findall` and `rdf_count`. Agatha's guilt is entailed when she is the
killer in some model and the others in none. Queries report the counts and
the verdict as RDF, and one model in full as a logical witness. The counts
are logical facts, so the RDF data stays as given. The witness comes from
the first model that `once` finds in LS in JSON-LD search order.
[Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/aunt-agatha)

## What eyemind concludes

The clues allow four models, and Agatha is the killer in all of them, so
she killed herself. The butler and Charles kill in none. The witness shows
one of the four models in full.

```js
result_rdf(iri('http://example.org/dreadbury#agatha'), iri('http://example.org/dreadbury#models'), 4, 'default_graph')
result_rdf(iri('http://example.org/dreadbury#butler'), iri('http://example.org/dreadbury#models'), 0, 'default_graph')
result_rdf(iri('http://example.org/dreadbury#agatha'), iri('http://example.org/dreadbury#killed'), iri('http://example.org/dreadbury#agatha'), 'default_graph')
```

## What the proof establishes

The call table for Agatha's models holds the four worlds, and those for the
butler and Charles hold none. The checker expands each table one level
against the program, down to the labelling of the open answers, so the
counts, and with them the entailment, rest on every model there is. The
report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/aunt-agatha.jsonld examples/data/aunt-agatha.jsonld
node bin/eyemind.js --proof examples/aunt-agatha.jsonld examples/data/aunt-agatha.jsonld
node bin/eyemind.js --check-proof examples/proof/aunt-agatha.jsonld examples/aunt-agatha.jsonld examples/data/aunt-agatha.jsonld
```
