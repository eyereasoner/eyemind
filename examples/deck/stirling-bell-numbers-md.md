# Stirling and Bell numbers in Logic Markdown

*One more guest joins a table or opens a new one: that counts all the groups.*

[stirling-bell-numbers-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/stirling-bell-numbers-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/stirling-bell-numbers-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/stirling-bell-numbers-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/stirling-bell-numbers-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=stirling-bell-numbers-md)

## The question

The Stirling number of the second kind S(N, K) counts the ways to divide N
distinct items into K nonempty, unordered groups; the Bell number B(N)
counts the ways with any number of groups. What are S(10, 4), S(12, 5),
B(10) and B(12)?

## Intuitive answer

They are 34105, 1379400, 115975 and 4213597. Think of guests at tables. One more guest arrives: seat this guest at a
table that is there already, or open a new one. So each number grows out of smaller ones. With ten guests you can
still do the sums by hand, but you could no longer draw all the seatings.

## Historical background

James Stirling introduced the numbers named after him in *Methodus
Differentialis* (1730). E. T. Bell studied the numbers now named after him
in "Exponential Numbers", *The American Mathematical Monthly* 41 (1934).
Here each Stirling number comes from two smaller ones, by looking at the last
guest, and a Bell number is the sum over all numbers of tables.
[Stirling numbers of the second kind](https://en.wikipedia.org/wiki/Stirling_numbers_of_the_second_kind) · [Bell number](https://en.wikipedia.org/wiki/Bell_number)

## What we tell eyemind

The rule looks at the guest who comes last. With `?tables` tables there are that many places to join, and one way to open a new table.

```markdown
<!-- Stirling numbers of the second kind count how to seat guests at a number of tables that look alike, and Bell
     numbers add them up. Shows recursion that looks back at two results at once. -->

# In how many ways can you seat ten guests?

The tables look alike, and no table stays empty. Only **who sits with whom** matters.

## Facts

- tables(0)
- tables(1)
- tables(2)
- tables(3)
- tables(4)
- tables(5)
- tables(6)
- tables(7)
- tables(8)
- tables(9)
- tables(10)
- tables(11)
- tables(12)

- guests(12)

## Rules

No guests and no tables: that is one way.

### ways(0, ?tables, ?number) if

- tables(?tables)
- ?number = max(0, 1 - ?tables)

With guests and no tables there is no way.

### ways(?next, 0, 0) if

- ways(?n, 0, ?number)
- guests(?most)
- ?next = ?n + 1
- ?next <= ?most

One more guest sits down at one of the tables, or opens a new one.

### ways(?next, ?tables, ?number) if

- ways(?n, ?tables, ?same)
- ways(?n, ?fewer, ?less)
- guests(?most)
- ?tables = ?fewer + 1
- ?next = ?n + 1
- ?next <= ?most
- ?number = ?tables * ?same + ?less

### bell(?guests, ?number) if

- tables(?guests)
- ?number = sum(?ways for ways(?guests, ?tables, ?ways))

## Questions

- ways(10, 4, ?number)
- ways(12, 5, ?number)
- bell(10, ?number)
- bell(12, ?number)

## Checks

With two tables, each guest chooses one of two. Leave out the two choices with an empty table, and each way was counted twice.

### ways(?guests, 2, ?number) only if

- tables(?guests)
- 2 * ?number = max(0, 2 ^ ?guests - 2)

There is always a way to seat them.

### bell(?guests, ?number) only if

- tables(?guests)
- ?number >= 1

## Expectations

- [x] ways(4, 2, 7)
- [x] ways(10, 4, 34105)
- [x] ways(12, 5, 1379400)
- [x] bell(4, 15)
- [x] bell(10, 115975)
- [x] bell(12, 4213597)
```

## What eyemind concludes

```text
### ways(10, 4, ?number)

- ways(10, 4, 34105)

### ways(12, 5, ?number)

- ways(12, 5, 1379400)

### bell(10, ?number)

- bell(10, 115975)

### bell(12, ?number)

- bell(12, 4213597)
```

Ten guests at four tables give 34105 ways, and at any number of tables 115975. With twelve guests it is more than four million.

## What the proof establishes

The verdict is **checked**. The checker repeats each step of the table. The check for two tables uses a power of two, which the rules do not know.

## Try it

```sh
node bin/eyemind.js examples/stirling-bell-numbers-md.md
node bin/eyemind.js --prove-and-check --to md examples/stirling-bell-numbers-md.md
```

Ask for `ways(5, 3, ?number)`. Five guests can sit at three tables in 25 ways.
