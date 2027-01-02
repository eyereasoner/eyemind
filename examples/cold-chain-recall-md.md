<!-- Chilled food must stay below 8 degrees. Shows messages that were handled before, readings with a rank, `not` for the
     best one, and `some` for a task. Limits and readings are made up. -->

# Is the food still good?

At the handover of batch A, one thermometer says 7.2 degrees and a better one says 9.4. **Whom do you believe?**

## Facts

Messages up to this number were handled before.

- handled(42)

- limit(8)

- rank(handheld, 1)
- rank(logger, 2)

Number, handover, batch, thermometer and degrees.

- reading(41, old, B, logger, 12)
- reading(43, first, A, handheld, 7.2)
- reading(44, first, A, logger, 9.4)
- reading(45, second, B, logger, 7.5)

- destination(A, "north depot")
- destination(A, "station shop")
- destination(B, "south depot")

## Rules

### current(?n, ?handover, ?batch, ?meter, ?degrees) if

- reading(?n, ?handover, ?batch, ?meter, ?degrees)
- handled(?last)
- ?n > ?last

### conflict(?handover, ?batch) if

- current(?n, ?handover, ?batch, ?one, ?low)
- current(?m, ?handover, ?batch, ?other, ?high)
- limit(?limit)
- ?low <= ?limit
- ?high > ?limit

### replaced(?n) if

- current(?n, ?handover, ?batch, ?meter, ?degrees)
- current(?m, ?handover, ?batch, ?better, ?others)
- rank(?meter, ?low)
- rank(?better, ?high)
- ?high > ?low

### chosen(?batch, ?meter, ?degrees) if

- current(?n, ?handover, ?batch, ?meter, ?degrees)
- not replaced(?n)

### aside(?batch) if

- chosen(?batch, ?meter, ?degrees)
- limit(?limit)
- ?degrees > ?limit

### tell(?place, ?batch) if

- aside(?batch)
- destination(?batch, ?place)

Somebody has to look at the batch. That is a new task.

### inspect(?batch, ?task) if

- aside(?batch)
- some ?task

## Questions

- conflict(?handover, ?batch)
- chosen(?batch, ?meter, ?degrees)
- aside(?batch)
- tell(?place, ?batch)
- inspect(?batch, ?task)

## Checks

Each batch has one reading that counts, and no better one is there.

### chosen(?batch, ?meter, ?degrees) only if

- current(?n, ?handover, ?batch, ?meter, ?degrees)
- count(chosen(?batch, ?any, ?value)) = 1
- rank(?meter, 2)

### aside(?batch) only if

- chosen(?batch, ?meter, ?degrees)
- ?degrees > 8
- count(inspect(?batch, ?task)) = 1

### tell(?place, ?batch) only if

- destination(?batch, ?place)
- aside(?batch)

## Expectations

- [x] conflict(first, A)
- [ ] conflict(second, B)
- [x] chosen(A, logger, 9.4)
- [x] chosen(B, logger, 7.5)
- [x] tell("north depot", A)
- [x] tell("station shop", A)
- [ ] aside(B)
