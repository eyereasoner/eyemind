# Proof in Logic Markdown

## Answers

### wrong(?name, ?place)

- wrong(damaged, 5)
- wrong(intact, 0)
- wrong(last bit, 7)

### repaired(?name, ?bits)

- repaired(damaged, \[1, 0, 1, 1, 0, 1, 0\])
- repaired(intact, \[1, 0, 1, 1, 0, 1, 0\])
- repaired(last bit, \[0, 0, 0, 0, 0, 0, 0\])

### message(?name, ?bits)

- message(damaged, \[1, 0, 1, 0\])
- message(intact, \[1, 0, 1, 0\])
- message(last bit, \[0, 0, 0, 0\])

## Check results

### repaired(?name, (?a, ?b, ?c, ?d, ?e, ?f, ?g))

- [x] repaired(damaged, \[1, 0, 1, 1, 0, 1, 0\])
- [x] repaired(intact, \[1, 0, 1, 1, 0, 1, 0\])
- [x] repaired(last bit, \[0, 0, 0, 0, 0, 0, 0\])

## Steps

### question 1(damaged, 5)

Clause 26, line 100:

?name = damaged, ?place = 5

- wrong(damaged, 5)

### wrong(damaged, 5)

Clause 21, line 61:

?name = damaged, ?a = 1, ?b = 0, ?c = 1, ?place = 5

- odd(damaged, 1, 1)
- odd(damaged, 2, 0)
- odd(damaged, 4, 1)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 5 = 1 + 2 \* 0 + 4 \* 1

### odd(damaged, 1, 1)

Clause 20, line 53:

?name = damaged, ?bits = \[1, 0, 1, 1, 1, 1, 0\], ?check = 1, ?place = ?A, `List0` = \[1, 3, 5\], `Total0` = 3, ?odd = 1

- received(damaged, \[1, 0, 1, 1, 1, 1, 0\])
- looks(1, 1)
- every ?A for one(damaged, 1, ?A): \[1, 3, 5\]
- 3 = count(\[1, 3, 5\])
- 1 = mod(3, 2)

### odd(damaged, 2, 0)

Clause 20, line 53:

?name = damaged, ?bits = \[1, 0, 1, 1, 1, 1, 0\], ?check = 2, ?place = ?A, `List0` = \[3, 6\], `Total0` = 2, ?odd = 0

- received(damaged, \[1, 0, 1, 1, 1, 1, 0\])
- looks(2, 2)
- every ?A for one(damaged, 2, ?A): \[3, 6\]
- 2 = count(\[3, 6\])
- 0 = mod(2, 2)

### odd(damaged, 4, 1)

Clause 20, line 53:

?name = damaged, ?bits = \[1, 0, 1, 1, 1, 1, 0\], ?check = 4, ?place = ?A, `List0` = \[4, 5, 6\], `Total0` = 3, ?odd = 1

- received(damaged, \[1, 0, 1, 1, 1, 1, 0\])
- looks(4, 4)
- every ?A for one(damaged, 4, ?A): \[4, 5, 6\]
- 3 = count(\[4, 5, 6\])
- 1 = mod(3, 2)

### question 1(intact, 0)

Clause 26, line 100:

?name = intact, ?place = 0

- wrong(intact, 0)

### wrong(intact, 0)

Clause 21, line 61:

?name = intact, ?a = 0, ?b = 0, ?c = 0, ?place = 0

- odd(intact, 1, 0)
- odd(intact, 2, 0)
- odd(intact, 4, 0)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 0 = 0 + 2 \* 0 + 4 \* 0

### odd(intact, 1, 0)

Clause 20, line 53:

?name = intact, ?bits = \[1, 0, 1, 1, 0, 1, 0\], ?check = 1, ?place = ?A, `List0` = \[1, 3\], `Total0` = 2, ?odd = 0

- received(intact, \[1, 0, 1, 1, 0, 1, 0\])
- looks(1, 1)
- every ?A for one(intact, 1, ?A): \[1, 3\]
- 2 = count(\[1, 3\])
- 0 = mod(2, 2)

### odd(intact, 2, 0)

Clause 20, line 53:

?name = intact, ?bits = \[1, 0, 1, 1, 0, 1, 0\], ?check = 2, ?place = ?A, `List0` = \[3, 6\], `Total0` = 2, ?odd = 0

- received(intact, \[1, 0, 1, 1, 0, 1, 0\])
- looks(2, 2)
- every ?A for one(intact, 2, ?A): \[3, 6\]
- 2 = count(\[3, 6\])
- 0 = mod(2, 2)

### odd(intact, 4, 0)

Clause 20, line 53:

?name = intact, ?bits = \[1, 0, 1, 1, 0, 1, 0\], ?check = 4, ?place = ?A, `List0` = \[4, 6\], `Total0` = 2, ?odd = 0

- received(intact, \[1, 0, 1, 1, 0, 1, 0\])
- looks(4, 4)
- every ?A for one(intact, 4, ?A): \[4, 6\]
- 2 = count(\[4, 6\])
- 0 = mod(2, 2)

### question 1(last bit, 7)

Clause 26, line 100:

?name = last bit, ?place = 7

- wrong(last bit, 7)

### wrong(last bit, 7)

Clause 21, line 61:

?name = last bit, ?a = 1, ?b = 1, ?c = 1, ?place = 7

- odd(last bit, 1, 1)
- odd(last bit, 2, 1)
- odd(last bit, 4, 1)
- ?a must be a number
- ?b must be a number
- ?c must be a number
- 7 = 1 + 2 \* 1 + 4 \* 1

### odd(last bit, 1, 1)

Clause 20, line 53:

?name = last bit, ?bits = \[0, 0, 0, 0, 0, 0, 1\], ?check = 1, ?place = ?A, `List0` = \[7\], `Total0` = 1, ?odd = 1

- received(last bit, \[0, 0, 0, 0, 0, 0, 1\])
- looks(1, 1)
- every ?A for one(last bit, 1, ?A): \[7\]
- 1 = count(\[7\])
- 1 = mod(1, 2)

### odd(last bit, 2, 1)

Clause 20, line 53:

?name = last bit, ?bits = \[0, 0, 0, 0, 0, 0, 1\], ?check = 2, ?place = ?A, `List0` = \[7\], `Total0` = 1, ?odd = 1

