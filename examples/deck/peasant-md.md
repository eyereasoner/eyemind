# Peasant arithmetic in Logic Markdown

*Halve one number, double the other, and add the rows where the half is odd.*

[peasant-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/peasant-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/peasant-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/peasant-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/peasant-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=peasant-md)

## The question

How do you multiply two numbers, or raise one to a power, if all you can do is halve, double or square, and add or multiply the rows?

## Intuitive answer

You cut one number in halves until nothing is left, and double the other as you go. Thirteen times 238 is 1 + 4 + 8 times 238, and these are
the rows where the half is odd: 238 + 952 + 1904 = 3094. It is paying with coins of 1, 2, 4 and 8: every amount needs each coin at most once. For a power
you square instead of double.

## Historical background

The Rhind Mathematical Papyrus, written about 1550 BC, preserves Egyptian
calculations that make successive multiples by doubling and add selected
rows. The example uses a related two-column procedure. Halving one factor
and testing for oddness tells which of the doubled multiples to add.
[University of St Andrews, Egyptian Papyri](https://mathshistory.st-andrews.ac.uk/HistTopics/Egyptian_papyri/)

## What we tell eyemind

Each fact `row` is one line of the calculation, with the sum so far. The same rule with squares gives powers.

```markdown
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
```

## What eyemind concludes

```text
### product(?a, ?b, ?sum)

- product(0, 7, 0)
- product(13, 238, 3094)
- product(2713, 8367238, 22700316694)
- product(8367238, 62713345408849, 524737486812046889062)

### raised(?base, ?n, ?result)

- raised(238, 13, 7861409907565911395902147452928)
- raised(8367238, 27, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)
```

Every product and power is exact, with all its digits. Nobody needed a multiplication table, only halves and doubles.

## What the proof establishes

The verdict is **checked**. The checker repeats each row. The checks multiply in the ordinary way and come to the same numbers.

## Try it

```sh
node bin/eyemind.js examples/peasant-md.md
node bin/eyemind.js --prove-and-check --to md examples/peasant-md.md
```

Add `- task(19, 23)` and ask `row(19, 23, ?row, ?half, ?double, ?sum)` to see the lines of the calculation.
