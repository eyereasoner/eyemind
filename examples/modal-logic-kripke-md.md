<!-- Four places with one-way roads. Possible means: at some next place. Necessary means: at every next place. Shows `not` for
     what holds everywhere, and a formula inside another one. -->

# What is possible, and what is necessary?

You stand at a crossroads and see only the **next** places.

## Facts

- road(w0, w1)
- road(w0, w2)
- road(w1, w1)
- road(w1, w3)
- road(w2, w2)
- road(w3, w3)

- is(w1, clear)
- is(w2, clear)
- is(w3, clear)
- is(w2, repaired)

- word(clear)
- word(repaired)

## Rules

### place(?from) if

- road(?from, ?to)

### possible(?place, ?word) if

- road(?place, ?next)
- is(?next, ?word)

A road to a place where it is not so is a way to avoid it.

### avoidable(?place, ?word) if

- road(?place, ?next)
- word(?word)
- not is(?next, ?word)

### necessary(?place, ?word) if

- place(?place)
- word(?word)
- not avoidable(?place, ?word)

Two steps away: a place from where it is necessary.

### reachable(?place, ?word) if

- road(?place, ?next)
- necessary(?next, ?word)

## Questions

- necessary(w0, ?word)
- possible(w0, ?word)
- possible(w1, ?word)
- reachable(w0, ?word)

## Checks

Every place here has a road, so what is necessary is possible too.

### necessary(?place, ?word) only if

- possible(?place, ?word)
- count(avoidable(?place, ?word)) = 0

### possible(?place, ?word) only if

- road(?place, ?next)
- is(?next, ?word)

## Expectations

- [x] necessary(w0, clear)
- [x] possible(w0, repaired)
- [ ] necessary(w0, repaired)
- [x] possible(w1, clear)
- [ ] possible(w1, repaired)
- [x] reachable(w0, repaired)
- [x] avoidable(w0, repaired)
