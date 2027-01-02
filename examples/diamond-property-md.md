<!-- Two steps leave the same place. Can both reach one place in one step more? Shows `not` over a pair that never meets, on three small
     maps, with and without standing still. For the general theorem, see Marc Bezem's Coherent theory in Isabelle. -->

# Will we meet again?

You and a friend part at a crossing. Each takes **one more step**. Can you both be in the same place?

## Facts

- step(joined, root, left)
- step(joined, root, right)
- step(joined, left, tip)
- step(joined, right, tip)
- step(joined, tip, tip)

- step(single, root, left)

- step(open, root, left)
- step(open, root, right)

- way(walk)
- way(wait)

## Rules

### place(?map, ?x) if

- step(?map, ?x, ?y)

### place(?map, ?y) if

- step(?map, ?x, ?y)

Whoever may wait can also stay where they are.

### goes(?map, ?way, ?x, ?y) if

- step(?map, ?x, ?y)
- way(?way)

### goes(?map, wait, ?x, ?x) if

- place(?map, ?x)

### meet(?map, ?way, ?y, ?z, ?w) if

- goes(?map, ?way, ?y, ?w)
- goes(?map, ?way, ?z, ?w)

### together(?map, ?way, ?y, ?z) if

- meet(?map, ?way, ?y, ?z, ?w)

### apart(?map, ?way, ?y, ?z) if

- goes(?map, ?way, ?x, ?y)
- goes(?map, ?way, ?x, ?z)
- not together(?map, ?way, ?y, ?z)

### fails(?map, ?way) if

- apart(?map, ?way, ?y, ?z)

### holds(?map, ?way) if

- place(?map, ?x)
- way(?way)
- not fails(?map, ?way)

## Questions

- holds(?map, ?way)
- fails(?map, ?way)
- meet(joined, wait, left, right, ?where)

## Checks

Standing still never makes it worse.

### holds(?map, walk) only if

- holds(?map, wait)

### fails(?map, ?way) only if

- count(holds(?map, ?way)) = 0
- way(?way)

### apart(?map, ?way, ?y, ?z) only if

- count(meet(?map, ?way, ?y, ?z, ?w)) = 0
- apart(?map, ?way, ?z, ?y)

## Expectations

- [x] holds(joined, walk)
- [x] holds(joined, wait)
- [ ] holds(single, walk)
- [x] holds(single, wait)
- [ ] holds(left, wait)
- [x] fails(open, walk)
- [x] fails(open, wait)
- [x] meet(joined, wait, left, right, tip)
- [ ] meet(joined, walk, left, right, root)
