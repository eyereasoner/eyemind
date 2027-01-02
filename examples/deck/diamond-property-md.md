# Meeting again after a fork in Logic Markdown

*Two friends part at a crossing, and standing still helps them only if there was one road.*

[diamond-property-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/diamond-property-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diamond-property-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diamond-property-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diamond-property-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=diamond-property-md)

## The question

When two steps leave one node, can their targets reach a common node
in one further step each? How do the answers change when each node
gets a self-step?

## Intuitive answer

For the fork that is joined, yes, and for the open one, no. You and a friend part at a crossing. Can you meet again
after one more step each? With a self-step you are also allowed to stand still. That helps when there was only one
road, because the one who is there can wait. It does not help when two roads run apart.

## Historical background

Marc Bezem formalized preservation of the diamond property under
reflexive closure as an example of coherent reasoning. The general
argument reduces to cases according to which steps are self-steps.
[Bezem's formalization in Isabelle](https://isabelle.in.tum.de/library/HOL/HOL-Examples/Coherent.html)

## What we tell eyemind

Every rule has the map in it, and whether you may wait. So the three maps stay apart, and the same rules serve both ways.

```markdown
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
```

## What eyemind concludes

```text
### holds(?map, ?way)

- holds(joined, wait)
- holds(joined, walk)
- holds(single, wait)

### fails(?map, ?way)

- fails(open, wait)
- fails(open, walk)
- fails(single, walk)

### meet(joined, wait, left, right, ?where)

- meet(joined, wait, left, right, tip)
```

On the joined map you always meet again, at the tip. With a single road you meet only if one of you can wait. On the open map two roads run apart, and nothing helps.

## What the proof establishes

The verdict is **checked**. The checker goes through every pair of steps on each map. That is a proof for these three maps, and not for all maps.

## Try it

```sh
node bin/eyemind.js examples/diamond-property-md.md
node bin/eyemind.js --prove-and-check --to md examples/diamond-property-md.md
```

Add `- step(open, left, right)` and remove the expectations. Now one friend can walk to the other, and waiting is enough to meet.
