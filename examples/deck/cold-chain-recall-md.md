# Which temperature evidence drives a quarantine? in Logic Markdown

*Two thermometers disagree, and the better one decides that a batch is put aside.*

[cold-chain-recall-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/cold-chain-recall-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/cold-chain-recall-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/cold-chain-recall-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/cold-chain-recall-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=cold-chain-recall-md)

## The question

A distributor of chilled food receives a temperature reading each time one
of its batches changes hands. At the handover of batch A, two sensors
disagree: a handheld thermometer reports 7.2°C and a calibrated logger
reports 9.4°C. The limit, chosen for illustration, is 8°C. Batch B was
handed over at 7.5°C.

Messages arrive numbered in sequence. The distributor has already processed
everything up to message 42 (its *checkpoint*), so only later messages count.

**Which reading should drive the decision, which batch must be quarantined,
and which destinations need notice?**

## Intuitive answer

The calibrated logger should decide, and it says 9.4°C, so batch A is put aside and both its destinations are told.
Two thermometers that disagree are not averaged: you believe the better one. Batch B stays below 8°C and may go on.
Messages that were handled before are not handled again.

## Historical background

Mobile refrigeration began with ice-cooled reefer ships and refrigerator
cars, and the term *cold chain* was first used in 1908. Frederick McKinley
Jones invented mobile mechanical refrigeration, including a portable
air-cooling unit for trucks carrying perishable food. Keeping chilled food
within its limit at every step is the purpose of the chain, and the readings
at each handover in this example check that.
[Cold chain, Wikipedia](https://en.wikipedia.org/wiki/Cold_chain)

## What we tell eyemind

Old messages go out first. Then a reading loses when a better thermometer measured at the same handover. What is left decides.

```markdown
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
```

## What eyemind concludes

```text
### conflict(?handover, ?batch)

- conflict(first, A)

### chosen(?batch, ?meter, ?degrees)

- chosen(A, logger, 9.4)
- chosen(B, logger, 7.5)

### aside(?batch)

- aside(A)

### tell(?place, ?batch)

- tell(north depot, A)
- tell(station shop, A)

### inspect(?batch, ?task)

- inspect(A, *task 1*)
```

The logger counts, and batch A is too warm. Both its destinations are told, and there is a task to inspect it. Batch B may go on.

## What the proof establishes

The verdict is **checked**. The checker confirms that nothing replaces the logger. The old reading of 12 degrees for batch B is not used, as it was handled before.

## Try it

```sh
node bin/eyemind.js examples/cold-chain-recall-md.md
node bin/eyemind.js --prove-and-check --to md examples/cold-chain-recall-md.md
```

Change `handled(42)` to `handled(40)` and remove the expectations and the first check. The old reading counts again, and batch B is put aside as well.
