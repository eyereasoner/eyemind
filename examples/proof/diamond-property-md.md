# Proof in Logic Markdown

## Answers

### holds(?map, ?way)

- holds(joined, walk)
- holds(joined, wait)
- holds(single, wait)

### fails(?map, ?way)

- fails(single, walk)
- fails(open, walk)
- fails(open, wait)

### meet(joined, wait, left, right, ?where)

- meet(joined, wait, left, right, tip)

## Check results

### holds(?map, walk)

- [x] holds(joined, walk)

### fails(?map, ?way)

- [x] fails(single, walk)
- [x] fails(open, walk)
- [x] fails(open, wait)

### apart(?map, ?way, ?y, ?z)

- [x] apart(single, walk, left, left)
- [x] apart(open, walk, left, left)
- [x] apart(open, walk, left, right)
- [x] apart(open, wait, left, right)
- [x] apart(open, walk, right, left)
- [x] apart(open, walk, right, right)
- [x] apart(open, wait, right, left)

## Steps

### question 1(joined, walk)

Clause 20, line 72:

?map = joined, ?way = walk

- holds(joined, walk)

### holds(joined, walk)

Clause 19, line 64:

?map = joined, ?x = root, ?way = walk

- place(joined, root)
- way(walk)
- not fails(joined, walk)

### place(joined, root)

Clause 11, line 26:

?map = joined, ?x = root, ?y = left

- step(joined, root, left)

### question 1(joined, wait)

Clause 20, line 72:

?map = joined, ?way = wait

- holds(joined, wait)

### holds(joined, wait)

Clause 19, line 64:

?map = joined, ?x = root, ?way = wait

- place(joined, root)
- way(wait)
- not fails(joined, wait)

### question 1(single, wait)

Clause 20, line 72:

?map = single, ?way = wait

- holds(single, wait)

### holds(single, wait)

Clause 19, line 64:

?map = single, ?x = root, ?way = wait

- place(single, root)
- way(wait)
- not fails(single, wait)

### place(single, root)

Clause 11, line 26:

?map = single, ?x = root, ?y = left

- step(single, root, left)

### place(joined, left)

Clause 11, line 26:

?map = joined, ?x = left, ?y = tip

- step(joined, left, tip)

### place(joined, right)

Clause 11, line 26:

?map = joined, ?x = right, ?y = tip

- step(joined, right, tip)

### place(joined, tip)

Clause 11, line 26:

?map = joined, ?x = tip, ?y = tip

- step(joined, tip, tip)

### place(open, root)

Clause 11, line 26:

?map = open, ?x = root, ?y = left

- step(open, root, left)

### place(single, left)

Clause 12, line 30:

?map = single, ?x = root, ?y = left

- step(single, root, left)

### place(open, left)

Clause 12, line 30:

?map = open, ?x = root, ?y = left

- step(open, root, left)

### place(open, right)

Clause 12, line 30:

?map = open, ?x = root, ?y = right

- step(open, root, right)

### fails(single, walk)

Clause 18, line 60:

?map = single, ?way = walk, ?y = left, ?z = left

- apart(single, walk, left, left)

### apart(single, walk, left, left)

Clause 17, line 54:

?map = single, ?way = walk, ?x = root, ?y = left, ?z = left

- goes(single, walk, root, left)
- goes(single, walk, root, left)
- not together(single, walk, left, left)

### goes(single, walk, root, left)

Clause 13, line 36:

?map = single, ?x = root, ?y = left, ?way = walk

- step(single, root, left)
- way(walk)

### fails(open, walk)

Clause 18, line 60:

?map = open, ?way = walk, ?y = left, ?z = left

- apart(open, walk, left, left)

### apart(open, walk, left, left)

Clause 17, line 54:

?map = open, ?way = walk, ?x = root, ?y = left, ?z = left

- goes(open, walk, root, left)
- goes(open, walk, root, left)
- not together(open, walk, left, left)

### goes(open, walk, root, left)

Clause 13, line 36:

?map = open, ?x = root, ?y = left, ?way = walk

- step(open, root, left)
- way(walk)

### fails(open, wait)

Clause 18, line 60:

?map = open, ?way = wait, ?y = left, ?z = right

- apart(open, wait, left, right)

### apart(open, wait, left, right)

Clause 17, line 54:

?map = open, ?way = wait, ?x = root, ?y = left, ?z = right

- goes(open, wait, root, left)
- goes(open, wait, root, right)
- not together(open, wait, left, right)

### goes(open, wait, root, left)

Clause 13, line 36:

?map = open, ?x = root, ?y = left, ?way = wait

- step(open, root, left)
- way(wait)

### goes(open, wait, root, right)

Clause 13, line 36:

?map = open, ?x = root, ?y = right, ?way = wait

- step(open, root, right)
- way(wait)

### apart(open, walk, left, right)

Clause 17, line 54:

?map = open, ?way = walk, ?x = root, ?y = left, ?z = right

- goes(open, walk, root, left)
- goes(open, walk, root, right)
- not together(open, walk, left, right)

### goes(open, walk, root, right)

Clause 13, line 36:

?map = open, ?x = root, ?y = right, ?way = walk

- step(open, root, right)
- way(walk)

### apart(open, walk, right, left)

Clause 17, line 54:

?map = open, ?way = walk, ?x = root, ?y = right, ?z = left

- goes(open, walk, root, right)
- goes(open, walk, root, left)
- not together(open, walk, right, left)

### apart(open, walk, right, right)

Clause 17, line 54:

?map = open, ?way = walk, ?x = root, ?y = right, ?z = right

- goes(open, walk, root, right)
- goes(open, walk, root, right)
- not together(open, walk, right, right)

### apart(open, wait, right, left)

Clause 17, line 54:

