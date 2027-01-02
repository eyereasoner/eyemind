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
