# JSON-LD Rules conformance suite

These 401 black-box cases test JSON-LD Rules as the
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
node jrl-conformance/run.js 03-patterns.js -v               # select a case file
npm test -- jrl-conformance                                 # the JSON-LD Rules section of the eyemind tests
```

The [shared case format](https://eyereasoner.github.io/eyemind/conformance/#case-format)
defines the manifest, settings and pass criteria.

## Coverage

| File | Reference | Cases | What it tests |
| --- | --- | ---: | --- |
| [01-scope.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/01-scope.js) | JRL-SPEC.1 | 2 | Scope: any document that expands to the same dataset describes the same program |
| [02-rule-documents.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/02-rule-documents.js) | JRL-SPEC.2, JRL-SPEC.2.1, JRL-SPEC.2.2 | 62 | Rule documents, the published context, programs, statements and their fields |
| [03-patterns.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/03-patterns.js) | JRL-SPEC.3.1, JRL-SPEC.3.2, JRL-SPEC.3.3, JRL-SPEC.3.4, JRL-SPEC.3.5, JRL-SPEC.3.6 | 169 | Graph patterns, variables and blank nodes, named graphs, goals, logical terms and graph terms |
| [04-evaluation.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/04-evaluation.js) | JRL-SPEC.4.1, JRL-SPEC.4.2, JRL-SPEC.4.3 | 135 | Rules and queries, controls and primitives, and every RDF function |
| [05-semantics.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/05-semantics.js) | JRL-SPEC.5.1, JRL-SPEC.5.2, JRL-SPEC.5.3, JRL-SPEC.5.4, JRL-SPEC.5.5, JRL-SPEC.5.6 | 19 | Datasets, term identity, opaque graph terms, merged inputs, solutions, negation, witnesses per frontier, eligibility, models, quoted triples and answers |
| [06-compilation-and-proofs.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/06-compilation-and-proofs.js) | JRL-SPEC.6 | 3 | Compilation: the order of goals and of rule documents |
| [08-conclusions.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/08-conclusions.js) | JRL-SPEC.8 | 5 | Conclusions: set semantics and what a run reports |
| [09-proofs-and-check-reports.js](https://github.com/eyereasoner/eyemind/blob/main/jrl-conformance/09-proofs-and-check-reports.js) | JRL-SPEC.9.1, JRL-SPEC.9.2, JRL-SPEC.9.3 | 6 | Proofs and check reports: JRL proof documents, reading them back as LS proofs, and check reports |