- received(last bit, \[0, 0, 0, 0, 0, 0, 1\])
- looks(2, 2)
- every ?A for one(last bit, 2, ?A): \[7\]
- 1 = count(\[7\])
- 1 = mod(1, 2)

### odd(last bit, 4, 1)

Clause 20, line 53:

?name = last bit, ?bits = \[0, 0, 0, 0, 0, 0, 1\], ?check = 4, ?place = ?A, `List0` = \[7\], `Total0` = 1, ?odd = 1

- received(last bit, \[0, 0, 0, 0, 0, 0, 1\])
- looks(4, 4)
- every ?A for one(last bit, 4, ?A): \[7\]
- 1 = count(\[7\])
- 1 = mod(1, 2)

### one(damaged, 1, 1)

Clause 19, line 48:

?check = 1, ?place = 1, ?name = damaged

- looks(1, 1)
- bit(damaged, 1, 1)

### bit(damaged, 1, 1)

Clause 18, line 41:

?name = damaged, ?bit = 1, ?others = \[0, 1, 1, 1, 1, 0\], `Length0` = 6, ?place = 1

- rest(damaged, \[1, 0, 1, 1, 1, 1, 0\])
- 6 = length(\[0, 1, 1, 1, 1, 0\])
- 1 = 7 - 6

### rest(damaged, \[1, 0, 1, 1, 1, 1, 0\])

Clause 16, line 33:

?name = damaged, ?bits = \[1, 0, 1, 1, 1, 1, 0\]

- received(damaged, \[1, 0, 1, 1, 1, 1, 0\])

### one(intact, 1, 1)

Clause 19, line 48:

?check = 1, ?place = 1, ?name = intact

- looks(1, 1)
- bit(intact, 1, 1)

### bit(intact, 1, 1)

Clause 18, line 41:

?name = intact, ?bit = 1, ?others = \[0, 1, 1, 0, 1, 0\], `Length0` = 6, ?place = 1

- rest(intact, \[1, 0, 1, 1, 0, 1, 0\])
- 6 = length(\[0, 1, 1, 0, 1, 0\])
- 1 = 7 - 6

### rest(intact, \[1, 0, 1, 1, 0, 1, 0\])

Clause 16, line 33:

?name = intact, ?bits = \[1, 0, 1, 1, 0, 1, 0\]

- received(intact, \[1, 0, 1, 1, 0, 1, 0\])

### one(damaged, 1, 3)

Clause 19, line 48:

?check = 1, ?place = 3, ?name = damaged

- looks(1, 3)
- bit(damaged, 3, 1)

### bit(damaged, 3, 1)

Clause 18, line 41:

?name = damaged, ?bit = 1, ?others = \[1, 1, 1, 0\], `Length0` = 4, ?place = 3

- rest(damaged, \[1, 1, 1, 1, 0\])
- 4 = length(\[1, 1, 1, 0\])
- 3 = 7 - 4

### rest(damaged, \[1, 1, 1, 1, 0\])

Clause 17, line 37:

?name = damaged, ?first = 0, ?others = \[1, 1, 1, 1, 0\]

- rest(damaged, \[0, 1, 1, 1, 1, 0\])

### rest(damaged, \[0, 1, 1, 1, 1, 0\])

Clause 17, line 37:

?name = damaged, ?first = 1, ?others = \[0, 1, 1, 1, 1, 0\]

- rest(damaged, \[1, 0, 1, 1, 1, 1, 0\])

### one(intact, 1, 3)

Clause 19, line 48:

?check = 1, ?place = 3, ?name = intact

- looks(1, 3)
- bit(intact, 3, 1)

### bit(intact, 3, 1)

Clause 18, line 41:

?name = intact, ?bit = 1, ?others = \[1, 0, 1, 0\], `Length0` = 4, ?place = 3

- rest(intact, \[1, 1, 0, 1, 0\])
- 4 = length(\[1, 0, 1, 0\])
- 3 = 7 - 4

### rest(intact, \[1, 1, 0, 1, 0\])

Clause 17, line 37:

?name = intact, ?first = 0, ?others = \[1, 1, 0, 1, 0\]

- rest(intact, \[0, 1, 1, 0, 1, 0\])

### rest(intact, \[0, 1, 1, 0, 1, 0\])

Clause 17, line 37:

?name = intact, ?first = 1, ?others = \[0, 1, 1, 0, 1, 0\]

- rest(intact, \[1, 0, 1, 1, 0, 1, 0\])

### one(damaged, 2, 3)

Clause 19, line 48:

?check = 2, ?place = 3, ?name = damaged

- looks(2, 3)
- bit(damaged, 3, 1)

### one(intact, 2, 3)

Clause 19, line 48:

?check = 2, ?place = 3, ?name = intact

- looks(2, 3)
- bit(intact, 3, 1)

### one(damaged, 4, 4)

Clause 19, line 48:

?check = 4, ?place = 4, ?name = damaged

- looks(4, 4)
- bit(damaged, 4, 1)

### bit(damaged, 4, 1)

Clause 18, line 41:

?name = damaged, ?bit = 1, ?others = \[1, 1, 0\], `Length0` = 3, ?place = 4

- rest(damaged, \[1, 1, 1, 0\])
- 3 = length(\[1, 1, 0\])
- 4 = 7 - 3

### rest(damaged, \[1, 1, 1, 0\])

Clause 17, line 37:

?name = damaged, ?first = 1, ?others = \[1, 1, 1, 0\]

- rest(damaged, \[1, 1, 1, 1, 0\])

### one(intact, 4, 4)

Clause 19, line 48:

?check = 4, ?place = 4, ?name = intact

- looks(4, 4)
- bit(intact, 4, 1)

### bit(intact, 4, 1)

Clause 18, line 41:

?name = intact, ?bit = 1, ?others = \[0, 1, 0\], `Length0` = 3, ?place = 4

- rest(intact, \[1, 0, 1, 0\])
- 3 = length(\[0, 1, 0\])
- 4 = 7 - 3

### rest(intact, \[1, 0, 1, 0\])

Clause 17, line 37:

?name = intact, ?first = 1, ?others = \[1, 0, 1, 0\]

- rest(intact, \[1, 1, 0, 1, 0\])

### one(damaged, 1, 5)

Clause 19, line 48:

