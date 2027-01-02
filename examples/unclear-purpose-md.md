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
