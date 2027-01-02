# Policy risk in Logic Markdown

*Give risky clauses of a contract points, put them in order, and say what would repair them.*

[policy-risk-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/policy-risk-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/policy-risk-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/policy-risk-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/policy-risk-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=policy-risk-md)

## The question

Terms of service are full of clauses: "we may remove your account", "we may
change these terms", "we may share your data". Some come with safeguards,
such as advance notice or asking for consent; some don't. Our policy has six
clauses, c1 to c6.

This is a small illustrative model: the base scores, weights and thresholds
are chosen for the example, not a legal assessment.

**Which clauses are risky, in what order should we look at them, and what
would fix each one?**

## Intuitive answer

Four of the six clauses are risky, and c1 comes first: your account can be removed without any notice. Give each
clause points for how bad it could be, and take points off for each safeguard. Then sort. What is missing in a clause
also tells you how to repair it.

## Historical background

Terms of Service; Didn't Read was founded in June 2012 by Hugo Roy,
Michiel de Jong and Jan-Christoph Borchardt to analyze and grade the terms
of service and privacy policies of major Internet sites. It labels each
aspect of a policy as positive, negative, blocker or neutral and grades
services from A to E. This example likewise flags clauses and scores them,
with its own illustrative weights.
[Terms of Service; Didn't Read](https://en.wikipedia.org/wiki/Terms_of_Service;_Didn%27t_Read)

## What we tell eyemind

Every kind of problem has one rule, with its points and its repair. The rank is one more than the number of clauses with a higher score.

```markdown
<!-- Six clauses of a fictional contract are reviewed. Shows findings with a score, `not` for a safeguard that is missing,
     `min` for an upper limit, and a rank by counting. The scores are illustrative and no legal advice. -->

# Which clause should we look at first?

A clause may be risky by itself. A **safeguard** can take the risk away.

## Facts

- allows(c1, "remove your account")
- allows(c2, "change the terms")
- allows(c3, "share your data")
- allows(c5, "share your data")
- allows(c6, "change the terms")
- forbids(c4, "export your data")

- notice(c2, 3)
- notice(c6, 14)
- safeguard(c5, consent)

How much each interest weighs, and how many days of notice we want.

- weight(account, 20)
- weight(notice, 15)
- weight(consent, 12)
- weight(export, 10)

- wanted(14)

## Rules

### announced(?clause) if

- notice(?clause, ?days)

### points(?clause, ?points, "no notice at all", "give notice") if

- allows(?clause, "remove your account")
- not announced(?clause)
- weight(account, ?weight)
- ?points = 90 + ?weight

### points(?clause, ?points, "the notice is too short", "give 14 days") if

- allows(?clause, "change the terms")
- notice(?clause, ?days)
- wanted(?wanted)
- ?days < ?wanted
- weight(notice, ?weight)
- ?points = 70 + ?weight

### points(?clause, ?points, "nobody asks for consent", "ask for consent") if

- allows(?clause, "share your data")
- not safeguard(?clause, consent)
- weight(consent, ?weight)
- ?points = 85 + ?weight

### points(?clause, ?points, "you cannot take your data along", "allow export") if

- forbids(?clause, "export your data")
- weight(export, ?weight)
- ?points = 60 + ?weight

A score is never more than 100.

### score(?clause, ?score) if

- points(?clause, ?points, ?problem, ?repair)
- ?score = min(?points, 100)

### higher(?clause, ?other) if

- score(?clause, ?score)
- score(?other, ?more)
- ?more > ?score

### level(?clause, high) if

- score(?clause, ?score)
- ?score >= 80

### level(?clause, moderate) if

- score(?clause, ?score)
- ?score >= 50
- ?score < 80

### report(?rank, ?clause, ?score, ?level, ?problem, ?repair) if

- score(?clause, ?score)
- level(?clause, ?level)
- points(?clause, ?points, ?problem, ?repair)
- ?rank = 1 + count(higher(?clause, ?other))

## Questions

- report(?rank, ?clause, ?score, ?level, ?problem, ?repair)

## Checks

Nobody with a lower rank has more points.

### report(?rank, ?clause, ?score, ?level, ?problem, ?repair) only if

- ?score <= 100
- ?rank <= count(score(?any, ?points))
- count(higher(?other, ?clause)) = count(score(?any, ?points)) - ?rank
- count(report(?rank, ?any, ?s, ?l, ?p, ?r)) = 1

## Expectations

- [x] report(1, c1, 100, high, "no notice at all", "give notice")
- [x] report(2, c3, 97, high, "nobody asks for consent", "ask for consent")
- [x] report(3, c2, 85, high, "the notice is too short", "give 14 days")
- [x] report(4, c4, 70, moderate, "you cannot take your data along", "allow export")
- [ ] report(5, c5, 97, high, "nobody asks for consent", "ask for consent")
```

## What eyemind concludes

```text
### report(?rank, ?clause, ?score, ?level, ?problem, ?repair)

- report(1, c1, 100, high, no notice at all, give notice)
- report(2, c3, 97, high, nobody asks for consent, ask for consent)
- report(3, c2, 85, high, the notice is too short, give 14 days)
- report(4, c4, 70, moderate, you cannot take your data along, allow export)
```

Clause c1 comes first, and c4 last. Clauses c5 and c6 are not in the report: one asks for consent and the other gives two weeks.

## What the proof establishes

The verdict is **checked**. The checker confirms what is missing in the risky clauses, and that the ranks follow the scores. The points themselves are a choice of this page.

## Try it

```sh
node bin/eyemind.js examples/policy-risk-md.md
node bin/eyemind.js --prove-and-check --to md examples/policy-risk-md.md
```

Add `- safeguard(c3, consent)` and remove the expectations. Three clauses are left, and c2 moves up to the second place.
