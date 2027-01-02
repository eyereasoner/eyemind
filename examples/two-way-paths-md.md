<!-- Four towns and roads that go both ways. Shows a rule that makes a path out of two paths: it uses its own answers, and still the
     page is ready after a while. -->

# Will we drive in circles?

From b to d, and back, and again. You can go on for ever. But **there are only four towns**.

## Facts

- road(a, b)
- road(a, c)
- road(b, d)
- road(c, d)

## Rules

### path(?from, ?to) if

- road(?from, ?to)

### path(?from, ?to) if

- road(?to, ?from)

Two paths make a path.

### path(?from, ?to) if

- path(?from, ?via)
- path(?via, ?to)

## Questions

- path(b, ?to)

## Checks

What goes there also comes back, and every town can be reached.

### path(?from, ?to) only if

- path(?to, ?from)
- count(path(?from, ?any)) = 4

## Expectations

- [x] path(b, c)
- [x] path(b, b)
