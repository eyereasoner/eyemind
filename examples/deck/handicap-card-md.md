# Handicap card in Logic Markdown

*Two rules clash about Bob's card, and the page reads from the report who wins and why.*

[handicap-card-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/handicap-card-md.md) · [data/handicap-card-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/handicap-card-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/handicap-card-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/handicap-card-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/handicap-card-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=handicap-card-md)

## The question

A fictional civic office is considering handicap cards for Alice and Bob.
Both have an approved assessment and verified residence. Bob also has an
explicit administrative hold; Alice explicitly has none.

Which issuance requests can go ahead, and which policy rules conflict?
These are illustrative criteria, not the eligibility rules of a jurisdiction.

## Intuitive answer

Alice's request can go ahead and Bob's cannot. For Bob there are two rules: one says that he may, because he meets the
conditions, and the other says that he must wait, because there is a hold. These two clash, and the prohibition wins.
The report does not hide that: it names both rules. For Alice we know that there is no hold.

## Historical background

ODRL began as a language for expressing rights and duties over digital assets.
W3C's 2018 Recommendation describes an information model usable for policies
in a range of settings. This fictional office uses its permission and
prohibition terms to make an administrative conflict explicit.
[ODRL 1.1 submission](https://www.w3.org/TR/odrl/) · [W3C, ODRL 2.2](https://www.w3.org/TR/odrl-model/)

## What we tell eyemind

With `--odrl` eyemind evaluates the policies and makes a report. The page reads that report like any other data, and puts people and rules on one line.

```markdown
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
```

## What eyemind concludes

```text
### issued(?person, ?rule)

- issued([Alice], [may issue])

### refused(?person, ?rule)

- refused([Bob], [must wait])

### conflict(?person, ?may, ?wait)

- conflict([Bob], [may issue], [must wait])
```

Alice gets a card under the rule `mayIssue`. Bob does not, because of `mustWait`, and for Bob these two rules clash.

## What the proof establishes

The verdict is **checked**. The proof has the rules of the ODRL profile too, so the checker repeats the evaluation and not only what this page does with it.

## Try it

```sh
node bin/eyemind.js --odrl examples/handicap-card-md.md examples/data/handicap-card-md.ttl
node bin/eyemind.js --prove-and-check --to md --odrl examples/handicap-card-md.md examples/data/handicap-card-md.ttl
```

Remove the expectations and ask `decision(?request, ?decision)`. You see the two decisions as the report gives them.