?map = open, ?way = wait, ?x = root, ?y = right, ?z = left

- goes(open, wait, root, right)
- goes(open, wait, root, left)
- not together(open, wait, right, left)

### goes(joined, walk, root, left)

Clause 13, line 36:

?map = joined, ?x = root, ?y = left, ?way = walk

- step(joined, root, left)
- way(walk)

### goes(joined, wait, root, left)

Clause 13, line 36:

?map = joined, ?x = root, ?y = left, ?way = wait

- step(joined, root, left)
- way(wait)

### goes(joined, walk, root, right)

Clause 13, line 36:

?map = joined, ?x = root, ?y = right, ?way = walk

- step(joined, root, right)
- way(walk)

### goes(joined, wait, root, right)

Clause 13, line 36:

?map = joined, ?x = root, ?y = right, ?way = wait

- step(joined, root, right)
- way(wait)

### goes(joined, walk, left, tip)

Clause 13, line 36:

?map = joined, ?x = left, ?y = tip, ?way = walk

- step(joined, left, tip)
- way(walk)

### goes(joined, wait, left, tip)

Clause 13, line 36:

?map = joined, ?x = left, ?y = tip, ?way = wait

- step(joined, left, tip)
- way(wait)

### goes(joined, walk, right, tip)

Clause 13, line 36:

?map = joined, ?x = right, ?y = tip, ?way = walk

- step(joined, right, tip)
- way(walk)

### goes(joined, wait, right, tip)

Clause 13, line 36:

?map = joined, ?x = right, ?y = tip, ?way = wait

- step(joined, right, tip)
- way(wait)

### goes(joined, walk, tip, tip)

Clause 13, line 36:

?map = joined, ?x = tip, ?y = tip, ?way = walk

- step(joined, tip, tip)
- way(walk)

### goes(joined, wait, tip, tip)

Clause 13, line 36:

?map = joined, ?x = tip, ?y = tip, ?way = wait

- step(joined, tip, tip)
- way(wait)

### goes(single, wait, root, left)

Clause 13, line 36:

?map = single, ?x = root, ?y = left, ?way = wait

- step(single, root, left)
- way(wait)

### goes(joined, wait, root, root)

Clause 14, line 41:

?map = joined, ?x = root

- place(joined, root)

### goes(joined, wait, left, left)

Clause 14, line 41:

?map = joined, ?x = left

- place(joined, left)

### goes(joined, wait, right, right)

Clause 14, line 41:

?map = joined, ?x = right

- place(joined, right)

### goes(single, wait, root, root)

Clause 14, line 41:

?map = single, ?x = root

- place(single, root)

### goes(open, wait, root, root)

Clause 14, line 41:

?map = open, ?x = root

- place(open, root)

### goes(single, wait, left, left)

Clause 14, line 41:

?map = single, ?x = left

- place(single, left)

### goes(open, wait, left, left)

Clause 14, line 41:

?map = open, ?x = left

- place(open, left)

### goes(open, wait, right, right)

Clause 14, line 41:

?map = open, ?x = right

- place(open, right)

### together(joined, walk, root, root)

Clause 16, line 50:

?map = joined, ?way = walk, ?y = root, ?z = root, ?w = left

- meet(joined, walk, root, root, left)

### meet(joined, walk, root, root, left)

Clause 15, line 45:

?map = joined, ?way = walk, ?y = root, ?w = left, ?z = root

- goes(joined, walk, root, left)
- goes(joined, walk, root, left)

### together(joined, wait, root, root)

Clause 16, line 50:

?map = joined, ?way = wait, ?y = root, ?z = root, ?w = left

- meet(joined, wait, root, root, left)

### meet(joined, wait, root, root, left)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = root, ?w = left, ?z = root

- goes(joined, wait, root, left)
- goes(joined, wait, root, left)

### together(joined, wait, root, left)

Clause 16, line 50:

?map = joined, ?way = wait, ?y = root, ?z = left, ?w = left

- meet(joined, wait, root, left, left)

### meet(joined, wait, root, left, left)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = root, ?w = left, ?z = left

- goes(joined, wait, root, left)
- goes(joined, wait, left, left)

### together(joined, wait, root, right)

Clause 16, line 50:

?map = joined, ?way = wait, ?y = root, ?z = right, ?w = right

- meet(joined, wait, root, right, right)

### meet(joined, wait, root, right, right)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = root, ?w = right, ?z = right

- goes(joined, wait, root, right)
- goes(joined, wait, right, right)

### together(joined, walk, left, left)

Clause 16, line 50:

?map = joined, ?way = walk, ?y = left, ?z = left, ?w = tip

- meet(joined, walk, left, left, tip)

### meet(joined, walk, left, left, tip)

Clause 15, line 45:

?map = joined, ?way = walk, ?y = left, ?w = tip, ?z = left

- goes(joined, walk, left, tip)
- goes(joined, walk, left, tip)

### together(joined, walk, left, right)

Clause 16, line 50:

?map = joined, ?way = walk, ?y = left, ?z = right, ?w = tip

- meet(joined, walk, left, right, tip)

### meet(joined, walk, left, right, tip)

Clause 15, line 45:

?map = joined, ?way = walk, ?y = left, ?w = tip, ?z = right

- goes(joined, walk, left, tip)
- goes(joined, walk, right, tip)

### together(joined, walk, left, tip)

Clause 16, line 50:

?map = joined, ?way = walk, ?y = left, ?z = tip, ?w = tip

- meet(joined, walk, left, tip, tip)

### meet(joined, walk, left, tip, tip)

Clause 15, line 45:

?map = joined, ?way = walk, ?y = left, ?w = tip, ?z = tip

- goes(joined, walk, left, tip)
- goes(joined, walk, tip, tip)

