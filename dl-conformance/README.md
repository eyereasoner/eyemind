# Datalog conformance

These black-box cases exercise [DL-SPEC](https://eyereasoner.github.io/eyemind/DL-SPEC).
Each case supplies files, arguments, expected output and exit status in the
[shared case format](https://eyereasoner.github.io/eyemind/ls-conformance/#case-format).
The expected rows follow the rules in the specification.

Run [in the browser](https://eyereasoner.github.io/eyemind/playground/conformance?suite=dl)
or use the command line.

```sh
npm test -- dl-conformance
node dl-conformance/run.js 05-evaluation.js -v
node dl-conformance/run.js --command "eyemind"
```

| File | Specification | Cases | Topic |
| --- | --- | ---: | --- |
| [02-documents.js](https://github.com/eyereasoner/eyemind/blob/main/dl-conformance/02-documents.js) | DL-SPEC.2 | 9 | Documents |
| [03-syntax.js](https://github.com/eyereasoner/eyemind/blob/main/dl-conformance/03-syntax.js) | DL-SPEC.3 | 8 | Syntax |
| [04-rules.js](https://github.com/eyereasoner/eyemind/blob/main/dl-conformance/04-rules.js) | DL-SPEC.4 | 14 | Rules |
| [05-evaluation.js](https://github.com/eyereasoner/eyemind/blob/main/dl-conformance/05-evaluation.js) | DL-SPEC.5 | 8 | Evaluation |
| [06-answers.js](https://github.com/eyereasoner/eyemind/blob/main/dl-conformance/06-answers.js) | DL-SPEC.6 | 5 | Answers |
