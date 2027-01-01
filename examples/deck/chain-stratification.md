# Chain-stratified examiners

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/chain-stratification.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/chain-stratification.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/chain-stratification.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/chain-stratification.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/chain-stratification.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=chain-stratification)

## The question

Participants of a course are students, and teachers who are not students
examine it. Facts carry up along subproperties. Ann participates in and
teaches course `c1`; Tim only teaches it. Who examines the course, when the
subproperty rule could in principle feed the very negation that decides it?

## Intuitive answer

Tim. Ann follows the course as well, so she is a student, and a student does not examine. The difficulty is to know
when the list of students is complete. On paper a rule could still add one after we looked. eyemind traces where each
new fact can lead, and finds that an examiner never makes anyone a student.

## Historical background

Küchenmeister, Ivliev, Arndt and Krötzsch proposed chain stratification in
2026 to analyze dependencies that ordinary predicate stratification misses
in RDF rules. Their teacher-and-examiner example turns on subproperty
propagation: a chain analysis can use constraints to exclude the routes
through which that propagation would make the negation self-dependent.
These are their rules L1-L7.
[Stratified Negation in RDF Rules](https://arxiv.org/abs/2607.28778)

## What we tell eyemind

The JSON-LD data states the course's participant and teachers, and that
`teacher` is a subproperty of `staff`. L1 makes participants students. L2
makes a teacher an examiner when `not` finds no student type for them. L3
and L4 are the RDF Schema subproperty rules; L4 matches any property with
the variable key `"var:p"`. Three `Contradiction` statements, L5-L7, rule
out the examiner relation being a subproperty of participation, of
`rdfs:subPropertyOf` or of `rdf:type`. Since L4 can conclude any triple,
the rules have no strata; eyemind accepts them because every chain of rule
applications that could make a teacher a student satisfies a
contradiction. The checks Logic Script add to a head's terms are fixed
before any rule fires, so the analysis reads them as primitives.
[Notation3 version](https://eyereasoner.github.io/eyemind/examples/deck/chain-stratification-n3)

## What eyemind concludes

Ann is a student, both teachers are staff, and Tim, not Ann, examines the
course: the four conclusions of the Notation3 example.

```js
rdf(iri('http://example.org/ann'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/Student'), 'default_graph')
rdf(iri('http://example.org/c1'), iri('http://example.org/examiner'), iri('http://example.org/tim'), 'default_graph')
```

## What the proof establishes

The examiner fact replays with its negation decided against the closed list
of student types, which holds Ann but not Tim. The report ends with
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/chain-stratification.jsonld examples/data/chain-stratification.jsonld
node bin/eyemind.js --proof examples/chain-stratification.jsonld examples/data/chain-stratification.jsonld
node bin/eyemind.js --check-proof examples/proof/chain-stratification.jsonld examples/chain-stratification.jsonld examples/data/chain-stratification.jsonld
```