### together(joined, wait, left, left)

Clause 16, line 50:

?map = joined, ?way = wait, ?y = left, ?z = left, ?w = tip

- meet(joined, wait, left, left, tip)

### meet(joined, wait, left, left, tip)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = left, ?w = tip, ?z = left

- goes(joined, wait, left, tip)
- goes(joined, wait, left, tip)

### together(joined, wait, left, right)

Clause 16, line 50:

?map = joined, ?way = wait, ?y = left, ?z = right, ?w = tip

- meet(joined, wait, left, right, tip)

### meet(joined, wait, left, right, tip)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = left, ?w = tip, ?z = right

- goes(joined, wait, left, tip)
- goes(joined, wait, right, tip)

### together(joined, wait, left, tip)

Clause 16, line 50:

?map = joined, ?way = wait, ?y = left, ?z = tip, ?w = tip

- meet(joined, wait, left, tip, tip)

### meet(joined, wait, left, tip, tip)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = left, ?w = tip, ?z = tip

- goes(joined, wait, left, tip)
- goes(joined, wait, tip, tip)

### together(joined, walk, right, left)

Clause 16, line 50:

?map = joined, ?way = walk, ?y = right, ?z = left, ?w = tip

- meet(joined, walk, right, left, tip)

### meet(joined, walk, right, left, tip)

Clause 15, line 45:

?map = joined, ?way = walk, ?y = right, ?w = tip, ?z = left

- goes(joined, walk, right, tip)
- goes(joined, walk, left, tip)

### together(joined, walk, right, right)

Clause 16, line 50:

?map = joined, ?way = walk, ?y = right, ?z = right, ?w = tip

- meet(joined, walk, right, right, tip)

### meet(joined, walk, right, right, tip)

Clause 15, line 45:

?map = joined, ?way = walk, ?y = right, ?w = tip, ?z = right

- goes(joined, walk, right, tip)
- goes(joined, walk, right, tip)

### together(joined, walk, right, tip)

Clause 16, line 50:

?map = joined, ?way = walk, ?y = right, ?z = tip, ?w = tip

- meet(joined, walk, right, tip, tip)

### meet(joined, walk, right, tip, tip)

Clause 15, line 45:

?map = joined, ?way = walk, ?y = right, ?w = tip, ?z = tip

- goes(joined, walk, right, tip)
- goes(joined, walk, tip, tip)

### together(joined, wait, right, left)

Clause 16, line 50:

?map = joined, ?way = wait, ?y = right, ?z = left, ?w = tip

- meet(joined, wait, right, left, tip)

### meet(joined, wait, right, left, tip)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = right, ?w = tip, ?z = left

- goes(joined, wait, right, tip)
- goes(joined, wait, left, tip)

### together(joined, wait, right, right)

Clause 16, line 50:

?map = joined, ?way = wait, ?y = right, ?z = right, ?w = tip

- meet(joined, wait, right, right, tip)

### meet(joined, wait, right, right, tip)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = right, ?w = tip, ?z = right

- goes(joined, wait, right, tip)
- goes(joined, wait, right, tip)

### together(joined, wait, right, tip)

Clause 16, line 50:

?map = joined, ?way = wait, ?y = right, ?z = tip, ?w = tip

- meet(joined, wait, right, tip, tip)

### meet(joined, wait, right, tip, tip)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = right, ?w = tip, ?z = tip

- goes(joined, wait, right, tip)
- goes(joined, wait, tip, tip)

### together(joined, walk, tip, left)

Clause 16, line 50:

?map = joined, ?way = walk, ?y = tip, ?z = left, ?w = tip

- meet(joined, walk, tip, left, tip)

### meet(joined, walk, tip, left, tip)

Clause 15, line 45:

?map = joined, ?way = walk, ?y = tip, ?w = tip, ?z = left

- goes(joined, walk, tip, tip)
- goes(joined, walk, left, tip)

### together(joined, walk, tip, right)

Clause 16, line 50:

?map = joined, ?way = walk, ?y = tip, ?z = right, ?w = tip

- meet(joined, walk, tip, right, tip)

### meet(joined, walk, tip, right, tip)

Clause 15, line 45:

?map = joined, ?way = walk, ?y = tip, ?w = tip, ?z = right

- goes(joined, walk, tip, tip)
- goes(joined, walk, right, tip)

### together(joined, walk, tip, tip)

Clause 16, line 50:

?map = joined, ?way = walk, ?y = tip, ?z = tip, ?w = tip

- meet(joined, walk, tip, tip, tip)

### meet(joined, walk, tip, tip, tip)

Clause 15, line 45:

?map = joined, ?way = walk, ?y = tip, ?w = tip, ?z = tip

- goes(joined, walk, tip, tip)
- goes(joined, walk, tip, tip)

### together(joined, wait, tip, left)

Clause 16, line 50:

?map = joined, ?way = wait, ?y = tip, ?z = left, ?w = tip

- meet(joined, wait, tip, left, tip)

### meet(joined, wait, tip, left, tip)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = tip, ?w = tip, ?z = left

- goes(joined, wait, tip, tip)
- goes(joined, wait, left, tip)

### together(joined, wait, tip, right)

Clause 16, line 50:

?map = joined, ?way = wait, ?y = tip, ?z = right, ?w = tip

- meet(joined, wait, tip, right, tip)

### meet(joined, wait, tip, right, tip)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = tip, ?w = tip, ?z = right

- goes(joined, wait, tip, tip)
- goes(joined, wait, right, tip)

### together(joined, wait, tip, tip)

Clause 16, line 50:

?map = joined, ?way = wait, ?y = tip, ?z = tip, ?w = tip

- meet(joined, wait, tip, tip, tip)

### meet(joined, wait, tip, tip, tip)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = tip, ?w = tip, ?z = tip

