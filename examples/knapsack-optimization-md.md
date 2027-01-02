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
