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
