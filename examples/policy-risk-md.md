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
