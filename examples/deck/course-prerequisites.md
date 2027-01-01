# Course prerequisites

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/course-prerequisites.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/course-prerequisites.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/course-prerequisites.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/course-prerequisites.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/course-prerequisites.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=course-prerequisites)

## The question

A computer science curriculum lists thirteen courses and the courses each
one requires. Sam has passed four of them and wants to take machine
learning; Ada has passed only introductory programming. Which courses may
each of them take next, what still stands between Sam and his goal, and is
the catalog itself in order?

## Intuitive answer

Sam can take five courses and Ada two. Sam still needs three before machine learning. A course is open to you when
nothing it requires is missing, and what it requires has requirements too. In the catalog itself something is wrong:
the research seminar requires the thesis proposal, and the other way round. So nobody can ever start with either.

## Historical background

Ordering tasks so that each comes after everything it depends on is a
topological sort, and scheduling is its canonical application. A. B. Kahn
described a method for large networks in 1962 in Communications of the
ACM: repeatedly take an item none of whose predecessors is left. When
items remain that can never be taken, the dependencies contain a cycle and
no order exists. A curriculum is such a network, and the courses a student
may take next are exactly the ones Kahn's method would make available after
the courses already passed.
[Kahn, Topological sorting of large networks](https://doi.org/10.1145/368996.369025) ·
[Topological sorting](https://en.wikipedia.org/wiki/Topological_sorting)

## What we tell eyemind

The JSON-LD data gives each course its direct prerequisites with
`requires`, and each student the courses `passed`. Two forward rules close
the prerequisites transitively into `needs`. A student may take a course
not yet passed when no direct prerequisite is unpassed: a `not` over a
`list` that joins a graph goal for a prerequisite with a second `not` over
the student's pass, the variable `var:_1` shared by both. For Sam's goal,
the courses it needs that he has not passed are listed, and
`findall_sorted` with `rdf_count` counts them. A course that needs itself
lies on a cycle; the query reports it as `ex:PrerequisiteCycle` rather than
halting the run as a `Contradiction` would.

## What eyemind concludes

Sam may take algorithms, databases, theory of computation, linear algebra
and probability, and needs three more courses, algorithms, linear algebra
and probability, before machine learning. Ada may take discrete mathematics
and calculus. The research seminar and the thesis proposal require each
other, so both are reported as a cycle, and neither is offered to anyone.

```js
result_rdf(iri('http://example.org/curriculum#sam'), iri('http://example.org/curriculum#mayTake'), iri('http://example.org/curriculum#algorithms'), 'default_graph')
result_rdf(iri('http://example.org/curriculum#ada'), iri('http://example.org/curriculum#mayTake'), iri('http://example.org/curriculum#calculus'), 'default_graph')
result_rdf(iri('http://example.org/curriculum#sam'), iri('http://example.org/curriculum#coursesLeft'), 3, 'default_graph')
result_rdf(iri('http://example.org/curriculum#research_seminar'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/curriculum#PrerequisiteCycle'), 'default_graph')
```

## What the proof establishes

The proof records the forward steps that derive every `needs` link,
including the ones around the cycle, and the call tables of the queries.
The checker replays the steps, closes the listing of derived triples under
the two rules, and confirms that each negation found no match, so no
offered course has an unpassed prerequisite. The report ends with
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/course-prerequisites.jsonld examples/data/course-prerequisites.jsonld
node bin/eyemind.js --proof examples/course-prerequisites.jsonld examples/data/course-prerequisites.jsonld
node bin/eyemind.js --check-proof examples/proof/course-prerequisites.jsonld examples/course-prerequisites.jsonld examples/data/course-prerequisites.jsonld
```
