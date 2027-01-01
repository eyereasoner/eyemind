# A release's critical path

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/critical-path.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/critical-path.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/critical-path.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/critical-path.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/critical-path.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=critical-path)

## The question

A release has eleven tasks, each with a duration and the tasks that must
finish before it starts. When does each task start and finish, how long
does the release take, and which tasks would delay it if they slipped?

## Intuitive answer

The release takes 23 days, and seven tasks leave no room for delay. A task can start when the slowest task before it
is done. So the longest chain decides the date. Tasks on that chain are critical: one day late there is one day late
for all. The others have some slack.

## Historical background

James E. Kelley Jr. and Morgan R. Walker presented critical-path planning
and scheduling in 1959 as a tool for coordinating work on industrial
projects. The method separates the durations of tasks from the constraints
on their order. Here both are JSON-LD data, and the schedule follows from
them by rules.
[Kelley and Walker, Critical-Path Planning and Scheduling](https://doi.org/10.1145/1460299.1460318)

## What we tell eyemind

Each task in the JSON-LD data has a `duration` and an `after` list, an
ordered RDF list of its predecessors; a task with none has the empty list,
`rdf:nil`. Tabled backward rules walk each list cell by cell: the latest
finish of a list is the later of its first task's finish and the rest's,
and of `rdf:nil` it is day 0. A task starts at the latest finish of its
list and finishes its duration later. The project ends at the maximum of
all finishes, which `findall` collects over a graph pattern and `rdf_max`
selects. The last task is critical, and so is every predecessor of a
critical task that finishes the day that task starts. Three queries report
the schedule, the release's finish and the critical tasks as RDF.
[Prolog version](https://eyereasoner.github.io/eyemind/examples/deck/critical-path-pl)

## What eyemind concludes

The release takes 23 days. Requirements, architecture, database, backend,
integration, security review and launch are critical: the seven tasks of
the Prolog example. Every start and finish matches its schedule.

```js
result_rdf(iri('http://example.org/release#release'), iri('http://example.org/release#finish'), 23, 'default_graph')
result_rdf(iri('http://example.org/release#launch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://example.org/release#CriticalTask'), 'default_graph')
result_rdf(iri('http://example.org/release#backend'), iri('http://example.org/release#start'), 9, 'default_graph')
```

## What the proof establishes

The proof records the tabled calls for starts, finishes and list maxima,
and the checker answers each one again from the program, down to the list
cells of the data. The report ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/critical-path.jsonld examples/data/critical-path.jsonld
node bin/eyemind.js --proof examples/critical-path.jsonld examples/data/critical-path.jsonld
node bin/eyemind.js --check-proof examples/proof/critical-path.jsonld examples/critical-path.jsonld examples/data/critical-path.jsonld
```