?check = 1, ?place = 5, ?name = damaged

- looks(1, 5)
- bit(damaged, 5, 1)

### bit(damaged, 5, 1)

Clause 18, line 41:

?name = damaged, ?bit = 1, ?others = \[1, 0\], `Length0` = 2, ?place = 5

- rest(damaged, \[1, 1, 0\])
- 2 = length(\[1, 0\])
- 5 = 7 - 2

### rest(damaged, \[1, 1, 0\])

Clause 17, line 37:

?name = damaged, ?first = 1, ?others = \[1, 1, 0\]

- rest(damaged, \[1, 1, 1, 0\])

### one(damaged, 4, 5)

Clause 19, line 48:

?check = 4, ?place = 5, ?name = damaged

- looks(4, 5)
- bit(damaged, 5, 1)

### one(damaged, 2, 6)

Clause 19, line 48:

?check = 2, ?place = 6, ?name = damaged

- looks(2, 6)
- bit(damaged, 6, 1)

### bit(damaged, 6, 1)

Clause 18, line 41:

?name = damaged, ?bit = 1, ?others = \[0\], `Length0` = 1, ?place = 6

- rest(damaged, \[1, 0\])
- 1 = length(\[0\])
- 6 = 7 - 1

### rest(damaged, \[1, 0\])

Clause 17, line 37:

?name = damaged, ?first = 1, ?others = \[1, 0\]

- rest(damaged, \[1, 1, 0\])

### one(intact, 2, 6)

Clause 19, line 48:

?check = 2, ?place = 6, ?name = intact

- looks(2, 6)
- bit(intact, 6, 1)

### bit(intact, 6, 1)

Clause 18, line 41:

?name = intact, ?bit = 1, ?others = \[0\], `Length0` = 1, ?place = 6

- rest(intact, \[1, 0\])
- 1 = length(\[0\])
- 6 = 7 - 1

### rest(intact, \[1, 0\])

Clause 17, line 37:

?name = intact, ?first = 0, ?others = \[1, 0\]

- rest(intact, \[0, 1, 0\])

### rest(intact, \[0, 1, 0\])

Clause 17, line 37:

?name = intact, ?first = 1, ?others = \[0, 1, 0\]

- rest(intact, \[1, 0, 1, 0\])

### one(damaged, 4, 6)

Clause 19, line 48:

?check = 4, ?place = 6, ?name = damaged

- looks(4, 6)
- bit(damaged, 6, 1)

### one(intact, 4, 6)

Clause 19, line 48:

?check = 4, ?place = 6, ?name = intact

- looks(4, 6)
- bit(intact, 6, 1)

### one(last bit, 1, 7)

Clause 19, line 48:

?check = 1, ?place = 7, ?name = last bit

- looks(1, 7)
- bit(last bit, 7, 1)

### bit(last bit, 7, 1)

Clause 18, line 41:

?name = last bit, ?bit = 1, ?others = "\[\]", `Length0` = 0, ?place = 7

- rest(last bit, \[1\])
- 0 = length("\[\]")
- 7 = 7 - 0

### rest(last bit, \[1\])

Clause 17, line 37:

?name = last bit, ?first = 0, ?others = \[1\]

- rest(last bit, \[0, 1\])

### rest(last bit, \[0, 1\])

Clause 17, line 37:

?name = last bit, ?first = 0, ?others = \[0, 1\]

- rest(last bit, \[0, 0, 1\])

### rest(last bit, \[0, 0, 1\])

Clause 17, line 37:

?name = last bit, ?first = 0, ?others = \[0, 0, 1\]

- rest(last bit, \[0, 0, 0, 1\])

### rest(last bit, \[0, 0, 0, 1\])

Clause 17, line 37:

?name = last bit, ?first = 0, ?others = \[0, 0, 0, 1\]

- rest(last bit, \[0, 0, 0, 0, 1\])

### rest(last bit, \[0, 0, 0, 0, 1\])

Clause 17, line 37:

?name = last bit, ?first = 0, ?others = \[0, 0, 0, 0, 1\]

- rest(last bit, \[0, 0, 0, 0, 0, 1\])

### rest(last bit, \[0, 0, 0, 0, 0, 1\])

Clause 17, line 37:

?name = last bit, ?first = 0, ?others = \[0, 0, 0, 0, 0, 1\]

- rest(last bit, \[0, 0, 0, 0, 0, 0, 1\])

### rest(last bit, \[0, 0, 0, 0, 0, 0, 1\])

Clause 16, line 33:

?name = last bit, ?bits = \[0, 0, 0, 0, 0, 0, 1\]

- received(last bit, \[0, 0, 0, 0, 0, 0, 1\])

### one(last bit, 2, 7)

Clause 19, line 48:

?check = 2, ?place = 7, ?name = last bit

- looks(2, 7)
- bit(last bit, 7, 1)

### one(last bit, 4, 7)

Clause 19, line 48:

?check = 4, ?place = 7, ?name = last bit

- looks(4, 7)
- bit(last bit, 7, 1)

### bit(last bit, 1, 0)

Clause 18, line 41:

?name = last bit, ?bit = 0, ?others = \[0, 0, 0, 0, 0, 1\], `Length0` = 6, ?place = 1

- rest(last bit, \[0, 0, 0, 0, 0, 0, 1\])
- 6 = length(\[0, 0, 0, 0, 0, 1\])
- 1 = 7 - 6

### bit(damaged, 2, 0)

Clause 18, line 41:

?name = damaged, ?bit = 0, ?others = \[1, 1, 1, 1, 0\], `Length0` = 5, ?place = 2

- rest(damaged, \[0, 1, 1, 1, 1, 0\])
- 5 = length(\[1, 1, 1, 1, 0\])
- 2 = 7 - 5

### bit(intact, 2, 0)

Clause 18, line 41:

?name = intact, ?bit = 0, ?others = \[1, 1, 0, 1, 0\], `Length0` = 5, ?place = 2

- rest(intact, \[0, 1, 1, 0, 1, 0\])
- 5 = length(\[1, 1, 0, 1, 0\])
- 2 = 7 - 5

### bit(last bit, 2, 0)

Clause 18, line 41:

?name = last bit, ?bit = 0, ?others = \[0, 0, 0, 0, 1\], `Length0` = 5, ?place = 2

