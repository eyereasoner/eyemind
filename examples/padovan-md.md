<!-- The Padovan numbers start with 0, 1, 1, and each next one is the sum of the numbers two and three places
     before it. Shows recursion that keeps three numbers, with a counter and exact
     whole numbers, and the ratio of neighbors. -->

# How do the triangles in this spiral grow?

Put triangles against each other in a spiral. Their sides are 1, 1, 1, 2, 2, 3, 4, 5, 7, 9 ...

## Facts

Three numbers in a row, from place 0.

- three(0, 0, 1, 1)
- last(284)

- asked(1)
- asked(2)
- asked(3)
- asked(4)
- asked(5)
- asked(10)
- asked(91)
- asked(100)
- asked(283)

## Rules

Skip the newest and add the other two.

### three(?next, ?b, ?c, ?sum) if

- three(?n, ?a, ?b, ?c)
- last(?last)
- ?next = ?n + 1
- ?next <= ?last
- ?sum = ?a + ?b

### padovan(?n, ?number) if

- asked(?n)
- three(?n, ?number, ?b, ?c)

### ratio(?n, ?ratio) if

- asked(?n)
- three(?n, ?a, ?b, ?c)
- ?ratio = round(1000000000000 * ?b / ?a) / 1000000000000

## Questions

- padovan(?n, ?number)
- ratio(?n, ?ratio)

## Checks

Three neighbors always satisfy one more equation, which the rules do not use.

### three(?n, ?a, ?b, ?c) only if

- last(?last)
- ?n <= ?last
- ?a ^ 3 + ?b ^ 3 + ?c ^ 3 + 2 * ?a * ?a * ?b + ?a * ?b * ?b - ?b * ?b * ?c - ?a * ?c * ?c - 3 * ?a * ?b * ?c = 1

## Expectations

- [x] padovan(5, 2)
- [x] padovan(91, 70748973084)
- [x] padovan(283, 19834325738278984504790864536272129)
- [x] ratio(10, 1.333333333333)
- [x] ratio(283, 1.324717957245)
- [ ] padovan(0, 0)
- [ ] ratio(6, 1.333333333333)
