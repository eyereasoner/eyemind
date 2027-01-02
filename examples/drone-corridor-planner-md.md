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
