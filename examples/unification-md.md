<!-- Three small puzzles with patterns: split a list in all ways, see whether a pair has two equal values, and take a
     list apart. Shows how a pattern gives its variables a value, and that one variable has one value. -->

# What goes into the blanks?

Hold a form with blanks against a filled-in one. You can read off what belongs in **each blank**, or see that they do not fit.

## Facts

- list(letters, (a, b))
- list(longer, (a, b, c))

- most(10)

- pair(first, same, same)
- pair(second, left, right)

## Rules

Everything may still be in the back part. Then move one value after the other to the front.

### move(?name, 0, (), ?list) if

- list(?name, ?list)

### move(?name, ?next, (...?front, ?value), ?back) if

- move(?name, ?n, ?front, (?value, ...?back))
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

### split(?name, ?front, ?back) if

- move(?name, ?n, ?front, ?back)

### equal(?name) if

- pair(?name, ?value, ?value)

### parts(?name, ?first, ?rest) if

- list(?name, (?first, ...?rest))

## Questions

- split(letters, ?front, ?back)
- equal(?name)
- parts(longer, ?first, ?rest)

## Checks

Front and back have all values together.

### split(?name, ?front, ?back) only if

- list(?name, ?list)
- length(?front) + length(?back) = length(?list)

### equal(?name) only if

- pair(?name, ?one, ?other)
- ?one = ?other

## Expectations

- [x] split(letters, (), (a, b))
- [x] split(letters, (a), (b))
- [x] split(letters, (a, b), ())
- [ ] split(letters, (b), (a))
- [x] equal(first)
- [ ] equal(second)
- [x] parts(longer, a, (b, c))
