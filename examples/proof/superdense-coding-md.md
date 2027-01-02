# Proof in Logic Markdown

## Answers

### reads(?sent, ?read)

- reads(0, 0)
- reads(1, 1)
- reads(2, 2)
- reads(3, 3)

### ways(0, ?read, ?number)

- ways(0, 0, 1)
- ways(0, 1, 2)
- ways(0, 2, 0)
- ways(0, 3, 2)

## Check results

### reads(?sent, ?read)

- [x] reads(0, 0)
- [x] reads(1, 1)
- [x] reads(2, 2)
- [x] reads(3, 3)

### alice(?message, ?a, ?b)

- [x] alice(0, keep, keep)
- [x] alice(1, flip, keep)
- [x] alice(2, keep, spread)
- [x] alice(3, flip, spread)

## Steps

### question 1(0, 0)

Clause 23, line 74:

?sent = 0, ?read = 0

- reads(0, 0)

### reads(0, 0)

Clause 22, line 67:

?sent = 0, ?read = 0, ?number = 1

- ways(0, 0, 1)
- ?number must be a number
- mod(1, 2) = 1

### ways(0, 0, 1)

Clause 21, line 59:

?sent = 0, ?a = keep, ?b = keep, ?read = 0, ?c = spread, ?d = flip, ?way = ?A, `List0` = \[\[1, 1, 1\]\], ?number = 1

- alice(0, keep, keep)
- bob(0, spread, flip)
- every ?A for way(0, 0, ?A): \[\[1, 1, 1\]\]
- 1 = count(\[\[1, 1, 1\]\])

### question 1(1, 1)

Clause 23, line 74:

?sent = 1, ?read = 1

- reads(1, 1)

### reads(1, 1)

Clause 22, line 67:

?sent = 1, ?read = 1, ?number = 1

- ways(1, 1, 1)
- ?number must be a number
- mod(1, 2) = 1

### ways(1, 1, 1)

Clause 21, line 59:

?sent = 1, ?a = flip, ?b = keep, ?read = 1, ?c = spread, ?d = keep, ?way = ?A, `List0` = \[\[0, 0, 1\]\], ?number = 1

- alice(1, flip, keep)
- bob(1, spread, keep)
- every ?A for way(1, 1, ?A): \[\[0, 0, 1\]\]
- 1 = count(\[\[0, 0, 1\]\])

### question 1(2, 2)

Clause 23, line 74:

?sent = 2, ?read = 2

- reads(2, 2)

### reads(2, 2)

Clause 22, line 67:

?sent = 2, ?read = 2, ?number = 1

- ways(2, 2, 1)
- ?number must be a number
- mod(1, 2) = 1

### ways(2, 2, 1)

Clause 21, line 59:

?sent = 2, ?a = keep, ?b = spread, ?read = 2, ?c = keep, ?d = flip, ?way = ?A, `List0` = \[\[1, 1, 0\]\], ?number = 1

- alice(2, keep, spread)
- bob(2, keep, flip)
- every ?A for way(2, 2, ?A): \[\[1, 1, 0\]\]
- 1 = count(\[\[1, 1, 0\]\])

### question 1(3, 3)

Clause 23, line 74:

?sent = 3, ?read = 3

- reads(3, 3)

### reads(3, 3)

Clause 22, line 67:

?sent = 3, ?read = 3, ?number = 1

- ways(3, 3, 1)
- ?number must be a number
- mod(1, 2) = 1

### ways(3, 3, 1)

Clause 21, line 59:

?sent = 3, ?a = flip, ?b = spread, ?read = 3, ?c = keep, ?d = keep, ?way = ?A, `List0` = \[\[0, 0, 0\]\], ?number = 1

- alice(3, flip, spread)
- bob(3, keep, keep)
- every ?A for way(3, 3, ?A): \[\[0, 0, 0\]\]
- 1 = count(\[\[0, 0, 0\]\])

### ways(0, 1, 2)

Clause 21, line 59:

?sent = 0, ?a = keep, ?b = keep, ?read = 1, ?c = spread, ?d = keep, ?way = ?A, `List0` = \[\[0, 0, 0\], \[1, 1, 1\]\], ?number = 2

- alice(0, keep, keep)
- bob(1, spread, keep)
- every ?A for way(0, 1, ?A): \[\[0, 0, 0\], \[1, 1, 1\]\]
- 2 = count(\[\[0, 0, 0\], \[1, 1, 1\]\])