- goes(joined, wait, tip, tip)
- goes(joined, wait, tip, tip)

### together(single, walk, root, root)

Clause 16, line 50:

?map = single, ?way = walk, ?y = root, ?z = root, ?w = left

- meet(single, walk, root, root, left)

### meet(single, walk, root, root, left)

Clause 15, line 45:

?map = single, ?way = walk, ?y = root, ?w = left, ?z = root

- goes(single, walk, root, left)
- goes(single, walk, root, left)

### together(single, wait, root, root)

Clause 16, line 50:

?map = single, ?way = wait, ?y = root, ?z = root, ?w = left

- meet(single, wait, root, root, left)

### meet(single, wait, root, root, left)

Clause 15, line 45:

?map = single, ?way = wait, ?y = root, ?w = left, ?z = root

- goes(single, wait, root, left)
- goes(single, wait, root, left)

### together(single, wait, root, left)

Clause 16, line 50:

?map = single, ?way = wait, ?y = root, ?z = left, ?w = left

- meet(single, wait, root, left, left)

### meet(single, wait, root, left, left)

Clause 15, line 45:

?map = single, ?way = wait, ?y = root, ?w = left, ?z = left

- goes(single, wait, root, left)
- goes(single, wait, left, left)

### together(open, walk, root, root)

Clause 16, line 50:

?map = open, ?way = walk, ?y = root, ?z = root, ?w = left

- meet(open, walk, root, root, left)

### meet(open, walk, root, root, left)

Clause 15, line 45:

?map = open, ?way = walk, ?y = root, ?w = left, ?z = root

- goes(open, walk, root, left)
- goes(open, walk, root, left)

### together(open, wait, root, root)

Clause 16, line 50:

?map = open, ?way = wait, ?y = root, ?z = root, ?w = left

- meet(open, wait, root, root, left)

### meet(open, wait, root, root, left)

Clause 15, line 45:

?map = open, ?way = wait, ?y = root, ?w = left, ?z = root

- goes(open, wait, root, left)
- goes(open, wait, root, left)

### together(open, wait, root, left)

Clause 16, line 50:

?map = open, ?way = wait, ?y = root, ?z = left, ?w = left

- meet(open, wait, root, left, left)

### meet(open, wait, root, left, left)

Clause 15, line 45:

?map = open, ?way = wait, ?y = root, ?w = left, ?z = left

- goes(open, wait, root, left)
- goes(open, wait, left, left)

### together(open, wait, root, right)

Clause 16, line 50:

?map = open, ?way = wait, ?y = root, ?z = right, ?w = right

- meet(open, wait, root, right, right)

### meet(open, wait, root, right, right)

Clause 15, line 45:

?map = open, ?way = wait, ?y = root, ?w = right, ?z = right

- goes(open, wait, root, right)
- goes(open, wait, right, right)

### together(joined, wait, left, root)

Clause 16, line 50:

?map = joined, ?way = wait, ?y = left, ?z = root, ?w = left

- meet(joined, wait, left, root, left)

### meet(joined, wait, left, root, left)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = left, ?w = left, ?z = root

- goes(joined, wait, left, left)
- goes(joined, wait, root, left)

### together(joined, wait, right, root)

Clause 16, line 50:

?map = joined, ?way = wait, ?y = right, ?z = root, ?w = right

- meet(joined, wait, right, root, right)

### meet(joined, wait, right, root, right)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = right, ?w = right, ?z = root

- goes(joined, wait, right, right)
- goes(joined, wait, root, right)

### together(single, wait, left, root)

Clause 16, line 50:

?map = single, ?way = wait, ?y = left, ?z = root, ?w = left

- meet(single, wait, left, root, left)

### meet(single, wait, left, root, left)

Clause 15, line 45:

?map = single, ?way = wait, ?y = left, ?w = left, ?z = root

- goes(single, wait, left, left)
- goes(single, wait, root, left)

### together(single, wait, left, left)

Clause 16, line 50:

?map = single, ?way = wait, ?y = left, ?z = left, ?w = left

- meet(single, wait, left, left, left)

### meet(single, wait, left, left, left)

Clause 15, line 45:

?map = single, ?way = wait, ?y = left, ?w = left, ?z = left

- goes(single, wait, left, left)
- goes(single, wait, left, left)

### together(open, wait, left, root)

Clause 16, line 50:

?map = open, ?way = wait, ?y = left, ?z = root, ?w = left

- meet(open, wait, left, root, left)

### meet(open, wait, left, root, left)

Clause 15, line 45:

?map = open, ?way = wait, ?y = left, ?w = left, ?z = root

- goes(open, wait, left, left)
- goes(open, wait, root, left)

### together(open, wait, left, left)

Clause 16, line 50:

?map = open, ?way = wait, ?y = left, ?z = left, ?w = left

- meet(open, wait, left, left, left)

### meet(open, wait, left, left, left)

Clause 15, line 45:

?map = open, ?way = wait, ?y = left, ?w = left, ?z = left

- goes(open, wait, left, left)
- goes(open, wait, left, left)

### together(open, wait, right, root)

Clause 16, line 50:

?map = open, ?way = wait, ?y = right, ?z = root, ?w = right

- meet(open, wait, right, root, right)

### meet(open, wait, right, root, right)

Clause 15, line 45:

?map = open, ?way = wait, ?y = right, ?w = right, ?z = root

- goes(open, wait, right, right)
- goes(open, wait, root, right)

### together(open, wait, right, right)

Clause 16, line 50:

?map = open, ?way = wait, ?y = right, ?z = right, ?w = right

- meet(open, wait, right, right, right)

### meet(open, wait, right, right, right)

Clause 15, line 45:

