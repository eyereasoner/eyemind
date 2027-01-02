<!-- A fictional civic office may issue a card, unless there is a hold. The ODRL profile evaluates the policies, and this page reads its report. Shows
     how a page explains a decision: who may, who may not, and which two rules clash. -->

# Who gets the card?

One rule says that the office may issue it. Another rule says **wait**. For one person both rules apply.

## Data

The requests and the policies come from the file. The decisions come from the report.

- subject(?request, ?person) is [subject]
- decision(?request, ?decision) is [decision]
- permitted(?request, ?rule) is [permission]
- forbidden(?request, ?rule) is [prohibition]
- about(?conflict, ?request) is [request]
- clash(?conflict) is a [Conflict]

## Rules

### issued(?person, ?rule) if

- subject(?request, ?person)
- decision(?request, [allowed])
- permitted(?request, ?rule)

### refused(?person, ?rule) if

- subject(?request, ?person)
- decision(?request, [prohibited])
- forbidden(?request, ?rule)

### conflict(?person, ?may, ?wait) if

- clash(?conflict)
- about(?conflict, ?request)
- subject(?request, ?person)
- permitted(?request, ?may)
- forbidden(?request, ?wait)

## Questions

- issued(?person, ?rule)
- refused(?person, ?rule)
- conflict(?person, ?may, ?wait)

## Checks

No person is both issued a card and refused one.

### issued(?person, ?rule) only if

- count(refused(?person, ?any)) = 0
- count(conflict(?person, ?may, ?wait)) = 0

The prohibition wins every conflict.

### conflict(?person, ?may, ?wait) only if

- refused(?person, ?wait)

### refused(?person, ?rule) only if

- count(decision(?request, [prohibited])) = count(refused(?any, ?other))

## Expectations

- [x] issued([Alice], [may issue])
- [x] refused([Bob], [must wait])
- [x] conflict([Bob], [may issue], [must wait])
- [ ] conflict([Alice], [may issue], [must wait])

[subject]: https://eyereasoner.github.io/eyemind/odrl#subject
[decision]: https://eyereasoner.github.io/eyemind/odrl#decision
[permission]: https://eyereasoner.github.io/eyemind/odrl#permission
[prohibition]: https://eyereasoner.github.io/eyemind/odrl#prohibition
[request]: https://eyereasoner.github.io/eyemind/odrl#request
[Conflict]: https://eyereasoner.github.io/eyemind/odrl#Conflict
[allowed]: https://eyereasoner.github.io/eyemind/odrl#Allowed
[prohibited]: https://eyereasoner.github.io/eyemind/odrl#Prohibited
[Alice]: https://example.org/handicap-card#Alice
[Bob]: https://example.org/handicap-card#Bob
[may issue]: https://example.org/handicap-card#mayIssue
[must wait]: https://example.org/handicap-card#mustWait