- rest(last bit, \[0, 0, 0, 0, 0, 1\])
- 5 = length(\[0, 0, 0, 0, 1\])
- 2 = 7 - 5

### bit(last bit, 3, 0)

Clause 18, line 41:

?name = last bit, ?bit = 0, ?others = \[0, 0, 0, 1\], `Length0` = 4, ?place = 3

- rest(last bit, \[0, 0, 0, 0, 1\])
- 4 = length(\[0, 0, 0, 1\])
- 3 = 7 - 4

### bit(last bit, 4, 0)

Clause 18, line 41:

?name = last bit, ?bit = 0, ?others = \[0, 0, 1\], `Length0` = 3, ?place = 4

- rest(last bit, \[0, 0, 0, 1\])
- 3 = length(\[0, 0, 1\])
- 4 = 7 - 3

### bit(intact, 5, 0)

Clause 18, line 41:

?name = intact, ?bit = 0, ?others = \[1, 0\], `Length0` = 2, ?place = 5

- rest(intact, \[0, 1, 0\])
- 2 = length(\[1, 0\])
- 5 = 7 - 2

### bit(last bit, 5, 0)

Clause 18, line 41:

?name = last bit, ?bit = 0, ?others = \[0, 1\], `Length0` = 2, ?place = 5

- rest(last bit, \[0, 0, 1\])
- 2 = length(\[0, 1\])
- 5 = 7 - 2

### bit(last bit, 6, 0)

Clause 18, line 41:

?name = last bit, ?bit = 0, ?others = \[1\], `Length0` = 1, ?place = 6

- rest(last bit, \[0, 1\])
- 1 = length(\[1\])
- 6 = 7 - 1

### bit(damaged, 7, 0)

Clause 18, line 41:

?name = damaged, ?bit = 0, ?others = "\[\]", `Length0` = 0, ?place = 7

- rest(damaged, \[0\])
- 0 = length("\[\]")
- 7 = 7 - 0

### rest(damaged, \[0\])

Clause 17, line 37:

?name = damaged, ?first = 1, ?others = \[0\]

- rest(damaged, \[1, 0\])

### bit(intact, 7, 0)

Clause 18, line 41:

?name = intact, ?bit = 0, ?others = "\[\]", `Length0` = 0, ?place = 7

- rest(intact, \[0\])
- 0 = length("\[\]")
- 7 = 7 - 0

### rest(intact, \[0\])

Clause 17, line 37:

?name = intact, ?first = 1, ?others = \[0\]

- rest(intact, \[1, 0\])

### rest(damaged, "\[\]")

Clause 17, line 37:

?name = damaged, ?first = 0, ?others = "\[\]"

- rest(damaged, \[0\])

### rest(intact, "\[\]")

Clause 17, line 37:

?name = intact, ?first = 0, ?others = "\[\]"

- rest(intact, \[0\])

### rest(last bit, "\[\]")

Clause 17, line 37:

?name = last bit, ?first = 1, ?others = "\[\]"

- rest(last bit, \[1\])

### question 2(damaged, \[1, 0, 1, 1, 0, 1, 0\])

Clause 28, line 101:

?name = damaged, ?bits = \[1, 0, 1, 1, 0, 1, 0\]

- repaired(damaged, \[1, 0, 1, 1, 0, 1, 0\])

### repaired(damaged, \[1, 0, 1, 1, 0, 1, 0\])

Clause 24, line 82:

?name = damaged, ?a = 1, ?b = 0, ?c = 1, ?d = 1, ?e = 0, ?f = 1, ?g = 0

- right(damaged, 1, 1)
- right(damaged, 2, 0)
- right(damaged, 3, 1)
- right(damaged, 4, 1)
- right(damaged, 5, 0)
- right(damaged, 6, 1)
- right(damaged, 7, 0)

### right(damaged, 1, 1)

Clause 23, line 76:

?name = damaged, ?place = 1, ?bit = 1, ?other = 5

- bit(damaged, 1, 1)
- wrong(damaged, 5)
- 5 \!= 1

### right(damaged, 2, 0)

Clause 23, line 76:

?name = damaged, ?place = 2, ?bit = 0, ?other = 5

- bit(damaged, 2, 0)
- wrong(damaged, 5)
- 5 \!= 2

### right(damaged, 3, 1)

Clause 23, line 76:

?name = damaged, ?place = 3, ?bit = 1, ?other = 5

- bit(damaged, 3, 1)
- wrong(damaged, 5)
- 5 \!= 3

### right(damaged, 4, 1)

Clause 23, line 76:

?name = damaged, ?place = 4, ?bit = 1, ?other = 5

- bit(damaged, 4, 1)
- wrong(damaged, 5)
- 5 \!= 4

### right(damaged, 5, 0)

Clause 22, line 70:

?name = damaged, ?place = 5, ?old = 1, ?bit = 0

- wrong(damaged, 5)
- bit(damaged, 5, 1)
- ?old must be a number
- 0 = 1 - 1

### right(damaged, 6, 1)

Clause 23, line 76:

?name = damaged, ?place = 6, ?bit = 1, ?other = 5

- bit(damaged, 6, 1)
- wrong(damaged, 5)
- 5 \!= 6

### right(damaged, 7, 0)

Clause 23, line 76:

?name = damaged, ?place = 7, ?bit = 0, ?other = 5

- bit(damaged, 7, 0)
- wrong(damaged, 5)
- 5 \!= 7

### question 2(intact, \[1, 0, 1, 1, 0, 1, 0\])

Clause 28, line 101:

?name = intact, ?bits = \[1, 0, 1, 1, 0, 1, 0\]

- repaired(intact, \[1, 0, 1, 1, 0, 1, 0\])

### repaired(intact, \[1, 0, 1, 1, 0, 1, 0\])

Clause 24, line 82:

?name = intact, ?a = 1, ?b = 0, ?c = 1, ?d = 1, ?e = 0, ?f = 1, ?g = 0

- right(intact, 1, 1)
- right(intact, 2, 0)
- right(intact, 3, 1)
- right(intact, 4, 1)
- right(intact, 5, 0)
- right(intact, 6, 1)
- right(intact, 7, 0)

### right(intact, 1, 1)

Clause 23, line 76:

?name = intact, ?place = 1, ?bit = 1, ?other = 0

