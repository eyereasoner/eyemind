<!-- The cosine of the angle between two vectors says how much they point the same way. Shows sums of products, square
     roots, and rounding in the report. -->

# Do the arrows point the same way?

One arrow goes 1, 2 and 3 steps in three directions. The other one goes 4, **5 back**, and 6.

## Facts

Direction, steps of the first arrow, and steps of the second.

- steps(1, 1, 4)
- steps(2, 2, -5)
- steps(3, 3, 6)

## Rules

### dot(?sum) if

- ?sum = sum(?a * ?b for steps(?n, ?a, ?b))

### lengths(?first, ?second) if

- ?first = sqrt(sum(?a ^ 2 for steps(?n, ?a, ?b)))
- ?second = sqrt(sum(?b ^ 2 for steps(?n, ?a, ?b)))

### report(?dot, ?first, ?second, ?cosine) if

- dot(?dot)
- lengths(?a, ?b)
- ?first = round(1000000000000 * ?a) / 1000000000000
- ?second = round(1000000000000 * ?b) / 1000000000000
- ?cosine = round(1000000000000 * ?dot / (?a * ?b)) / 1000000000000

## Questions

- report(?dot, ?first, ?second, ?cosine)

## Checks

Join the two ends and use the law of cosines: the third side tells the same.

### report(?dot, ?first, ?second, ?cosine) only if

- abs(?first ^ 2 + ?second ^ 2 - 2 * ?first * ?second * ?cosine - sum((?a - ?b) ^ 2 for steps(?n, ?a, ?b))) < 0.0000001
- 2 * ?dot = sum((?a + ?b) ^ 2 for steps(?n, ?a, ?b)) - sum(?a ^ 2 + ?b ^ 2 for steps(?n, ?a, ?b))

## Expectations

- [x] dot(12)
- [x] report(12, 3.741657386774, 8.774964387392, 0.365486942324)
