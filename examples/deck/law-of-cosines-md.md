# The law of cosines in Logic Markdown

*Two sides and the angle between them give the third side of six triangles.*

[law-of-cosines-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/law-of-cosines-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/law-of-cosines-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/law-of-cosines-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/law-of-cosines-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=law-of-cosines-md)

## The question

Six triangles each give two sides and the angle between them, in radians.
What is the third side of each, by W² = U² + V² − 2UV·cos(angle), and does
every computed side satisfy the law?

## Intuitive answer

The sides are 5, 6.245, 5.568, 1.615, 15.063 and 13, rounded, and all six satisfy the law. Think of a pair of
compasses. The more you open it, the further the two points are apart. At a right angle this is just Pythagoras. For
other angles you add or take away a correction.

## Historical background

Euclid's *Elements* (about 300 BC), Book II, Propositions 12 and 13, state
the law geometrically for obtuse and acute triangles, as a correction to the
Pythagorean theorem. Jamshīd al-Kāshī gave it in trigonometric form in *The
Key to Arithmetic* (1427). With a right angle the cosine vanishes, and cases
t1 and t6 give back the 3-4-5 and 5-12-13 right triangles.
[Law of cosines](https://en.wikipedia.org/wiki/Law_of_cosines)

## What we tell eyemind

One rule has the whole law. For 90 degrees the cosine is 0, and the theorem of Pythagoras remains.

```markdown
<!-- The law of cosines finds the third side of a triangle from two sides and the angle between them.
     Shows cosine, square root, angles in degrees, and a check with the height of the triangle. -->

# How long is the third side?

You know two sides of a triangle and the angle between them. With a right angle, Pythagoras helps. **And otherwise?**

## Facts

Two sides, and the angle in degrees.

- triangle(t1, 3, 4, 90)
- triangle(t2, 5, 7, 60)
- triangle(t3, 5, 6, 60)
- triangle(t4, 3, 2, 30)
- triangle(t5, 8, 15, 75)
- triangle(t6, 5, 12, 90)

## Rules

### side(?name, ?third) if

- triangle(?name, ?a, ?b, ?degrees)
- ?degrees > 0
- ?degrees < 180
- ?third = round(1000000000 * sqrt(?a ^ 2 + ?b ^ 2 - 2 * ?a * ?b * cos(radians(?degrees)))) / 1000000000

## Questions

- side(?name, ?third)

## Checks

Draw the height. It cuts off a piece of one side, and two right triangles remain for Pythagoras.

### side(?name, ?third) only if

- triangle(?name, ?a, ?b, ?degrees)
- ?height = ?a * sin(radians(?degrees))
- ?rest = ?b - ?a * cos(radians(?degrees))
- abs(?height ^ 2 + ?rest ^ 2 - ?third ^ 2) < 0.00000001

## Expectations

- [x] side(t1, 5)
- [x] side(t6, 13)
```

## What eyemind concludes

```text
### side(?name, ?third)

- side(t1, 5)
- side(t2, 6.244997998)
- side(t3, 5.567764363)
- side(t4, 1.614835953)
- side(t5, 15.062650138)
- side(t6, 13)
```

The two right triangles have sides of 5 and 13. The other sides are rounded to nine places.

## What the proof establishes

The verdict is **checked**. The checker repeats the calculations. The check finds each side again by drawing the height.

## Try it

```sh
node bin/eyemind.js examples/law-of-cosines-md.md
node bin/eyemind.js --prove-and-check --to md examples/law-of-cosines-md.md
```

Add `- triangle(t7, 3, 4, 180)`. Such a triangle is flat, and there is no answer for it.
