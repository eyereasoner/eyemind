<!-- A farmer ferries a wolf, a goat and a cabbage across a river, one at a time. Left alone, the
     wolf eats the goat and the goat eats the cabbage. Shows a search with lists, `not in` to avoid
     coming back to the same moment, and `min` for the shortest plan. -->

# How do they all cross the river?

The boat holds the farmer and **one** passenger. Never leave the wolf with the goat, or the goat with the cabbage.

## Facts

The boat goes to the other bank, from west to east or back.

- other(west, east)
- other(east, west)

- bank(west)
- bank(east)

With eight crossings there is nothing left to find: that is more than enough.

- most(8)

## Rules

A moment says where the farmer, the wolf, the goat and the cabbage are. It is safe when the goat is with the farmer.

### safe((?farmer, ?wolf, ?farmer, ?cabbage)) if

- bank(?farmer)
- bank(?wolf)
- bank(?cabbage)

It is also safe when the wolf and the cabbage are both with the farmer.

### safe((?farmer, ?farmer, ?goat, ?farmer)) if

- bank(?farmer)
- bank(?goat)

The farmer crosses alone, or with one of the three.

### cross((?a, ?w, ?g, ?c), (?b, ?w, ?g, ?c), nothing) if

- other(?a, ?b)
- bank(?w)
- bank(?g)
- bank(?c)

### cross((?a, ?a, ?g, ?c), (?b, ?b, ?g, ?c), wolf) if

- other(?a, ?b)
- bank(?g)
- bank(?c)

### cross((?a, ?w, ?a, ?c), (?b, ?w, ?b, ?c), goat) if

- other(?a, ?b)
- bank(?w)
- bank(?c)

### cross((?a, ?w, ?g, ?a), (?b, ?w, ?g, ?b), cabbage) if

- other(?a, ?b)
- bank(?w)
- bank(?g)

### plan(0, (west, west, west, west), ((west, west, west, west)), ()) if

- most(?most)

### plan(?next, ?to, (...?seen, ?to), (...?taken, ?passenger)) if

- plan(?n, ?from, ?seen, ?taken)
- cross(?from, ?to, ?passenger)
- safe(?to)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?to not in ?seen

### solution(?crossings, ?passengers) if

- plan(?crossings, (east, east, east, east), ?seen, ?passengers)
- ?crossings = min(?n for plan(?n, (east, east, east, east), ?any, ?others))

## Questions

- solution(?crossings, ?passengers)

## Checks

The boat ends on the other side, and everybody was in it.

### solution(?crossings, ?passengers) only if

- most(?most)
- mod(?crossings, 2) = 1
- length(?passengers) = ?crossings
- wolf in ?passengers
- cabbage in ?passengers
- goat in ?passengers

## Expectations

- [x] solution(7, (goat, nothing, wolf, goat, cabbage, nothing, goat))
- [x] solution(7, (goat, nothing, cabbage, goat, wolf, nothing, goat))
