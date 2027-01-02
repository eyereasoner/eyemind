<!-- A small vocabulary says how words hang together: a cat is a mammal, and who is a parent of somebody is related
     to them. Shows rules that read the vocabulary as data, with the property as a value, after
     RDF Schema (W3C). -->

# What do the words already say?

Koko is a cat. Alice is the parent of Bob. **Six more facts** follow from the words alone.

## Facts

The vocabulary.

- says(cat, is a kind of, mammal)
- says(mammal, is a kind of, animal)
- says(is a parent of, is a way to say, is related to)
- says(is a parent of, is said of a, person)
- says(is a parent of, leads to a, person)

The facts.

- says(Koko, is a, cat)
- says(Alice, is a parent of, Bob)

## Rules

### holds(?s, ?p, ?o) if

- says(?s, ?p, ?o)

A kind of a kind is a kind.

### holds(?a, is a kind of, ?c) if

- holds(?a, is a kind of, ?b)
- holds(?b, is a kind of, ?c)

### holds(?x, is a, ?b) if

- holds(?x, is a, ?a)
- holds(?a, is a kind of, ?b)

Whatever holds with a narrow word also holds with a wide one.

### holds(?s, ?q, ?o) if

- holds(?s, ?p, ?o)
- holds(?p, is a way to say, ?q)

Who a word is said of, and whom it leads to.

### holds(?s, is a, ?class) if

- holds(?s, ?p, ?o)
- holds(?p, is said of a, ?class)

### holds(?o, is a, ?class) if

- holds(?s, ?p, ?o)
- holds(?p, leads to a, ?class)

### new(?s, ?p, ?o) if

- holds(?s, ?p, ?o)
- not says(?s, ?p, ?o)

## Questions

- new(?s, ?p, ?o)

## Checks

None of these facts stood there already.

### new(?s, ?p, ?o) only if

- count(says(?s, ?p, ?o)) = 0
- holds(?s, ?p, ?o)

## Expectations

- [x] new(Koko, is a, animal)
- [x] new(Alice, is related to, Bob)
- [x] new(Bob, is a, person)
- [x] new(Koko, is a, mammal)
- [x] new(Alice, is a, person)
- [x] new(cat, is a kind of, animal)
- [ ] new(Koko, is a, person)
- [ ] new(Koko, is a, cat)
- [ ] new(Bob, is related to, Alice)