### ways(0, 2, 0)

Clause 21, line 59:

?sent = 0, ?a = keep, ?b = keep, ?read = 2, ?c = keep, ?d = flip, ?way = ?A, `List0` = "\[\]", ?number = 0

- alice(0, keep, keep)
- bob(2, keep, flip)
- every ?A for way(0, 2, ?A): \[\]
- 0 = count(\[\])

### ways(0, 3, 2)

Clause 21, line 59:

?sent = 0, ?a = keep, ?b = keep, ?read = 3, ?c = keep, ?d = keep, ?way = ?A, `List0` = \[\[0, 0, 0\], \[1, 1, 1\]\], ?number = 2

- alice(0, keep, keep)
- bob(3, keep, keep)
- every ?A for way(0, 3, ?A): \[\[0, 0, 0\], \[1, 1, 1\]\]
- 2 = count(\[\[0, 0, 0\], \[1, 1, 1\]\])

### ways(1, 0, 2)

Clause 21, line 59:

?sent = 1, ?a = flip, ?b = keep, ?read = 0, ?c = spread, ?d = flip, ?way = ?A, `List0` = \[\[0, 0, 1\], \[1, 1, 0\]\], ?number = 2

- alice(1, flip, keep)
- bob(0, spread, flip)
- every ?A for way(1, 0, ?A): \[\[0, 0, 1\], \[1, 1, 0\]\]
- 2 = count(\[\[0, 0, 1\], \[1, 1, 0\]\])

### ways(1, 2, 2)

Clause 21, line 59:

?sent = 1, ?a = flip, ?b = keep, ?read = 2, ?c = keep, ?d = flip, ?way = ?A, `List0` = \[\[0, 0, 1\], \[1, 1, 0\]\], ?number = 2

- alice(1, flip, keep)
- bob(2, keep, flip)
- every ?A for way(1, 2, ?A): \[\[0, 0, 1\], \[1, 1, 0\]\]
- 2 = count(\[\[0, 0, 1\], \[1, 1, 0\]\])

### ways(1, 3, 0)

Clause 21, line 59:

?sent = 1, ?a = flip, ?b = keep, ?read = 3, ?c = keep, ?d = keep, ?way = ?A, `List0` = "\[\]", ?number = 0

- alice(1, flip, keep)
- bob(3, keep, keep)
- every ?A for way(1, 3, ?A): \[\]
- 0 = count(\[\])

### ways(2, 0, 2)

Clause 21, line 59:

?sent = 2, ?a = keep, ?b = spread, ?read = 0, ?c = spread, ?d = flip, ?way = ?A, `List0` = \[\[1, 1, 0\], \[1, 1, 1\]\], ?number = 2

- alice(2, keep, spread)
- bob(0, spread, flip)
- every ?A for way(2, 0, ?A): \[\[1, 1, 0\], \[1, 1, 1\]\]
- 2 = count(\[\[1, 1, 0\], \[1, 1, 1\]\])

### ways(2, 1, 2)

Clause 21, line 59:

?sent = 2, ?a = keep, ?b = spread, ?read = 1, ?c = spread, ?d = keep, ?way = ?A, `List0` = \[\[0, 0, 0\], \[1, 1, 1\]\], ?number = 2

- alice(2, keep, spread)
- bob(1, spread, keep)
- every ?A for way(2, 1, ?A): \[\[0, 0, 0\], \[1, 1, 1\]\]
- 2 = count(\[\[0, 0, 0\], \[1, 1, 1\]\])

### ways(2, 3, 2)

Clause 21, line 59:

?sent = 2, ?a = keep, ?b = spread, ?read = 3, ?c = keep, ?d = keep, ?way = ?A, `List0` = \[\[0, 0, 0\], \[1, 1, 1\]\], ?number = 2

- alice(2, keep, spread)
- bob(3, keep, keep)
- every ?A for way(2, 3, ?A): \[\[0, 0, 0\], \[1, 1, 1\]\]
- 2 = count(\[\[0, 0, 0\], \[1, 1, 1\]\])

### ways(3, 0, 2)

Clause 21, line 59:

?sent = 3, ?a = flip, ?b = spread, ?read = 0, ?c = spread, ?d = flip, ?way = ?A, `List0` = \[\[0, 0, 1\], \[1, 1, 0\]\], ?number = 2

