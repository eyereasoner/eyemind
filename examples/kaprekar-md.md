<!-- Kaprekar's routine on every set of four digits that are not all the same. Shows how 705 cases become 54 numbers, digits with
     `mod`, and `list` for sorting. -->

# Do all roads lead to 6174?

Take 3524. Sort its digits down and up, and subtract: 5432 - 2345 = 3087. Do it again with 3087. **Where does it end?**

## Facts

- digit(0)
- digit(1)
- digit(2)
- digit(3)
- digit(4)
- digit(5)
- digit(6)
- digit(7)
- digit(8)
- digit(9)

- place(1)
- place(10)
- place(100)
- place(1000)

## Rules

Every case once: four digits from high to low, and not all the same. Look at the subtraction: abcd - dcba is 999 times a - d, plus
90 times b - c. So only the two differences matter.

### first(?a, ?b, ?c, ?d, ?number) if

- digit(?a)
- digit(?b)
- digit(?c)
- digit(?d)
- ?a >= ?b
- ?b >= ?c
- ?c >= ?d
- ?a > ?d
- ?number = 999 * (?a - ?d) + 90 * (?b - ?c)

### number(?number) if

- first(?a, ?b, ?c, ?d, ?number)

The digits of each of those numbers, sorted, and one step further.

### figure(?number, ?place, ?digit) if

- number(?number)
- place(?place)
- digit(?digit)
- mod(?number, 10 * ?place) - mod(?number, ?place) = ?digit * ?place

### sorted(?number, ?digits) if

- number(?number)
- ?digits = list(?digit for figure(?number, ?place, ?digit))

### step(?number, ?then) if

- sorted(?number, (?d, ?c, ?b, ?a))
- ?then = 1000 * ?a + 100 * ?b + 10 * ?c + ?d - 1000 * ?d - 100 * ?c - 10 * ?b - ?a

How many steps to go? Walk back from 6174, at most six steps.

### steps(0, 6174) if

- number(6174)

### steps(?next, ?number) if

- steps(?n, ?then)
- step(?number, ?then)
- ?number != 6174
- ?next = ?n + 1
- ?next <= 6

The first subtraction is a step as well.

### arrives(?a, ?b, ?c, ?d, ?total) if

- first(?a, ?b, ?c, ?d, ?number)
- steps(?n, ?number)
- ?total = ?n + 1

All cases are good when as many arrive as there are.

### verified(?cases) if

- ?cases = count(first(?a, ?b, ?c, ?d, ?number))
- ?cases = count(arrives(?a, ?b, ?c, ?d, ?total))

### slow(?cases) if

- ?cases = count(arrives(?a, ?b, ?c, ?d, 7))

## Questions

- verified(?cases)
- slow(?cases)
- step(3087, ?then)

## Checks

Nobody needs more than seven steps, and no number is left out.

### verified(?cases) only if

- count(number(?number)) = 54
- count(steps(?n, ?any)) = 54

A step gives a multiple of 9, and it is never 0 here.

### step(?number, ?then) only if

- mod(?then, 9) = 0
- ?then > 0

## Expectations

- [x] verified(705)
- [x] slow(116)
- [x] step(3087, 8352)
- [x] step(6174, 6174)
- [x] first(5, 4, 3, 2, 3087)
