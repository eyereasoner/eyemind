# GPS: goal-driven routes in Logic Markdown

*Two roads from Gent to Oostende, with time, cost and certainty on the way.*

[gps-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/gps-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/gps-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/gps-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/gps-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=gps-md)

## The question

You are in Gent and want to get to Oostende. There are a few one-way drives
between Belgian cities, and each has a **duration** (in seconds), a
**cost**, a **belief** (how likely it is to work out) and a **comfort**
score. The cost, belief and comfort numbers are illustrative.

**Which sequences of drives reach Oostende without breaking any limit?**

GPS here stands for *Goal-driven Parallel Sequences*, a planning method by
Jos De Roo, not satellite navigation.

## Intuitive answer

Two: by way of Brugge, or first to Kortrijk and then by way of Brugge. Carry a small account with you on the road.
Each drive adds time and money and takes a little off the certainty and the comfort. As soon as one of the four
crosses its limit, turn back. What arrives in Oostende has passed them all.

## Historical background

Newell, Shaw and Simon's 1959 General Problem Solver looked for operations
that could close the gap between a current state and a goal. Jos De Roo's
Goal-driven Parallel Sequences likewise plans through state changes. In the
road example each action also contributes to the duration, cost, belief and
comfort of the route.
[Newell, Shaw and Simon, Report on a General Problem-Solving Program](https://people.csail.mit.edu/brooks/idocs/GPS1959.pdf)

## What we tell eyemind

The rule `route` adds one drive. Times and costs add up. Beliefs and comforts multiply, as both drives have to go well.

```markdown
<!-- Drives between Belgian cities, each with a time, a cost, a belief and a comfort. Shows a search for routes that adds and multiplies on
     the way, and stops when a limit is crossed. The costs, beliefs and comforts are illustrative. -->

# Which routes reach Oostende within the limits?

Every drive costs some time and money. It also takes away a little **certainty**.

## Facts

From, to, seconds, cost, belief and comfort.

- drive(Gent, Brugge, 1500, 0.006, 0.96, 0.99)
- drive(Gent, Kortrijk, 1600, 0.007, 0.96, 0.99)
- drive(Kortrijk, Brugge, 1600, 0.007, 0.96, 0.99)
- drive(Brugge, Oostende, 900, 0.004, 0.98, 1)

- start(Gent)
- goal(Oostende)

At most this time and cost, and at least this belief and comfort.

- limits(5000, 5, 0.2, 0.4)

## Rules

### route(0, ?city, (?city), 0, 0, 1, 1) if

- start(?city)

### route(?next, ?to, (...?cities, ?to), ?time, ?money, ?belief, ?comfort) if

- route(?n, ?from, ?cities, ?seconds, ?cost, ?sure, ?nice)
- drive(?from, ?to, ?s, ?c, ?b, ?f)
- limits(?longest, ?dearest, ?least, ?rough)
- ?next = ?n + 1
- ?next <= 10
- ?time = ?seconds + ?s
- ?time <= ?longest
- ?money = ?cost + ?c
- ?money <= ?dearest
- ?belief = ?sure * ?b
- ?belief >= ?least
- ?comfort = ?nice * ?f
- ?comfort >= ?rough

### arrives(?cities, ?time, ?money, ?belief, ?comfort) if

- route(?n, ?city, ?cities, ?time, ?money, ?belief, ?comfort)
- goal(?city)

## Questions

- arrives(?cities, ?time, ?money, ?belief, ?comfort)

## Checks

A route starts in Gent and ends in Oostende, and no drive makes you more certain.

### arrives((?first, ...?cities), ?time, ?money, ?belief, ?comfort) only if

- start(?first)
- Oostende in ?cities
- ?belief < 1
- ?comfort < 1
- ?time <= 5000

## Expectations

- [x] arrives((Gent, Brugge, Oostende), 2400, 0.01, 0.9408, 0.99)
- [x] arrives((Gent, Kortrijk, Brugge, Oostende), 4100, 0.018, 0.903168, 0.9801)
```

## What eyemind concludes

```text
### arrives(?cities, ?time, ?money, ?belief, ?comfort)

- arrives((Gent, Brugge, Oostende), 2400, 0.01, 0.9408, 0.99)
- arrives((Gent, Kortrijk, Brugge, Oostende), 4100, 0.018, 0.903168, 0.9801)
```

The road by way of Brugge takes 2,400 seconds. With Kortrijk first it takes 4,100, and it is a little less certain. Both stay within the limits.

## What the proof establishes

The verdict is **checked**. The checker adds and multiplies again, exactly, and confirms that there is no third route.

## Try it

```sh
node bin/eyemind.js examples/gps-md.md
node bin/eyemind.js --prove-and-check --to md examples/gps-md.md
```

Change the time in `limits` to 4000 and remove the expectations. Only the road by way of Brugge is left.
