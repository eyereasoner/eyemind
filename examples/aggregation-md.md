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
