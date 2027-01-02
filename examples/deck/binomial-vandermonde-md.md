# Count the same selection in two ways in Logic Markdown

*Count delegations of 8 people in two ways, and get the same number.*

[binomial-vandermonde-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/binomial-vandermonde-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/binomial-vandermonde-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/binomial-vandermonde-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/binomial-vandermonde-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=binomial-vandermonde-md)

## The question

A club has two groups: 12 students and 10 teachers. It must send a delegation
of 8 people. How many different delegations are possible?

There are two ways to count. Pick 8 people straight from all 22. Or go split
by split: 0 students and 8 teachers, 1 student and 7 teachers, and so on, and
add up the counts for every split. Mathematicians write C(N, K), "N choose K",
for the number of ways to pick K items out of N. Vandermonde's identity says
the two counts always agree:

C(N + M, R) = C(N, 0) × C(M, R) + C(N, 1) × C(M, R − 1) + … + C(N, R) × C(M, 0)

**For 12 students, 10 teachers and 8 places, do both ways of counting give the
same number, and what is it?**

The program also computes C(24, 12), the 30-digit C(100, 50), and the sum of
row 12 of Pascal's triangle.

## Intuitive answer

There are 319,770 delegations, whichever way you count. Every delegation has some number of students in it: none, one,
two and so on. Count those heaps separately and add them up, and you have counted each delegation once. So it must be
the same as picking 8 from all 22 at once.

## Historical background

Pascal's seventeenth-century treatise on the arithmetic triangle organized the
coefficients now written C(n, k). The convolution named for Vandermonde
relates rows for two smaller populations to the row for their union. The
delegation example gives a counting interpretation of the relationship.
[Pascal's manuscript, Bibliothèque nationale de France](https://ccfr.bnf.fr/portailccfr/ark:/16871/00114268519)

## What we tell eyemind

One rule counts choices from factorials. The rule `split` uses it twice, for the students and for the teachers, and multiplies.

```markdown
<!-- In how many ways can you choose? Shows factorials made by a counter, whole numbers of thirty digits, and one number that is counted in
     two ways. -->

# How many delegations are possible?

Choose 8 people from 12 students and 10 teachers. Take them all at once, or **split by split**: no students and 8 teachers, 1 student and 7 teachers, and so on.

## Facts

- group(students, 12)
- group(teachers, 10)

- places(8)

- asked(24, 12)
- asked(100, 50)
- asked(22, 8)

- row(12)

## Rules

5! is 1 * 2 * 3 * 4 * 5: the number of ways to put five people in a row.

### factorial(0, 1) if

- row(12)

### factorial(?next, ?product) if

- factorial(?n, ?before)
- ?next = ?n + 1
- ?next <= 100
- ?product = ?before * ?next

Put everyone in a row and take the first ones. Their own order does not matter, and that of the others does not matter either.

### choose(?n, ?k, ?ways) if

- asked(?n, ?k)
- factorial(?n, ?all)
- factorial(?k, ?chosen)
- ?left = ?n - ?k
- factorial(?left, ?others)
- ?ways = ?all / (?chosen * ?others)

Now split by split. For each number of students, the rest are teachers.

### asked(?n, ?k) if

- group(?group, ?n)
- factorial(?k, ?any)
- ?k <= ?n

### split(?students, ?teachers, ?ways) if

- group(students, ?s)
- group(teachers, ?t)
- places(?places)
- choose(?s, ?students, ?a)
- ?teachers = ?places - ?students
- choose(?t, ?teachers, ?b)
- ?ways = ?a * ?b

### together(?ways) if

- ?ways = sum(?some for split(?students, ?teachers, ?some))

### row_sum(?n, ?sum) if

- row(?n)
- ?sum = sum(?ways for choose(?n, ?k, ?ways))

## Questions

- choose(22, 8, ?ways)
- together(?ways)
- choose(24, 12, ?ways)
- choose(100, 50, ?ways)
- row_sum(?n, ?sum)

## Checks

Both ways of counting give the same number.

### together(?ways) only if

- choose(22, 8, ?ways)

Every item goes in or stays out, so a whole row of choices adds up to a power of 2.

### row_sum(?n, ?sum) only if

- ?sum = 2 ^ ?n

## Expectations

- [x] choose(22, 8, 319770)
- [x] together(319770)
- [x] choose(24, 12, 2704156)
- [x] choose(100, 50, 100891344545564193334812497256)
- [x] row_sum(12, 4096)
- [x] split(0, 8, 45)
```

## What eyemind concludes

```text
### choose(22, 8, ?ways)

- choose(22, 8, 319770)

### together(?ways)

- together(319770)

### choose(24, 12, ?ways)

- choose(24, 12, 2704156)

### choose(100, 50, ?ways)

- choose(100, 50, 100891344545564193334812497256)

### row\_sum(?n, ?sum)

- row\_sum(12, 4096)
```

There are 319,770 delegations, whichever way you count. C(100, 50) has thirty digits, and they are all exact.

## What the proof establishes

The verdict is **checked**. The first check is Vandermonde's identity, for this club. The checker multiplies and divides again.

## Try it

```sh
node bin/eyemind.js examples/binomial-vandermonde-md.md
node bin/eyemind.js --prove-and-check --to md examples/binomial-vandermonde-md.md
```

Change `places(8)` to `places(5)`, and ask for `choose(22, 5, ?ways)` by changing `asked(22, 8)`. Both ways give 26,334. Change the check as well.