- bit(intact, 1, 1)
- wrong(intact, 0)
- 0 \!= 1

### right(intact, 2, 0)

Clause 23, line 76:

?name = intact, ?place = 2, ?bit = 0, ?other = 0

- bit(intact, 2, 0)
- wrong(intact, 0)
- 0 \!= 2

### right(intact, 3, 1)

Clause 23, line 76:

?name = intact, ?place = 3, ?bit = 1, ?other = 0

- bit(intact, 3, 1)
- wrong(intact, 0)
- 0 \!= 3

### right(intact, 4, 1)

Clause 23, line 76:

?name = intact, ?place = 4, ?bit = 1, ?other = 0

- bit(intact, 4, 1)
- wrong(intact, 0)
- 0 \!= 4

### right(intact, 5, 0)

Clause 23, line 76:

?name = intact, ?place = 5, ?bit = 0, ?other = 0

- bit(intact, 5, 0)
- wrong(intact, 0)
- 0 \!= 5

### right(intact, 6, 1)

Clause 23, line 76:

?name = intact, ?place = 6, ?bit = 1, ?other = 0

- bit(intact, 6, 1)
- wrong(intact, 0)
- 0 \!= 6

### right(intact, 7, 0)

Clause 23, line 76:

?name = intact, ?place = 7, ?bit = 0, ?other = 0

- bit(intact, 7, 0)
- wrong(intact, 0)
- 0 \!= 7

### question 2(last bit, \[0, 0, 0, 0, 0, 0, 0\])

Clause 28, line 101:

?name = last bit, ?bits = \[0, 0, 0, 0, 0, 0, 0\]

- repaired(last bit, \[0, 0, 0, 0, 0, 0, 0\])

### repaired(last bit, \[0, 0, 0, 0, 0, 0, 0\])

Clause 24, line 82:

?name = last bit, ?a = 0, ?b = 0, ?c = 0, ?d = 0, ?e = 0, ?f = 0, ?g = 0

- right(last bit, 1, 0)
- right(last bit, 2, 0)
- right(last bit, 3, 0)
- right(last bit, 4, 0)
- right(last bit, 5, 0)
- right(last bit, 6, 0)
- right(last bit, 7, 0)

### right(last bit, 1, 0)

Clause 23, line 76:

?name = last bit, ?place = 1, ?bit = 0, ?other = 7

- bit(last bit, 1, 0)
- wrong(last bit, 7)
- 7 \!= 1

### right(last bit, 2, 0)

Clause 23, line 76:

?name = last bit, ?place = 2, ?bit = 0, ?other = 7

- bit(last bit, 2, 0)
- wrong(last bit, 7)
- 7 \!= 2

### right(last bit, 3, 0)

Clause 23, line 76:

?name = last bit, ?place = 3, ?bit = 0, ?other = 7

- bit(last bit, 3, 0)
- wrong(last bit, 7)
- 7 \!= 3

### right(last bit, 4, 0)

Clause 23, line 76:

?name = last bit, ?place = 4, ?bit = 0, ?other = 7

- bit(last bit, 4, 0)
- wrong(last bit, 7)
- 7 \!= 4

### right(last bit, 5, 0)

Clause 23, line 76:

?name = last bit, ?place = 5, ?bit = 0, ?other = 7

- bit(last bit, 5, 0)
- wrong(last bit, 7)
- 7 \!= 5

### right(last bit, 6, 0)

Clause 23, line 76:

?name = last bit, ?place = 6, ?bit = 0, ?other = 7

- bit(last bit, 6, 0)
- wrong(last bit, 7)
- 7 \!= 6

### right(last bit, 7, 0)

Clause 22, line 70:

?name = last bit, ?place = 7, ?old = 1, ?bit = 0

- wrong(last bit, 7)
- bit(last bit, 7, 1)
- ?old must be a number
- 0 = 1 - 1

### question 3(damaged, \[1, 0, 1, 0\])

Clause 30, line 102:

?name = damaged, ?bits = \[1, 0, 1, 0\]

- message(damaged, \[1, 0, 1, 0\])

### message(damaged, \[1, 0, 1, 0\])

Clause 25, line 94:

?name = damaged, ?a = 1, ?b = 0, ?c = 1, ?d = 1, ?e = 0, ?f = 1, ?g = 0

- repaired(damaged, \[1, 0, 1, 1, 0, 1, 0\])

### question 3(intact, \[1, 0, 1, 0\])

Clause 30, line 102:

?name = intact, ?bits = \[1, 0, 1, 0\]

- message(intact, \[1, 0, 1, 0\])

### message(intact, \[1, 0, 1, 0\])

Clause 25, line 94:

?name = intact, ?a = 1, ?b = 0, ?c = 1, ?d = 1, ?e = 0, ?f = 1, ?g = 0

- repaired(intact, \[1, 0, 1, 1, 0, 1, 0\])

### question 3(last bit, \[0, 0, 0, 0\])

Clause 30, line 102:

?name = last bit, ?bits = \[0, 0, 0, 0\]

- message(last bit, \[0, 0, 0, 0\])

### message(last bit, \[0, 0, 0, 0\])

Clause 25, line 94:

?name = last bit, ?a = 0, ?b = 0, ?c = 0, ?d = 0, ?e = 0, ?f = 0, ?g = 0

- repaired(last bit, \[0, 0, 0, 0, 0, 0, 0\])

### check 1 holds(damaged, 1, 0, 1, 1, 0, 1, 0)

Clause 32, line 108:

?name = damaged, ?a = 1, ?b = 0, ?c = 1, ?d = 1, ?e = 0, ?f = 1, ?g = 0

- repaired(damaged, \[1, 0, 1, 1, 0, 1, 0\])
- ?a must be a number
- ?c must be a number
- ?e must be a number
- ?g must be a number
- mod(1 + 1 + 0 + 0, 2) = 0
- ?b must be a number
- ?f must be a number
- mod(0 + 1 + 1 + 0, 2) = 0
- ?d must be a number
- mod(1 + 0 + 1 + 0, 2) = 0

### check 1 holds(intact, 1, 0, 1, 1, 0, 1, 0)

Clause 32, line 108:

?name = intact, ?a = 1, ?b = 0, ?c = 1, ?d = 1, ?e = 0, ?f = 1, ?g = 0

