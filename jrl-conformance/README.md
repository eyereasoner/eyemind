# JSON-LD Rules conformance suite

These 23 black-box cases test JSON-LD Rules as the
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
