<!-- A battery, solar panels and the grid, hour by hour. Shows a search over all schedules that stay within the limits, and the cheapest one
     as the one that nothing beats. -->

# When do you charge the battery?

Power costs 2 cents in the first hour and 8 in the second. So **fill up early**. But the battery is small, and it must end as full as it began.

## Facts

Hour, what the building needs, what the sun gives, and the price for one kWh from the grid.

- hour(1, 2, 0, 2)
- hour(2, 4, 1, 8)
- hour(3, 1, 3, 2)
- hour(4, 3, 0, 7)

What the battery can do in an hour: a plus charges it, and a minus uses it.

- power(-2)
- power(-1)
- power(0)
- power(1)
- power(2)

The battery holds 4, keeps 1 in reserve, and starts and ends with 2. The grid gives at most 3.

- battery(1, 4, 2)
- grid(3)

## Rules

### schedule(0, (), ?charge, 0) if

- battery(?reserve, ?full, ?charge)

### schedule(?next, (...?plan, ?power), ?charge, ?total) if

- schedule(?n, ?plan, ?before, ?cost)
- hour(?hour, ?load, ?sun, ?price)
- power(?power)
- battery(?reserve, ?full, ?begin)
- grid(?most)
- ?next = ?n + 1
- ?next <= 4
- ?hour = ?next
- ?charge = ?before + ?power
- ?charge >= ?reserve
- ?charge <= ?full
- ?grid = ?load - ?sun + ?power
- ?grid >= 0
- ?grid <= ?most
- ?total = ?cost + ?grid * ?price

### allowed(?plan, ?cost) if

- schedule(4, ?plan, ?charge, ?cost)
- battery(?reserve, ?full, ?begin)
- ?charge >= ?begin

### beaten(?cost) if

- allowed(?plan, ?cost)
- allowed(?other, ?less)
- ?less < ?cost

### best(?plan, ?cost) if

- allowed(?plan, ?cost)
- not beaten(?cost)

## Questions

- best(?plan, ?cost)

## Checks

Calculate the bill again, hour by hour.

### best((?a, ?b, ?c, ?d), ?cost) only if

- ?cost = 2 * (2 + ?a) + 8 * (3 + ?b) + 2 * (?c - 2) + 7 * (3 + ?d)
- ?a + ?b + ?c + ?d >= 0
- count(beaten(?cost)) = 0

## Expectations

- [x] best((1, -2, 2, -1), 28)
- [ ] allowed((2, -2, 2, -2), 23)
