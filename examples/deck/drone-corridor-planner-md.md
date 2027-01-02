# Planning a drone corridor route in Logic Markdown

*Plan a drone journey to the coast within seven actions, a budget and a chance of success.*

[drone-corridor-planner-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/drone-corridor-planner-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/drone-corridor-planner-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/drone-corridor-planner-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/drone-corridor-planner-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=drone-corridor-planner-md)

## The question

A drone with a full battery and no permit must get from Gent to Oostende.
It can fly, take a train, charge, and buy permits, and the corridor from
Brugge needs a full battery and a permit. Each action has a duration, a
cost, a belief that it succeeds and a comfort score, all illustrative. With
at most seven actions, which plans have a belief above 0.94 and a cost
below 0.03?

## Intuitive answer

There are 17. Each plan carries an account along. With every step the time and the cost go up, and the chance that it
all succeeds goes down a little. The simplest plan flies to Brugge and then follows the public coastline. All plans
that stay within the two limits are on the list. Choosing among them is left to you.

## Historical background

Richard Fikes and Nils Nilsson developed STRIPS at SRI International in
1971. A STRIPS problem gives an initial state, a goal, and operators with
the conditions that must hold before they run and the conditions they make
true or false; a plan is a sequence of actions that leads from the initial
state to a goal state. The drone's flights, train link, charging stops and
permit purchases are such operators over a state of city, battery and
permit, and the fuel list bounds the length of a plan.
[Stanford Research Institute Problem Solver](https://en.wikipedia.org/wiki/Stanford_Research_Institute_Problem_Solver)

## What we tell eyemind

A moment is a list with the city, the battery and the permit. The rule `plan` adds one action, as long as the chance and the cost stay within the limits.

```markdown
<!-- A drone must get from Gent to Oostende. Each action needs a battery level or a permit, takes time and money, and can fail.
     Shows a search with a counter, products of chances, and limits that cut a plan short. All
     numbers are illustrative. -->

# Which plans bring the drone to the coast?

A plan must succeed with a chance **above 0.94** and cost **less than 0.03**.

## Facts

- start(Gent, full, none)
- limits(7, 0.94, 0.03)

From, with which battery, to, and the battery after it. Then the action, seconds, cost, chance and comfort.

- move(Gent, full, Brugge, mid, "fly Gent Brugge", 1500, 0.006, 0.99, 0.99)
- move(Gent, full, Brugge, full, "train Gent Brugge", 1700, 0.012, 0.999, 0.995)
- move(Gent, full, Kortrijk, mid, "fly Gent Kortrijk", 1600, 0.007, 0.99, 0.99)
- move(Kortrijk, mid, Brugge, low, "fly Kortrijk Brugge", 1600, 0.007, 0.99, 0.99)
- move(Brugge, mid, Kortrijk, low, "fly Brugge Kortrijk", 1600, 0.007, 0.985, 0.98)
- move(Brugge, low, Brugge, full, "quick charge", 600, 0.004, 0.999, 0.97)
- move(Brugge, mid, Brugge, full, "top up", 400, 0.003, 0.999, 0.98)
- move(Kortrijk, mid, Kortrijk, full, "emergency charge", 500, 0.003, 0.999, 0.95)
- move(Brugge, mid, Oostende, low, "public coastline", 1300, 0.006, 0.97, 0.96)
- move(Brugge, full, Oostende, mid, "public coastline", 1200, 0.006, 0.975, 0.96)

These two need a permit as well.

- corridor(Brugge, full, Oostende, mid, "cross corridor", 900, 0.004, 0.98, 1)
- corridor(Kortrijk, full, Oostende, mid, "direct corridor", 1100, 0.009, 0.955, 0.92)

- permit(Kortrijk, "get zone permit", 300, 0.001, 0.999, 1)
- permit(Brugge, "buy permit", 450, 0.002, 0.98, 1)

## Rules

All actions in one form: from a city, battery and permit to another.

### act((?from, ?a, none), (?to, ?b, none), ?what, ?seconds, ?cost, ?chance, ?comfort) if

- move(?from, ?a, ?to, ?b, ?what, ?seconds, ?cost, ?chance, ?comfort)

### act((?from, ?a, yes), (?to, ?b, yes), ?what, ?seconds, ?cost, ?chance, ?comfort) if

- move(?from, ?a, ?to, ?b, ?what, ?seconds, ?cost, ?chance, ?comfort)

### act((?from, ?a, yes), (?to, ?b, yes), ?what, ?seconds, ?cost, ?chance, ?comfort) if

- corridor(?from, ?a, ?to, ?b, ?what, ?seconds, ?cost, ?chance, ?comfort)

### act((?city, ?battery, none), (?city, ?battery, yes), ?what, ?seconds, ?cost, ?chance, ?comfort) if

- permit(?city, ?what, ?seconds, ?cost, ?chance, ?comfort)
- move(?x, ?y, ?city, ?battery, ?z, ?s, ?c, ?p, ?q)

Times and costs add up. Chances multiply, and so does comfort. A plan that passes a limit never comes back.

### plan(0, (?city, ?battery, ?permit), (), 0, 0, 1, 1) if

- start(?city, ?battery, ?permit)

### plan(?next, ?there, (...?actions, ?what), ?time, ?money, ?success, ?ease) if

- plan(?n, ?here, ?actions, ?seconds, ?cost, ?chance, ?comfort)
- act(?here, ?there, ?what, ?s, ?c, ?p, ?q)
- limits(?most, ?least, ?budget)
- ?next = ?n + 1
- ?next <= ?most
- ?time = ?seconds + ?s
- ?money = ?cost + ?c
- ?success = ?chance * ?p
- ?success > ?least
- ?money < ?budget
- ?ease = ?comfort * ?q

### arrives(?actions, ?time, ?money, ?success) if

- plan(?n, (Oostende, ?battery, ?permit), ?actions, ?time, ?money, ?success, ?ease)

For the check: a plan through a corridor without a permit.

### illegal(?actions) if

- arrives(?actions, ?time, ?money, ?success)
- corridor(?from, ?a, ?to, ?b, ?what, ?s, ?c, ?p, ?q)
- ?what in ?actions
- "buy permit" not in ?actions
- "get zone permit" not in ?actions

### plans(?number) if

- ?number = count(arrives(?actions, ?time, ?money, ?success))

## Questions

- arrives(?actions, ?time, ?money, ?success)
- plans(?number)

## Checks

A corridor needs a permit, and a permit costs an action.

### arrives(?actions, ?time, ?money, ?success) only if

- ?success > 0.94
- ?money < 0.03
- count(illegal(?actions)) = 0

## Expectations

- [x] plans(17)
- [x] arrives(("fly Gent Brugge", "public coastline"), 2800, 0.012, 0.9603)
```

## What eyemind concludes

```text
### arrives(?actions, ?time, ?money, ?success)

- arrives((fly Gent Brugge, buy permit, public coastline), 3250, 0.014, 0.941094)
- arrives((fly Gent Brugge, buy permit, top up, cross corridor), 3250, 0.015, 0.949845204)
- arrives((fly Gent Brugge, buy permit, top up, public coastline), 3550, 0.017, 0.944999055)
- arrives((fly Gent Brugge, public coastline), 2800, 0.012, 0.9603)
- arrives((fly Gent Brugge, top up, buy permit, cross corridor), 3250, 0.015, 0.949845204)
- arrives((fly Gent Brugge, top up, buy permit, public coastline), 3550, 0.017, 0.944999055)
- arrives((fly Gent Brugge, top up, public coastline), 3100, 0.015, 0.96428475)
- arrives((fly Gent Kortrijk, emergency charge, get zone permit, direct corridor), 3500, 0.02, 0.94356004545)
- arrives((fly Gent Kortrijk, fly Kortrijk Brugge, buy permit, quick charge, cross corridor), 5150, 0.024, 0.94034675196)
- arrives((fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, buy permit, cross corridor), 5150, 0.024, 0.94034675196)
- arrives((fly Gent Kortrijk, fly Kortrijk Brugge, quick charge, public coastline), 5000, 0.024, 0.9546419025)
- arrives((fly Gent Kortrijk, get zone permit, emergency charge, direct corridor), 3500, 0.02, 0.94356004545)
- arrives((fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, cross corridor), 5000, 0.023, 0.958577964498)
- arrives((fly Gent Kortrijk, get zone permit, fly Kortrijk Brugge, quick charge, public coastline), 5300, 0.025, 0.9536872605975)
- arrives((train Gent Brugge, buy permit, cross corridor), 3050, 0.018, 0.9594396)
- arrives((train Gent Brugge, buy permit, public coastline), 3350, 0.02, 0.9545445)
- arrives((train Gent Brugge, public coastline), 2900, 0.018, 0.974025)

### plans(?number)

- plans(17)
```

There are 17 plans. The simplest one flies to Brugge and follows the public coastline. The page does not choose for you.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of plans is complete, with at most seven actions. It multiplies the chances exactly, as decimals.

## Try it

```sh
node bin/eyemind.js examples/drone-corridor-planner-md.md
node bin/eyemind.js --prove-and-check --to md examples/drone-corridor-planner-md.md
```

Raise the chance in `limits` to 0.96 and remove the expectations. Three plans are left.