- alice(3, flip, spread)
- bob(0, spread, flip)
- every ?A for way(3, 0, ?A): \[\[0, 0, 1\], \[1, 1, 0\]\]
- 2 = count(\[\[0, 0, 1\], \[1, 1, 0\]\])

### ways(3, 1, 2)

Clause 21, line 59:

?sent = 3, ?a = flip, ?b = spread, ?read = 1, ?c = spread, ?d = keep, ?way = ?A, `List0` = \[\[0, 0, 0\], \[0, 0, 1\]\], ?number = 2

- alice(3, flip, spread)
- bob(1, spread, keep)
- every ?A for way(3, 1, ?A): \[\[0, 0, 0\], \[0, 0, 1\]\]
- 2 = count(\[\[0, 0, 0\], \[0, 0, 1\]\])

### ways(3, 2, 2)

Clause 21, line 59:

?sent = 3, ?a = flip, ?b = spread, ?read = 2, ?c = keep, ?d = flip, ?way = ?A, `List0` = \[\[0, 0, 1\], \[1, 1, 0\]\], ?number = 2

- alice(3, flip, spread)
- bob(2, keep, flip)
- every ?A for way(3, 2, ?A): \[\[0, 0, 1\], \[1, 1, 0\]\]
- 2 = count(\[\[0, 0, 1\], \[1, 1, 0\]\])

### way(0, 1, \[0, 0, 0\])

Clause 20, line 53:

?hers = 0, ?his = 0, ?sent = 0, ?changed = 0, ?read = 1

- pair(0, 0)
- encodes(0, 0, 0)
- decodes(1, 0, 0)

### encodes(0, 0, 0)

Clause 18, line 39:

?message = 0, ?first = keep, ?second = keep, ?in = 0, ?between = 0, ?out = 0

- alice(0, keep, keep)
- makes(keep, 0, 0)
- makes(keep, 0, 0)

### decodes(1, 0, 0)

Clause 19, line 45:

?message = 1, ?first = spread, ?second = keep, ?in = 0, ?between = 0, ?out = 0

- bob(1, spread, keep)
- makes(spread, 0, 0)
- makes(keep, 0, 0)

### way(0, 3, \[0, 0, 0\])

Clause 20, line 53:

?hers = 0, ?his = 0, ?sent = 0, ?changed = 0, ?read = 3

- pair(0, 0)
- encodes(0, 0, 0)
- decodes(3, 0, 0)

### decodes(3, 0, 0)

Clause 19, line 45:

?message = 3, ?first = keep, ?second = keep, ?in = 0, ?between = 0, ?out = 0

- bob(3, keep, keep)
- makes(keep, 0, 0)
- makes(keep, 0, 0)

### way(1, 0, \[0, 0, 1\])

Clause 20, line 53:

?hers = 0, ?his = 0, ?sent = 1, ?changed = 1, ?read = 0

- pair(0, 0)
- encodes(1, 0, 1)
- decodes(0, 1, 0)

### encodes(1, 0, 1)

Clause 18, line 39:

?message = 1, ?first = flip, ?second = keep, ?in = 0, ?between = 1, ?out = 1

- alice(1, flip, keep)
- makes(flip, 0, 1)
- makes(keep, 1, 1)

### decodes(0, 1, 0)

Clause 19, line 45:

?message = 0, ?first = spread, ?second = flip, ?in = 1, ?between = 1, ?out = 0

- bob(0, spread, flip)
- makes(spread, 1, 1)
- makes(flip, 1, 0)

### way(1, 1, \[0, 0, 1\])

Clause 20, line 53:

?hers = 0, ?his = 0, ?sent = 1, ?changed = 1, ?read = 1

- pair(0, 0)
- encodes(1, 0, 1)
- decodes(1, 1, 0)

### decodes(1, 1, 0)

Clause 19, line 45:

?message = 1, ?first = spread, ?second = keep, ?in = 1, ?between = 0, ?out = 0

- bob(1, spread, keep)
- makes(spread, 1, 0)
- makes(keep, 0, 0)

### way(1, 2, \[0, 0, 1\])

Clause 20, line 53:

?hers = 0, ?his = 0, ?sent = 1, ?changed = 1, ?read = 2

