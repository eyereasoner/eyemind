<!-- A house has rules of its own, written down as facts: if a thing is this, then it is that. Shows a rule that applies them, and
     other rules that talk about them without applying them. -->

# What does the rule say?

You can **follow** a rule. You can also read it aloud, count it, or find that two rules belong together.

## Facts

Number, and the two halves: if something is the first, then it is the second.

- rule(1, glass, fragile)
- rule(2, fragile, "packed in paper")
- rule(3, heavy, "on the floor")

- is(vase, glass)

## Rules

This one follows the rules.

### is(?thing, ?then) if

- rule(?n, ?if, ?then)
- is(?thing, ?if)

These only talk about them.

### sentence(?n, ("if it is", ?if, "then it is", ?then)) if

- rule(?n, ?if, ?then)

### chain(?n, ?m) if

- rule(?n, ?if, ?middle)
- rule(?m, ?middle, ?then)

### used(?n) if

- rule(?n, ?if, ?then)
- is(?thing, ?if)

### idle(?n) if

- rule(?n, ?if, ?then)
- not used(?n)

## Questions

- sentence(?n, ?text)
- is(vase, ?what)
- chain(?n, ?m)
- idle(?n)

## Checks

### sentence(?n, ?text) only if

- rule(?n, ?if, ?then)
- length(?text) = 4
- ?if in ?text
- ?then in ?text

### idle(?n) only if

- rule(?n, ?if, ?then)
- count(is(?thing, ?if)) = 0

### is(?thing, ?what) only if

- is(?thing, glass)

## Expectations

- [x] sentence(1, ("if it is", glass, "then it is", fragile))
- [x] is(vase, "packed in paper")
- [x] chain(1, 2)
- [x] idle(3)
- [ ] is(vase, "on the floor")
