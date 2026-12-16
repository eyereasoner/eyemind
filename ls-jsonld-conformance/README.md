# Logic Script conformance suite

These 401 black-box cases test the
[JSON-LD notation of Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC#15-json-ld-notation). Each case supplies a Logic Script file in JSON-LD and, where needed, a
JSON-LD data file. The suite compares the conclusions of the loaded
program written with
`--to eyemind` and the exit code with the expected result. A document the
specification rejects must fail with a message on standard error and no
conclusions.

```sh
node ls-jsonld-conformance/run.js                                 # eyemind from this checkout
node ls-jsonld-conformance/run.js --command "/path/to/my-reasoner" # another implementation
node ls-jsonld-conformance/run.js -k witness                      # select by case name
node ls-jsonld-conformance/run.js 17-patterns.js -v               # select a case file
npm test -- ls-jsonld-conformance                                 # the Logic Script section of the eyemind tests
```

The [shared case format](https://eyereasoner.github.io/eyemind/conformance/#case-format)
defines the manifest, settings and pass criteria.

## Coverage

| File | Reference | Cases | What it tests |
| --- | --- | ---: | --- |
| [15-scope.js](https://github.com/eyereasoner/eyemind/blob/main/ls-jsonld-conformance/15-scope.js) | LS-SPEC.15 | 2 | Scope: any document that expands to the same dataset describes the same program |
| [16-rule-documents.js](https://github.com/eyereasoner/eyemind/blob/main/ls-jsonld-conformance/16-rule-documents.js) | LS-SPEC.16, LS-SPEC.16.1, LS-SPEC.16.2 | 62 | Rule documents, the published context, programs, statements and their fields |
| [17-patterns.js](https://github.com/eyereasoner/eyemind/blob/main/ls-jsonld-conformance/17-patterns.js) | LS-SPEC.17.1, LS-SPEC.17.2, LS-SPEC.17.3, LS-SPEC.17.4, LS-SPEC.17.5, LS-SPEC.17.6 | 169 | Graph patterns, variables and blank nodes, named graphs, goals, logical terms and graph terms |
| [18-evaluation.js](https://github.com/eyereasoner/eyemind/blob/main/ls-jsonld-conformance/18-evaluation.js) | LS-SPEC.18.1, LS-SPEC.18.2, LS-SPEC.18.3 | 135 | Rules and queries, controls and primitives, and every RDF function |
| [19-semantics.js](https://github.com/eyereasoner/eyemind/blob/main/ls-jsonld-conformance/19-semantics.js) | LS-SPEC.19.1, LS-SPEC.19.2, LS-SPEC.19.3, LS-SPEC.19.4, LS-SPEC.19.5, LS-SPEC.19.6 | 19 | Datasets, term identity, opaque graph terms, merged inputs, solutions, negation, witnesses per frontier, eligibility, models, quoted triples and answers |
| [20-compilation-and-proofs.js](https://github.com/eyereasoner/eyemind/blob/main/ls-jsonld-conformance/20-compilation-and-proofs.js) | LS-SPEC.20 | 3 | Compilation: the order of goals and of rule documents |
| [22-conclusions.js](https://github.com/eyereasoner/eyemind/blob/main/ls-jsonld-conformance/22-conclusions.js) | LS-SPEC.22 | 5 | Conclusions: set semantics and what a run reports |
| [23-proofs-and-check-reports.js](https://github.com/eyereasoner/eyemind/blob/main/ls-jsonld-conformance/23-proofs-and-check-reports.js) | LS-SPEC.23.1, LS-SPEC.23.2, LS-SPEC.23.3 | 6 | Proofs and check reports: LS in JSON-LD proof documents, reading them back as LS proofs, and check reports |
