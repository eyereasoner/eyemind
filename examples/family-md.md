<!-- A family records parent and child pairs. Two rules find Alice's descendants
     across three generations and test a claim about the other branch. -->

# Three generations

Who descends from **Alice**? Follow each branch as far as the records go.

## Facts

Alice is a parent of Ben, and so on.

- parent(Alice, Ben)
- parent(Alice, Cleo)
- parent(Ben, Dana)
- parent(Dana, Eli)
- parent(Cleo, Finn)

## Rules

A parent is an ancestor. The second rule extends that relationship one generation at a time.

### ancestor(?person, ?child) if

- parent(?person, ?child)

### ancestor(?person, ?child) if

- ancestor(?person, ?middle)
- parent(?middle, ?child)

## Questions

- ancestor(Alice, ?descendant)
- ancestor(Ben, Finn)

## Checks

Look from both ends. An ancestor has a child, a descendant has a parent, and
nobody descends from a descendant.

### ancestor(?person, ?descendant) only if

- parent(?person, ?child)
- parent(?parent, ?descendant)
- not ancestor(?descendant, ?person)

## Expectations

- [x] ancestor(Alice, Eli)
- [x] ancestor(Cleo, Finn)
- [ ] ancestor(Ben, Finn)
