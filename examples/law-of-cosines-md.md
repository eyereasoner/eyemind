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