- pair(0, 0)
- encodes(1, 0, 1)
- decodes(2, 1, 0)

### decodes(2, 1, 0)

Clause 19, line 45:

?message = 2, ?first = keep, ?second = flip, ?in = 1, ?between = 1, ?out = 0

- bob(2, keep, flip)
- makes(keep, 1, 1)
- makes(flip, 1, 0)

### way(2, 1, \[0, 0, 0\])

Clause 20, line 53:

?hers = 0, ?his = 0, ?sent = 2, ?changed = 0, ?read = 1

- pair(0, 0)
- encodes(2, 0, 0)
- decodes(1, 0, 0)

### encodes(2, 0, 0)

Clause 18, line 39:

?message = 2, ?first = keep, ?second = spread, ?in = 0, ?between = 0, ?out = 0

- alice(2, keep, spread)
- makes(keep, 0, 0)
- makes(spread, 0, 0)

### way(2, 3, \[0, 0, 0\])

Clause 20, line 53:

?hers = 0, ?his = 0, ?sent = 2, ?changed = 0, ?read = 3

- pair(0, 0)
- encodes(2, 0, 0)
- decodes(3, 0, 0)

### way(3, 1, \[0, 0, 0\])

Clause 20, line 53:

?hers = 0, ?his = 0, ?sent = 3, ?changed = 0, ?read = 1

- pair(0, 0)
- encodes(3, 0, 0)
- decodes(1, 0, 0)

### encodes(3, 0, 0)

Clause 18, line 39:

?message = 3, ?first = flip, ?second = spread, ?in = 0, ?between = 1, ?out = 0

- alice(3, flip, spread)
- makes(flip, 0, 1)
- makes(spread, 1, 0)

### way(3, 3, \[0, 0, 0\])

Clause 20, line 53:

?hers = 0, ?his = 0, ?sent = 3, ?changed = 0, ?read = 3

- pair(0, 0)
- encodes(3, 0, 0)
- decodes(3, 0, 0)

### way(3, 0, \[0, 0, 1\])

Clause 20, line 53:

?hers = 0, ?his = 0, ?sent = 3, ?changed = 1, ?read = 0

- pair(0, 0)
- encodes(3, 0, 1)
- decodes(0, 1, 0)

### encodes(3, 0, 1)

Clause 18, line 39:

?message = 3, ?first = flip, ?second = spread, ?in = 0, ?between = 1, ?out = 1

- alice(3, flip, spread)
- makes(flip, 0, 1)
- makes(spread, 1, 1)

### way(3, 1, \[0, 0, 1\])

Clause 20, line 53:

?hers = 0, ?his = 0, ?sent = 3, ?changed = 1, ?read = 1

- pair(0, 0)
- encodes(3, 0, 1)
- decodes(1, 1, 0)

### way(3, 2, \[0, 0, 1\])

Clause 20, line 53:

?hers = 0, ?his = 0, ?sent = 3, ?changed = 1, ?read = 2

- pair(0, 0)
- encodes(3, 0, 1)
- decodes(2, 1, 0)

### way(0, 0, \[1, 1, 1\])

Clause 20, line 53:

?hers = 1, ?his = 1, ?sent = 0, ?changed = 1, ?read = 0

- pair(1, 1)
- encodes(0, 1, 1)
- decodes(0, 1, 1)

### encodes(0, 1, 1)

Clause 18, line 39:

?message = 0, ?first = keep, ?second = keep, ?in = 1, ?between = 1, ?out = 1

- alice(0, keep, keep)
- makes(keep, 1, 1)
- makes(keep, 1, 1)

### decodes(0, 1, 1)

Clause 19, line 45:

?message = 0, ?first = spread, ?second = flip, ?in = 1, ?between = 0, ?out = 1

- bob(0, spread, flip)
- makes(spread, 1, 0)
- makes(flip, 0, 1)

### way(0, 1, \[1, 1, 1\])

Clause 20, line 53:

?hers = 1, ?his = 1, ?sent = 0, ?changed = 1, ?read = 1

- pair(1, 1)
- encodes(0, 1, 1)
- decodes(1, 1, 1)

### decodes(1, 1, 1)

Clause 19, line 45:

?message = 1, ?first = spread, ?second = keep, ?in = 1, ?between = 1, ?out = 1

- bob(1, spread, keep)
- makes(spread, 1, 1)
- makes(keep, 1, 1)

