# The area of a triangle from its sides in Logic Markdown

*Three lengths tell you whether there is a triangle, and how large it is.*

[heron-theorem-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/heron-theorem-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/heron-theorem-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/heron-theorem-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/heron-theorem-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=heron-theorem-md)

## The question

Given three proposed side lengths, can they form a triangle, and what
area do they enclose? What happens when the sides just meet on a straight
line or the longest side cannot be reached by the other two?

## Intuitive answer

Most can, and 3, 4, 5 encloses an area of 6. Take three sticks. If the two short ones together are longer than the
long one, they make a triangle. If they are exactly as long, they lie flat on it and there is no area. If they are
shorter, they never meet. When it is a triangle, the lengths alone tell you how large it is.

## Historical background

Proposition 8 in Book I of Heron of Alexandria's *Metrica* gives an area
method from the three sides alone. It works through sides 7, 8 and 9,
forming the product 720 and taking its square root. The same triple
appears here as the scalene case. [Heron, *Metrica* I.8](https://geometor.github.io/heron/metrica/book_01/prop_08/)

## What we tell eyemind

The product is exact, also for decimals, and its sign tells whether the sticks meet. Only then comes the root, which is a float.

```markdown
<!-- The formula of Heron of Alexandria needs only the three sides. Shows exact decimals up to the root, and a float after it. Source: Heron,
     Metrica, book I, proposition 8. -->

# How large is this triangle?

Take three sticks. First see whether they **meet**. Then the lengths alone give the area.

## Facts

- sides("right angle", 3, 4, 5)
- sides("all the same", 1, 1, 1)
- sides("two the same", 5, 5, 6)
- sides("all different", 7, 8, 9)
- sides(flat, 1, 2, 3)
- sides(decimals, 2.5, 4.7, 5.1)
- sides("too long", 1, 2, 4)
- sides("no side", 0, 2, 2)

## Rules

This is 16 times the area, times the area.

### product(?name, ?product) if

- sides(?name, ?a, ?b, ?c)
- ?a > 0
- ?b > 0
- ?c > 0
- ?product = (?a + ?b + ?c) * (?b + ?c - ?a) * (?c + ?a - ?b) * (?a + ?b - ?c)

### status(?name, triangle) if

- product(?name, ?product)
- ?product > 0

### status(?name, line) if

- product(?name, ?product)
- ?product = 0

### status(?name, impossible) if

- product(?name, ?product)
- ?product < 0

### status(?name, impossible) if

- sides(?name, ?a, ?b, ?c)
- min(?a, min(?b, ?c)) <= 0

### area(?name, ?area) if

- product(?name, ?product)
- ?product >= 0
- ?area = round(sqrt(?product) / 4 * 1000000) / 1000000

## Questions

- status(?name, ?status)
- area(?name, ?area)

## Checks

Another formula, with the squares of the sides, gives the same product.

### product(?name, ?product) only if

- sides(?name, ?a, ?b, ?c)
- ?product = 4 * ?a ^ 2 * ?b ^ 2 - (?a ^ 2 + ?b ^ 2 - ?c ^ 2) ^ 2

### area(?name, ?area) only if

- product(?name, ?product)
- abs(16 * ?area ^ 2 - ?product) < 0.01

Every three lengths have one status.

### sides(?name, ?a, ?b, ?c) only if

- count(status(?name, ?any)) = 1

## Expectations

- [x] status("right angle", triangle)
- [x] status(flat, line)
- [x] status("too long", impossible)
- [x] status("no side", impossible)
- [x] area("right angle", 6)
- [x] area(flat, 0)
```

## What eyemind concludes

```text
### status(?name, ?status)

- status(all different, triangle)
- status(all the same, triangle)
- status(decimals, triangle)
- status(flat, line)
- status(no side, impossible)
- status(right angle, triangle)
- status(too long, impossible)
- status(two the same, triangle)

### area(?name, ?area)

- area(all different, 26.832816)
- area(all the same, 0.433013)
- area(decimals, 5.846052)
- area(flat, 0)
- area(right angle, 6)
- area(two the same, 12)
```

The triangle with sides 3, 4 and 5 has area 6. Three sticks of 1, 2 and 3 lie flat, and 1, 2 and 4 never meet.

## What the proof establishes

The verdict is **checked**. The first check is a second proof of the product, without the three differences.

## Try it

```sh
node bin/eyemind.js examples/heron-theorem-md.md
node bin/eyemind.js --prove-and-check --to md examples/heron-theorem-md.md
```

Change the sides of `"too long"` to 2, 3, 4. Remove its expectation. It is a triangle now, with area 2.904738.
