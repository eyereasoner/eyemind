# When should the battery charge? in Logic Markdown

*Charge when power is cheap, use it when it is dear, and pay 28 cents.*

[battery-dispatch-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/battery-dispatch-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/battery-dispatch-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/battery-dispatch-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/battery-dispatch-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=battery-dispatch-md)

## The question

A building has a battery and solar panels, and buys the rest of its
electricity from the grid at a price that changes during the day. For each of
four one-hour slots we know how much power the building needs (its *load*),
how much the sun supplies, and the price per kWh. Each hour the building can
charge the battery, draw on it, or leave it alone.

The battery starts with 2 kWh, holds at most 4 kWh, must never drop below a
1 kWh reserve, and must end the day with at least the 2 kWh it started with.
It charges or discharges at most 2 kW. The grid supplies at most 3 kW, and
nothing can be sold back to it. The battery loses no energy.

**What is the cheapest schedule that respects every limit?**

## Intuitive answer

Charge a little, empty it when power is dear, fill it up with the sun, and use some at the end. That costs 28 cents.
Buy when it is cheap and use when it is dear: that is the idea. The limits make it a puzzle, because the battery is
small and must end as full as it began. So eyemind looks at every schedule that is allowed and finds none cheaper.

## Historical background

Storing energy when demand is low and releasing it when demand is high is
an old practice of electricity grids. The first pumped storage was used in
1907 at the Engeweiher facility in Switzerland: off-peak power pumps water
uphill, and the water later drives turbines at peak demand. Economic
dispatch, the choice of the lowest-cost operation that reliably serves
demand, is the related planning problem. The battery here shifts energy
between hours in the same way, at the lowest cost.
[Pumped-storage hydroelectricity, Wikipedia](https://en.wikipedia.org/wiki/Pumped-storage_hydroelectricity) · [Economic dispatch, Wikipedia](https://en.wikipedia.org/wiki/Economic_dispatch)

## What we tell eyemind

A schedule grows by one hour at a time. What breaks a limit is left out at once. `beaten` then removes every schedule that costs more than another one.

```markdown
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
```

## What eyemind concludes

```text
### best(?plan, ?cost)

- best((1, -2, 2, -1), 28)
```

Charge 1, use 2, charge 2 with the sun, and use 1. That costs 28 cents.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of allowed schedules is complete and that none of them is cheaper.

## Try it

```sh
node bin/eyemind.js examples/battery-dispatch-md.md
node bin/eyemind.js --prove-and-check --to md examples/battery-dispatch-md.md
```

Change `grid(3)` to `grid(4)` and remove the expectations. The battery can now take in 2 kWh in the first hour, and the day costs 23 cents.
