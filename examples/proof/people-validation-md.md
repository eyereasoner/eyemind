# Proof in Logic Markdown

## Answers

### problem(?who, ?box, ?text)

- problem([Bob], age, The directory requires adults.)
- problem([Bob], name, Supply one name.)

### complete(?who)

- complete([Alice])

## Check results

### complete(?who)

- [x] complete([Alice])

## Steps

### question 1([Bob], age, The directory requires adults.)

Clause 16, line 65:

?who = [Bob], ?box = age, ?text = The directory requires adults.

- problem([Bob], age, The directory requires adults.)

### problem([Bob], age, The directory requires adults.)

Clause 13, line 47:

?who = [Bob], ?age = 17, ?least = 18, ?text = The directory requires adults.

- age([Bob], 17)
- person([Bob])
- adult(18, The directory requires adults.)
- ?age must be a number or a date
- ?least must be a number or a date
- 17 \< 18

### question 1([Bob], name, Supply one name.)

Clause 16, line 65:

?who = [Bob], ?box = name, ?text = Supply one name.

- problem([Bob], name, Supply one name.)

### problem([Bob], name, Supply one name.)

Clause 11, line 35:

?who = [Bob], ?box = name, ?number = 0, ?least = 1, ?most = 1, ?text = Supply one name.

- values([Bob], name, 0)
- demand(name, 1, 1, Supply one name.)
- ?number must be a number or a date
- ?least must be a number or a date
- 0 \< 1

### values([Bob], name, 0)

Clause 9, line 25:

?who = [Bob], ?name = ?A, `List0` = "\[\]", ?number = 0

- person([Bob])
- every ?A for name([Bob], ?A): \[\]
- 0 = count(\[\])

### values([Alice], name, 1)

Clause 9, line 25:

?who = [Alice], ?name = ?A, `List0` = \[Alice\], ?number = 1

- person([Alice])
- every ?A for name([Alice], ?A): \[Alice\]
- 1 = count(\[Alice\])

### values([Alice], age, 1)

Clause 10, line 30:

?who = [Alice], ?age = ?B, `List0` = \[28\], ?number = 1

- person([Alice])
- every ?B for age([Alice], ?B): \[28\]
- 1 = count(\[28\])

### values([Bob], age, 1)

Clause 10, line 30:

?who = [Bob], ?age = ?B, `List0` = \[17\], ?number = 1

- person([Bob])
- every ?B for age([Bob], ?B): \[17\]
- 1 = count(\[17\])

### question 2([Alice])

Clause 18, line 66:

?who = [Alice]

- complete([Alice])

### complete([Alice])

Clause 15, line 58:

?who = [Alice]

- person([Alice])
- not failed([Alice])

### failed([Bob])

Clause 14, line 54:

?who = [Bob], ?box = age, ?text = The directory requires adults.

- problem([Bob], age, The directory requires adults.)

### check 1 holds([Alice])

Clause 20, line 72:

?who = [Alice], ?name = Alice, ?age = 28

- complete([Alice])
- name([Alice], Alice)
- age([Alice], 28)
- ?age must be a number or a date
- 28 \>= 18

## Derived facts

### question 1(?C, ?D, ?E)

- question 1([Bob], age, The directory requires adults.)
- question 1([Bob], name, Supply one name.)

### problem(?C, ?D, ?E)

- problem([Bob], age, The directory requires adults.)
- problem([Bob], name, Supply one name.)

### values(?C, ?D, ?E)

- values([Alice], name, 1)
- values([Bob], name, 0)
- values([Alice], age, 1)
- values([Bob], age, 1)

### question 2(?C)

- question 2([Alice])

### complete(?C)

- complete([Alice])

### failed(?C)

- failed([Bob])

### check 1 holds(?C)

- check 1 holds([Alice])

### check 1 fails(?C)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1([Bob], age, The directory requires adults.)
- question 1([Bob], name, Supply one name.)

### problem(?D, ?E, ?F)

- problem([Bob], age, The directory requires adults.)
- problem([Bob], name, Supply one name.)

### values(?G, ?H, ?I)

- values([Alice], name, 1)
- values([Bob], name, 0)
- values([Alice], age, 1)
- values([Bob], age, 1)

### md:count(\[Alice\], ?J)

- md:count(\[Alice\], 1)

### md:count("\[\]", ?J)

- md:count("\[\]", 0)

### md:count(\[28\], ?K)

- md:count(\[28\], 1)

### md:count(\[17\], ?K)

- md:count(\[17\], 1)

### question 2(?L)

- question 2([Alice])

### complete(?M)

- complete([Alice])

### failed([Alice])

No.

### failed([Bob])

Yes.

### check 1 holds(?N)

- check 1 holds([Alice])

### check 1 fails(?O)

No answers.

### check 1 holds([Alice])

Yes.

### problem([Bob], name, Supply one name.)

Yes.

### problem([Bob], age, The directory requires adults.)

Yes.

### problem([Bob], age, Supply one age.)

No.

### complete([Alice])

Yes.

### complete([Bob])

No.

[Bob]: https://example.org/directory#Bob
[Alice]: https://example.org/directory#Alice
