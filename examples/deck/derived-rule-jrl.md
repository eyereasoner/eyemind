# A rule that makes a rule in JSON-LD Rules

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/derived-rule-jrl.jrl) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/derived-rule-jrl.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/derived-rule-jrl.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/derived-rule-jrl.js) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/derived-rule-jrl.js) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=derived-rule-jrl)

## The question

Minka is a cat and Charly is a dog. Once some cat is known, a new rule
should come into force: whenever some dog is known, the test holds. Does
the test hold?

## Historical background

Tim Berners-Lee and Dan Connolly published Notation3 as a W3C Team
Submission in 2008, writing rules as `{...} => {...}`, shorthand for
`log:implies`, over nested formulae. The N3 Community Group's specification
describes a rule as itself a statement whose subject and object are graph
terms, and graph terms can be used in any position of a statement. A rule's
conclusion can therefore hold another rule, the pattern of this example: the
cat switches on a rule that then waits for a dog.
[W3C Team Submission, Notation3](https://www.w3.org/TeamSubmission/n3/) · [N3 Community Group, Notation3 Language](https://w3c-cg.github.io/N3/spec/)

## What we tell eyemind

The JSON-LD data types Minka `ex:Cat` and Charly `ex:Dog`. The rule matches
a cat; its head is a logical term, `implies`, whose premise and conclusion
are calls to `rdf/4`: a rule template. A forward rule that concludes such a
term states the rule it describes. `var:dog` occurs only inside the
template, so it is the new rule's own variable and matches any dog.
[Logic Script version](https://eyereasoner.github.io/eyemind/examples/deck/derived-rule)

## What eyemind concludes

Minka enables the rule, Charly satisfies it, and the program concludes
`ex:test ex:is true`, as the Logic Script example concludes its test fact.

```js
rdf(iri('http://example.org/pets#test'), iri('http://example.org/pets#is'), literal('true', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')
```

## What the proof establishes

The proof records the firing of the outer rule, which supplies the
template, and the firing of the derived rule on Charly's type. The report
ends with `verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/derived-rule-jrl.jrl examples/data/derived-rule-jrl.jsonld
node bin/eyemind.js --proof examples/derived-rule-jrl.jrl examples/data/derived-rule-jrl.jsonld
node bin/eyemind.js --check-proof examples/proof/derived-rule-jrl.js examples/derived-rule-jrl.jrl examples/data/derived-rule-jrl.jsonld
```