?map = open, ?way = wait, ?y = right, ?w = right, ?z = right

- goes(open, wait, right, right)
- goes(open, wait, right, right)

### meet(joined, walk, root, root, right)

Clause 15, line 45:

?map = joined, ?way = walk, ?y = root, ?w = right, ?z = root

- goes(joined, walk, root, right)
- goes(joined, walk, root, right)

### meet(joined, wait, root, root, right)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = root, ?w = right, ?z = root

- goes(joined, wait, root, right)
- goes(joined, wait, root, right)

### meet(open, walk, root, root, right)

Clause 15, line 45:

?map = open, ?way = walk, ?y = root, ?w = right, ?z = root

- goes(open, walk, root, right)
- goes(open, walk, root, right)

### meet(open, wait, root, root, right)

Clause 15, line 45:

?map = open, ?way = wait, ?y = root, ?w = right, ?z = root

- goes(open, wait, root, right)
- goes(open, wait, root, right)

### meet(joined, wait, root, root, root)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = root, ?w = root, ?z = root

- goes(joined, wait, root, root)
- goes(joined, wait, root, root)

### meet(joined, wait, left, left, left)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = left, ?w = left, ?z = left

- goes(joined, wait, left, left)
- goes(joined, wait, left, left)

### meet(joined, wait, right, right, right)

Clause 15, line 45:

?map = joined, ?way = wait, ?y = right, ?w = right, ?z = right

- goes(joined, wait, right, right)
- goes(joined, wait, right, right)

### meet(single, wait, root, root, root)

Clause 15, line 45:

?map = single, ?way = wait, ?y = root, ?w = root, ?z = root

- goes(single, wait, root, root)
- goes(single, wait, root, root)

### meet(open, wait, root, root, root)

Clause 15, line 45:

?map = open, ?way = wait, ?y = root, ?w = root, ?z = root

- goes(open, wait, root, root)
- goes(open, wait, root, root)

### question 2(single, walk)

Clause 22, line 73:

?map = single, ?way = walk

- fails(single, walk)

### question 2(open, walk)

Clause 22, line 73:

?map = open, ?way = walk

- fails(open, walk)

### question 2(open, wait)

Clause 22, line 73:

?map = open, ?way = wait

- fails(open, wait)

### question 3(tip)

Clause 24, line 74:

?where = tip

- meet(joined, wait, left, right, tip)

### check 1 holds(joined)

Clause 26, line 80:

?map = joined

- holds(joined, walk)
- holds(joined, wait)

### check 2 holds(single, walk)

Clause 30, line 84:

?map = single, ?way = walk, `List0` = "\[\]", `Total0` = 0

- fails(single, walk)
- way(walk)
- every "\[\]" for holds(single, walk): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(open, walk)

Clause 30, line 84:

?map = open, ?way = walk, `List0` = "\[\]", `Total0` = 0

- fails(open, walk)
- way(walk)
- every "\[\]" for holds(open, walk): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(open, wait)

Clause 30, line 84:

?map = open, ?way = wait, `List0` = "\[\]", `Total0` = 0

- fails(open, wait)
- way(wait)
- every "\[\]" for holds(open, wait): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(single, walk, left, left)

Clause 34, line 89:

?map = single, ?way = walk, ?y = left, ?z = left, ?w = ?A, `List0` = "\[\]", `Total0` = 0

