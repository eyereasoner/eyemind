<!-- A newsroom writes down what its sources say, without believing all of it. Shows claims as lists, which a rule
     opens only for a trusted source. A claim keeps the names that the source used. -->

# What can we print as a fact?

Everybody says something. We write down **who** said it, and print it only when we trust them.

## Facts

- says(wire, (Acme, acquired, WidgetCo))
- says(blog, (Acme, acquired, WidgetCo))
- says(blog, (WidgetCo, acquired, GadgetInc))
- says(tabloid, (someone, leaked, memo))

- trusted(wire)

Somebody without a name.

- unnamed(someone)

We know this ourselves. No source said it.

- same(Acme, Acme Corporation)

## Rules

Take the quotation marks off.

### acquired(?buyer, ?target) if

- says(?source, (?buyer, acquired, ?target))
- trusted(?source)

### supports(?first, ?second) if

- says(?first, ?claim)
- says(?second, ?claim)
- ?first != ?second

### leak(?source, ?what) if

- says(?source, (?who, leaked, ?what))

### culprit(?source, ?who) if

- says(?source, (?who, leaked, ?what))
- not unnamed(?who)

A claim about Acme is not a claim about Acme Corporation, although we know that they are the same.

### mentions(?source, ?other) if

- same(?name, ?other)
- says(?source, ?claim)
- ?other in ?claim

## Questions

- acquired(?buyer, ?target)
- supports(?first, ?second)
- leak(?source, ?what)
- culprit(?source, ?who)
- mentions(?source, ?other)

## Checks

### acquired(?buyer, ?target) only if

- says(wire, (?buyer, acquired, ?target))

Support goes both ways.

### supports(?first, ?second) only if

- supports(?second, ?first)
- count(supports(?first, ?first)) = 0

## Expectations

- [ ] culprit(someone, tabloid)
- [ ] mentions(blog, Acme)
- [x] acquired(Acme, WidgetCo)
- [ ] acquired(WidgetCo, GadgetInc)
- [x] supports(blog, wire)
- [x] leak(tabloid, memo)
- [ ] culprit(tabloid, someone)
- [ ] mentions(wire, Acme Corporation)
