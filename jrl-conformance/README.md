# JSON-LD Rules conformance suite

These 338 black-box cases test JSON-LD Rules as the
[JSON-LD Rules specification](https://eyereasoner.github.io/eyemind/JRL-SPEC)
describes it. Each case gives the adapter a `.jrl` rule document, and most a
JSON-LD data file, and compares the Logic Script conclusions written with
`--to eyemind` and the exit code with the expected result. A document the
specification rejects must fail with a message on standard error and no
conclusions.

```sh
node jrl-conformance/run.js                                 # eyemind from this checkout
node jrl-conformance/run.js --command "/path/to/my-reasoner" # another implementation
node jrl-conformance/run.js -k witness                      # select by case name
node jrl-conformance/run.js 02-patterns.js -v               # select a case file
npm test -- jrl-conformance                                 # the JSON-LD Rules section of the eyemind tests
```

The [shared case format](https://eyereasoner.github.io/eyemind/conformance/#case-format)
defines the manifest, settings and pass criteria.

## Coverage

| File | Reference | Cases | What it tests |
| --- | --- | ---: | --- |
| [01-documents.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/01-documents.js) | JRL-SPEC.2.2, JRL-SPEC.2.1 | 5 | Rule documents, the published context, programs and statements |
| [02-patterns.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/02-patterns.js) | JRL-SPEC.3.1, JRL-SPEC.3.2, JRL-SPEC.3.3, JRL-SPEC.3.4 | 8 | Graph patterns, variables, blank nodes, witnesses and named graphs |
| [03-goals.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/03-goals.js) | JRL-SPEC.3.4, JRL-SPEC.4.2, JRL-SPEC.3.2, JRL-SPEC.4.1, JRL-SPEC.2.2, JRL-SPEC.4.3, JRL-SPEC.3.5 | 10 | Ordered goals, negation, collection, logical heads, tables, contradictions, RDF functions and rdf/4 |
| [04-terms.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/04-terms.js) | JRL-SPEC.3.5, JRL-SPEC.3.1, JRL-SPEC.3.2 | 17 | Logical terms, literals of every kind, lists, numbers and IRIs |
| [05-functions.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/05-functions.js) | JRL-SPEC.4.2, JRL-SPEC.4.3 | 24 | Controls, primitives and every RDF function, with exact and binary64 values |
| [06-heads.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/06-heads.js) | JRL-SPEC.3.1, JRL-SPEC.3.3, JRL-SPEC.4.1, JRL-SPEC.3.2, JRL-SPEC.2.2, JRL-SPEC.3.5 | 20 | Heads, statements, witnesses, @type, @list, named graphs, tables and queries |
| [07-rejected.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/07-rejected.js) | JRL-SPEC.2.2, JRL-SPEC.3.2, JRL-SPEC.3.3, JRL-SPEC.3.1, JRL-SPEC.3.5, JRL-SPEC.4.3, JRL-SPEC.3.4 | 24 | Rejected documents, statements, names, variables and patterns |
| [08-documents.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/08-documents.js) | JRL-SPEC.1, JRL-SPEC.2.2, JRL-SPEC.3.2, JRL-SPEC.2, JRL-SPEC.2.1, JRL-SPEC.5, JRL-SPEC.4.1, JRL-SPEC.3.5 | 21 | Expanded documents, contexts, annotations, statement order and several inputs |
| [09-patterns.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/09-patterns.js) | JRL-SPEC.3.1, JRL-SPEC.3.2, JRL-SPEC.2.1, JRL-SPEC.3.3, JRL-SPEC.3.4, JRL-SPEC.4.1 | 41 | Nested patterns, @reverse, @list, typed and tagged literals, blank nodes and named graphs |
| [10-evaluation.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/10-evaluation.js) | JRL-SPEC.4.1, JRL-SPEC.7, JRL-SPEC.3.2, JRL-SPEC.2.2, JRL-SPEC.4.2 | 41 | Forward rounds, stratified negation, eligibility, witnesses, restricted and backward rules, queries, contradictions and conclusions |
| [11-functions.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/11-functions.js) | JRL-SPEC.4.3, JRL-SPEC.4.2, JRL-SPEC.3.4 | 73 | RDF function types and errors, collections, controls and LS primitives |
| [12-rejected.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/12-rejected.js) | JRL-SPEC.2.1, JRL-SPEC.2.2, JRL-SPEC.3.2, JRL-SPEC.3.4, JRL-SPEC.3.5, JRL-SPEC.3.3, JRL-SPEC.2 | 54 | Rejected contexts, lists, statements, fields, names, terms and nested graphs |