### way(0, 3, \[1, 1, 1\])

Clause 20, line 53:

?hers = 1, ?his = 1, ?sent = 0, ?changed = 1, ?read = 3

- pair(1, 1)
- encodes(0, 1, 1)
- decodes(3, 1, 1)

### decodes(3, 1, 1)

Clause 19, line 45:

?message = 3, ?first = keep, ?second = keep, ?in = 1, ?between = 1, ?out = 1

- bob(3, keep, keep)
- makes(keep, 1, 1)
- makes(keep, 1, 1)

### way(1, 0, \[1, 1, 0\])

Clause 20, line 53:

?hers = 1, ?his = 1, ?sent = 1, ?changed = 0, ?read = 0

- pair(1, 1)
- encodes(1, 1, 0)
- decodes(0, 0, 1)

### encodes(1, 1, 0)

Clause 18, line 39:

?message = 1, ?first = flip, ?second = keep, ?in = 1, ?between = 0, ?out = 0

- alice(1, flip, keep)
- makes(flip, 1, 0)
- makes(keep, 0, 0)

### decodes(0, 0, 1)

Clause 19, line 45:

?message = 0, ?first = spread, ?second = flip, ?in = 0, ?between = 0, ?out = 1

- bob(0, spread, flip)
- makes(spread, 0, 0)
- makes(flip, 0, 1)

### way(1, 2, \[1, 1, 0\])

Clause 20, line 53:

?hers = 1, ?his = 1, ?sent = 1, ?changed = 0, ?read = 2

- pair(1, 1)
- encodes(1, 1, 0)
- decodes(2, 0, 1)

### decodes(2, 0, 1)

Clause 19, line 45:

?message = 2, ?first = keep, ?second = flip, ?in = 0, ?between = 0, ?out = 1

- bob(2, keep, flip)
- makes(keep, 0, 0)
- makes(flip, 0, 1)

### way(2, 0, \[1, 1, 0\])

Clause 20, line 53:

?hers = 1, ?his = 1, ?sent = 2, ?changed = 0, ?read = 0

- pair(1, 1)
- encodes(2, 1, 0)
- decodes(0, 0, 1)

### encodes(2, 1, 0)

Clause 18, line 39:

?message = 2, ?first = keep, ?second = spread, ?in = 1, ?between = 1, ?out = 0

- alice(2, keep, spread)
- makes(keep, 1, 1)
- makes(spread, 1, 0)

### way(2, 2, \[1, 1, 0\])

Clause 20, line 53:

?hers = 1, ?his = 1, ?sent = 2, ?changed = 0, ?read = 2

- pair(1, 1)
- encodes(2, 1, 0)
- decodes(2, 0, 1)

### way(2, 0, \[1, 1, 1\])

Clause 20, line 53:

?hers = 1, ?his = 1, ?sent = 2, ?changed = 1, ?read = 0

- pair(1, 1)
- encodes(2, 1, 1)
- decodes(0, 1, 1)

### encodes(2, 1, 1)

Clause 18, line 39:

?message = 2, ?first = keep, ?second = spread, ?in = 1, ?between = 1, ?out = 1

- alice(2, keep, spread)
- makes(keep, 1, 1)
- makes(spread, 1, 1)

### way(2, 1, \[1, 1, 1\])

Clause 20, line 53:

?hers = 1, ?his = 1, ?sent = 2, ?changed = 1, ?read = 1

- pair(1, 1)
- encodes(2, 1, 1)
- decodes(1, 1, 1)

### way(2, 3, \[1, 1, 1\])

Clause 20, line 53:

?hers = 1, ?his = 1, ?sent = 2, ?changed = 1, ?read = 3

- pair(1, 1)
- encodes(2, 1, 1)
- decodes(3, 1, 1)

### way(3, 0, \[1, 1, 0\])

Clause 20, line 53:

?hers = 1, ?his = 1, ?sent = 3, ?changed = 0, ?read = 0

- pair(1, 1)
- encodes(3, 1, 0)
- decodes(0, 0, 1)

### encodes(3, 1, 0)

Clause 18, line 39:

?message = 3, ?first = flip, ?second = spread, ?in = 1, ?between = 0, ?out = 0

- alice(3, flip, spread)
- makes(flip, 1, 0)
- makes(spread, 0, 0)

