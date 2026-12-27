<!-- Shared Beetle rules for two choices. Keep one condition fixed while
     checking both alternatives of the other to establish an implication. -->

# What follows if we know the colour?

## Rules

The two conditions of a joint rule can appear in either order.

### joint(?car, ?b, ?a, ?result)

- joint(?car, ?a, ?b, ?result)

If both finishes work with the same colour, the colour suffices.

### leads(?car, ?a, ?result)

- joint(?car, ?a, ?b, ?result)
- either(?car, ?b, ?c)
- joint(?car, ?a, ?c, ?result)

The finishes may themselves depend on the colour.

### leads(?car, ?a, ?result)

- fork(?car, ?a, ?b, ?c)
- joint(?car, ?a, ?b, ?result)
- joint(?car, ?a, ?c, ?result)
