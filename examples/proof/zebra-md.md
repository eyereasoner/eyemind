# Proof in Logic Markdown

## Answers

### answer(?water, ?zebra)

- answer(Norwegian, Japanese)

### street(?people, ?drinks, ?pets)

- street(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

## Check results

### street(?people, ?drinks, ?pets)

- [x] street(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

## Steps

### question 1(Norwegian, Japanese)

Clause 25, line 123:

?water = Norwegian, ?zebra = Japanese

- answer(Norwegian, Japanese)

### answer(Norwegian, Japanese)

Clause 24, line 115:

?people = \[3, 4, 2, 1, 5\], ?coffee = 5, ?tea = 2, ?milk = 3, ?juice = 4, ?glass = 1, ?dog = 4, ?snail = 3, ?fox = 1, ?horse = 2, ?stripes = 5, ?water = Norwegian, ?zebra = Japanese

- street(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])
- lives(\[3, 4, 2, 1, 5\], Norwegian, 1)
- lives(\[3, 4, 2, 1, 5\], Japanese, 5)

### street(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

Clause 18, line 82:

?english = 3, ?dog = 4, ?ukrainian = 2, ?norwegian = 1, ?japanese = 5, ?drinks = \[5, 2, 3, 4, 1\], ?snail = 3, ?kools = 1, ?chesterfields = 2, ?lucky = 4, ?parliaments = 5, ?fox = 1, ?horse = 2, ?zebra = 5

- brands(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[3, 1, 2, 4, 5\])
- beside(2, 1)
- beside(1, 2)
- house(5)
- 4 \!= 3
- 1 not in \[4, 3\]
- 2 not in \[4, 3, 1\]
- 5 not in \[4, 3, 1, 2\]

### brands(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[3, 1, 2, 4, 5\])

Clause 17, line 70:

?red = 3, ?green = 5, ?ivory = 4, ?kools = 1, ?blue = 2, ?english = 3, ?spanish = 4, ?ukrainian = 2, ?norwegian = 1, ?parliaments = 5, ?coffee = 5, ?tea = 2, ?milk = 3, ?lucky = 4, ?water = 1, ?gold = 3, ?chesterfields = 2

- drinks(\[3, 5, 4, 1, 2\], \[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\])
- house(3)
- house(2)
- 1 not in \[4, 5\]
- 4 \!= 5
- 3 not in \[1, 4, 5\]
- 2 not in \[3, 1, 4, 5\]

### drinks(\[3, 5, 4, 1, 2\], \[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\])

Clause 16, line 57:

?english = 3, ?coffee = 5, ?ivory = 4, ?yellow = 1, ?blue = 2, ?spanish = 4, ?tea = 2, ?norwegian = 1, ?japanese = 5, ?juice = 4, ?water = 1

- colours(3, 5, 4, 1, 2)
- people(3, 4, 2, 1, 5)
- house(4)
- house(1)
- 5 \!= 3
- 2 not in \[3, 5\]
- 4 not in \[3, 5, 2\]
- 1 not in \[3, 5, 2, 4\]

### colours(3, 5, 4, 1, 2)

Clause 14, line 29:

?blue = 2, ?ivory = 4, ?green = 5, ?red = 3, ?yellow = 1

- beside(1, 2)
- house(4)
- house(5)
- house(3)
- house(1)
- 4 \!= 2
- ?green must be a number
- ?ivory must be a number
- 5 = 4 + 1
- 5 \!= 2
- 3 not in \[5, 4, 2\]
- 1 not in \[3, 5, 4, 2\]

### people(3, 4, 2, 1, 5)

Clause 15, line 44:

?english = 3, ?green = 5, ?ivory = 4, ?yellow = 1, ?blue = 2, ?spanish = 4, ?ukrainian = 2, ?japanese = 5

- colours(3, 5, 4, 1, 2)
- house(4)
- house(2)
- house(5)
- 3 \!= 1
- 4 not in \[1, 3\]
- 2 not in \[1, 3, 4\]
- 5 not in \[1, 3, 4, 2\]

### lives(\[3, 4, 2, 1, 5\], Norwegian, 1)

Clause 22, line 107:

?a = 3, ?b = 4, ?c = 2, ?d = 1, ?e = 5, ?drinks = \[5, 2, 3, 4, 1\], ?pets = \[4, 3, 1, 2, 5\]

- street(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

### lives(\[3, 4, 2, 1, 5\], Japanese, 5)

Clause 23, line 111:

?a = 3, ?b = 4, ?c = 2, ?d = 1, ?e = 5, ?drinks = \[5, 2, 3, 4, 1\], ?pets = \[4, 3, 1, 2, 5\]

- street(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

### lives(\[3, 4, 2, 1, 5\], English, 3)

Clause 19, line 95:

?a = 3, ?b = 4, ?c = 2, ?d = 1, ?e = 5, ?drinks = \[5, 2, 3, 4, 1\], ?pets = \[4, 3, 1, 2, 5\]

- street(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

### lives(\[3, 4, 2, 1, 5\], Spanish, 4)

Clause 20, line 99:

?a = 3, ?b = 4, ?c = 2, ?d = 1, ?e = 5, ?drinks = \[5, 2, 3, 4, 1\], ?pets = \[4, 3, 1, 2, 5\]

- street(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

### lives(\[3, 4, 2, 1, 5\], Ukrainian, 2)

Clause 21, line 103:

?a = 3, ?b = 4, ?c = 2, ?d = 1, ?e = 5, ?drinks = \[5, 2, 3, 4, 1\], ?pets = \[4, 3, 1, 2, 5\]

- street(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

### brands(\[5, 3, 2, 1, 4\], \[4, 2, 3, 5, 1\], \[2, 1, 3, 5, 4\])

Clause 17, line 70:

?red = 5, ?green = 4, ?ivory = 3, ?kools = 1, ?blue = 2, ?english = 5, ?spanish = 3, ?ukrainian = 2, ?norwegian = 1, ?parliaments = 4, ?coffee = 4, ?tea = 2, ?milk = 3, ?lucky = 5, ?water = 1, ?gold = 2, ?chesterfields = 3

- drinks(\[5, 4, 3, 1, 2\], \[5, 3, 2, 1, 4\], \[4, 2, 3, 5, 1\])
- house(2)
- house(3)
- 1 not in \[5, 4\]
- 5 \!= 4
- 2 not in \[1, 5, 4\]
- 3 not in \[2, 1, 5, 4\]

### drinks(\[5, 4, 3, 1, 2\], \[5, 3, 2, 1, 4\], \[4, 2, 3, 5, 1\])

Clause 16, line 57:

?english = 5, ?coffee = 4, ?ivory = 3, ?yellow = 1, ?blue = 2, ?spanish = 3, ?tea = 2, ?norwegian = 1, ?japanese = 4, ?juice = 5, ?water = 1

- colours(5, 4, 3, 1, 2)
- people(5, 3, 2, 1, 4)
- house(5)
- house(1)
- 4 \!= 3
- 2 not in \[3, 4\]
- 5 not in \[3, 4, 2\]
- 1 not in \[3, 4, 2, 5\]

### colours(5, 4, 3, 1, 2)

Clause 14, line 29:

?blue = 2, ?ivory = 3, ?green = 4, ?red = 5, ?yellow = 1

- beside(1, 2)
- house(3)
- house(4)
- house(5)
- house(1)
- 3 \!= 2
- ?green must be a number
- ?ivory must be a number
- 4 = 3 + 1
- 4 \!= 2
- 5 not in \[4, 3, 2\]
- 1 not in \[5, 4, 3, 2\]

### people(5, 3, 2, 1, 4)

Clause 15, line 44:

?english = 5, ?green = 4, ?ivory = 3, ?yellow = 1, ?blue = 2, ?spanish = 3, ?ukrainian = 2, ?japanese = 4

- colours(5, 4, 3, 1, 2)
- house(3)
- house(2)
- house(4)
- 5 \!= 1
- 3 not in \[1, 5\]
- 2 not in \[1, 5, 3\]
- 4 not in \[1, 5, 3, 2\]

### brands(\[5, 3, 2, 1, 4\], \[4, 2, 3, 5, 1\], \[3, 1, 2, 5, 4\])

Clause 17, line 70:

?red = 5, ?green = 4, ?ivory = 3, ?kools = 1, ?blue = 2, ?english = 5, ?spanish = 3, ?ukrainian = 2, ?norwegian = 1, ?parliaments = 4, ?coffee = 4, ?tea = 2, ?milk = 3, ?lucky = 5, ?water = 1, ?gold = 3, ?chesterfields = 2

- drinks(\[5, 4, 3, 1, 2\], \[5, 3, 2, 1, 4\], \[4, 2, 3, 5, 1\])
- house(3)
- house(2)
- 1 not in \[5, 4\]
- 5 \!= 4
- 3 not in \[1, 5, 4\]
- 2 not in \[3, 1, 5, 4\]

### brands(\[5, 4, 2, 1, 3\], \[4, 2, 3, 5, 1\], \[2, 1, 4, 5, 3\])

Clause 17, line 70:

?red = 5, ?green = 4, ?ivory = 3, ?kools = 1, ?blue = 2, ?english = 5, ?spanish = 4, ?ukrainian = 2, ?norwegian = 1, ?parliaments = 3, ?coffee = 4, ?tea = 2, ?milk = 3, ?lucky = 5, ?water = 1, ?gold = 2, ?chesterfields = 4

- drinks(\[5, 4, 3, 1, 2\], \[5, 4, 2, 1, 3\], \[4, 2, 3, 5, 1\])
- house(2)
- house(4)
- 1 not in \[5, 3\]
- 5 \!= 3
- 2 not in \[1, 5, 3\]
- 4 not in \[2, 1, 5, 3\]

### drinks(\[5, 4, 3, 1, 2\], \[5, 4, 2, 1, 3\], \[4, 2, 3, 5, 1\])

Clause 16, line 57:

?english = 5, ?coffee = 4, ?ivory = 3, ?yellow = 1, ?blue = 2, ?spanish = 4, ?tea = 2, ?norwegian = 1, ?japanese = 3, ?juice = 5, ?water = 1

- colours(5, 4, 3, 1, 2)
- people(5, 4, 2, 1, 3)
- house(5)
- house(1)
- 4 \!= 3
- 2 not in \[3, 4\]
- 5 not in \[3, 4, 2\]
- 1 not in \[3, 4, 2, 5\]

### people(5, 4, 2, 1, 3)

Clause 15, line 44:

?english = 5, ?green = 4, ?ivory = 3, ?yellow = 1, ?blue = 2, ?spanish = 4, ?ukrainian = 2, ?japanese = 3

- colours(5, 4, 3, 1, 2)
- house(4)
- house(2)
- house(3)
- 5 \!= 1
- 4 not in \[1, 5\]
- 2 not in \[1, 5, 4\]
- 3 not in \[1, 5, 4, 2\]

### brands(\[5, 4, 2, 1, 3\], \[4, 2, 3, 5, 1\], \[4, 1, 2, 5, 3\])

Clause 17, line 70:

?red = 5, ?green = 4, ?ivory = 3, ?kools = 1, ?blue = 2, ?english = 5, ?spanish = 4, ?ukrainian = 2, ?norwegian = 1, ?parliaments = 3, ?coffee = 4, ?tea = 2, ?milk = 3, ?lucky = 5, ?water = 1, ?gold = 4, ?chesterfields = 2

- drinks(\[5, 4, 3, 1, 2\], \[5, 4, 2, 1, 3\], \[4, 2, 3, 5, 1\])
- house(4)
- house(2)
- 1 not in \[5, 3\]
- 5 \!= 3
- 4 not in \[1, 5, 3\]
- 2 not in \[4, 1, 5, 3\]

### brands(\[3, 2, 4, 1, 5\], \[5, 4, 3, 2, 1\], \[3, 1, 4, 2, 5\])

Clause 17, line 70:

?red = 3, ?green = 5, ?ivory = 4, ?kools = 1, ?blue = 2, ?english = 3, ?spanish = 2, ?ukrainian = 4, ?norwegian = 1, ?parliaments = 5, ?coffee = 5, ?tea = 4, ?milk = 3, ?lucky = 2, ?water = 1, ?gold = 3, ?chesterfields = 4

- drinks(\[3, 5, 4, 1, 2\], \[3, 2, 4, 1, 5\], \[5, 4, 3, 2, 1\])
- house(3)
- house(4)
- 1 not in \[2, 5\]
- 2 \!= 5
- 3 not in \[1, 2, 5\]
- 4 not in \[3, 1, 2, 5\]

### drinks(\[3, 5, 4, 1, 2\], \[3, 2, 4, 1, 5\], \[5, 4, 3, 2, 1\])

Clause 16, line 57:

?english = 3, ?coffee = 5, ?ivory = 4, ?yellow = 1, ?blue = 2, ?spanish = 2, ?tea = 4, ?norwegian = 1, ?japanese = 5, ?juice = 2, ?water = 1

- colours(3, 5, 4, 1, 2)
- people(3, 2, 4, 1, 5)
- house(2)
- house(1)
- 5 \!= 3
- 4 not in \[3, 5\]
- 2 not in \[3, 5, 4\]
- 1 not in \[3, 5, 4, 2\]

### people(3, 2, 4, 1, 5)

Clause 15, line 44:

?english = 3, ?green = 5, ?ivory = 4, ?yellow = 1, ?blue = 2, ?spanish = 2, ?ukrainian = 4, ?japanese = 5

- colours(3, 5, 4, 1, 2)
- house(2)
- house(4)
- house(5)
- 3 \!= 1
- 2 not in \[1, 3\]
- 4 not in \[1, 3, 2\]
- 5 not in \[1, 3, 2, 4\]

### brands(\[3, 2, 4, 1, 5\], \[5, 4, 3, 2, 1\], \[4, 1, 3, 2, 5\])

Clause 17, line 70:

?red = 3, ?green = 5, ?ivory = 4, ?kools = 1, ?blue = 2, ?english = 3, ?spanish = 2, ?ukrainian = 4, ?norwegian = 1, ?parliaments = 5, ?coffee = 5, ?tea = 4, ?milk = 3, ?lucky = 2, ?water = 1, ?gold = 4, ?chesterfields = 3

- drinks(\[3, 5, 4, 1, 2\], \[3, 2, 4, 1, 5\], \[5, 4, 3, 2, 1\])
- house(4)
- house(3)
- 1 not in \[2, 5\]
- 2 \!= 5
- 4 not in \[1, 2, 5\]
- 3 not in \[4, 1, 2, 5\]

### brands(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[2, 1, 3, 4, 5\])

Clause 17, line 70:

?red = 3, ?green = 5, ?ivory = 4, ?kools = 1, ?blue = 2, ?english = 3, ?spanish = 4, ?ukrainian = 2, ?norwegian = 1, ?parliaments = 5, ?coffee = 5, ?tea = 2, ?milk = 3, ?lucky = 4, ?water = 1, ?gold = 2, ?chesterfields = 3

- drinks(\[3, 5, 4, 1, 2\], \[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\])
- house(2)
- house(3)
- 1 not in \[4, 5\]
- 4 \!= 5
- 2 not in \[1, 4, 5\]
- 3 not in \[2, 1, 4, 5\]

### drinks(\[5, 4, 3, 1, 2\], \[5, 3, 2, 1, 4\], \[4, 2, 3, 1, 5\])

Clause 16, line 57:

?english = 5, ?coffee = 4, ?ivory = 3, ?yellow = 1, ?blue = 2, ?spanish = 3, ?tea = 2, ?norwegian = 1, ?japanese = 4, ?juice = 1, ?water = 5

- colours(5, 4, 3, 1, 2)
- people(5, 3, 2, 1, 4)
- house(1)
- house(5)
- 4 \!= 3
- 2 not in \[3, 4\]
- 1 not in \[3, 4, 2\]
- 5 not in \[3, 4, 2, 1\]

### drinks(\[5, 4, 3, 1, 2\], \[5, 4, 2, 1, 3\], \[4, 2, 3, 1, 5\])

Clause 16, line 57:

?english = 5, ?coffee = 4, ?ivory = 3, ?yellow = 1, ?blue = 2, ?spanish = 4, ?tea = 2, ?norwegian = 1, ?japanese = 3, ?juice = 1, ?water = 5

- colours(5, 4, 3, 1, 2)
- people(5, 4, 2, 1, 3)
- house(1)
- house(5)
- 4 \!= 3
- 2 not in \[3, 4\]
- 1 not in \[3, 4, 2\]
- 5 not in \[3, 4, 2, 1\]

### drinks(\[3, 5, 4, 1, 2\], \[3, 2, 4, 1, 5\], \[5, 4, 3, 1, 2\])

Clause 16, line 57:

?english = 3, ?coffee = 5, ?ivory = 4, ?yellow = 1, ?blue = 2, ?spanish = 2, ?tea = 4, ?norwegian = 1, ?japanese = 5, ?juice = 1, ?water = 2

- colours(3, 5, 4, 1, 2)
- people(3, 2, 4, 1, 5)
- house(1)
- house(2)
- 5 \!= 3
- 4 not in \[3, 5\]
- 1 not in \[3, 5, 4\]
- 2 not in \[3, 5, 4, 1\]

### drinks(\[3, 5, 4, 1, 2\], \[3, 4, 2, 1, 5\], \[5, 2, 3, 1, 4\])

Clause 16, line 57:

?english = 3, ?coffee = 5, ?ivory = 4, ?yellow = 1, ?blue = 2, ?spanish = 4, ?tea = 2, ?norwegian = 1, ?japanese = 5, ?juice = 1, ?water = 4

- colours(3, 5, 4, 1, 2)
- people(3, 4, 2, 1, 5)
- house(1)
- house(4)
- 5 \!= 3
- 2 not in \[3, 5\]
- 1 not in \[3, 5, 2\]
- 4 not in \[3, 5, 2, 1\]

### drinks(\[3, 5, 4, 1, 2\], \[3, 5, 2, 1, 4\], \[5, 2, 3, 1, 4\])

Clause 16, line 57:

?english = 3, ?coffee = 5, ?ivory = 4, ?yellow = 1, ?blue = 2, ?spanish = 5, ?tea = 2, ?norwegian = 1, ?japanese = 4, ?juice = 1, ?water = 4

- colours(3, 5, 4, 1, 2)
- people(3, 5, 2, 1, 4)
- house(1)
- house(4)
- 5 \!= 3
- 2 not in \[3, 5\]
- 1 not in \[3, 5, 2\]
- 4 not in \[3, 5, 2, 1\]

### people(3, 5, 2, 1, 4)

Clause 15, line 44:

?english = 3, ?green = 5, ?ivory = 4, ?yellow = 1, ?blue = 2, ?spanish = 5, ?ukrainian = 2, ?japanese = 4

- colours(3, 5, 4, 1, 2)
- house(5)
- house(2)
- house(4)
- 3 \!= 1
- 5 not in \[1, 3\]
- 2 not in \[1, 3, 5\]
- 4 not in \[1, 3, 5, 2\]

### drinks(\[3, 5, 4, 1, 2\], \[3, 5, 2, 1, 4\], \[5, 2, 3, 4, 1\])

Clause 16, line 57:

?english = 3, ?coffee = 5, ?ivory = 4, ?yellow = 1, ?blue = 2, ?spanish = 5, ?tea = 2, ?norwegian = 1, ?japanese = 4, ?juice = 4, ?water = 1

- colours(3, 5, 4, 1, 2)
- people(3, 5, 2, 1, 4)
- house(4)
- house(1)
- 5 \!= 3
- 2 not in \[3, 5\]
- 4 not in \[3, 5, 2\]
- 1 not in \[3, 5, 2, 4\]

### drinks(\[3, 5, 4, 1, 2\], \[3, 5, 4, 1, 2\], \[5, 4, 3, 1, 2\])

Clause 16, line 57:

?english = 3, ?coffee = 5, ?ivory = 4, ?yellow = 1, ?blue = 2, ?spanish = 5, ?tea = 4, ?norwegian = 1, ?japanese = 2, ?juice = 1, ?water = 2

- colours(3, 5, 4, 1, 2)
- people(3, 5, 4, 1, 2)
- house(1)
- house(2)
- 5 \!= 3
- 4 not in \[3, 5\]
- 1 not in \[3, 5, 4\]
- 2 not in \[3, 5, 4, 1\]

### people(3, 5, 4, 1, 2)

Clause 15, line 44:

?english = 3, ?green = 5, ?ivory = 4, ?yellow = 1, ?blue = 2, ?spanish = 5, ?ukrainian = 4, ?japanese = 2

- colours(3, 5, 4, 1, 2)
- house(5)
- house(4)
- house(2)
- 3 \!= 1
- 5 not in \[1, 3\]
- 4 not in \[1, 3, 5\]
- 2 not in \[1, 3, 5, 4\]

### drinks(\[3, 5, 4, 1, 2\], \[3, 5, 4, 1, 2\], \[5, 4, 3, 2, 1\])

Clause 16, line 57:

?english = 3, ?coffee = 5, ?ivory = 4, ?yellow = 1, ?blue = 2, ?spanish = 5, ?tea = 4, ?norwegian = 1, ?japanese = 2, ?juice = 2, ?water = 1

- colours(3, 5, 4, 1, 2)
- people(3, 5, 4, 1, 2)
- house(2)
- house(1)
- 5 \!= 3
- 4 not in \[3, 5\]
- 2 not in \[3, 5, 4\]
- 1 not in \[3, 5, 4, 2\]

### colours(1, 4, 3, 5, 2)

Clause 14, line 29:

?blue = 2, ?ivory = 3, ?green = 4, ?red = 1, ?yellow = 5

- beside(1, 2)
- house(3)
- house(4)
- house(1)
- house(5)
- 3 \!= 2
- ?green must be a number
- ?ivory must be a number
- 4 = 3 + 1
- 4 \!= 2
- 1 not in \[4, 3, 2\]
- 5 not in \[1, 4, 3, 2\]

### colours(1, 5, 4, 3, 2)

Clause 14, line 29:

?blue = 2, ?ivory = 4, ?green = 5, ?red = 1, ?yellow = 3

- beside(1, 2)
- house(4)
- house(5)
- house(1)
- house(3)
- 4 \!= 2
- ?green must be a number
- ?ivory must be a number
- 5 = 4 + 1
- 5 \!= 2
- 1 not in \[5, 4, 2\]
- 3 not in \[1, 5, 4, 2\]

### people(5, 2, 3, 1, 4)

Clause 15, line 44:

?english = 5, ?green = 4, ?ivory = 3, ?yellow = 1, ?blue = 2, ?spanish = 2, ?ukrainian = 3, ?japanese = 4

- colours(5, 4, 3, 1, 2)
- house(2)
- house(3)
- house(4)
- 5 \!= 1
- 2 not in \[1, 5\]
- 3 not in \[1, 5, 2\]
- 4 not in \[1, 5, 2, 3\]

### people(5, 2, 4, 1, 3)

Clause 15, line 44:

?english = 5, ?green = 4, ?ivory = 3, ?yellow = 1, ?blue = 2, ?spanish = 2, ?ukrainian = 4, ?japanese = 3

- colours(5, 4, 3, 1, 2)
- house(2)
- house(4)
- house(3)
- 5 \!= 1
- 2 not in \[1, 5\]
- 4 not in \[1, 5, 2\]
- 3 not in \[1, 5, 2, 4\]

### people(5, 3, 4, 1, 2)

Clause 15, line 44:

?english = 5, ?green = 4, ?ivory = 3, ?yellow = 1, ?blue = 2, ?spanish = 3, ?ukrainian = 4, ?japanese = 2

- colours(5, 4, 3, 1, 2)
- house(3)
- house(4)
- house(2)
- 5 \!= 1
- 3 not in \[1, 5\]
- 4 not in \[1, 5, 3\]
- 2 not in \[1, 5, 3, 4\]

### people(5, 4, 3, 1, 2)

Clause 15, line 44:

?english = 5, ?green = 4, ?ivory = 3, ?yellow = 1, ?blue = 2, ?spanish = 4, ?ukrainian = 3, ?japanese = 2

- colours(5, 4, 3, 1, 2)
- house(4)
- house(3)
- house(2)
- 5 \!= 1
- 4 not in \[1, 5\]
- 3 not in \[1, 5, 4\]
- 2 not in \[1, 5, 4, 3\]

### people(3, 2, 5, 1, 4)

Clause 15, line 44:

?english = 3, ?green = 5, ?ivory = 4, ?yellow = 1, ?blue = 2, ?spanish = 2, ?ukrainian = 5, ?japanese = 4

- colours(3, 5, 4, 1, 2)
- house(2)
- house(5)
- house(4)
- 3 \!= 1
- 2 not in \[1, 3\]
- 5 not in \[1, 3, 2\]
- 4 not in \[1, 3, 2, 5\]

### people(3, 4, 5, 1, 2)

Clause 15, line 44:

?english = 3, ?green = 5, ?ivory = 4, ?yellow = 1, ?blue = 2, ?spanish = 4, ?ukrainian = 5, ?japanese = 2

- colours(3, 5, 4, 1, 2)
- house(4)
- house(5)
- house(2)
- 3 \!= 1
- 4 not in \[1, 3\]
- 5 not in \[1, 3, 4\]
- 2 not in \[1, 3, 4, 5\]

### question 2(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

Clause 27, line 124:

?people = \[3, 4, 2, 1, 5\], ?drinks = \[5, 2, 3, 4, 1\], ?pets = \[4, 3, 1, 2, 5\]

- street(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

### check 1 holds(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

Clause 29, line 130:

?people = \[3, 4, 2, 1, 5\], ?drinks = \[5, 2, 3, 4, 1\], ?pets = \[4, 3, 1, 2, 5\], ?a = ?A, ?b = ?B, ?c = ?C, `List0` = \[\[\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\]\]\], `Total0` = 1

- street(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])
- every \[?A, ?B, ?C\] for street(?A, ?B, ?C): \[\[\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\]\]\]
- 1 = count(\[\[\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\]\]\])
- 1 = 1
- 1 in \[4, 3, 1, 2, 5\]
- 2 in \[4, 3, 1, 2, 5\]
- 3 in \[4, 3, 1, 2, 5\]
- 4 in \[4, 3, 1, 2, 5\]
- 5 in \[4, 3, 1, 2, 5\]

## Derived facts

### question 1(?D, ?E)

- question 1(Norwegian, Japanese)

### answer(?D, ?E)

- answer(Norwegian, Japanese)

### street(?D, ?E, ?F)

- street(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

### lives(?D, ?E, ?F)

- lives(\[3, 4, 2, 1, 5\], English, 3)
- lives(\[3, 4, 2, 1, 5\], Spanish, 4)
- lives(\[3, 4, 2, 1, 5\], Ukrainian, 2)
- lives(\[3, 4, 2, 1, 5\], Norwegian, 1)
- lives(\[3, 4, 2, 1, 5\], Japanese, 5)

### brands(?D, ?E, ?F)

- brands(\[5, 3, 2, 1, 4\], \[4, 2, 3, 5, 1\], \[2, 1, 3, 5, 4\])
- brands(\[5, 3, 2, 1, 4\], \[4, 2, 3, 5, 1\], \[3, 1, 2, 5, 4\])
- brands(\[5, 4, 2, 1, 3\], \[4, 2, 3, 5, 1\], \[2, 1, 4, 5, 3\])
- brands(\[5, 4, 2, 1, 3\], \[4, 2, 3, 5, 1\], \[4, 1, 2, 5, 3\])
- brands(\[3, 2, 4, 1, 5\], \[5, 4, 3, 2, 1\], \[3, 1, 4, 2, 5\])
- brands(\[3, 2, 4, 1, 5\], \[5, 4, 3, 2, 1\], \[4, 1, 3, 2, 5\])
- brands(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[2, 1, 3, 4, 5\])
- brands(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[3, 1, 2, 4, 5\])

### drinks(?D, ?E, ?F)

- drinks(\[5, 4, 3, 1, 2\], \[5, 3, 2, 1, 4\], \[4, 2, 3, 1, 5\])
- drinks(\[5, 4, 3, 1, 2\], \[5, 3, 2, 1, 4\], \[4, 2, 3, 5, 1\])
- drinks(\[5, 4, 3, 1, 2\], \[5, 4, 2, 1, 3\], \[4, 2, 3, 1, 5\])
- drinks(\[5, 4, 3, 1, 2\], \[5, 4, 2, 1, 3\], \[4, 2, 3, 5, 1\])
- drinks(\[3, 5, 4, 1, 2\], \[3, 2, 4, 1, 5\], \[5, 4, 3, 1, 2\])
- drinks(\[3, 5, 4, 1, 2\], \[3, 2, 4, 1, 5\], \[5, 4, 3, 2, 1\])
- drinks(\[3, 5, 4, 1, 2\], \[3, 4, 2, 1, 5\], \[5, 2, 3, 1, 4\])
- drinks(\[3, 5, 4, 1, 2\], \[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\])
- drinks(\[3, 5, 4, 1, 2\], \[3, 5, 2, 1, 4\], \[5, 2, 3, 1, 4\])
- drinks(\[3, 5, 4, 1, 2\], \[3, 5, 2, 1, 4\], \[5, 2, 3, 4, 1\])
- drinks(\[3, 5, 4, 1, 2\], \[3, 5, 4, 1, 2\], \[5, 4, 3, 1, 2\])
- drinks(\[3, 5, 4, 1, 2\], \[3, 5, 4, 1, 2\], \[5, 4, 3, 2, 1\])

### colours(?D, ?E, ?F, ?G, ?H)

- colours(1, 4, 3, 5, 2)
- colours(5, 4, 3, 1, 2)
- colours(1, 5, 4, 3, 2)
- colours(3, 5, 4, 1, 2)

### people(?D, ?E, ?F, ?G, ?H)

- people(5, 2, 3, 1, 4)
- people(5, 2, 4, 1, 3)
- people(5, 3, 2, 1, 4)
- people(5, 3, 4, 1, 2)
- people(5, 4, 2, 1, 3)
- people(5, 4, 3, 1, 2)
- people(3, 2, 4, 1, 5)
- people(3, 2, 5, 1, 4)
- people(3, 4, 2, 1, 5)
- people(3, 4, 5, 1, 2)
- people(3, 5, 2, 1, 4)
- people(3, 5, 4, 1, 2)

### question 2(?D, ?E, ?F)

- question 2(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

### check 1 holds(?D, ?E, ?F)

- check 1 holds(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

### check 1 fails(?D, ?E, ?F)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Norwegian, Japanese)

### answer(?C, ?D)

- answer(Norwegian, Japanese)

### street(?E, \[?F, ?G, ?H, ?I, ?J\], \[?K, ?L, ?M, ?N, ?O\])

- street(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

### lives(\[3, 4, 2, 1, 5\], ?P, 1)

- lives(\[3, 4, 2, 1, 5\], Norwegian, 1)

### lives(\[3, 4, 2, 1, 5\], ?Q, 5)

- lives(\[3, 4, 2, 1, 5\], Japanese, 5)

### brands(\[?R, ?S, ?T, ?U, ?V\], ?W, \[?X, ?Y, ?Z, ?A1, ?B1\])

- brands(\[5, 3, 2, 1, 4\], \[4, 2, 3, 5, 1\], \[2, 1, 3, 5, 4\])
- brands(\[5, 3, 2, 1, 4\], \[4, 2, 3, 5, 1\], \[3, 1, 2, 5, 4\])
- brands(\[5, 4, 2, 1, 3\], \[4, 2, 3, 5, 1\], \[2, 1, 4, 5, 3\])
- brands(\[5, 4, 2, 1, 3\], \[4, 2, 3, 5, 1\], \[4, 1, 2, 5, 3\])
- brands(\[3, 2, 4, 1, 5\], \[5, 4, 3, 2, 1\], \[3, 1, 4, 2, 5\])
- brands(\[3, 2, 4, 1, 5\], \[5, 4, 3, 2, 1\], \[4, 1, 3, 2, 5\])
- brands(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[2, 1, 3, 4, 5\])
- brands(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[3, 1, 2, 4, 5\])

### md:in(2, \[3, 2\])

Yes.

### md:list(\[3, 2\])

Yes.

### md:member(2, \[3, 2\])

Yes.

### md:member(2, \[2\])

Yes.

### md:member(2, "\[\]")

No.

### md:in(4, \[3, 2\])

No.

### md:member(4, \[3, 2\])

No.

### md:member(4, \[2\])

No.

### md:member(4, "\[\]")

No.

### md:in(2, \[3, 2, 4\])

Yes.

### md:list(\[3, 2, 4\])

Yes.

### md:member(2, \[3, 2, 4\])

Yes.

### md:member(2, \[2, 4\])

Yes.

### md:member(2, \[4\])

No.

### md:in(3, \[4, 2\])

No.

### md:list(\[4, 2\])

Yes.

### md:member(3, \[4, 2\])

No.

### md:member(3, \[2\])

No.

### md:member(3, "\[\]")

No.

### md:in(2, \[4, 2, 3\])

Yes.

### md:list(\[4, 2, 3\])

Yes.

### md:member(2, \[4, 2, 3\])

Yes.

### md:member(2, \[2, 3\])

Yes.

### md:member(2, \[3\])

No.

### md:in(5, \[4, 2\])

No.

### md:member(5, \[4, 2\])

No.

### md:member(5, \[2\])

No.

### md:member(5, "\[\]")

No.

### md:in(2, \[4, 2, 5\])

Yes.

### md:list(\[4, 2, 5\])

Yes.

### md:member(2, \[4, 2, 5\])

Yes.

### md:member(2, \[2, 5\])

Yes.

### md:member(2, \[5\])

No.

### md:in(3, \[2, 3\])

Yes.

### md:list(\[2, 3\])

Yes.

### md:member(3, \[2, 3\])

Yes.

### md:member(3, \[3\])

Yes.

### md:in(5, \[2, 3\])

No.

### md:member(5, \[2, 3\])

No.

### md:member(5, \[3\])

No.

### md:in(2, \[2, 3, 5\])

Yes.

### md:list(\[2, 3, 5\])

Yes.

### md:member(2, \[2, 3, 5\])

Yes.

### md:member(2, \[3, 5\])

No.

### md:in(2, \[2, 4\])

Yes.

### md:list(\[2, 4\])

Yes.

### md:in(4, \[2, 4\])

Yes.

### md:member(4, \[2, 4\])

Yes.

### md:member(4, \[4\])

Yes.

### md:in(2, \[4, 2\])

Yes.

### md:member(2, \[4, 2\])

Yes.

### md:in(4, \[4, 2\])

Yes.

### md:member(4, \[4, 2\])

Yes.

### md:in(1, \[4, 3\])

No.

### md:list(\[4, 3\])

Yes.

### md:member(1, \[4, 3\])

No.

### md:member(1, \[3\])

No.

### md:member(1, "\[\]")

No.

### md:in(2, \[4, 3, 1\])

No.

### md:list(\[4, 3, 1\])

Yes.

### md:member(2, \[4, 3, 1\])

No.

### md:member(2, \[3, 1\])

No.

### md:member(2, \[1\])

No.

### md:in(1, \[4, 3, 1, 2\])

Yes.

### md:list(\[4, 3, 1, 2\])

Yes.

### md:member(1, \[4, 3, 1, 2\])

Yes.

### md:member(1, \[3, 1, 2\])

Yes.

### md:member(1, \[1, 2\])

Yes.

### md:member(1, \[2\])

No.

### md:in(2, \[4, 3, 1, 2\])

Yes.

### md:member(2, \[4, 3, 1, 2\])

Yes.

### md:member(2, \[3, 1, 2\])

Yes.

### md:member(2, \[1, 2\])

Yes.

### md:in(3, \[4, 3, 1, 2\])

Yes.

### md:member(3, \[4, 3, 1, 2\])

Yes.

### md:member(3, \[3, 1, 2\])

Yes.

### md:member(3, \[1, 2\])

No.

### md:in(4, \[4, 3, 1, 2\])

Yes.

### md:member(4, \[4, 3, 1, 2\])

Yes.

### md:member(4, \[3, 1, 2\])

No.

### md:member(4, \[1, 2\])

No.

### md:in(5, \[4, 3, 1, 2\])

No.

### md:member(5, \[4, 3, 1, 2\])

No.

### md:member(5, \[3, 1, 2\])

No.

### md:member(5, \[1, 2\])

No.

### md:in(3, \[4, 3\])

Yes.

### md:member(3, \[4, 3\])

Yes.

### drinks(\[?C1, ?D1, ?E1, ?F1, ?G1\], \[?H1, ?I1, ?J1, ?K1, ?L1\], \[?M1, ?N1, ?O1, ?P1, ?Q1\])

- drinks(\[5, 4, 3, 1, 2\], \[5, 3, 2, 1, 4\], \[4, 2, 3, 1, 5\])
- drinks(\[5, 4, 3, 1, 2\], \[5, 3, 2, 1, 4\], \[4, 2, 3, 5, 1\])
- drinks(\[5, 4, 3, 1, 2\], \[5, 4, 2, 1, 3\], \[4, 2, 3, 1, 5\])
- drinks(\[5, 4, 3, 1, 2\], \[5, 4, 2, 1, 3\], \[4, 2, 3, 5, 1\])
- drinks(\[3, 5, 4, 1, 2\], \[3, 2, 4, 1, 5\], \[5, 4, 3, 1, 2\])
- drinks(\[3, 5, 4, 1, 2\], \[3, 2, 4, 1, 5\], \[5, 4, 3, 2, 1\])
- drinks(\[3, 5, 4, 1, 2\], \[3, 4, 2, 1, 5\], \[5, 2, 3, 1, 4\])
- drinks(\[3, 5, 4, 1, 2\], \[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\])
- drinks(\[3, 5, 4, 1, 2\], \[3, 5, 2, 1, 4\], \[5, 2, 3, 1, 4\])
- drinks(\[3, 5, 4, 1, 2\], \[3, 5, 2, 1, 4\], \[5, 2, 3, 4, 1\])
- drinks(\[3, 5, 4, 1, 2\], \[3, 5, 4, 1, 2\], \[5, 4, 3, 1, 2\])
- drinks(\[3, 5, 4, 1, 2\], \[3, 5, 4, 1, 2\], \[5, 4, 3, 2, 1\])

### md:in(1, \[1, 4\])

Yes.

### md:list(\[1, 4\])

Yes.

### md:member(1, \[1, 4\])

Yes.

### md:member(1, \[4\])

No.

### md:in(1, \[5, 4\])

No.

### md:list(\[5, 4\])

Yes.

### md:member(1, \[5, 4\])

No.

### md:in(1, \[1, 5, 4\])

Yes.

### md:list(\[1, 5, 4\])

Yes.

### md:member(1, \[1, 5, 4\])

Yes.

### md:in(2, \[1, 5, 4\])

No.

### md:member(2, \[1, 5, 4\])

No.

### md:member(2, \[5, 4\])

No.

### md:in(1, \[2, 1, 5, 4\])

Yes.

### md:list(\[2, 1, 5, 4\])

Yes.

### md:member(1, \[2, 1, 5, 4\])

Yes.

### md:in(2, \[2, 1, 5, 4\])

Yes.

### md:member(2, \[2, 1, 5, 4\])

Yes.

### md:in(3, \[2, 1, 5, 4\])

No.

### md:member(3, \[2, 1, 5, 4\])

No.

### md:member(3, \[1, 5, 4\])

No.

### md:member(3, \[5, 4\])

No.

### md:member(3, \[4\])

No.

### md:in(4, \[2, 1, 5, 4\])

Yes.

### md:member(4, \[2, 1, 5, 4\])

Yes.

### md:member(4, \[1, 5, 4\])

Yes.

### md:member(4, \[5, 4\])

Yes.

### md:in(5, \[2, 1, 5, 4\])

Yes.

### md:member(5, \[2, 1, 5, 4\])

Yes.

### md:member(5, \[1, 5, 4\])

Yes.

### md:member(5, \[5, 4\])

Yes.

### md:member(5, \[4\])

No.

### md:in(3, \[1, 5, 4\])

No.

### md:in(1, \[3, 1, 5, 4\])

Yes.

### md:list(\[3, 1, 5, 4\])

Yes.

### md:member(1, \[3, 1, 5, 4\])

Yes.

### md:in(2, \[3, 1, 5, 4\])

No.

### md:member(2, \[3, 1, 5, 4\])

No.

### md:in(3, \[3, 1, 5, 4\])

Yes.

### md:member(3, \[3, 1, 5, 4\])

Yes.

### md:in(4, \[3, 1, 5, 4\])

Yes.

### md:member(4, \[3, 1, 5, 4\])

Yes.

### md:in(5, \[3, 1, 5, 4\])

Yes.

### md:member(5, \[3, 1, 5, 4\])

Yes.

### md:in(4, \[1, 5, 4\])

Yes.

### md:in(5, \[1, 5, 4\])

Yes.

### md:in(1, \[1, 3\])

Yes.

### md:list(\[1, 3\])

Yes.

### md:member(1, \[1, 3\])

Yes.

### md:in(1, \[5, 3\])

No.

### md:list(\[5, 3\])

Yes.

### md:member(1, \[5, 3\])

No.

### md:in(1, \[1, 5, 3\])

Yes.

### md:list(\[1, 5, 3\])

Yes.

### md:member(1, \[1, 5, 3\])

Yes.

### md:in(2, \[1, 5, 3\])

No.

### md:member(2, \[1, 5, 3\])

No.

### md:member(2, \[5, 3\])

No.

### md:in(1, \[2, 1, 5, 3\])

Yes.

### md:list(\[2, 1, 5, 3\])

Yes.

### md:member(1, \[2, 1, 5, 3\])

Yes.

### md:in(2, \[2, 1, 5, 3\])

Yes.

### md:member(2, \[2, 1, 5, 3\])

Yes.

### md:in(3, \[2, 1, 5, 3\])

Yes.

### md:member(3, \[2, 1, 5, 3\])

Yes.

### md:member(3, \[1, 5, 3\])

Yes.

### md:member(3, \[5, 3\])

Yes.

### md:in(4, \[2, 1, 5, 3\])

No.

### md:member(4, \[2, 1, 5, 3\])

No.

### md:member(4, \[1, 5, 3\])

No.

### md:member(4, \[5, 3\])

No.

### md:member(4, \[3\])

No.

### md:in(5, \[2, 1, 5, 3\])

Yes.

### md:member(5, \[2, 1, 5, 3\])

Yes.

### md:member(5, \[1, 5, 3\])

Yes.

### md:member(5, \[5, 3\])

Yes.

### md:in(3, \[1, 5, 3\])

Yes.

### md:in(4, \[1, 5, 3\])

No.

### md:in(1, \[4, 1, 5, 3\])

Yes.

### md:list(\[4, 1, 5, 3\])

Yes.

### md:member(1, \[4, 1, 5, 3\])

Yes.

### md:in(2, \[4, 1, 5, 3\])

No.

### md:member(2, \[4, 1, 5, 3\])

No.

### md:in(3, \[4, 1, 5, 3\])

Yes.

### md:member(3, \[4, 1, 5, 3\])

Yes.

### md:in(4, \[4, 1, 5, 3\])

Yes.

### md:member(4, \[4, 1, 5, 3\])

Yes.

### md:in(5, \[4, 1, 5, 3\])

Yes.

### md:member(5, \[4, 1, 5, 3\])

Yes.

### md:in(5, \[1, 5, 3\])

Yes.

### md:in(1, \[1, 5\])

Yes.

### md:list(\[1, 5\])

Yes.

### md:member(1, \[1, 5\])

Yes.

### md:member(1, \[5\])

No.

### md:in(1, \[2, 5\])

No.

### md:list(\[2, 5\])

Yes.

### md:member(1, \[2, 5\])

No.

### md:in(1, \[1, 2, 5\])

Yes.

### md:list(\[1, 2, 5\])

Yes.

### md:member(1, \[1, 2, 5\])

Yes.

### md:in(2, \[1, 2, 5\])

Yes.

### md:member(2, \[1, 2, 5\])

Yes.

### md:in(3, \[1, 2, 5\])

No.

### md:member(3, \[1, 2, 5\])

No.

### md:member(3, \[2, 5\])

No.

### md:member(3, \[5\])

No.

### md:in(1, \[3, 1, 2, 5\])

Yes.

### md:list(\[3, 1, 2, 5\])

Yes.

### md:member(1, \[3, 1, 2, 5\])

Yes.

### md:in(2, \[3, 1, 2, 5\])

Yes.

### md:member(2, \[3, 1, 2, 5\])

Yes.

### md:in(3, \[3, 1, 2, 5\])

Yes.

### md:member(3, \[3, 1, 2, 5\])

Yes.

### md:in(4, \[3, 1, 2, 5\])

No.

### md:member(4, \[3, 1, 2, 5\])

No.

### md:member(4, \[1, 2, 5\])

No.

### md:member(4, \[2, 5\])

No.

### md:member(4, \[5\])

No.

### md:in(5, \[3, 1, 2, 5\])

Yes.

### md:member(5, \[3, 1, 2, 5\])

Yes.

### md:member(5, \[1, 2, 5\])

Yes.

### md:member(5, \[2, 5\])

Yes.

### md:member(5, \[5\])

Yes.

### md:in(4, \[1, 2, 5\])

No.

### md:in(1, \[4, 1, 2, 5\])

Yes.

### md:list(\[4, 1, 2, 5\])

Yes.

### md:member(1, \[4, 1, 2, 5\])

Yes.

### md:in(2, \[4, 1, 2, 5\])

Yes.

### md:member(2, \[4, 1, 2, 5\])

Yes.

### md:in(3, \[4, 1, 2, 5\])

No.

### md:member(3, \[4, 1, 2, 5\])

No.

### md:in(4, \[4, 1, 2, 5\])

Yes.

### md:member(4, \[4, 1, 2, 5\])

Yes.

### md:in(5, \[4, 1, 2, 5\])

Yes.

### md:member(5, \[4, 1, 2, 5\])

Yes.

### md:in(5, \[1, 2, 5\])

Yes.

### md:in(1, \[4, 5\])

No.

### md:list(\[4, 5\])

Yes.

### md:member(1, \[4, 5\])

No.

### md:in(1, \[1, 4, 5\])

Yes.

### md:list(\[1, 4, 5\])

Yes.

### md:member(1, \[1, 4, 5\])

Yes.

### md:in(2, \[1, 4, 5\])

No.

### md:member(2, \[1, 4, 5\])

No.

### md:member(2, \[4, 5\])

No.

### md:in(1, \[2, 1, 4, 5\])

Yes.

### md:list(\[2, 1, 4, 5\])

Yes.

### md:member(1, \[2, 1, 4, 5\])

Yes.

### md:in(2, \[2, 1, 4, 5\])

Yes.

### md:member(2, \[2, 1, 4, 5\])

Yes.

### md:in(3, \[2, 1, 4, 5\])

No.

### md:member(3, \[2, 1, 4, 5\])

No.

### md:member(3, \[1, 4, 5\])

No.

### md:member(3, \[4, 5\])

No.

### md:in(4, \[2, 1, 4, 5\])

Yes.

### md:member(4, \[2, 1, 4, 5\])

Yes.

### md:member(4, \[1, 4, 5\])

Yes.

### md:member(4, \[4, 5\])

Yes.

### md:in(5, \[2, 1, 4, 5\])

Yes.

### md:member(5, \[2, 1, 4, 5\])

Yes.

### md:member(5, \[1, 4, 5\])

Yes.

### md:member(5, \[4, 5\])

Yes.

### md:in(3, \[1, 4, 5\])

No.

### md:in(1, \[3, 1, 4, 5\])

Yes.

### md:list(\[3, 1, 4, 5\])

Yes.

### md:member(1, \[3, 1, 4, 5\])

Yes.

### md:in(2, \[3, 1, 4, 5\])

No.

### md:member(2, \[3, 1, 4, 5\])

No.

### md:in(3, \[3, 1, 4, 5\])

Yes.

### md:member(3, \[3, 1, 4, 5\])

Yes.

### md:in(4, \[3, 1, 4, 5\])

Yes.

### md:member(4, \[3, 1, 4, 5\])

Yes.

### md:in(5, \[3, 1, 4, 5\])

Yes.

### md:member(5, \[3, 1, 4, 5\])

Yes.

### md:in(4, \[1, 4, 5\])

Yes.

### md:in(5, \[1, 4, 5\])

Yes.

### md:in(1, \[4, 4\])

No.

### md:list(\[4, 4\])

Yes.

### md:member(1, \[4, 4\])

No.

### md:in(1, \[1, 2\])

Yes.

### md:list(\[1, 2\])

Yes.

### md:in(1, \[2, 2\])

No.

### md:list(\[2, 2\])

Yes.

### md:member(1, \[2, 2\])

No.

### colours(?R1, ?S1, ?T1, ?U1, ?V1)

- colours(1, 4, 3, 5, 2)
- colours(5, 4, 3, 1, 2)
- colours(1, 5, 4, 3, 2)
- colours(3, 5, 4, 1, 2)

### people(1, ?W1, ?X1, ?Y1, ?Z1)

No answers.

### people(5, ?W1, ?X1, ?Y1, ?Z1)

- people(5, 2, 3, 1, 4)
- people(5, 2, 4, 1, 3)
- people(5, 3, 2, 1, 4)
- people(5, 3, 4, 1, 2)
- people(5, 4, 2, 1, 3)
- people(5, 4, 3, 1, 2)

### md:in(3, \[3, 4\])

Yes.

### md:list(\[3, 4\])

Yes.

### md:member(3, \[3, 4\])

Yes.

### md:in(4, \[3, 4\])

Yes.

### md:member(4, \[3, 4\])

Yes.

### md:in(2, \[3, 4\])

No.

### md:member(2, \[3, 4\])

No.

### md:in(1, \[3, 4, 2\])

No.

### md:list(\[3, 4, 2\])

Yes.

### md:member(1, \[3, 4, 2\])

No.

### md:member(1, \[4, 2\])

No.

### md:in(1, \[3, 4, 2, 1\])

Yes.

### md:list(\[3, 4, 2, 1\])

Yes.

### md:member(1, \[3, 4, 2, 1\])

Yes.

### md:member(1, \[4, 2, 1\])

Yes.

### md:member(1, \[2, 1\])

Yes.

### md:member(1, \[1\])

Yes.

### md:in(2, \[3, 4, 2, 1\])

Yes.

### md:member(2, \[3, 4, 2, 1\])

Yes.

### md:member(2, \[4, 2, 1\])

Yes.

### md:member(2, \[2, 1\])

Yes.

### md:in(3, \[3, 4, 2, 1\])

Yes.

### md:member(3, \[3, 4, 2, 1\])

Yes.

### md:member(3, \[4, 2, 1\])

No.

### md:member(3, \[2, 1\])

No.

### md:member(3, \[1\])

No.

### md:in(4, \[3, 4, 2, 1\])

Yes.

### md:member(4, \[3, 4, 2, 1\])

Yes.

### md:member(4, \[4, 2, 1\])

Yes.

### md:member(4, \[2, 1\])

No.

### md:member(4, \[1\])

No.

### md:in(5, \[3, 4, 2, 1\])

No.

### md:member(5, \[3, 4, 2, 1\])

No.

### md:member(5, \[4, 2, 1\])

No.

### md:member(5, \[2, 1\])

No.

### md:member(5, \[1\])

No.

### md:in(2, \[3, 4, 2\])

Yes.

### md:member(2, \[3, 4, 2\])

Yes.

### md:in(3, \[3, 4, 2\])

Yes.

### md:member(3, \[3, 4, 2\])

Yes.

### md:in(4, \[3, 4, 2\])

Yes.

### md:member(4, \[3, 4, 2\])

Yes.

### md:in(5, \[3, 4, 2\])

No.

### md:member(5, \[3, 4, 2\])

No.

### md:in(1, \[3, 4, 2, 5\])

No.

### md:list(\[3, 4, 2, 5\])

Yes.

### md:member(1, \[3, 4, 2, 5\])

No.

### md:member(1, \[4, 2, 5\])

No.

### md:in(2, \[3, 4, 2, 5\])

Yes.

### md:member(2, \[3, 4, 2, 5\])

Yes.

### md:in(3, \[3, 4, 2, 5\])

Yes.

### md:member(3, \[3, 4, 2, 5\])

Yes.

### md:member(3, \[4, 2, 5\])

No.

### md:in(4, \[3, 4, 2, 5\])

Yes.

### md:member(4, \[3, 4, 2, 5\])

Yes.

### md:member(4, \[4, 2, 5\])

Yes.

### md:in(5, \[3, 4, 2, 5\])

Yes.

### md:member(5, \[3, 4, 2, 5\])

Yes.

### md:member(5, \[4, 2, 5\])

Yes.

### people(3, ?W1, ?X1, ?Y1, ?Z1)

- people(3, 2, 4, 1, 5)
- people(3, 2, 5, 1, 4)
- people(3, 4, 2, 1, 5)
- people(3, 4, 5, 1, 2)
- people(3, 5, 2, 1, 4)
- people(3, 5, 4, 1, 2)

### md:in(4, \[3, 5\])

No.

### md:list(\[3, 5\])

Yes.

### md:member(4, \[3, 5\])

No.

### md:in(1, \[3, 5, 4\])

No.

### md:list(\[3, 5, 4\])

Yes.

### md:member(1, \[3, 5, 4\])

No.

### md:in(1, \[3, 5, 4, 1\])

Yes.

### md:list(\[3, 5, 4, 1\])

Yes.

### md:member(1, \[3, 5, 4, 1\])

Yes.

### md:member(1, \[5, 4, 1\])

Yes.

### md:member(1, \[4, 1\])

Yes.

### md:in(2, \[3, 5, 4, 1\])

No.

### md:member(2, \[3, 5, 4, 1\])

No.

### md:member(2, \[5, 4, 1\])

No.

### md:member(2, \[4, 1\])

No.

### md:in(3, \[3, 5, 4, 1\])

Yes.

### md:member(3, \[3, 5, 4, 1\])

Yes.

### md:member(3, \[5, 4, 1\])

No.

### md:member(3, \[4, 1\])

No.

### md:in(4, \[3, 5, 4, 1\])

Yes.

### md:member(4, \[3, 5, 4, 1\])

Yes.

### md:member(4, \[5, 4, 1\])

Yes.

### md:member(4, \[4, 1\])

Yes.

### md:in(5, \[3, 5, 4, 1\])

Yes.

### md:member(5, \[3, 5, 4, 1\])

Yes.

### md:member(5, \[5, 4, 1\])

Yes.

### md:member(5, \[4, 1\])

No.

### md:in(2, \[3, 5, 4\])

No.

### md:member(2, \[3, 5, 4\])

No.

### md:in(1, \[3, 5, 4, 2\])

No.

### md:list(\[3, 5, 4, 2\])

Yes.

### md:member(1, \[3, 5, 4, 2\])

No.

### md:member(1, \[5, 4, 2\])

No.

### md:in(2, \[3, 5, 4, 2\])

Yes.

### md:member(2, \[3, 5, 4, 2\])

Yes.

### md:member(2, \[5, 4, 2\])

Yes.

### md:in(3, \[3, 5, 4, 2\])

Yes.

### md:member(3, \[3, 5, 4, 2\])

Yes.

### md:member(3, \[5, 4, 2\])

No.

### md:in(4, \[3, 5, 4, 2\])

Yes.

### md:member(4, \[3, 5, 4, 2\])

Yes.

### md:member(4, \[5, 4, 2\])

Yes.

### md:in(5, \[3, 5, 4, 2\])

Yes.

### md:member(5, \[3, 5, 4, 2\])

Yes.

### md:member(5, \[5, 4, 2\])

Yes.

### md:in(3, \[3, 5, 4\])

Yes.

### md:member(3, \[3, 5, 4\])

Yes.

### md:in(4, \[3, 5, 4\])

Yes.

### md:member(4, \[3, 5, 4\])

Yes.

### md:in(5, \[3, 5, 4\])

Yes.

### md:member(5, \[3, 5, 4\])

Yes.

### md:in(5, \[3, 5\])

Yes.

### md:member(5, \[3, 5\])

Yes.

### md:in(2, \[3, 5\])

No.

### md:in(1, \[3, 5, 2\])

No.

### md:list(\[3, 5, 2\])

Yes.

### md:member(1, \[3, 5, 2\])

No.

### md:member(1, \[5, 2\])

No.

### md:in(1, \[3, 5, 2, 1\])

Yes.

### md:list(\[3, 5, 2, 1\])

Yes.

### md:member(1, \[3, 5, 2, 1\])

Yes.

### md:member(1, \[5, 2, 1\])

Yes.

### md:in(2, \[3, 5, 2, 1\])

Yes.

### md:member(2, \[3, 5, 2, 1\])

Yes.

### md:member(2, \[5, 2, 1\])

Yes.

### md:in(3, \[3, 5, 2, 1\])

Yes.

### md:member(3, \[3, 5, 2, 1\])

Yes.

### md:member(3, \[5, 2, 1\])

No.

### md:in(4, \[3, 5, 2, 1\])

No.

### md:member(4, \[3, 5, 2, 1\])

No.

### md:member(4, \[5, 2, 1\])

No.

### md:in(5, \[3, 5, 2, 1\])

Yes.

### md:member(5, \[3, 5, 2, 1\])

Yes.

### md:member(5, \[5, 2, 1\])

Yes.

### md:in(2, \[3, 5, 2\])

Yes.

### md:member(2, \[3, 5, 2\])

Yes.

### md:member(2, \[5, 2\])

Yes.

### md:in(3, \[3, 5, 2\])

Yes.

### md:member(3, \[3, 5, 2\])

Yes.

### md:member(3, \[5, 2\])

No.

### md:in(4, \[3, 5, 2\])

No.

### md:member(4, \[3, 5, 2\])

No.

### md:member(4, \[5, 2\])

No.

### md:in(1, \[3, 5, 2, 4\])

No.

### md:list(\[3, 5, 2, 4\])

Yes.

### md:member(1, \[3, 5, 2, 4\])

No.

### md:member(1, \[5, 2, 4\])

No.

### md:member(1, \[2, 4\])

No.

### md:in(2, \[3, 5, 2, 4\])

Yes.

### md:member(2, \[3, 5, 2, 4\])

Yes.

### md:member(2, \[5, 2, 4\])

Yes.

### md:in(3, \[3, 5, 2, 4\])

Yes.

### md:member(3, \[3, 5, 2, 4\])

Yes.

### md:member(3, \[5, 2, 4\])

No.

### md:member(3, \[2, 4\])

No.

### md:in(4, \[3, 5, 2, 4\])

Yes.

### md:member(4, \[3, 5, 2, 4\])

Yes.

### md:member(4, \[5, 2, 4\])

Yes.

### md:in(5, \[3, 5, 2, 4\])

Yes.

### md:member(5, \[3, 5, 2, 4\])

Yes.

### md:member(5, \[5, 2, 4\])

Yes.

### md:member(5, \[2, 4\])

No.

### md:in(5, \[3, 5, 2\])

Yes.

### md:member(5, \[3, 5, 2\])

Yes.

### md:member(5, \[5, 2\])

Yes.

### md:in(1, \[4, 3, 2\])

No.

### md:list(\[4, 3, 2\])

Yes.

### md:member(1, \[4, 3, 2\])

No.

### md:member(1, \[3, 2\])

No.

### md:in(1, \[1, 4, 3, 2\])

Yes.

### md:list(\[1, 4, 3, 2\])

Yes.

### md:member(1, \[1, 4, 3, 2\])

Yes.

### md:in(2, \[1, 4, 3, 2\])

Yes.

### md:member(2, \[1, 4, 3, 2\])

Yes.

### md:member(2, \[4, 3, 2\])

Yes.

### md:in(3, \[1, 4, 3, 2\])

Yes.

### md:member(3, \[1, 4, 3, 2\])

Yes.

### md:member(3, \[4, 3, 2\])

Yes.

### md:member(3, \[3, 2\])

Yes.

### md:in(4, \[1, 4, 3, 2\])

Yes.

### md:member(4, \[1, 4, 3, 2\])

Yes.

### md:member(4, \[4, 3, 2\])

Yes.

### md:in(5, \[1, 4, 3, 2\])

No.

### md:member(5, \[1, 4, 3, 2\])

No.

### md:member(5, \[4, 3, 2\])

No.

### md:member(5, \[3, 2\])

No.

### md:in(2, \[4, 3, 2\])

Yes.

### md:in(3, \[4, 3, 2\])

Yes.

### md:in(4, \[4, 3, 2\])

Yes.

### md:in(5, \[4, 3, 2\])

No.

### md:in(1, \[5, 4, 3, 2\])

No.

### md:list(\[5, 4, 3, 2\])

Yes.

### md:member(1, \[5, 4, 3, 2\])

No.

### md:in(2, \[5, 4, 3, 2\])

Yes.

### md:member(2, \[5, 4, 3, 2\])

Yes.

### md:in(3, \[5, 4, 3, 2\])

Yes.

### md:member(3, \[5, 4, 3, 2\])

Yes.

### md:in(4, \[5, 4, 3, 2\])

Yes.

### md:member(4, \[5, 4, 3, 2\])

Yes.

### md:in(5, \[5, 4, 3, 2\])

Yes.

### md:member(5, \[5, 4, 3, 2\])

Yes.

### md:in(1, \[5, 4, 2\])

No.

### md:list(\[5, 4, 2\])

Yes.

### md:in(1, \[1, 5, 4, 2\])

Yes.

### md:list(\[1, 5, 4, 2\])

Yes.

### md:member(1, \[1, 5, 4, 2\])

Yes.

### md:in(2, \[1, 5, 4, 2\])

Yes.

### md:member(2, \[1, 5, 4, 2\])

Yes.

### md:in(3, \[1, 5, 4, 2\])

No.

### md:member(3, \[1, 5, 4, 2\])

No.

### md:in(4, \[1, 5, 4, 2\])

Yes.

### md:member(4, \[1, 5, 4, 2\])

Yes.

### md:in(5, \[1, 5, 4, 2\])

Yes.

### md:member(5, \[1, 5, 4, 2\])

Yes.

### md:in(2, \[5, 4, 2\])

Yes.

### md:in(3, \[5, 4, 2\])

No.

### md:in(4, \[5, 4, 2\])

Yes.

### md:in(5, \[5, 4, 2\])

Yes.

### md:in(2, \[1, 5\])

No.

### md:member(2, \[1, 5\])

No.

### md:in(1, \[1, 5, 2\])

Yes.

### md:list(\[1, 5, 2\])

Yes.

### md:member(1, \[1, 5, 2\])

Yes.

### md:in(2, \[1, 5, 2\])

Yes.

### md:member(2, \[1, 5, 2\])

Yes.

### md:in(3, \[1, 5, 2\])

No.

### md:member(3, \[1, 5, 2\])

No.

### md:in(1, \[1, 5, 2, 3\])

Yes.

### md:list(\[1, 5, 2, 3\])

Yes.

### md:member(1, \[1, 5, 2, 3\])

Yes.

### md:member(1, \[5, 2, 3\])

No.

### md:member(1, \[2, 3\])

No.

### md:in(2, \[1, 5, 2, 3\])

Yes.

### md:member(2, \[1, 5, 2, 3\])

Yes.

### md:member(2, \[5, 2, 3\])

Yes.

### md:in(3, \[1, 5, 2, 3\])

Yes.

### md:member(3, \[1, 5, 2, 3\])

Yes.

### md:member(3, \[5, 2, 3\])

Yes.

### md:in(4, \[1, 5, 2, 3\])

No.

### md:member(4, \[1, 5, 2, 3\])

No.

### md:member(4, \[5, 2, 3\])

No.

### md:member(4, \[2, 3\])

No.

### md:in(5, \[1, 5, 2, 3\])

Yes.

### md:member(5, \[1, 5, 2, 3\])

Yes.

### md:member(5, \[5, 2, 3\])

Yes.

### md:in(4, \[1, 5, 2\])

No.

### md:member(4, \[1, 5, 2\])

No.

### md:in(1, \[1, 5, 2, 4\])

Yes.

### md:list(\[1, 5, 2, 4\])

Yes.

### md:member(1, \[1, 5, 2, 4\])

Yes.

### md:in(2, \[1, 5, 2, 4\])

Yes.

### md:member(2, \[1, 5, 2, 4\])

Yes.

### md:in(3, \[1, 5, 2, 4\])

No.

### md:member(3, \[1, 5, 2, 4\])

No.

### md:in(4, \[1, 5, 2, 4\])

Yes.

### md:member(4, \[1, 5, 2, 4\])

Yes.

### md:in(5, \[1, 5, 2, 4\])

Yes.

### md:member(5, \[1, 5, 2, 4\])

Yes.

### md:in(5, \[1, 5, 2\])

Yes.

### md:member(5, \[1, 5, 2\])

Yes.

### md:in(3, \[1, 5\])

No.

### md:member(3, \[1, 5\])

No.

### md:in(1, \[1, 5, 3, 2\])

Yes.

### md:list(\[1, 5, 3, 2\])

Yes.

### md:member(1, \[1, 5, 3, 2\])

Yes.

### md:member(1, \[5, 3, 2\])

No.

### md:in(2, \[1, 5, 3, 2\])

Yes.

### md:member(2, \[1, 5, 3, 2\])

Yes.

### md:member(2, \[5, 3, 2\])

Yes.

### md:in(3, \[1, 5, 3, 2\])

Yes.

### md:member(3, \[1, 5, 3, 2\])

Yes.

### md:member(3, \[5, 3, 2\])

Yes.

### md:in(4, \[1, 5, 3, 2\])

No.

### md:member(4, \[1, 5, 3, 2\])

No.

### md:member(4, \[5, 3, 2\])

No.

### md:in(5, \[1, 5, 3, 2\])

Yes.

### md:member(5, \[1, 5, 3, 2\])

Yes.

### md:member(5, \[5, 3, 2\])

Yes.

### md:in(1, \[1, 5, 3, 4\])

Yes.

### md:list(\[1, 5, 3, 4\])

Yes.

### md:member(1, \[1, 5, 3, 4\])

Yes.

### md:member(1, \[5, 3, 4\])

No.

### md:member(1, \[3, 4\])

No.

### md:in(2, \[1, 5, 3, 4\])

No.

### md:member(2, \[1, 5, 3, 4\])

No.

### md:member(2, \[5, 3, 4\])

No.

### md:in(3, \[1, 5, 3, 4\])

Yes.

### md:member(3, \[1, 5, 3, 4\])

Yes.

### md:member(3, \[5, 3, 4\])

Yes.

### md:in(4, \[1, 5, 3, 4\])

Yes.

### md:member(4, \[1, 5, 3, 4\])

Yes.

### md:member(4, \[5, 3, 4\])

Yes.

### md:in(5, \[1, 5, 3, 4\])

Yes.

### md:member(5, \[1, 5, 3, 4\])

Yes.

### md:member(5, \[5, 3, 4\])

Yes.

### md:member(5, \[3, 4\])

No.

### md:in(4, \[1, 5\])

No.

### md:member(4, \[1, 5\])

No.

### md:in(1, \[1, 5, 4, 3\])

Yes.

### md:list(\[1, 5, 4, 3\])

Yes.

### md:member(1, \[1, 5, 4, 3\])

Yes.

### md:member(1, \[5, 4, 3\])

No.

### md:in(2, \[1, 5, 4, 3\])

No.

### md:member(2, \[1, 5, 4, 3\])

No.

### md:member(2, \[5, 4, 3\])

No.

### md:member(2, \[4, 3\])

No.

### md:in(3, \[1, 5, 4, 3\])

Yes.

### md:member(3, \[1, 5, 4, 3\])

Yes.

### md:member(3, \[5, 4, 3\])

Yes.

### md:in(4, \[1, 5, 4, 3\])

Yes.

### md:member(4, \[1, 5, 4, 3\])

Yes.

### md:member(4, \[5, 4, 3\])

Yes.

### md:member(4, \[4, 3\])

Yes.

### md:in(5, \[1, 5, 4, 3\])

Yes.

### md:member(5, \[1, 5, 4, 3\])

Yes.

### md:member(5, \[5, 4, 3\])

Yes.

### md:member(5, \[4, 3\])

No.

### md:in(5, \[1, 5\])

Yes.

### md:member(5, \[1, 5\])

Yes.

### md:in(2, \[1, 3\])

No.

### md:member(2, \[1, 3\])

No.

### md:in(1, \[1, 3, 2\])

Yes.

### md:list(\[1, 3, 2\])

Yes.

### md:member(1, \[1, 3, 2\])

Yes.

### md:in(2, \[1, 3, 2\])

Yes.

### md:member(2, \[1, 3, 2\])

Yes.

### md:in(3, \[1, 3, 2\])

Yes.

### md:member(3, \[1, 3, 2\])

Yes.

### md:in(4, \[1, 3, 2\])

No.

### md:member(4, \[1, 3, 2\])

No.

### md:in(1, \[1, 3, 2, 4\])

Yes.

### md:list(\[1, 3, 2, 4\])

Yes.

### md:member(1, \[1, 3, 2, 4\])

Yes.

### md:member(1, \[3, 2, 4\])

No.

### md:in(2, \[1, 3, 2, 4\])

Yes.

### md:member(2, \[1, 3, 2, 4\])

Yes.

### md:in(3, \[1, 3, 2, 4\])

Yes.

### md:member(3, \[1, 3, 2, 4\])

Yes.

### md:member(3, \[3, 2, 4\])

Yes.

### md:in(4, \[1, 3, 2, 4\])

Yes.

### md:member(4, \[1, 3, 2, 4\])

Yes.

### md:member(4, \[3, 2, 4\])

Yes.

### md:in(5, \[1, 3, 2, 4\])

No.

### md:member(5, \[1, 3, 2, 4\])

No.

### md:member(5, \[3, 2, 4\])

No.

### md:in(5, \[1, 3, 2\])

No.

### md:member(5, \[1, 3, 2\])

No.

### md:in(1, \[1, 3, 2, 5\])

Yes.

### md:list(\[1, 3, 2, 5\])

Yes.

### md:member(1, \[1, 3, 2, 5\])

Yes.

### md:member(1, \[3, 2, 5\])

No.

### md:in(2, \[1, 3, 2, 5\])

Yes.

### md:member(2, \[1, 3, 2, 5\])

Yes.

### md:member(2, \[3, 2, 5\])

Yes.

### md:in(3, \[1, 3, 2, 5\])

Yes.

### md:member(3, \[1, 3, 2, 5\])

Yes.

### md:member(3, \[3, 2, 5\])

Yes.

### md:in(4, \[1, 3, 2, 5\])

No.

### md:member(4, \[1, 3, 2, 5\])

No.

### md:member(4, \[3, 2, 5\])

No.

### md:in(5, \[1, 3, 2, 5\])

Yes.

### md:member(5, \[1, 3, 2, 5\])

Yes.

### md:member(5, \[3, 2, 5\])

Yes.

### md:in(3, \[1, 3\])

Yes.

### md:member(3, \[1, 3\])

Yes.

### md:in(4, \[1, 3\])

No.

### md:member(4, \[1, 3\])

No.

### md:in(1, \[1, 3, 4\])

Yes.

### md:list(\[1, 3, 4\])

Yes.

### md:member(1, \[1, 3, 4\])

Yes.

### md:in(2, \[1, 3, 4\])

No.

### md:member(2, \[1, 3, 4\])

No.

### md:in(1, \[1, 3, 4, 2\])

Yes.

### md:list(\[1, 3, 4, 2\])

Yes.

### md:member(1, \[1, 3, 4, 2\])

Yes.

### md:in(2, \[1, 3, 4, 2\])

Yes.

### md:member(2, \[1, 3, 4, 2\])

Yes.

### md:in(3, \[1, 3, 4, 2\])

Yes.

### md:member(3, \[1, 3, 4, 2\])

Yes.

### md:in(4, \[1, 3, 4, 2\])

Yes.

### md:member(4, \[1, 3, 4, 2\])

Yes.

### md:in(5, \[1, 3, 4, 2\])

No.

### md:member(5, \[1, 3, 4, 2\])

No.

### md:in(3, \[1, 3, 4\])

Yes.

### md:member(3, \[1, 3, 4\])

Yes.

### md:in(4, \[1, 3, 4\])

Yes.

### md:member(4, \[1, 3, 4\])

Yes.

### md:in(5, \[1, 3, 4\])

No.

### md:member(5, \[1, 3, 4\])

No.

### md:in(1, \[1, 3, 4, 5\])

Yes.

### md:list(\[1, 3, 4, 5\])

Yes.

### md:member(1, \[1, 3, 4, 5\])

Yes.

### md:member(1, \[3, 4, 5\])

No.

### md:in(2, \[1, 3, 4, 5\])

No.

### md:member(2, \[1, 3, 4, 5\])

No.

### md:member(2, \[3, 4, 5\])

No.

### md:in(3, \[1, 3, 4, 5\])

Yes.

### md:member(3, \[1, 3, 4, 5\])

Yes.

### md:member(3, \[3, 4, 5\])

Yes.

### md:in(4, \[1, 3, 4, 5\])

Yes.

### md:member(4, \[1, 3, 4, 5\])

Yes.

### md:member(4, \[3, 4, 5\])

Yes.

### md:in(5, \[1, 3, 4, 5\])

Yes.

### md:member(5, \[1, 3, 4, 5\])

Yes.

### md:member(5, \[3, 4, 5\])

Yes.

### md:in(5, \[1, 3\])

No.

### md:member(5, \[1, 3\])

No.

### md:in(1, \[1, 3, 5\])

Yes.

### md:list(\[1, 3, 5\])

Yes.

### md:member(1, \[1, 3, 5\])

Yes.

### md:member(1, \[3, 5\])

No.

### md:in(2, \[1, 3, 5\])

No.

### md:member(2, \[1, 3, 5\])

No.

### md:in(1, \[1, 3, 5, 2\])

Yes.

### md:list(\[1, 3, 5, 2\])

Yes.

### md:member(1, \[1, 3, 5, 2\])

Yes.

### md:in(2, \[1, 3, 5, 2\])

Yes.

### md:member(2, \[1, 3, 5, 2\])

Yes.

### md:in(3, \[1, 3, 5, 2\])

Yes.

### md:member(3, \[1, 3, 5, 2\])

Yes.

### md:in(4, \[1, 3, 5, 2\])

No.

### md:member(4, \[1, 3, 5, 2\])

No.

### md:in(5, \[1, 3, 5, 2\])

Yes.

### md:member(5, \[1, 3, 5, 2\])

Yes.

### md:in(3, \[1, 3, 5\])

Yes.

### md:member(3, \[1, 3, 5\])

Yes.

### md:member(3, \[3, 5\])

Yes.

### md:in(4, \[1, 3, 5\])

No.

### md:member(4, \[1, 3, 5\])

No.

### md:in(1, \[1, 3, 5, 4\])

Yes.

### md:list(\[1, 3, 5, 4\])

Yes.

### md:member(1, \[1, 3, 5, 4\])

Yes.

### md:in(2, \[1, 3, 5, 4\])

No.

### md:member(2, \[1, 3, 5, 4\])

No.

### md:in(3, \[1, 3, 5, 4\])

Yes.

### md:member(3, \[1, 3, 5, 4\])

Yes.

### md:in(4, \[1, 3, 5, 4\])

Yes.

### md:member(4, \[1, 3, 5, 4\])

Yes.

### md:in(5, \[1, 3, 5, 4\])

Yes.

### md:member(5, \[1, 3, 5, 4\])

Yes.

### md:in(5, \[1, 3, 5\])

Yes.

### md:member(5, \[1, 3, 5\])

Yes.

### street(\[?A2, ?B2, ?C2, ?D2, ?E2\], ?F2, ?G2)

- street(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

### question 2(?H2, ?I2, ?J2)

- question 2(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

### street(?K2, ?L2, ?M2)

- street(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

### check 1 holds(?N2, ?O2, ?P2)

- check 1 holds(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

### md:count(\[\[\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\]\]\], ?Q2)

- md:count(\[\[\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\]\]\], 1)

### md:in(1, \[4, 3, 1, 2, 5\])

Yes.

### md:list(\[4, 3, 1, 2, 5\])

Yes.

### md:member(1, \[4, 3, 1, 2, 5\])

Yes.

### md:in(2, \[4, 3, 1, 2, 5\])

Yes.

### md:member(2, \[4, 3, 1, 2, 5\])

Yes.

### md:in(3, \[4, 3, 1, 2, 5\])

Yes.

### md:member(3, \[4, 3, 1, 2, 5\])

Yes.

### md:in(4, \[4, 3, 1, 2, 5\])

Yes.

### md:member(4, \[4, 3, 1, 2, 5\])

Yes.

### md:in(5, \[4, 3, 1, 2, 5\])

Yes.

### md:member(5, \[4, 3, 1, 2, 5\])

Yes.

### check 1 fails(?R2, ?S2, ?T2)

No answers.

### check 1 holds(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

Yes.

### answer(Norwegian, Japanese)

Yes.

### answer(English, English)

No.

### street(\[3, 4, 2, 1, 5\], \[5, 2, 3, 4, 1\], \[4, 3, 1, 2, 5\])

Yes.
