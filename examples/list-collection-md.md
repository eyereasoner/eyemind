<!-- A warehouse makes a pick list for each order from its lines. Shows `list` for all that matches,
     with a list inside it for each item. An order without lines gets an empty list. -->

# What do we take from the shelves?

Each order has lines. The picker wants **one list for each order**.

## Facts

- order(alpha)
- order(beta)
- order(empty)

Order, number of the line, product and quantity. One line stands there twice.

- line(alpha, 1, bolts, 4)
- line(alpha, 2, nuts, 4)
- line(alpha, 3, bolts, 4)
- line(alpha, 3, bolts, 4)
- line(beta, 1, washers, 12)

- bulk(10)

## Rules

### pick(?order, ?list) if

- order(?order)
- ?list = list((?product, ?quantity) for line(?order, ?line, ?product, ?quantity))

### large(?order, ?line, ?product, ?quantity) if

- line(?order, ?line, ?product, ?quantity)
- bulk(?limit)
- ?quantity >= ?limit

### pallets(?order, ?list) if

- order(?order)
- ?list = list((?product, ?quantity) for large(?order, ?line, ?product, ?quantity))

## Questions

- pick(?order, ?list)
- pallets(?order, ?list)

## Checks

A list has as many items as the order has lines.

### pick(?order, ?list) only if

- order(?order)
- length(?list) = count(line(?order, ?line, ?product, ?quantity))

### pallets(?order, ?list) only if

- order(?order)
- length(?list) <= count(line(?order, ?line, ?product, ?quantity))

## Expectations

- [x] pick(alpha, ((bolts, 4), (bolts, 4), (nuts, 4)))
- [x] pick(empty, ())
- [x] pallets(alpha, ())
- [x] pallets(beta, ((washers, 12)))