- repaired(intact, \[1, 0, 1, 1, 0, 1, 0\])
- ?a must be a number
- ?c must be a number
- ?e must be a number
- ?g must be a number
- mod(1 + 1 + 0 + 0, 2) = 0
- ?b must be a number
- ?f must be a number
- mod(0 + 1 + 1 + 0, 2) = 0
- ?d must be a number
- mod(1 + 0 + 1 + 0, 2) = 0

### check 1 holds(last bit, 0, 0, 0, 0, 0, 0, 0)

Clause 32, line 108:

?name = last bit, ?a = 0, ?b = 0, ?c = 0, ?d = 0, ?e = 0, ?f = 0, ?g = 0

- repaired(last bit, \[0, 0, 0, 0, 0, 0, 0\])
- ?a must be a number
- ?c must be a number
- ?e must be a number
- ?g must be a number
- mod(0 + 0 + 0 + 0, 2) = 0
- ?b must be a number
- ?f must be a number
- mod(0 + 0 + 0 + 0, 2) = 0
- ?d must be a number
- mod(0 + 0 + 0 + 0, 2) = 0

## Derived facts

### question 1(?B, ?C)

- question 1(damaged, 5)
- question 1(intact, 0)
- question 1(last bit, 7)

### wrong(?B, ?C)

- wrong(damaged, 5)
- wrong(intact, 0)
- wrong(last bit, 7)

### odd(?B, ?C, ?D)

- odd(damaged, 1, 1)
- odd(damaged, 2, 0)
- odd(damaged, 4, 1)
- odd(intact, 1, 0)
- odd(intact, 2, 0)
- odd(intact, 4, 0)
- odd(last bit, 1, 1)
- odd(last bit, 2, 1)
- odd(last bit, 4, 1)

### one(?B, ?C, ?D)

- one(damaged, 1, 1)
- one(intact, 1, 1)
- one(damaged, 1, 3)
- one(intact, 1, 3)
- one(damaged, 2, 3)
- one(intact, 2, 3)
- one(damaged, 4, 4)
- one(intact, 4, 4)
- one(damaged, 1, 5)
- one(damaged, 4, 5)
- one(damaged, 2, 6)
- one(intact, 2, 6)
- one(damaged, 4, 6)
- one(intact, 4, 6)
- one(last bit, 1, 7)
- one(last bit, 2, 7)
- one(last bit, 4, 7)

### bit(?B, ?C, ?D)

- bit(damaged, 1, 1)
- bit(intact, 1, 1)
- bit(last bit, 1, 0)
- bit(damaged, 2, 0)
- bit(intact, 2, 0)
- bit(last bit, 2, 0)
- bit(damaged, 3, 1)
- bit(intact, 3, 1)
- bit(last bit, 3, 0)
- bit(damaged, 4, 1)
- bit(intact, 4, 1)
- bit(last bit, 4, 0)
- bit(damaged, 5, 1)
- bit(intact, 5, 0)
- bit(last bit, 5, 0)
- bit(damaged, 6, 1)
- bit(intact, 6, 1)
- bit(last bit, 6, 0)
- bit(damaged, 7, 0)
- bit(intact, 7, 0)
- bit(last bit, 7, 1)

### rest(?B, ?C)

- rest(damaged, \[1, 0, 1, 1, 1, 1, 0\])
- rest(intact, \[1, 0, 1, 1, 0, 1, 0\])
- rest(last bit, \[0, 0, 0, 0, 0, 0, 1\])
- rest(damaged, \[0, 1, 1, 1, 1, 0\])
- rest(intact, \[0, 1, 1, 0, 1, 0\])
- rest(last bit, \[0, 0, 0, 0, 0, 1\])
- rest(damaged, \[1, 1, 1, 1, 0\])
- rest(intact, \[1, 1, 0, 1, 0\])
- rest(last bit, \[0, 0, 0, 0, 1\])
- rest(damaged, \[1, 1, 1, 0\])
- rest(intact, \[1, 0, 1, 0\])
- rest(last bit, \[0, 0, 0, 1\])
- rest(damaged, \[1, 1, 0\])
- rest(intact, \[0, 1, 0\])
- rest(last bit, \[0, 0, 1\])
- rest(damaged, \[1, 0\])
- rest(intact, \[1, 0\])
- rest(last bit, \[0, 1\])
- rest(damaged, \[0\])
- rest(intact, \[0\])
- rest(last bit, \[1\])
- rest(damaged, "\[\]")
- rest(intact, "\[\]")
- rest(last bit, "\[\]")

### question 2(?B, ?C)

- question 2(damaged, \[1, 0, 1, 1, 0, 1, 0\])
- question 2(intact, \[1, 0, 1, 1, 0, 1, 0\])
- question 2(last bit, \[0, 0, 0, 0, 0, 0, 0\])

### repaired(?B, ?C)

- repaired(damaged, \[1, 0, 1, 1, 0, 1, 0\])
- repaired(intact, \[1, 0, 1, 1, 0, 1, 0\])
- repaired(last bit, \[0, 0, 0, 0, 0, 0, 0\])

### right(?B, ?C, ?D)

- right(damaged, 5, 0)
- right(last bit, 7, 0)
- right(damaged, 1, 1)
- right(intact, 1, 1)
- right(last bit, 1, 0)
- right(damaged, 2, 0)
- right(intact, 2, 0)
- right(last bit, 2, 0)
- right(damaged, 3, 1)
- right(intact, 3, 1)
- right(last bit, 3, 0)
- right(damaged, 4, 1)
- right(intact, 4, 1)
- right(last bit, 4, 0)
- right(intact, 5, 0)
- right(last bit, 5, 0)
- right(damaged, 6, 1)
- right(intact, 6, 1)
- right(last bit, 6, 0)
- right(damaged, 7, 0)
- right(intact, 7, 0)

### question 3(?B, ?C)

- question 3(damaged, \[1, 0, 1, 0\])
- question 3(intact, \[1, 0, 1, 0\])
- question 3(last bit, \[0, 0, 0, 0\])

### message(?B, ?C)

- message(damaged, \[1, 0, 1, 0\])
- message(intact, \[1, 0, 1, 0\])
- message(last bit, \[0, 0, 0, 0\])

### check 1 holds(?B, ?C, ?D, ?E, ?F, ?G, ?H, ?I)

