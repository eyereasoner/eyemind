<!-- Two relations are each other's opposite, and one fact is given. Shows one rule that turns around every pair of relations in
     a table, as `owl:inverseOf` does in the Web Ontology Language. -->

# Who is Bob's parent?

We only know that Alice is a parent of Bob. And that *child of* is **the other way round**.

## Facts

- opposite("parent of", "child of")
- opposite("teacher of", "pupil of")

- says(Alice, "parent of", Bob)
- says(Carol, "teacher of", Bob)

## Rules

Turn a sentence around, in both directions.

### says(?y, ?other, ?x) if

- opposite(?one, ?other)
- says(?x, ?one, ?y)

### says(?y, ?one, ?x) if

- opposite(?one, ?other)
- says(?x, ?other, ?y)

### parent(?child, ?parent) if

- says(?child, "child of", ?parent)

## Questions

- says(Bob, ?relation, ?who)
- parent(?child, ?parent)

## Checks

### parent(?child, ?parent) only if

- says(?parent, "parent of", ?child)

### says(?x, ?relation, ?y) only if

- says(?y, ?opposite, ?x)
- ?opposite != ?relation

## Expectations

- [x] parent(Bob, Alice)
- [x] says(Bob, "pupil of", Carol)
- [ ] parent(Alice, Bob)
- [x] says(Alice, "parent of", Bob)