- apart(single, walk, left, left)
- apart(single, walk, left, left)
- every ?A for meet(single, walk, left, left, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(open, walk, left, left)

Clause 34, line 89:

?map = open, ?way = walk, ?y = left, ?z = left, ?w = ?A, `List0` = "\[\]", `Total0` = 0

- apart(open, walk, left, left)
- apart(open, walk, left, left)
- every ?A for meet(open, walk, left, left, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(open, walk, left, right)

Clause 34, line 89:

?map = open, ?way = walk, ?y = left, ?z = right, ?w = ?A, `List0` = "\[\]", `Total0` = 0

- apart(open, walk, left, right)
- apart(open, walk, right, left)
- every ?A for meet(open, walk, left, right, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(open, wait, left, right)

Clause 34, line 89:

?map = open, ?way = wait, ?y = left, ?z = right, ?w = ?A, `List0` = "\[\]", `Total0` = 0

- apart(open, wait, left, right)
- apart(open, wait, right, left)
- every ?A for meet(open, wait, left, right, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(open, walk, right, left)

Clause 34, line 89:

?map = open, ?way = walk, ?y = right, ?z = left, ?w = ?A, `List0` = "\[\]", `Total0` = 0

- apart(open, walk, right, left)
- apart(open, walk, left, right)
- every ?A for meet(open, walk, right, left, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(open, walk, right, right)

Clause 34, line 89:

?map = open, ?way = walk, ?y = right, ?z = right, ?w = ?A, `List0` = "\[\]", `Total0` = 0

- apart(open, walk, right, right)
- apart(open, walk, right, right)
- every ?A for meet(open, walk, right, right, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds(open, wait, right, left)

Clause 34, line 89:

?map = open, ?way = wait, ?y = right, ?z = left, ?w = ?A, `List0` = "\[\]", `Total0` = 0

- apart(open, wait, right, left)
- apart(open, wait, left, right)
- every ?A for meet(open, wait, right, left, ?A): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?B, ?C)

- question 1(joined, walk)
- question 1(joined, wait)
- question 1(single, wait)

### holds(?B, ?C)

- holds(joined, walk)
- holds(joined, wait)
- holds(single, wait)

### place(?B, ?C)

- place(joined, root)
- place(joined, left)
- place(joined, right)
- place(joined, tip)
- place(single, root)
- place(open, root)
- place(single, left)
- place(open, left)
- place(open, right)

### fails(?B, ?C)

- fails(single, walk)
- fails(open, walk)
- fails(open, wait)

### apart(?B, ?C, ?D, ?E)

- apart(single, walk, left, left)
- apart(open, walk, left, left)
- apart(open, walk, left, right)
- apart(open, wait, left, right)
- apart(open, walk, right, left)
- apart(open, walk, right, right)
- apart(open, wait, right, left)

### goes(?B, ?C, ?D, ?E)

- goes(joined, walk, root, left)
- goes(joined, wait, root, left)
- goes(joined, walk, root, right)
- goes(joined, wait, root, right)
- goes(joined, walk, left, tip)
- goes(joined, wait, left, tip)
- goes(joined, walk, right, tip)
- goes(joined, wait, right, tip)
- goes(joined, walk, tip, tip)
- goes(joined, wait, tip, tip)
- goes(single, walk, root, left)
- goes(single, wait, root, left)
- goes(open, walk, root, left)
- goes(open, wait, root, left)
- goes(open, walk, root, right)
- goes(open, wait, root, right)
- goes(joined, wait, root, root)
- goes(joined, wait, left, left)
- goes(joined, wait, right, right)
- goes(single, wait, root, root)
- goes(open, wait, root, root)
- goes(single, wait, left, left)
- goes(open, wait, left, left)
- goes(open, wait, right, right)

### together(?B, ?C, ?D, ?E)

- together(joined, walk, root, root)
- together(joined, wait, root, root)
- together(joined, wait, root, left)
- together(joined, wait, root, right)
- together(joined, walk, left, left)
- together(joined, walk, left, right)
- together(joined, walk, left, tip)
- together(joined, wait, left, left)
- together(joined, wait, left, right)
- together(joined, wait, left, tip)
- together(joined, walk, right, left)
- together(joined, walk, right, right)
- together(joined, walk, right, tip)
- together(joined, wait, right, left)
- together(joined, wait, right, right)
- together(joined, wait, right, tip)
- together(joined, walk, tip, left)
- together(joined, walk, tip, right)
- together(joined, walk, tip, tip)
- together(joined, wait, tip, left)
- together(joined, wait, tip, right)
- together(joined, wait, tip, tip)
- together(single, walk, root, root)
- together(single, wait, root, root)
- together(single, wait, root, left)
- together(open, walk, root, root)
- together(open, wait, root, root)
- together(open, wait, root, left)
- together(open, wait, root, right)
- together(joined, wait, left, root)
- together(joined, wait, right, root)
- together(single, wait, left, root)
- together(single, wait, left, left)
- together(open, wait, left, root)
- together(open, wait, left, left)
- together(open, wait, right, root)
- together(open, wait, right, right)

### meet(?B, ?C, ?D, ?E, ?F)

- meet(joined, walk, root, root, left)
- meet(joined, wait, root, root, left)
- meet(joined, wait, root, left, left)
- meet(joined, walk, root, root, right)
- meet(joined, wait, root, root, right)
- meet(joined, wait, root, right, right)
- meet(joined, walk, left, left, tip)
- meet(joined, walk, left, right, tip)
- meet(joined, walk, left, tip, tip)
- meet(joined, wait, left, left, tip)
- meet(joined, wait, left, right, tip)
- meet(joined, wait, left, tip, tip)
- meet(joined, walk, right, left, tip)
- meet(joined, walk, right, right, tip)
- meet(joined, walk, right, tip, tip)
- meet(joined, wait, right, left, tip)
- meet(joined, wait, right, right, tip)
- meet(joined, wait, right, tip, tip)
- meet(joined, walk, tip, left, tip)
- meet(joined, walk, tip, right, tip)
- meet(joined, walk, tip, tip, tip)
- meet(joined, wait, tip, left, tip)
- meet(joined, wait, tip, right, tip)
- meet(joined, wait, tip, tip, tip)
- meet(single, walk, root, root, left)
- meet(single, wait, root, root, left)
- meet(single, wait, root, left, left)
- meet(open, walk, root, root, left)
- meet(open, wait, root, root, left)
- meet(open, wait, root, left, left)
- meet(open, walk, root, root, right)
- meet(open, wait, root, root, right)
- meet(open, wait, root, right, right)
- meet(joined, wait, root, root, root)
- meet(joined, wait, left, root, left)
- meet(joined, wait, left, left, left)
- meet(joined, wait, right, root, right)
- meet(joined, wait, right, right, right)
- meet(single, wait, root, root, root)
- meet(open, wait, root, root, root)
- meet(single, wait, left, root, left)
- meet(single, wait, left, left, left)
- meet(open, wait, left, root, left)
- meet(open, wait, left, left, left)
- meet(open, wait, right, root, right)
- meet(open, wait, right, right, right)

### question 2(?B, ?C)

- question 2(single, walk)
- question 2(open, walk)
- question 2(open, wait)

### question 3(?B)

- question 3(tip)

### check 1 holds(?B)

- check 1 holds(joined)

### check 1 fails(?B)

No answers.

### check 2 holds(?B, ?C)

- check 2 holds(single, walk)
- check 2 holds(open, walk)
- check 2 holds(open, wait)

### check 2 fails(?B, ?C)

No answers.

### check 3 holds(?B, ?C, ?D, ?E)

- check 3 holds(single, walk, left, left)
- check 3 holds(open, walk, left, left)
- check 3 holds(open, walk, left, right)
- check 3 holds(open, wait, left, right)
- check 3 holds(open, walk, right, left)
- check 3 holds(open, walk, right, right)
- check 3 holds(open, wait, right, left)

### check 3 fails(?B, ?C, ?D, ?E)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(joined, walk)
- question 1(joined, wait)
- question 1(single, wait)

### holds(?C, ?D)

- holds(joined, walk)
- holds(joined, wait)
- holds(single, wait)

### place(?E, ?F)

- place(joined, root)
- place(joined, left)
- place(joined, right)
- place(joined, tip)
- place(single, root)
- place(open, root)
- place(single, left)
- place(open, left)
- place(open, right)

### fails(joined, walk)

No.

### fails(joined, wait)

No.

### fails(single, walk)

Yes.

### fails(single, wait)

No.

### fails(open, walk)

Yes.

### fails(open, wait)

Yes.

### apart(?G, ?H, ?I, ?J)

- apart(single, walk, left, left)
- apart(open, walk, left, left)
- apart(open, walk, left, right)
- apart(open, wait, left, right)
- apart(open, walk, right, left)
- apart(open, walk, right, right)
- apart(open, wait, right, left)

### goes(?K, ?L, ?M, ?N)

- goes(joined, walk, root, left)
- goes(joined, wait, root, left)
- goes(joined, walk, root, right)
- goes(joined, wait, root, right)
- goes(joined, walk, left, tip)
- goes(joined, wait, left, tip)
- goes(joined, walk, right, tip)
- goes(joined, wait, right, tip)
- goes(joined, walk, tip, tip)
- goes(joined, wait, tip, tip)
- goes(single, walk, root, left)
- goes(single, wait, root, left)
- goes(open, walk, root, left)
- goes(open, wait, root, left)
- goes(open, walk, root, right)
- goes(open, wait, root, right)
- goes(joined, wait, root, root)
- goes(joined, wait, left, left)
- goes(joined, wait, right, right)
- goes(single, wait, root, root)
- goes(open, wait, root, root)
- goes(single, wait, left, left)
- goes(open, wait, left, left)
- goes(open, wait, right, right)

### goes(joined, walk, root, ?O)

- goes(joined, walk, root, left)
- goes(joined, walk, root, right)

### together(joined, walk, left, left)

Yes.

### together(joined, walk, left, right)

Yes.

### goes(joined, wait, root, ?O)

- goes(joined, wait, root, left)
- goes(joined, wait, root, right)
- goes(joined, wait, root, root)

### together(joined, wait, left, left)

Yes.

### together(joined, wait, left, right)

Yes.

### together(joined, wait, left, root)

Yes.

### together(joined, walk, right, left)

Yes.

### together(joined, walk, right, right)

Yes.

### together(joined, wait, right, left)

Yes.

### together(joined, wait, right, right)

Yes.

### together(joined, wait, right, root)

Yes.

### goes(joined, walk, left, ?O)

- goes(joined, walk, left, tip)

### together(joined, walk, tip, tip)

Yes.

### goes(joined, wait, left, ?O)

- goes(joined, wait, left, tip)
- goes(joined, wait, left, left)

### together(joined, wait, tip, tip)

Yes.

### together(joined, wait, tip, left)

Yes.

### goes(joined, walk, right, ?O)

- goes(joined, walk, right, tip)

### goes(joined, wait, right, ?O)

- goes(joined, wait, right, tip)
- goes(joined, wait, right, right)

### together(joined, wait, tip, right)

Yes.

### goes(joined, walk, tip, ?O)

- goes(joined, walk, tip, tip)

### goes(joined, wait, tip, ?O)

- goes(joined, wait, tip, tip)

### goes(single, walk, root, ?O)

- goes(single, walk, root, left)

### together(single, walk, left, left)

No.

### goes(single, wait, root, ?O)

- goes(single, wait, root, left)
- goes(single, wait, root, root)

### together(single, wait, left, left)

Yes.

### together(single, wait, left, root)

Yes.

### goes(open, walk, root, ?O)

- goes(open, walk, root, left)
- goes(open, walk, root, right)

### together(open, walk, left, left)

No.

### together(open, walk, left, right)

No.

### goes(open, wait, root, ?O)

- goes(open, wait, root, left)
- goes(open, wait, root, right)
- goes(open, wait, root, root)

### together(open, wait, left, left)

Yes.

### together(open, wait, left, right)

No.

### together(open, wait, left, root)

Yes.

### together(open, walk, right, left)

No.

### together(open, walk, right, right)

No.

### together(open, wait, right, left)

No.

### together(open, wait, right, right)

Yes.

### together(open, wait, right, root)

Yes.

### together(joined, wait, root, left)

Yes.

### together(joined, wait, root, right)

Yes.

### together(joined, wait, root, root)

Yes.

### together(joined, wait, left, tip)

Yes.

### together(joined, wait, right, tip)

Yes.

### together(single, wait, root, left)

Yes.

### together(single, wait, root, root)

Yes.

### together(open, wait, root, left)

Yes.

### together(open, wait, root, right)

Yes.

### together(open, wait, root, root)

Yes.

### goes(single, wait, left, ?O)

- goes(single, wait, left, left)

### goes(open, wait, left, ?O)

- goes(open, wait, left, left)

### goes(open, wait, right, ?O)

- goes(open, wait, right, right)

### meet(?P, ?Q, ?R, ?S, ?T)

- meet(joined, walk, root, root, left)
- meet(joined, wait, root, root, left)
- meet(joined, wait, root, left, left)
- meet(joined, walk, root, root, right)
- meet(joined, wait, root, root, right)
- meet(joined, wait, root, right, right)
- meet(joined, walk, left, left, tip)
- meet(joined, walk, left, right, tip)
- meet(joined, walk, left, tip, tip)
- meet(joined, wait, left, left, tip)
- meet(joined, wait, left, right, tip)
- meet(joined, wait, left, tip, tip)
- meet(joined, walk, right, left, tip)
- meet(joined, walk, right, right, tip)
- meet(joined, walk, right, tip, tip)
- meet(joined, wait, right, left, tip)
- meet(joined, wait, right, right, tip)
- meet(joined, wait, right, tip, tip)
- meet(joined, walk, tip, left, tip)
- meet(joined, walk, tip, right, tip)
- meet(joined, walk, tip, tip, tip)
- meet(joined, wait, tip, left, tip)
- meet(joined, wait, tip, right, tip)
- meet(joined, wait, tip, tip, tip)
- meet(single, walk, root, root, left)
- meet(single, wait, root, root, left)
- meet(single, wait, root, left, left)
- meet(open, walk, root, root, left)
- meet(open, wait, root, root, left)
- meet(open, wait, root, left, left)
- meet(open, walk, root, root, right)
- meet(open, wait, root, root, right)
- meet(open, wait, root, right, right)
- meet(joined, wait, root, root, root)
- meet(joined, wait, left, root, left)
- meet(joined, wait, left, left, left)
- meet(joined, wait, right, root, right)
- meet(joined, wait, right, right, right)
- meet(single, wait, root, root, root)
- meet(open, wait, root, root, root)
- meet(single, wait, left, root, left)
- meet(single, wait, left, left, left)
- meet(open, wait, left, root, left)
- meet(open, wait, left, left, left)
- meet(open, wait, right, root, right)
- meet(open, wait, right, right, right)

### goes(joined, walk, ?U, left)

- goes(joined, walk, root, left)

### goes(joined, wait, ?U, left)

- goes(joined, wait, root, left)
- goes(joined, wait, left, left)

### goes(joined, walk, ?U, right)

- goes(joined, walk, root, right)

### goes(joined, wait, ?U, right)

- goes(joined, wait, root, right)
- goes(joined, wait, right, right)

### goes(joined, walk, ?U, tip)

- goes(joined, walk, left, tip)
- goes(joined, walk, right, tip)
- goes(joined, walk, tip, tip)

### goes(joined, wait, ?U, tip)

- goes(joined, wait, left, tip)
- goes(joined, wait, right, tip)
- goes(joined, wait, tip, tip)

### goes(single, walk, ?U, left)

- goes(single, walk, root, left)

### goes(single, wait, ?U, left)

- goes(single, wait, root, left)
- goes(single, wait, left, left)

### goes(open, walk, ?U, left)

- goes(open, walk, root, left)

### goes(open, wait, ?U, left)

- goes(open, wait, root, left)
- goes(open, wait, left, left)

### goes(open, walk, ?U, right)

- goes(open, walk, root, right)

### goes(open, wait, ?U, right)

- goes(open, wait, root, right)
- goes(open, wait, right, right)

### goes(joined, wait, ?U, root)

- goes(joined, wait, root, root)

### goes(single, wait, ?U, root)

- goes(single, wait, root, root)

### goes(open, wait, ?U, root)

- goes(open, wait, root, root)

### question 2(?V, ?W)

- question 2(single, walk)
- question 2(open, walk)
- question 2(open, wait)

### fails(?X, ?Y)

- fails(single, walk)
- fails(open, walk)
- fails(open, wait)

### question 3(?Z)

- question 3(tip)

### meet(joined, wait, left, right, ?A1)

- meet(joined, wait, left, right, tip)

### check 1 holds(?B1)

- check 1 holds(joined)

### holds(?C1, walk)

- holds(joined, walk)

### holds(joined, wait)

Yes.

### check 1 fails(?D1)

No answers.

### check 1 holds(joined)

Yes.

### check 2 holds(?E1, ?F1)

- check 2 holds(single, walk)
- check 2 holds(open, walk)
- check 2 holds(open, wait)

### holds(single, walk)

No.

### md:count("\[\]", ?G1)

- md:count("\[\]", 0)

### holds(open, walk)

No.

### holds(open, wait)

No.

### check 2 fails(?H1, ?I1)

No answers.

### check 2 holds(single, walk)

Yes.

### check 2 holds(open, walk)

Yes.

### check 2 holds(open, wait)

Yes.

### check 3 holds(?J1, ?K1, ?L1, ?M1)

- check 3 holds(single, walk, left, left)
- check 3 holds(open, walk, left, left)
- check 3 holds(open, walk, left, right)
- check 3 holds(open, wait, left, right)
- check 3 holds(open, walk, right, left)
- check 3 holds(open, walk, right, right)
- check 3 holds(open, wait, right, left)

### apart(single, walk, left, left)

Yes.

### meet(single, walk, left, left, ?N1)

No answers.

### apart(open, walk, left, left)

Yes.

### meet(open, walk, left, left, ?N1)

No answers.

### apart(open, walk, right, left)

Yes.

### meet(open, walk, left, right, ?N1)

No answers.

### apart(open, wait, right, left)

Yes.

### meet(open, wait, left, right, ?N1)

No answers.

### apart(open, walk, left, right)

Yes.

### meet(open, walk, right, left, ?N1)

No answers.

### apart(open, walk, right, right)

Yes.

### meet(open, walk, right, right, ?N1)

No answers.

### apart(open, wait, left, right)

Yes.

### meet(open, wait, right, left, ?N1)

No answers.

### check 3 fails(?O1, ?P1, ?Q1, ?R1)

No answers.

### check 3 holds(single, walk, left, left)

Yes.

### check 3 holds(open, walk, left, left)

Yes.

### check 3 holds(open, walk, left, right)

Yes.

### check 3 holds(open, wait, left, right)

Yes.

### check 3 holds(open, walk, right, left)

Yes.

### check 3 holds(open, walk, right, right)

Yes.

### check 3 holds(open, wait, right, left)

Yes.

### holds(joined, walk)

Yes.

### holds(single, wait)

Yes.

### holds(left, wait)

No.

### meet(joined, wait, left, right, tip)

Yes.

### meet(joined, walk, left, right, root)

No.
