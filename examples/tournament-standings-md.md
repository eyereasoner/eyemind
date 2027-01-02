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
