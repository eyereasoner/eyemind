<!-- "Good cobbler" stays together as a list of two words. Shows a pattern that reads the trade from its place, after
     Peter Geach, "Good and Evil" (1956): whoever is a good cobbler need not be a good person. -->

# What is Joe good at?

Joe is a *good cobbler*. That makes Joe a cobbler. It does **not** make Joe good at everything.

## Facts

- is(Joe, (good, cobbler))
- is(Mia, (tired, baker))

## Rules

### trade(?person, ?trade) if

- is(?person, (?quality, ?trade))

### skilled(?person, ?trade) if

- is(?person, (good, ?trade))

## Questions

- trade(?person, ?trade)
- skilled(?person, ?trade)

## Checks

### skilled(?person, ?trade) only if

- trade(?person, ?trade)
- is(?person, ?words)
- good in ?words

### trade(?person, ?trade) only if

- is(?person, ?words)
- ?trade in ?words
- ?trade != good

## Expectations

- [x] trade(Joe, cobbler)
- [x] skilled(Joe, cobbler)
- [x] trade(Mia, baker)
- [ ] skilled(Mia, baker)
