<!-- A pointer analysis of five lines of a program: x = &a, z = &b, y = x, *y = z, q = *x and r = q. Shows two
     relations that need each other, and recursion that ends when nothing new appears. -->

# What does q point to?

The program stores something through the name `y` and reads it back through the name `x`. Are they **the same place**?

## Facts

- address(x, a)
- address(z, b)

- copy(y, x)
- store(y, z)
- load(q, x)
- copy(r, q)

## Rules

### points(?name, ?object) if

- address(?name, ?object)

### points(?to, ?object) if

- copy(?to, ?from)
- points(?from, ?object)

What lies in the object that we store into?

### holds(?object, ?value) if

- store(?pointer, ?name)
- points(?pointer, ?object)
- points(?name, ?value)

### points(?to, ?value) if

- load(?to, ?pointer)
- points(?pointer, ?object)
- holds(?object, ?value)

Two names for one object.

### same(?one, ?other, ?object) if

- points(?one, ?object)
- points(?other, ?object)
- ?one != ?other

## Questions

- points(?name, ?object)
- holds(?object, ?value)
- same(x, ?other, ?object)

## Checks

Every object has an address that some line took.

### points(?name, ?object) only if

- address(?any, ?object)

### same(?one, ?other, ?object) only if

- points(?other, ?object)
- same(?other, ?one, ?object)

## Expectations

- [x] points(q, b)
- [x] points(r, b)
- [x] holds(a, b)
- [x] same(x, y, a)
- [ ] same(x, x, a)
- [ ] points(x, b)
- [ ] points(q, a)
