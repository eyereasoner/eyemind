# Logic Markdown conformance

These black-box cases exercise [MD-SPEC](https://eyereasoner.github.io/eyemind/MD-SPEC).
Each case supplies files, arguments, expected output and exit status in the
[shared case format](https://eyereasoner.github.io/eyemind/ls-conformance/#case-format).
The expected rows follow the rules in the specification.

Run [in the browser](https://eyereasoner.github.io/eyemind/playground/conformance?suite=md)
or use the command line.

```sh
npm test -- md-conformance
node md-conformance/run.js 04-rules.js -v
node md-conformance/run.js --command "eyemind"
```

| File | Specification | Cases | Topic |
| --- | --- | ---: | --- |
| [02-documents.js](https://github.com/eyereasoner/eyemind/blob/main/md-conformance/02-documents.js) | MD-SPEC.2 | 27 | Documents |
| [03-facts.js](https://github.com/eyereasoner/eyemind/blob/main/md-conformance/03-facts.js) | MD-SPEC.3 | 103 | Facts, lists, RDF data, RDF Messages, RDF profiles and signatures |
| [04-rules.js](https://github.com/eyereasoner/eyemind/blob/main/md-conformance/04-rules.js) | MD-SPEC.4 | 177 | Rules |
| [05-answers.js](https://github.com/eyereasoner/eyemind/blob/main/md-conformance/05-answers.js) | MD-SPEC.5 | 10 | Answers |
| [06-expectations.js](https://github.com/eyereasoner/eyemind/blob/main/md-conformance/06-expectations.js) | MD-SPEC.6 | 23 | Expectations and checks |
| [08-private-facts.js](https://github.com/eyereasoner/eyemind/blob/main/md-conformance/08-private-facts.js) | MD-SPEC.8 | 15 | Private facts |
