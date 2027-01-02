# Summarizing player scores in Logic Markdown

*Count three players, add their scores to 24, and find the lowest and the highest.*

[aggregation-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/aggregation-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/aggregation-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/aggregation-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/aggregation-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=aggregation-md)

## The question

Milo, Luna and Rex are players, and every player is a team member. Milo
scored 7, Luna 7 and Rex 10, and Luna's score is stated twice. How many
players and team members are there, and what are the sum, the minimum and
the maximum of the scores?

## Intuitive answer

Three players, three team members, a sum of 24, a minimum of 7 and a maximum of 10. Luna's score is written down
twice, but saying something twice does not make it true twice. So it counts once. That Milo also has 7 is another
fact, and it counts too.

## Historical background

Edgar F. Codd first described the relational model in 1969. In it, the
tuples of a relation form a mathematical set: unordered and unique. SQL
tables depart from this, since a table may contain duplicate rows. Counts,
sums, minima and maxima are aggregate functions that turn many values into
one. Here the repeated score fact is one fact, as in Codd's sets, while
equal scores of different players remain different solutions.
[Relational model, Wikipedia](https://en.wikipedia.org/wiki/Relational_model) · [Aggregate function, Wikipedia](https://en.wikipedia.org/wiki/Aggregate_function)

## What we tell eyemind

Every total names what it adds and where to look. The facts are a set, so the line that stands there twice counts once.

```markdown
<!-- Three players have scores of 7, 7 and 10, and one score is stated twice. Shows count, sum, min
     and max: a repeated fact is one fact, while equal scores of two players count apart. -->

# What did the team score?

Milo, Luna and Rex played a game. Someone wrote down Luna's score twice.

## Facts

- player(Milo)
- player(Luna)
- player(Rex)

- score(Milo, 7)
- score(Luna, 7)
- score(Rex, 10)
- score(Luna, 7)

## Rules

### member(?who) if

- player(?who)

### summary(?players, ?members, ?total, ?lowest, ?highest) if

- ?players = count(player(?who))
- ?members = count(member(?who))
- ?total = sum(?points for score(?who, ?points))
- ?lowest = min(?points for score(?who, ?points))
- ?highest = max(?points for score(?who, ?points))

## Questions

- summary(?players, ?members, ?total, ?lowest, ?highest)

## Checks

Nobody scores less than the lowest or more than the highest, so the total lies between both.

### summary(?players, ?members, ?total, ?lowest, ?highest) only if

- ?total >= ?players * ?lowest
- ?total <= ?players * ?highest
- ?members = ?players
- score(?first, ?lowest)
- score(?best, ?highest)

## Expectations

- [x] summary(3, 3, 24, 7, 10)
```

## What eyemind concludes

```text
### summary(?players, ?members, ?total, ?lowest, ?highest)

- summary(3, 3, 24, 7, 10)
```

Three players have 24 points together. Milo's 7 and Luna's 7 both count, because they are scores of different players.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of scores is complete and adds them again.

## Try it

```sh
node bin/eyemind.js examples/aggregation-md.md
node bin/eyemind.js --prove-and-check --to md examples/aggregation-md.md
```

Change the last score of Luna to 8. Now Luna has two different scores, both count, and the total becomes 32.
