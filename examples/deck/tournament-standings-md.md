# A round-robin league table in Logic Markdown

*Make the table of a small cup, in which goals decide who wins.*

[tournament-standings-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/tournament-standings-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/tournament-standings-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/tournament-standings-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/tournament-standings-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=tournament-standings-md)

## The question

Four clubs play a small round-robin cup, each meeting each other once. A
win earns three points, a draw one and a loss none, and clubs level on
points are separated by goal difference. What does the table look like
after the six matches, and who leads?

## Intuitive answer

Station Rovers lead, by a hair. They and Harbour FC both have 7 points, so the goals decide, and there the Rovers are
one better. To rank a club, count how many clubs are ahead of it. The leader is the one with nobody ahead.

## Historical background

Three points for a win was proposed for the English Football League by
Jimmy Hill and introduced in England in 1981. It drew little use elsewhere
until the 1994 World Cup finals, and FIFA formally adopted it in 1995. Its
purpose was to reward winning over drawing: a late winning goal is worth
two extra points rather than one. In this cup the rule decides the order:
Harbour FC draw once and win twice, as Station Rovers do, and both reach 7
points, ahead of Mill United's single win.
[Three points for a win](https://en.wikipedia.org/wiki/Three_points_for_a_win)

## What we tell eyemind

Your place is the number of clubs ahead of you, plus one. So nobody has to sort the table.

```markdown
<!-- Four clubs and six matches. Shows totals for each club, a place as one more than the number of clubs ahead, and a tie that the goals
     decide. -->

# Who wins the cup?

Two clubs have 7 points. So it comes down to **the goals**.

## Facts

Home club, away club, and their goals.

- match(Harbour, Mill, 2, 1)
- match(Station, Castle, 1, 0)
- match(Harbour, Station, 1, 1)
- match(Mill, Castle, 3, 0)
- match(Castle, Harbour, 1, 2)
- match(Station, Mill, 2, 0)

## Rules

Look at each match from both sides.

### played(?club, ?other, ?goals, ?against) if

- match(?club, ?other, ?goals, ?against)

### played(?club, ?other, ?goals, ?against) if

- match(?other, ?club, ?against, ?goals)

Three points for a win, and one for a draw.

### points(?club, ?other, 3) if

- played(?club, ?other, ?goals, ?against)
- ?goals > ?against

### points(?club, ?other, 1) if

- played(?club, ?other, ?goals, ?goals)

### points(?club, ?other, 0) if

- played(?club, ?other, ?goals, ?against)
- ?goals < ?against

### record(?club, ?points, ?difference) if

- played(?club, ?any, ?x, ?y)
- ?points = sum(?p for points(?club, ?other, ?p))
- ?difference = sum(?goals - ?against for played(?club, ?other, ?goals, ?against))

More points, or as many points and a better difference.

### ahead(?other, ?club) if

- record(?club, ?points, ?difference)
- record(?other, ?more, ?any)
- ?more > ?points

### ahead(?other, ?club) if

- record(?club, ?points, ?difference)
- record(?other, ?points, ?better)
- ?better > ?difference

### place(?place, ?club, ?points, ?difference) if

- record(?club, ?points, ?difference)
- ?place = 1 + count(ahead(?other, ?club))

### leader(?club) if

- place(1, ?club, ?points, ?difference)

## Questions

- place(?place, ?club, ?points, ?difference)
- leader(?club)

## Checks

Every club played the three others.

### place(?place, ?club, ?points, ?difference) only if

- count(played(?club, ?other, ?goals, ?against)) = 3
- ?points <= 9

A goal for one is a goal against another, so all differences together are 0.

### leader(?club) only if

- sum(?difference for record(?any, ?points, ?difference)) = 0

## Expectations

- [x] leader(Station)
- [x] place(1, Station, 7, 3)
- [x] place(2, Harbour, 7, 2)
- [x] place(3, Mill, 3, 0)
- [x] place(4, Castle, 0, -5)
```

## What eyemind concludes

```text
### place(?place, ?club, ?points, ?difference)

- place(1, Station, 7, 3)
- place(2, Harbour, 7, 2)
- place(3, Mill, 3, 0)
- place(4, Castle, 0, -5)

### leader(?club)

- leader(Station)
```

Station leads with 7 points and a difference of 3. Harbour has 7 points as well, and a difference of 2.

## What the proof establishes

The verdict is **checked**. The checker confirms that all matches of each club are in its totals.

## Try it

```sh
node bin/eyemind.js examples/tournament-standings-md.md
node bin/eyemind.js --prove-and-check --to md examples/tournament-standings-md.md
```

Change the first match to `match(Harbour, Mill, 4, 1)` and remove the expectations. Harbour now has a difference of 4 and leads.