### way(3, 2, \[1, 1, 0\])

Clause 20, line 53:

?hers = 1, ?his = 1, ?sent = 3, ?changed = 0, ?read = 2

- pair(1, 1)
- encodes(3, 1, 0)
- decodes(2, 0, 1)

### question 2(0, 1)

Clause 25, line 75:

?read = 0, ?number = 1

- ways(0, 0, 1)

### question 2(1, 2)

Clause 25, line 75:

?read = 1, ?number = 2

- ways(0, 1, 2)

### question 2(2, 0)

Clause 25, line 75:

?read = 2, ?number = 0

- ways(0, 2, 0)

### question 2(3, 2)

Clause 25, line 75:

?read = 3, ?number = 2

- ways(0, 3, 2)

### check 1 holds(0, 0)

Clause 27, line 81:

?sent = 0, ?read = 0, ?any = ?B, `List0` = \[0\], `Total0` = 1

- reads(0, 0)
- 0 = 0
- every ?B for reads(0, ?B): \[0\]
- 1 = count(\[0\])
- 1 = 1

### check 1 holds(1, 1)

Clause 27, line 81:

?sent = 1, ?read = 1, ?any = ?B, `List0` = \[1\], `Total0` = 1

- reads(1, 1)
- 1 = 1
- every ?B for reads(1, ?B): \[1\]
- 1 = count(\[1\])
- 1 = 1

### check 1 holds(2, 2)

Clause 27, line 81:

?sent = 2, ?read = 2, ?any = ?B, `List0` = \[2\], `Total0` = 1

- reads(2, 2)
- 2 = 2
- every ?B for reads(2, ?B): \[2\]
- 1 = count(\[2\])
- 1 = 1

### check 1 holds(3, 3)

Clause 27, line 81:

?sent = 3, ?read = 3, ?any = ?B, `List0` = \[3\], `Total0` = 1

- reads(3, 3)
- 3 = 3
- every ?B for reads(3, ?B): \[3\]
- 1 = count(\[3\])
- 1 = 1

### check 2 holds(0, keep, keep)

Clause 31, line 88:

?message = 0, ?a = keep, ?b = keep

- alice(0, keep, keep)
- reads(0, 0)

### check 2 holds(1, flip, keep)

Clause 31, line 88:

?message = 1, ?a = flip, ?b = keep

- alice(1, flip, keep)
- reads(1, 1)

### check 2 holds(2, keep, spread)

Clause 31, line 88:

?message = 2, ?a = keep, ?b = spread

- alice(2, keep, spread)
- reads(2, 2)

### check 2 holds(3, flip, spread)

Clause 31, line 88:

?message = 3, ?a = flip, ?b = spread

- alice(3, flip, spread)
- reads(3, 3)

## Derived facts

### question 1(?C, ?D)

- question 1(0, 0)
- question 1(1, 1)
- question 1(2, 2)
- question 1(3, 3)

### reads(?C, ?D)

- reads(0, 0)
- reads(1, 1)
- reads(2, 2)
- reads(3, 3)

### ways(?C, ?D, ?E)

- ways(0, 0, 1)
- ways(0, 1, 2)
- ways(0, 2, 0)
- ways(0, 3, 2)
- ways(1, 0, 2)
- ways(1, 1, 1)
- ways(1, 2, 2)
- ways(1, 3, 0)
- ways(2, 0, 2)
- ways(2, 1, 2)
- ways(2, 2, 1)
- ways(2, 3, 2)
- ways(3, 0, 2)
- ways(3, 1, 2)
- ways(3, 2, 2)
- ways(3, 3, 1)

### way(?C, ?D, ?E)

- way(0, 1, \[0, 0, 0\])
- way(0, 3, \[0, 0, 0\])
- way(1, 0, \[0, 0, 1\])
- way(1, 1, \[0, 0, 1\])
- way(1, 2, \[0, 0, 1\])
- way(2, 1, \[0, 0, 0\])
- way(2, 3, \[0, 0, 0\])
- way(3, 1, \[0, 0, 0\])
- way(3, 3, \[0, 0, 0\])
- way(3, 0, \[0, 0, 1\])
- way(3, 1, \[0, 0, 1\])
- way(3, 2, \[0, 0, 1\])
- way(0, 0, \[1, 1, 1\])
- way(0, 1, \[1, 1, 1\])
- way(0, 3, \[1, 1, 1\])
- way(1, 0, \[1, 1, 0\])
- way(1, 2, \[1, 1, 0\])
- way(2, 0, \[1, 1, 0\])
- way(2, 2, \[1, 1, 0\])
- way(2, 0, \[1, 1, 1\])
- way(2, 1, \[1, 1, 1\])
- way(2, 3, \[1, 1, 1\])
- way(3, 0, \[1, 1, 0\])
- way(3, 2, \[1, 1, 0\])

