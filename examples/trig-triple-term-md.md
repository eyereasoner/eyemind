<!-- Two notebooks with claims. An accepted claim becomes a fact in the notebook that it came from. Shows a quoted sentence as a
     list, next to a place for its source. -->

# A fact according to whom?

One notebook says that Bob knows Carol, and the other says that he does not know her at all. **Both can be right about what they say.**

## Facts

Who claims something, what, and in which notebook.

- claims(Alice, (Bob, knows, Carol), the red notebook)
- claims(Eve, (Bob, avoids, Carol), the blue notebook)
- claims(Eve, (Bob, knows, Dan), the blue notebook)

In each notebook we accept one person.

- accepts(the red notebook, Alice)
- accepts(the blue notebook, Eve)

## Rules

### holds(?s, ?p, ?o, ?notebook) if

- claims(?who, (?s, ?p, ?o), ?notebook)
- accepts(?notebook, ?who)

Something that all notebooks say.

### agreed(?s, ?p, ?o) if

- holds(?s, ?p, ?o, the red notebook)
- holds(?s, ?p, ?o, the blue notebook)

## Questions

- holds(?s, ?p, ?o, ?notebook)
- agreed(?s, ?p, ?o)

## Checks

### holds(?s, ?p, ?o, ?notebook) only if

- count(claims(?who, (?s, ?p, ?o), ?notebook)) > 0
- count(accepts(?notebook, ?who)) = 1

## Expectations

- [x] holds(Bob, knows, Carol, the red notebook)
- [ ] holds(Bob, knows, Carol, the blue notebook)
- [x] holds(Bob, knows, Dan, the blue notebook)
- [ ] agreed(Bob, knows, Carol)
- [ ] agreed(Bob, knows, Dan)
- [ ] agreed(Bob, avoids, Carol)
