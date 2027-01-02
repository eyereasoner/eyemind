<!-- Two reports say something about Milan, and there is a measurement. Shows a statement as a list, so that a page can hold what somebody
     says without saying it too. -->

# Who claims what?

You can read a sentence between quotation marks **without believing it**.

## Facts

What the reports say.

- quotes(original, (Milan, "walking score", 4))
- quotes(corrected, (Milan, "walking score", 6))

What was measured.

- measured(Milan, "walking score", 6)

## Rules

### claims(?report, ?who, ?what, ?value) if

- quotes(?report, (?who, ?what, ?value))

### wrong(?report, ?value, ?real) if

- claims(?report, ?who, ?what, ?value)
- measured(?who, ?what, ?real)
- ?value != ?real

### right(?report) if

- claims(?report, ?who, ?what, ?value)
- measured(?who, ?what, ?value)

## Questions

- claims(?report, Milan, "walking score", 4)
- measured(Milan, "walking score", ?score)
- wrong(?report, ?claimed, ?measured)
- right(?report)

## Checks

### wrong(?report, ?value, ?real) only if

- count(right(?report)) = 0
- abs(?value - ?real) > 0

A claim is no measurement.

### claims(?report, ?who, ?what, ?value) only if

- quotes(?report, ?statement)
- count(measured(?who, ?what, ?any)) = 1

## Expectations

- [x] claims(original, Milan, "walking score", 4)
- [ ] measured(Milan, "walking score", 4)
- [x] wrong(original, 4, 6)
- [x] right(corrected)
- [ ] right(original)
