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
