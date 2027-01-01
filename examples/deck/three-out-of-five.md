# Three out of five

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/three-out-of-five.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/three-out-of-five.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/three-out-of-five.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/three-out-of-five.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/three-out-of-five.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=three-out-of-five)

## The question

A submission qualifies if it meets at least three of five checklist
criteria. Some records also contain criteria outside the checklist. Which
submissions qualify, and how many checklist criteria does each one meet?

## Intuitive answer

The sample qualifies with 3 and the complete submission with 5. The near miss has 2, and the empty one has 0. Take the
checklist and count the ticks. Only what is on the list counts, so the extra criteria of the sample are nice but give
no points.

## Historical background

Warren McCulloch and Walter Pitts proposed the artificial neuron in their
1943 paper "A Logical Calculus of the Ideas Immanent in Nervous Activity",
a threshold logic unit with binary inputs that fires when its input
reaches a threshold. The qualifying rule here is such a threshold: it
counts the checklist criteria a submission meets and compares the count
with three.
[Artificial neuron](https://en.wikipedia.org/wiki/Artificial_neuron)

## What we tell eyemind

The JSON-LD data holds the review's checklist as an RDF list,
`"checklist": [1, 2, 3, 4, 5]` under an `@list` container, and the
criteria each submission `meets`; the empty submission meets none. A
backward relation `on` walks the list cell by cell. The score of a
submission is the count of criteria that are on its review's list and that
the submission meets: `findall` collects them over the relation and a
graph pattern, and `rdf_count` counts them, giving 0 when nothing
matches. A second query compares the score with three.
[Logical English version](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-en-le)

## What eyemind concludes

The sample scores 3 and the complete submission 5, and both qualify; the
near miss scores 2 and the empty submission 0. These are the answers of
the Logical English example. The sample also meets criteria 6 and 7, which
are not on the checklist and do not count.

```js
result_rdf(iri('http://example.org/review#sample'), iri('http://example.org/review#score'), 3, 'default_graph')
result_rdf(iri('http://example.org/review#empty_submission'), iri('http://example.org/review#score'), 0, 'default_graph')
result_rdf(iri('http://example.org/review#sample'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/review#Qualified'), 'default_graph')
```

## What the proof establishes

The proof records the call for each score, with the list cells it walked
and the criteria it collected, and the checker answers each one again from
the program and the data. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/three-out-of-five.jsonld examples/data/three-out-of-five.jsonld
node bin/eyemind.js --proof examples/three-out-of-five.jsonld examples/data/three-out-of-five.jsonld
node bin/eyemind.js --check-proof examples/proof/three-out-of-five.jsonld examples/three-out-of-five.jsonld examples/data/three-out-of-five.jsonld
```