- check 1 holds(damaged, 1, 0, 1, 1, 0, 1, 0)
- check 1 holds(intact, 1, 0, 1, 1, 0, 1, 0)
- check 1 holds(last bit, 0, 0, 0, 0, 0, 0, 0)

### check 1 fails(?B, ?C, ?D, ?E, ?F, ?G, ?H, ?I)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(damaged, 5)
- question 1(intact, 0)
- question 1(last bit, 7)

### wrong(?C, ?D)

- wrong(damaged, 5)
- wrong(intact, 0)
- wrong(last bit, 7)

### odd(?E, 1, ?F)

- odd(damaged, 1, 1)
- odd(intact, 1, 0)
- odd(last bit, 1, 1)

### odd(damaged, 2, ?G)

- odd(damaged, 2, 0)

### odd(damaged, 4, ?H)

- odd(damaged, 4, 1)

### odd(intact, 2, ?G)

- odd(intact, 2, 0)

### odd(intact, 4, ?H)

- odd(intact, 4, 0)

### odd(last bit, 2, ?G)

- odd(last bit, 2, 1)

### odd(last bit, 4, ?H)

- odd(last bit, 4, 1)

### one(damaged, 1, ?I)

- one(damaged, 1, 1)
- one(damaged, 1, 3)
- one(damaged, 1, 5)

### md:count(\[1, 3, 5\], ?J)

- md:count(\[1, 3, 5\], 3)

### one(damaged, 2, ?I)

- one(damaged, 2, 3)
- one(damaged, 2, 6)

### md:count(\[3, 6\], ?J)

- md:count(\[3, 6\], 2)

### one(damaged, 4, ?I)

- one(damaged, 4, 4)
- one(damaged, 4, 5)
- one(damaged, 4, 6)

### md:count(\[4, 5, 6\], ?J)

- md:count(\[4, 5, 6\], 3)

### one(intact, 1, ?I)

- one(intact, 1, 1)
- one(intact, 1, 3)

### md:count(\[1, 3\], ?J)

- md:count(\[1, 3\], 2)

### one(intact, 2, ?I)

- one(intact, 2, 3)
- one(intact, 2, 6)

### one(intact, 4, ?I)

- one(intact, 4, 4)
- one(intact, 4, 6)

### md:count(\[4, 6\], ?J)

- md:count(\[4, 6\], 2)

### one(last bit, 1, ?I)

- one(last bit, 1, 7)

### md:count(\[7\], ?J)

- md:count(\[7\], 1)

### one(last bit, 2, ?I)

- one(last bit, 2, 7)

### one(last bit, 4, ?I)

- one(last bit, 4, 7)

### bit(?K, 1, 1)

- bit(damaged, 1, 1)
- bit(intact, 1, 1)

### bit(?K, 3, 1)

- bit(damaged, 3, 1)
- bit(intact, 3, 1)

### bit(?K, 5, 1)

- bit(damaged, 5, 1)

### bit(?K, 7, 1)

- bit(last bit, 7, 1)

### bit(?K, 2, 1)

No answers.

### bit(?K, 6, 1)

- bit(damaged, 6, 1)
- bit(intact, 6, 1)

### bit(?K, 4, 1)

- bit(damaged, 4, 1)
- bit(intact, 4, 1)

### rest(?L, `[M, ...N]`)

- rest(damaged, \[1, 0, 1, 1, 1, 1, 0\])
- rest(intact, \[1, 0, 1, 1, 0, 1, 0\])
- rest(last bit, \[0, 0, 0, 0, 0, 0, 1\])
- rest(damaged, \[0, 1, 1, 1, 1, 0\])
- rest(intact, \[0, 1, 1, 0, 1, 0\])
- rest(last bit, \[0, 0, 0, 0, 0, 1\])
- rest(damaged, \[1, 1, 1, 1, 0\])
- rest(intact, \[1, 1, 0, 1, 0\])
- rest(last bit, \[0, 0, 0, 0, 1\])
- rest(damaged, \[1, 1, 1, 0\])
- rest(intact, \[1, 0, 1, 0\])
- rest(last bit, \[0, 0, 0, 1\])
- rest(damaged, \[1, 1, 0\])
- rest(intact, \[0, 1, 0\])
- rest(last bit, \[0, 0, 1\])
- rest(damaged, \[1, 0\])
- rest(intact, \[1, 0\])
- rest(last bit, \[0, 1\])
- rest(damaged, \[0\])
- rest(intact, \[0\])
- rest(last bit, \[1\])

### md:length(\[0, 1, 1, 1, 1, 0\], ?O)

- md:length(\[0, 1, 1, 1, 1, 0\], 6)

### md:list(\[0, 1, 1, 1, 1, 0\])

Yes.

### md:length(\[0, 1, 1, 0, 1, 0\], ?O)

- md:length(\[0, 1, 1, 0, 1, 0\], 6)

### md:list(\[0, 1, 1, 0, 1, 0\])

Yes.

### md:length(\[0, 0, 0, 0, 0, 1\], ?O)

- md:length(\[0, 0, 0, 0, 0, 1\], 6)

### md:list(\[0, 0, 0, 0, 0, 1\])

Yes.

### md:length(\[1, 1, 1, 1, 0\], ?O)

- md:length(\[1, 1, 1, 1, 0\], 5)

### md:list(\[1, 1, 1, 1, 0\])

Yes.

### md:length(\[1, 1, 0, 1, 0\], ?O)

- md:length(\[1, 1, 0, 1, 0\], 5)

### md:list(\[1, 1, 0, 1, 0\])

Yes.

### md:length(\[0, 0, 0, 0, 1\], ?O)

- md:length(\[0, 0, 0, 0, 1\], 5)

### md:list(\[0, 0, 0, 0, 1\])

Yes.

### md:length(\[1, 1, 1, 0\], ?O)

- md:length(\[1, 1, 1, 0\], 4)

### md:list(\[1, 1, 1, 0\])

Yes.

### md:length(\[1, 0, 1, 0\], ?O)

- md:length(\[1, 0, 1, 0\], 4)

### md:list(\[1, 0, 1, 0\])

Yes.

### md:length(\[0, 0, 0, 1\], ?O)

- md:length(\[0, 0, 0, 1\], 4)

