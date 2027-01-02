<!-- Peasant multiplication, as in ancient Egyptian arithmetic: halve one number, double the
     other, and add the doubles in the rows where the half is odd. Powers go the same way, with
     squares instead of doubles. Shows recursion that carries a running result, exactly. -->

# How do you multiply if you can only double?

Write two numbers next to each other. Halve the left one and forget the remainder. Double the right one.
Add up the right column, but **only where the left number is odd**.

## Facts

- task(13, 238)
- task(0, 7)
- task(2713, 8367238)
- task(8367238, 62713345408849)

- power(238, 13)
- power(8367238, 27)

At most this many rows. Squares grow much faster than doubles.

- rows(product, 30)
- rows(power, 6)

## Rules

### row(?a, ?b, 0, ?a, ?b, 0) if

- task(?a, ?b)

The remainder is 1 when the half is odd and 0 when it is even, so it decides whether the double counts.

### row(?a, ?b, ?next, ?half, ?double, ?sum) if

- row(?a, ?b, ?row, ?left, ?right, ?before)
- rows(product, ?most)
- ?left > 0
- ?next = ?row + 1
- ?next <= ?most
- ?half = (?left - mod(?left, 2)) / 2
- ?double = ?right + ?right
- ?sum = ?before + mod(?left, 2) * ?right

### product(?a, ?b, ?sum) if

- row(?a, ?b, ?row, 0, ?double, ?sum)

For a power, square instead of double and multiply instead of add.

### square(?base, ?n, 0, ?n, ?base, 1) if

- power(?base, ?n)

### square(?base, ?n, ?next, ?half, ?squared, ?result) if

- square(?base, ?n, ?row, ?left, ?right, ?before)
- rows(power, ?most)
- ?left > 0
- ?next = ?row + 1
- ?next <= ?most
- ?half = (?left - mod(?left, 2)) / 2
- ?squared = ?right * ?right
- ?result = ?before * ?right ^ mod(?left, 2)

### raised(?base, ?n, ?result) if

- square(?base, ?n, ?row, 0, ?squared, ?result)

## Questions

- product(?a, ?b, ?sum)
- raised(?base, ?n, ?result)

## Checks

Here we may use the multiplication we all know.

### product(?a, ?b, ?sum) only if

- task(?a, ?b)
- ?sum = ?a * ?b

### raised(?base, ?n, ?result) only if

- power(?base, ?n)
- ?result = ?base ^ ?n

## Expectations

- [x] product(13, 238, 3094)
- [x] raised(238, 13, 7861409907565911395902147452928)