### encodes(?C, ?D, ?E)

- encodes(0, 0, 0)
- encodes(0, 1, 1)
- encodes(1, 0, 1)
- encodes(1, 1, 0)
- encodes(2, 0, 0)
- encodes(2, 1, 0)
- encodes(2, 1, 1)
- encodes(3, 0, 0)
- encodes(3, 0, 1)
- encodes(3, 1, 0)

### decodes(?C, ?D, ?E)

- decodes(0, 0, 1)
- decodes(0, 1, 1)
- decodes(0, 1, 0)
- decodes(1, 0, 0)
- decodes(1, 1, 0)
- decodes(1, 1, 1)
- decodes(2, 0, 1)
- decodes(2, 1, 0)
- decodes(3, 0, 0)
- decodes(3, 1, 1)

### question 2(?C, ?D)

- question 2(0, 1)
- question 2(1, 2)
- question 2(2, 0)
- question 2(3, 2)

### check 1 holds(?C, ?D)

- check 1 holds(0, 0)
- check 1 holds(1, 1)
- check 1 holds(2, 2)
- check 1 holds(3, 3)

### check 1 fails(?C, ?D)

No answers.

### check 2 holds(?C, ?D, ?E)

- check 2 holds(0, keep, keep)
- check 2 holds(1, flip, keep)
- check 2 holds(2, keep, spread)
- check 2 holds(3, flip, spread)

### check 2 fails(?C, ?D, ?E)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(0, 0)
- question 1(1, 1)
- question 1(2, 2)
- question 1(3, 3)

### reads(?C, ?D)

- reads(0, 0)
- reads(1, 1)
- reads(2, 2)
- reads(3, 3)

### ways(?E, ?F, ?G)

- ways(0, 0, 1)
- ways(0, 1, 2)
- ways(0, 2, 0)
- ways(0, 3, 2)
- ways(1, 0, 2)
- ways(1, 1, 1)
- ways(1, 2, 2)
- ways(1, 3, 0)
- ways(2, 0, 2)
- ways(2, 1, 2)
- ways(2, 2, 1)
- ways(2, 3, 2)
- ways(3, 0, 2)
- ways(3, 1, 2)
- ways(3, 2, 2)
- ways(3, 3, 1)

### way(0, 0, ?H)

- way(0, 0, \[1, 1, 1\])

### md:count(\[\[1, 1, 1\]\], ?I)

- md:count(\[\[1, 1, 1\]\], 1)

### way(0, 1, ?H)

- way(0, 1, \[0, 0, 0\])
- way(0, 1, \[1, 1, 1\])

### md:count(\[\[0, 0, 0\], \[1, 1, 1\]\], ?I)

- md:count(\[\[0, 0, 0\], \[1, 1, 1\]\], 2)

### way(0, 2, ?H)

No answers.

### md:count("\[\]", ?I)

- md:count("\[\]", 0)

### way(0, 3, ?H)

- way(0, 3, \[0, 0, 0\])
- way(0, 3, \[1, 1, 1\])

### way(1, 0, ?H)

- way(1, 0, \[0, 0, 1\])
- way(1, 0, \[1, 1, 0\])

### md:count(\[\[0, 0, 1\], \[1, 1, 0\]\], ?I)

- md:count(\[\[0, 0, 1\], \[1, 1, 0\]\], 2)

### way(1, 1, ?H)

- way(1, 1, \[0, 0, 1\])

### md:count(\[\[0, 0, 1\]\], ?I)

- md:count(\[\[0, 0, 1\]\], 1)

### way(1, 2, ?H)

- way(1, 2, \[0, 0, 1\])
- way(1, 2, \[1, 1, 0\])

### way(1, 3, ?H)

No answers.

### way(2, 0, ?H)

- way(2, 0, \[1, 1, 0\])
- way(2, 0, \[1, 1, 1\])