### md:list(\[0, 0, 0, 1\])

Yes.

### md:length(\[1, 1, 0\], ?O)

- md:length(\[1, 1, 0\], 3)

### md:list(\[1, 1, 0\])

Yes.

### md:length(\[0, 1, 0\], ?O)

- md:length(\[0, 1, 0\], 3)

### md:list(\[0, 1, 0\])

Yes.

### md:length(\[0, 0, 1\], ?O)

- md:length(\[0, 0, 1\], 3)

### md:list(\[0, 0, 1\])

Yes.

### md:length(\[1, 0\], ?O)

- md:length(\[1, 0\], 2)

### md:list(\[1, 0\])

Yes.

### md:length(\[0, 1\], ?O)

- md:length(\[0, 1\], 2)

### md:list(\[0, 1\])

Yes.

### md:length(\[0\], ?O)

- md:length(\[0\], 1)

### md:list(\[0\])

Yes.

### md:length(\[1\], ?O)

- md:length(\[1\], 1)

### md:list(\[1\])

Yes.

### md:length("\[\]", ?O)

- md:length("\[\]", 0)

### md:list("\[\]")

Yes.

### question 2(?P, ?Q)

- question 2(damaged, \[1, 0, 1, 1, 0, 1, 0\])
- question 2(intact, \[1, 0, 1, 1, 0, 1, 0\])
- question 2(last bit, \[0, 0, 0, 0, 0, 0, 0\])

### repaired(?R, ?S)

- repaired(damaged, \[1, 0, 1, 1, 0, 1, 0\])
- repaired(intact, \[1, 0, 1, 1, 0, 1, 0\])
- repaired(last bit, \[0, 0, 0, 0, 0, 0, 0\])

### right(?T, 1, ?U)

- right(damaged, 1, 1)
- right(intact, 1, 1)
- right(last bit, 1, 0)

### right(damaged, 2, ?V)

- right(damaged, 2, 0)

### right(damaged, 3, ?W)

- right(damaged, 3, 1)

### right(damaged, 4, ?X)

- right(damaged, 4, 1)

### right(damaged, 5, ?Y)

- right(damaged, 5, 0)

### right(damaged, 6, ?Z)

- right(damaged, 6, 1)

### right(damaged, 7, ?A1)

- right(damaged, 7, 0)

### right(intact, 2, ?V)

- right(intact, 2, 0)

### right(intact, 3, ?W)

- right(intact, 3, 1)

### right(intact, 4, ?X)

- right(intact, 4, 1)

### right(intact, 5, ?Y)

- right(intact, 5, 0)

### right(intact, 6, ?Z)

- right(intact, 6, 1)

### right(intact, 7, ?A1)

- right(intact, 7, 0)

### right(last bit, 2, ?V)

- right(last bit, 2, 0)

### right(last bit, 3, ?W)

- right(last bit, 3, 0)

### right(last bit, 4, ?X)

- right(last bit, 4, 0)

### right(last bit, 5, ?Y)

- right(last bit, 5, 0)

### right(last bit, 6, ?Z)

- right(last bit, 6, 0)

### right(last bit, 7, ?A1)

- right(last bit, 7, 0)

### bit(damaged, 5, ?B1)

- bit(damaged, 5, 1)

### bit(intact, 0, ?B1)

No answers.

### bit(last bit, 7, ?B1)

- bit(last bit, 7, 1)

### bit(?C1, ?D1, ?E1)

- bit(damaged, 1, 1)
- bit(intact, 1, 1)
- bit(last bit, 1, 0)
- bit(damaged, 2, 0)
- bit(intact, 2, 0)
- bit(last bit, 2, 0)
- bit(damaged, 3, 1)
- bit(intact, 3, 1)
- bit(last bit, 3, 0)
- bit(damaged, 4, 1)
- bit(intact, 4, 1)
- bit(last bit, 4, 0)
- bit(damaged, 5, 1)
- bit(intact, 5, 0)
- bit(last bit, 5, 0)
- bit(damaged, 6, 1)
- bit(intact, 6, 1)
- bit(last bit, 6, 0)
- bit(damaged, 7, 0)
- bit(intact, 7, 0)
- bit(last bit, 7, 1)

### wrong(damaged, ?F1)

- wrong(damaged, 5)

### wrong(intact, ?F1)

- wrong(intact, 0)

### wrong(last bit, ?F1)

- wrong(last bit, 7)

### question 3(?G1, ?H1)

- question 3(damaged, \[1, 0, 1, 0\])
- question 3(intact, \[1, 0, 1, 0\])
- question 3(last bit, \[0, 0, 0, 0\])

### message(?I1, ?J1)

- message(damaged, \[1, 0, 1, 0\])
- message(intact, \[1, 0, 1, 0\])
- message(last bit, \[0, 0, 0, 0\])

### repaired(?K1, \[?L1, ?M1, ?N1, ?O1, ?P1, ?Q1, ?R1\])

- repaired(damaged, \[1, 0, 1, 1, 0, 1, 0\])
- repaired(intact, \[1, 0, 1, 1, 0, 1, 0\])
- repaired(last bit, \[0, 0, 0, 0, 0, 0, 0\])

### check 1 holds(?S1, ?T1, ?U1, ?V1, ?W1, ?X1, ?Y1, ?Z1)

- check 1 holds(damaged, 1, 0, 1, 1, 0, 1, 0)
- check 1 holds(intact, 1, 0, 1, 1, 0, 1, 0)
- check 1 holds(last bit, 0, 0, 0, 0, 0, 0, 0)

### check 1 fails(?A2, ?B2, ?C2, ?D2, ?E2, ?F2, ?G2, ?H2)

No answers.

### check 1 holds(damaged, 1, 0, 1, 1, 0, 1, 0)

Yes.

### check 1 holds(intact, 1, 0, 1, 1, 0, 1, 0)

Yes.

### check 1 holds(last bit, 0, 0, 0, 0, 0, 0, 0)

Yes.

### wrong(damaged, 5)

Yes.

### wrong(intact, 0)

Yes.

### wrong(last bit, 7)

Yes.

### repaired(intact, \[1, 0, 1, 1, 0, 1, 0\])

Yes.

### message(damaged, \[1, 0, 1, 0\])

Yes.

### message(last bit, \[0, 0, 0, 0\])

Yes.
