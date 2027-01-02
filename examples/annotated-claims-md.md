<!-- One report says that a bridge is closed, and another one that it is open. Shows a score from two numbers, a rank by
     counting higher scores, and a decision only when the best score is high enough. -->

# Should we cross the bridge?

Two voices disagree. **They do not weigh the same.**

## Facts

Who says what, and how sure they are, in percent.

- report(authority, closed, 98)
- report(anonymous post, open, 35)

How much we trust them, in percent.

- trust(authority, 95)
- trust(anonymous post, 20)

What to do, and the score that we demand.

- action(closed, avoid the bridge)
- action(open, cross the bridge)
- threshold(8000)

## Rules

### score(?source, ?status, ?score) if

- report(?source, ?status, ?sure)
- trust(?source, ?trust)
- ?score = ?sure * ?trust

Your rank is the number of higher scores, plus one.

### higher(?source, ?other) if

- score(?source, ?status, ?score)
- score(?other, ?claim, ?more)
- ?more > ?score

### rank(?source, ?status, ?score, ?rank) if

- score(?source, ?status, ?score)
- ?rank = count(higher(?source, ?other)) + 1

### decision(?action, ?source, ?score) if

- rank(?source, ?status, ?score, 1)
- threshold(?limit)
- ?score >= ?limit
- action(?status, ?action)

Nobody weighs enough: then go and look.

### decision(look for yourself, nobody, ?score) if

- rank(?source, ?status, ?score, 1)
- threshold(?limit)
- ?score < ?limit

## Questions

- decision(?action, ?source, ?score)
- rank(?source, ?status, ?score, ?rank)

## Checks

The decision rests on the highest score.

### decision(?action, ?source, ?score) only if

- ?score = max(?s for score(?who, ?status, ?s))
- report(?source, ?status, ?sure)
- ?score / ?sure <= 100
- ?sure <= 100
- count(decision(?a, ?b, ?c)) = 1

## Expectations

- [x] decision(avoid the bridge, authority, 9310)
- [x] rank(anonymous post, open, 700, 2)
- [ ] decision(look for yourself, nobody, 9310)