### md:count(\[\[1, 1, 0\], \[1, 1, 1\]\], ?I)

- md:count(\[\[1, 1, 0\], \[1, 1, 1\]\], 2)

### way(2, 1, ?H)

- way(2, 1, \[0, 0, 0\])
- way(2, 1, \[1, 1, 1\])

### way(2, 2, ?H)

- way(2, 2, \[1, 1, 0\])

### md:count(\[\[1, 1, 0\]\], ?I)

- md:count(\[\[1, 1, 0\]\], 1)

### way(2, 3, ?H)

- way(2, 3, \[0, 0, 0\])
- way(2, 3, \[1, 1, 1\])

### way(3, 0, ?H)

- way(3, 0, \[0, 0, 1\])
- way(3, 0, \[1, 1, 0\])

### way(3, 1, ?H)

- way(3, 1, \[0, 0, 0\])
- way(3, 1, \[0, 0, 1\])

### md:count(\[\[0, 0, 0\], \[0, 0, 1\]\], ?I)

- md:count(\[\[0, 0, 0\], \[0, 0, 1\]\], 2)

### way(3, 2, ?H)

- way(3, 2, \[0, 0, 1\])
- way(3, 2, \[1, 1, 0\])

### way(3, 3, ?H)

- way(3, 3, \[0, 0, 0\])

### md:count(\[\[0, 0, 0\]\], ?I)

- md:count(\[\[0, 0, 0\]\], 1)

### encodes(?J, 0, ?K)

- encodes(0, 0, 0)
- encodes(1, 0, 1)
- encodes(2, 0, 0)
- encodes(3, 0, 0)
- encodes(3, 0, 1)

### decodes(?L, 0, 0)

- decodes(1, 0, 0)
- decodes(3, 0, 0)

### decodes(?L, 1, 0)

- decodes(0, 1, 0)
- decodes(1, 1, 0)
- decodes(2, 1, 0)

### encodes(?J, 1, ?K)

- encodes(0, 1, 1)
- encodes(1, 1, 0)
- encodes(2, 1, 0)
- encodes(2, 1, 1)
- encodes(3, 1, 0)

### decodes(?L, 1, 1)

- decodes(0, 1, 1)
- decodes(1, 1, 1)
- decodes(3, 1, 1)

### decodes(?L, 0, 1)

- decodes(0, 0, 1)
- decodes(2, 0, 1)

### question 2(?M, ?N)

- question 2(0, 1)
- question 2(1, 2)
- question 2(2, 0)
- question 2(3, 2)

### ways(0, ?O, ?P)

- ways(0, 0, 1)
- ways(0, 1, 2)
- ways(0, 2, 0)
- ways(0, 3, 2)

### check 1 holds(?Q, ?R)

- check 1 holds(0, 0)
- check 1 holds(1, 1)
- check 1 holds(2, 2)
- check 1 holds(3, 3)

### reads(0, ?S)

- reads(0, 0)

### md:count(\[0\], ?T)

- md:count(\[0\], 1)

### reads(1, ?S)

- reads(1, 1)

### md:count(\[1\], ?T)

- md:count(\[1\], 1)

### reads(2, ?S)

- reads(2, 2)

### md:count(\[2\], ?T)

- md:count(\[2\], 1)

### reads(3, ?S)

- reads(3, 3)

### md:count(\[3\], ?T)

- md:count(\[3\], 1)

### check 1 fails(?U, ?V)

No answers.

### check 1 holds(0, 0)

Yes.

### check 1 holds(1, 1)

Yes.

### check 1 holds(2, 2)

Yes.

### check 1 holds(3, 3)

Yes.

### check 2 holds(?W, ?X, ?Y)

- check 2 holds(0, keep, keep)
- check 2 holds(1, flip, keep)
- check 2 holds(2, keep, spread)
- check 2 holds(3, flip, spread)

### reads(0, 0)

Yes.

### reads(1, 1)

Yes.

### reads(2, 2)

Yes.

### reads(3, 3)

Yes.

### check 2 fails(?Z, ?A1, ?B1)

No answers.

### check 2 holds(0, keep, keep)

Yes.

### check 2 holds(1, flip, keep)

Yes.

### check 2 holds(2, keep, spread)

Yes.

### check 2 holds(3, flip, spread)

Yes.

### reads(0, 3)

No.
