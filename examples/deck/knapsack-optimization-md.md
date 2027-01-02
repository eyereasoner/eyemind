# Knapsack optimization in Logic Markdown

*Choose from eight items the pack that is worth most and weighs at most 15.*

[knapsack-optimization-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/knapsack-optimization-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/knapsack-optimization-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/knapsack-optimization-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/knapsack-optimization-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=knapsack-optimization-md)

## The question

Eight items could go into an expedition pack. Each has a weight and a value,
and the pack may weigh at most **15**. Each item is taken once or left
behind.

| Item | Weight | Value |
| --- | --- | --- |
| atlas | 2 | 6 |
| battery | 4 | 10 |
| camera | 3 | 8 |
| drone | 6 | 13 |
| emergency radio | 5 | 11 |
| field laptop | 7 | 16 |
| medkit | 4 | 9 |
| sensor | 2 | 7 |

**Which pack is worth the most?**

The weights and values are illustrative scores, not real measurements.

## Intuitive answer

The atlas, battery, camera, medkit and sensor. They weigh exactly 15 and are worth 40. Each item goes in or stays out,
so eight items make 256 packs. Throw out those that are too heavy, and 113 are left. The best of these is the best
there is. The laptop looks tempting, but the battery and the camera weigh as much as it does and are worth more.

## Historical background

Work on packing a knapsack goes back to 1897. In 1957 George Dantzig
considered problems where the quantities must be discrete, a distinction
that matters here because an item has to be taken whole. The example
compares combinations of such choices.
[Dantzig, Discrete-Variable Extremum Problems](https://doi.org/10.1287/opre.5.2.266)

## What we tell eyemind

The rule `pack` decides about one item after the other. A pack that gets too heavy is not made at all. In the end, `beaten` leaves only the best.

```markdown
<!-- Eight items, each with a weight and a value. Shows a search that decides item by item, throws away what is too heavy, and
     keeps the pack that nothing beats. -->

# What goes into the pack?

The pack may weigh at most 15. Everything together weighs 33, so **something must stay behind**.

## Facts

Number, item, weight and value.

- item(1, atlas, 2, 6)
- item(2, battery, 4, 10)
- item(3, camera, 3, 8)
- item(4, drone, 6, 13)
- item(5, "emergency radio", 5, 11)
- item(6, "field laptop", 7, 16)
- item(7, medkit, 4, 9)
- item(8, sensor, 2, 7)

- capacity(15)

## Rules

Take the items in turn. Each one stays behind or goes in.

### pack(0, (), 0, 0) if

- capacity(?most)

### pack(?next, ?items, ?weight, ?value) if

- pack(?n, ?items, ?weight, ?value)
- ?next = ?n + 1
- ?next <= 8

### pack(?next, (...?items, ?item), ?heavy, ?worth) if

- pack(?n, ?items, ?weight, ?value)
- item(?number, ?item, ?own, ?good)
- ?next = ?n + 1
- ?next <= 8
- ?number = ?next
- capacity(?most)
- ?heavy = ?weight + ?own
- ?heavy <= ?most
- ?worth = ?value + ?good

### feasible(?items, ?weight, ?value) if

- pack(8, ?items, ?weight, ?value)

### beaten(?value) if

- feasible(?items, ?weight, ?value)
- feasible(?others, ?heavy, ?more)
- ?more > ?value

### best(?items, ?weight, ?value) if

- feasible(?items, ?weight, ?value)
- not beaten(?value)

### feasible_packs(?number) if

- ?number = count(feasible(?items, ?weight, ?value))

For the check: something that could still go into the best pack.

### room(?item) if

- best(?items, ?weight, ?value)
- item(?n, ?item, ?own, ?good)
- ?item not in ?items
- capacity(?most)
- ?weight + ?own <= ?most

## Questions

- best(?items, ?weight, ?value)
- feasible_packs(?number)

## Checks

Nothing more fits, and no pack is worth more.

### best(?items, ?weight, ?value) only if

- count(room(?item)) = 0
- count(beaten(?value)) = 0
- capacity(?most)
- ?weight <= ?most

## Expectations

- [x] best((atlas, battery, camera, medkit, sensor), 15, 40)
- [x] feasible_packs(113)
- [ ] feasible((drone, "emergency radio", "field laptop"), 18, 40)
```

## What eyemind concludes

```text
### best(?items, ?weight, ?value)

- best((atlas, battery, camera, medkit, sensor), 15, 40)

### feasible\_packs(?number)

- feasible\_packs(113)
```

The best pack weighs 15 and is worth 40. The laptop has the highest value of all, and still it stays behind.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of 113 packs is complete, and that none of them is worth more than 40.

## Try it

```sh
node bin/eyemind.js examples/knapsack-optimization-md.md
node bin/eyemind.js --prove-and-check --to md examples/knapsack-optimization-md.md
```

Change `capacity(15)` to `capacity(16)` and remove the expectations. The emergency radio takes the place of the medkit, and the pack is worth 42.
