# Notation3 conformance

These black-box cases exercise [N3-SPEC](https://eyereasoner.github.io/eyemind/N3-SPEC).
Each case supplies files, arguments, expected output and exit status in the
[shared case format](https://eyereasoner.github.io/eyemind/ls-conformance/#case-format).
The expected answers follow the specification and the Community Group
documents that it builds on. The order of the triples in an answer has no
meaning, so an adapter for another implementation can compare them as a set.

Run [in the browser](https://eyereasoner.github.io/eyemind/playground/conformance?suite=n3)
or use the command line.

```sh
npm test -- n3-conformance
node n3-conformance/run.js 05-rules.js -v
node n3-conformance/run.js --command "eyemind"
```

| File | Specification | Cases | Topic |
| --- | --- | ---: | --- |
| [02-documents.js](https://github.com/eyereasoner/eyemind/blob/main/n3-conformance/02-documents.js) | N3-SPEC.2 | 3 | Documents |
| [03-syntax.js](https://github.com/eyereasoner/eyemind/blob/main/n3-conformance/03-syntax.js) | N3-SPEC.3 | 13 | Syntax |
| [04-formulas.js](https://github.com/eyereasoner/eyemind/blob/main/n3-conformance/04-formulas.js) | N3-SPEC.4 | 4 | Formulas |
| [05-rules.js](https://github.com/eyereasoner/eyemind/blob/main/n3-conformance/05-rules.js) | N3-SPEC.5 | 11 | Rules |
| [06-scopes.js](https://github.com/eyereasoner/eyemind/blob/main/n3-conformance/06-scopes.js) | N3-SPEC.6 | 5 | Scopes and negation |
| [07-built-ins.js](https://github.com/eyereasoner/eyemind/blob/main/n3-conformance/07-built-ins.js) | N3-SPEC.7 | 9 | Built-ins |
| [08-documents-read-by-rules.js](https://github.com/eyereasoner/eyemind/blob/main/n3-conformance/08-documents-read-by-rules.js) | N3-SPEC.8 | 2 | Documents read by rules |
| [09-answers.js](https://github.com/eyereasoner/eyemind/blob/main/n3-conformance/09-answers.js) | N3-SPEC.9 | 2 | Answers |
