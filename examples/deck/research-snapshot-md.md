# Research scope and duties in ODRL in Logic Markdown

*One request is ready, one waits for evidence, and the third is about something else.*

[research-snapshot-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/research-snapshot-md.md) · [data/research-snapshot-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/research-snapshot-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-snapshot-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/research-snapshot-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/research-snapshot-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=research-snapshot-md)

## The question

An archive lets a researcher use its contact directory for research, as long
as attribution is recorded. Three requests arrive: two with the same research
observations, only one of which records attribution, and one for marketing.

Which requests can go ahead, and what is still missing for the others?

## Intuitive answer

The first one can go ahead. The second did the same research, but nowhere does it say that attribution was recorded,
so it has to wait. That is not a no: as soon as the evidence is there, it may become a yes. The third is for
marketing, and that falls outside the permission.

## Historical background

W3C's 2018 ODRL Recommendation made logical constraints and duties part of the
policy model. The Data Privacy Vocabulary gives such constraints common terms
for categories of data and purposes. The research snapshot puts both to work
by pairing a category test with evidence that a duty has been met for that
request.
[W3C, ODRL 2.2](https://www.w3.org/TR/odrl-model/) · [Data Privacy Vocabularies and Controls Community Group](https://www.w3.org/community/dpvcg/wiki/Main_Page)

## What we tell eyemind

The report says why a request is not allowed. The page has a rule for each reason: bring evidence, or ask something else.

```markdown
<!-- A researcher may use a contact directory when the purpose is research and attribution is recorded. The ODRL profile evaluates three requests, and
     this page turns its report into advice. Shows the difference between no and not yet. -->

# No, or not yet?

Three requests arrive. Only one can go ahead. But the other two need **different advice**.

## Data

- request(?request) is a [Request]
- decision(?request, ?decision) is [decision]
- open(?request, ?question) is [uncertainty]
- reason(?question, ?reason) is [reason]
- duty(?question, ?duty) is [duty]
- unmet(?request, ?constraint) is [unmet constraint]

## Rules

### go(?request) if

- request(?request)
- decision(?request, [allowed])

### bring(?request, ?duty) if

- decision(?request, [undetermined])
- open(?request, ?question)
- reason(?question, [missing evidence])
- duty(?question, ?duty)

### outside(?request, ?constraint) if

- decision(?request, [not applicable])
- unmet(?request, ?constraint)

## Questions

- go(?request)
- bring(?request, ?duty)
- outside(?request, ?constraint)

## Checks

Each request gets one piece of advice.

### go(?request) only if

- count(bring(?request, ?duty)) + count(outside(?request, ?constraint)) = 0
- count(go(?a)) + count(bring(?b, ?c)) + count(outside(?d, ?e)) = count(request(?any))

### bring(?request, ?duty) only if

- count(unmet(?request, ?constraint)) = 0

## Expectations

- [x] go([ready])
- [x] bring([pending], [credit])
- [x] outside([marketing], [scope])

[Request]: https://eyereasoner.github.io/eyemind/odrl#Request
[decision]: https://eyereasoner.github.io/eyemind/odrl#decision
[uncertainty]: https://eyereasoner.github.io/eyemind/odrl#uncertainty
[reason]: https://eyereasoner.github.io/eyemind/odrl#reason
[duty]: https://eyereasoner.github.io/eyemind/odrl#duty
[unmet constraint]: https://eyereasoner.github.io/eyemind/odrl#unmetConstraint
[allowed]: https://eyereasoner.github.io/eyemind/odrl#Allowed
[undetermined]: https://eyereasoner.github.io/eyemind/odrl#Undetermined
[not applicable]: https://eyereasoner.github.io/eyemind/odrl#NotApplicable
[missing evidence]: https://eyereasoner.github.io/eyemind/odrl#MissingDutyEvidence
[ready]: https://example.org/research-snapshot#ready
[pending]: https://example.org/research-snapshot#pending
[marketing]: https://example.org/research-snapshot#marketing
[credit]: https://example.org/research-snapshot#credit
[scope]: https://example.org/research-snapshot#scope
```

## What eyemind concludes

```text
### go(?request)

- go([ready])

### bring(?request, ?duty)

- bring([pending], [credit])

### outside(?request, ?constraint)

- outside([marketing], [scope])
```

The first request can go ahead. The second has to bring evidence of attribution. The third falls outside the scope, and evidence would not help.

## What the proof establishes

The verdict is **checked**. The checker repeats the evaluation of the policy and sees what is missing for the second request.

## Try it

```sh
node bin/eyemind.js --odrl examples/research-snapshot-md.md examples/data/research-snapshot-md.ttl
node bin/eyemind.js --prove-and-check --to md --odrl examples/research-snapshot-md.md examples/data/research-snapshot-md.ttl
```

Remove the expectations and ask `reason(?question, ?reason)`. The report knows one open question, and its reason is missing evidence of a duty.
