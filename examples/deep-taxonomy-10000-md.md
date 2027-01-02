<!-- A ladder of ten thousand categories that all work in the same way. Shows how one result that holds everywhere, a staircase of a hundred
     steps, is used again and again. -->

# Must you take all ten thousand steps?

Every level works the same. So climb a hundred steps once, and call that **a staircase**. Then a hundred staircases are enough.

## Facts

- start(ind)
- top(10000)
- staircase(100)

## Rules

From any level you can rise so many levels. One step is always possible, and after some steps there is one more.

### rise(0) if

- staircase(?size)

### rise(?next) if

- rise(?n)
- staircase(?size)
- ?next = ?n + 1
- ?next <= ?size

Now go up staircase by staircase.

### floor_at(0, ?thing, 0) if

- start(?thing)

### floor_at(?next, ?thing, ?higher) if

- floor_at(?n, ?thing, ?level)
- staircase(?size)
- rise(?size)
- top(?top)
- ?next = ?n + 1
- ?next <= 1000
- ?higher = ?level + ?size
- ?higher <= ?top

From a floor you reach every level of the next staircase.

### at_level(?thing, ?level) if

- asked(?level)
- floor_at(?n, ?thing, ?floor)
- rise(?steps)
- ?level = ?floor + ?steps

### asked(?top) if

- top(?top)

### asked(1234) if

- top(?top)

### at_top(?thing) if

- top(?top)
- at_level(?thing, ?top)

## Questions

- at_top(?thing)
- at_level(?thing, ?level)

## Checks

The staircases together are as high as the ladder.

### at_top(?thing) only if

- start(?thing)
- top(?top)
- staircase(?size)
- count(floor_at(?n, ?thing, ?level)) * ?size = ?top + ?size

## Expectations

- [x] at_top(ind)
- [x] at_level(ind, 1234)
- [x] at_level(ind, 10000)
- [ ] floor_at(1, ind, 50)
- [ ] at_level(ind, 5)
