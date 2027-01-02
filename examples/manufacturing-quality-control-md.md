<!-- Two production runs are described by the mean and the spread of a size in mm. The index Cpk
     compares the nearest limit with three times the spread. Shows `min` of two values, exact
     decimals, and two opposite conclusions. -->

# Are the parts good enough?

A part must measure between 10.0 and 10.2 mm. No machine is perfect, so leave **room on both sides**.

## Facts

Mean and standard deviation of each run.

- run(line7, 10.12, 0.04)
- run(line8, 10.1, 0.02)

- limits(10, 10.2)
- demand(1.33)

## Rules

The room to the nearest limit.

### room(?run, ?room) if

- run(?run, ?mean, ?spread)
- limits(?low, ?high)
- ?room = min(?mean - ?low, ?high - ?mean)

### cpk(?run, ?index) if

- run(?run, ?mean, ?spread)
- room(?run, ?room)
- ?index = round(1000 * ?room / (3 * ?spread)) / 1000

### capable(?run) if

- cpk(?run, ?index)
- demand(?least)
- ?index >= ?least

### adjust(?run) if

- cpk(?run, ?index)
- demand(?least)
- ?index < ?least

## Questions

- cpk(?run, ?index)
- capable(?run)
- adjust(?run)

## Checks

Without dividing: four times the spread still fits on both sides, and a little less than that is asked.

### capable(?run) only if

- run(?run, ?mean, ?spread)
- limits(?low, ?high)
- ?mean - 3.99 * ?spread >= ?low
- ?mean + 3.99 * ?spread <= ?high

### adjust(?run) only if

- run(?run, ?mean, ?spread)
- count(capable(?run)) = 0

## Expectations

- [x] cpk(line7, 0.667)
- [x] cpk(line8, 1.667)
- [x] capable(line8)
- [x] adjust(line7)
