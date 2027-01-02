# Kaprekar's 6174 in Logic Markdown

*Sort, subtract, repeat: all 705 cases reach 6174 within seven steps.*

[kaprekar-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/kaprekar-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/kaprekar-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/kaprekar-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/kaprekar-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=kaprekar-md)

## The question

Take a four-digit number whose digits are not all the same. Arrange its
digits from high to low and from low to high, and subtract the smaller number
from the larger. Repeat with the result.

```text
3524  ->  5432 - 2345 = 3087
3087  ->  8730 - 0378 = 8352
8352  ->  8532 - 2358 = 6174
```

Once you reach 6174 you stay there: 7641 − 1467 = 6174. The mathematician
D. R. Kaprekar noticed that every starting number ends up at **6174**.

**Does every such number get there within seven steps?**

## Intuitive answer

Yes. The order of the digits does not matter, because you sort them anyway. So 1234 and 4321 are the same case, and of
some nine thousand numbers only 705 cases are left. After one step even these fall together into 54 numbers. The page
walks back from 6174 to each of them, and counts the cases that arrive within seven steps. It is all 705.

## Historical background

D. R. Kaprekar described the special role of 6174 in four-digit rearrangement
and subtraction. Keeping leading zeros is part of the routine the example
tests. Each subtraction can be treated as a step on a finite set of digit
strings and checked exhaustively.
[University of St Andrews, D. R. Kaprekar](https://mathshistory.st-andrews.ac.uk/Biographies/Kaprekar/)

## What we tell eyemind

There are 705 cases, but after one step only 54 numbers are left. So the page follows those, and walks back from 6174 to each of them.

```markdown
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
```

## What eyemind concludes

```text
### verified(?cases)

- verified(705)

### slow(?cases)

- slow(116)

### step(3087, ?then)

- step(3087, 8352)
```

All 705 cases arrive within seven steps. Some of them need all seven.

## What the proof establishes

The verdict is **checked**. No case fails, and the checker confirms that the list of cases is complete.

## Try it

```sh
node bin/eyemind.js examples/kaprekar-md.md
node bin/eyemind.js --prove-and-check --to md examples/kaprekar-md.md
```

Change `?next <= 6` to `?next <= 5` and remove the expectations. `verified` has no answer any more: six steps are not enough for everyone.
