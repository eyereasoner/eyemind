# Validating a directory with SHACL shapes

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/people-validation.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/people-validation.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/people-validation.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/people-validation.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/people-validation.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=people-validation)

## The question

A people directory requires every person to have exactly one string name
and an integer age of at least 18. Alice is 28; Bob is 17 and has no name.
Which entries fail, and why?

## Intuitive answer

Bob's entry fails, and it fails twice: the name is missing, and 17 is below 18. Think of a form with a checklist next
to it. Go through it for each person and note every box that stays empty. Alice has them all, so there is nothing to
note.

## Historical background

SHACL became a W3C Recommendation in 2017 for describing and checking the
expected shape of RDF data. It gives violations a standard RDF result
structure. The directory uses it to express requirements for names and
ages, and rules report which entries fail them.
[W3C, 2017 SHACL Recommendation](https://www.w3.org/TR/2017/REC-shacl-20170720/)

## What we tell eyemind

The JSON-LD data holds the shapes and the people: a node shape targets
`ex:Person` and has a name and an age property shape, with `sh:minCount`,
`sh:maxCount`, `sh:datatype`, `sh:minInclusive` and a message. Backward
relations find a property shape's focus nodes and count a focus node's
values on a path, which the rules read with a variable key. One rule per
SHACL Core constraint derives a logical `violation`: too few values, too
many, a value of another datatype, or one below the minimum. The
constraints read any triple of the data, so the rules derive no triples of
their own: two queries report the violations as an `sh:ValidationReport`
with `sh:ValidationResult` nodes, each with an IRI minted from the local
names of its focus node, shape and component.
[SHACL profile version](https://eyereasoner.github.io/eyemind/examples/deck/people-shacl)

## What eyemind concludes

The directory does not conform. Bob has no name, a `sh:MinCountConstraintComponent`
violation of the name shape, and his age 17 is below 18, a
`sh:MinInclusiveConstraintComponent` violation of the age shape with value
17: the two results of the SHACL profile example, with their messages.

```js
result_rdf(iri('https://example.org/directory#report'), iri('http://www.w3.org/ns/shacl#conforms'), literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')
result_rdf(iri('https://example.org/directory#result-Bob-AgeShape-MinInclusiveConstraintComponent'), iri('http://www.w3.org/ns/shacl#value'), 17, 'default_graph')
```

## What the proof establishes

The checker answers the focus and count calls again from the shapes and the
data, and decides each comparison and negation, so every reported result
rests on the data. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/people-validation.jsonld examples/data/people-validation.jsonld
node bin/eyemind.js --proof examples/people-validation.jsonld examples/data/people-validation.jsonld
node bin/eyemind.js --check-proof examples/proof/people-validation.jsonld examples/people-validation.jsonld examples/data/people-validation.jsonld
```
