# An unclear purpose in ODRL in Logic Markdown

*Try both purposes of a request, and ask a question only when they give different decisions.*

[unclear-purpose-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/unclear-purpose-md.md) · [data/unclear-purpose-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/unclear-purpose-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unclear-purpose-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unclear-purpose-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unclear-purpose-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=unclear-purpose-md)

## The question

An archive permits research on a dataset and prohibits marketing. Three of
the four requests say only that their purpose is one of two. Which requests
can the archive decide now, and about which one must it ask a question?

## Intuitive answer

It can decide three, and only about the survey does it have to ask. If you do not know which of two it is, try both.
The sponsored study is research either way, so it may go ahead. The mailing is marketing either way, so it may not.
For the survey it makes a difference, and only there is a question worth the trouble.

## Historical background

The General Data Protection Regulation, made in 2016 and applied since 25
May 2018, requires that personal data are “collected for specified, explicit
and legitimate purposes”. ODRL gives policies a term for this:
`odrl:purpose` is a “defined purpose for exercising the action” of a rule.
The Data Privacy Vocabulary arranges purposes under broader ones, so a
policy about research also covers academic research. The example asks what
such a policy decides when the purpose is not yet specific.
[GDPR, Article 5](https://gdpr-info.eu/art-5-gdpr/) ·
[W3C, ODRL Vocabulary](https://www.w3.org/TR/odrl-vocab/) ·
[DPV 2.3 purposes](https://github.com/w3c/dpv/blob/master/2.3/dpv/modules/purposes.ttl)

## What we tell eyemind

With `--odrl` eyemind tries each possible purpose. When they give different decisions, the report has an open case for each. The page reads those.

```markdown
<!-- Four requests for a dataset, and three of them do not say exactly what they are for. The ODRL profile decides each request in every case, and this
     page finds the ones that need a question. Shows reasoning by cases in a report. -->

# About which request must we ask?

Somebody says: "It is research or marketing." **Try both.** If the decision is the same, you need not ask.

## Data

- decision(?request, ?decision) is [decision]
- request(?request) is a [Request]
- case(?request, ?case) is [open case]
- purpose(?case, ?purpose) is [purpose]

## Rules

### decided(?request, ?decision) if

- request(?request)
- decision(?request, ?decision)
- ?decision != [undetermined]

### ask(?request, ?purpose, ?decision) if

- case(?request, ?case)
- purpose(?case, ?purpose)
- decision(?case, ?decision)

### question(?request) if

- ask(?request, ?purpose, ?decision)

## Questions

- decided(?request, ?decision)
- ask(?request, ?purpose, ?decision)

## Checks

A question is worth the trouble only when its answers differ.

### ask(?request, ?purpose, ?decision) only if

- count(ask(?request, ?any, ?other)) = 2
- count(ask(?request, ?same, ?decision)) = 1

### decided(?request, ?decision) only if

- count(question(?request)) = 0
- count(decided(?a, ?b)) + count(question(?c)) = count(request(?d))

## Expectations

- [x] decided([thesis], [allowed])
- [x] decided([sponsored], [allowed])
- [x] decided([mailing], [prohibited])
- [x] ask([survey], [commercial research], [allowed])
- [x] ask([survey], [direct marketing], [prohibited])

[decision]: https://eyereasoner.github.io/eyemind/odrl#decision
[Request]: https://eyereasoner.github.io/eyemind/odrl#Request
[open case]: https://eyereasoner.github.io/eyemind/odrl#openCase
[purpose]: http://www.w3.org/ns/odrl/2/purpose
[allowed]: https://eyereasoner.github.io/eyemind/odrl#Allowed
[prohibited]: https://eyereasoner.github.io/eyemind/odrl#Prohibited
[undetermined]: https://eyereasoner.github.io/eyemind/odrl#Undetermined
[thesis]: https://example.org/unclear-purpose#thesis
[sponsored]: https://example.org/unclear-purpose#sponsored
[mailing]: https://example.org/unclear-purpose#mailing
[survey]: https://example.org/unclear-purpose#survey
[commercial research]: https://w3id.org/dpv#CommercialResearch
[direct marketing]: https://w3id.org/dpv#DirectMarketing
```

## What eyemind concludes

```text
### decided(?request, ?decision)

- decided([mailing], [prohibited])
- decided([sponsored], [allowed])
- decided([thesis], [allowed])

### ask(?request, ?purpose, ?decision)

- ask([survey], [commercial research], [allowed])
- ask([survey], [direct marketing], [prohibited])
```

Three requests are decided: the thesis and the sponsored study are allowed, and the mailing is prohibited. About the survey the archive has to ask, because commercial research is allowed and direct marketing is not.

## What the proof establishes

The verdict is **checked**. The checker repeats the evaluation for every purpose, and confirms that the two cases of the survey differ.

## Try it

```sh
node bin/eyemind.js --odrl examples/unclear-purpose-md.md examples/data/unclear-purpose-md.ttl
node bin/eyemind.js --prove-and-check --to md --odrl examples/unclear-purpose-md.md examples/data/unclear-purpose-md.ttl
```

Remove the expectations and ask `question(?request)`. One name comes back. That is the list of people to call.
