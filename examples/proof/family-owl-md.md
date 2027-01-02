# Proof in Logic Markdown

## Answers

### grandparent(?who, ?old)

- grandparent([Alice], [Charles])
- grandparent([Alice], [Charlie])

### child(?parent, ?who)

- child([Bob], [Alice])
- child([Charles], [Bob])
- child([Charlie], [Bob])

### person(?who)

- person([Alice])
- person([Bob])
- person([Charles])
- person([Charlie])

### same(?a, ?b)

- same([Charles], [Charlie])
- same([Charlie], [Charles])

### conflict(?a, ?b)

- conflict([Charles], [Charlie])

## Check results

### grandparent(?who, ?old)

- [x] grandparent([Alice], [Charles])
- [x] grandparent([Alice], [Charlie])

### conflict(?a, ?b)

- [x] conflict([Charles], [Charlie])

### same(?a, ?b)

- [x] same([Charles], [Charlie])
- [x] same([Charlie], [Charles])

### person(?who)

- [x] person([Alice])
- [x] person([Bob])
- [x] person([Charles])
- [x] person([Charlie])

## Steps

### question 1([Alice], [Charles])

Clause 13, line 59:

?who = [Alice], ?old = [Charles]

- grandparent([Alice], [Charles])

### grandparent([Alice], [Charles])

Clause 8, line 31:

?who = [Alice], ?parent = [Bob], ?old = [Charles]

- parent([Alice], [Bob])
- parent([Bob], [Charles])

### parent([Alice], [Bob])

Clause 5, line 19:

?who = [Alice], ?parent = [Bob]

- given([Alice], [Bob])

### parent([Bob], [Charles])

Clause 6, line 23:

?who = [Bob], ?father = [Charles]

- father([Bob], [Charles])

### question 1([Alice], [Charlie])

Clause 13, line 59:

?who = [Alice], ?old = [Charlie]

- grandparent([Alice], [Charlie])

### grandparent([Alice], [Charlie])

Clause 8, line 31:

?who = [Alice], ?parent = [Bob], ?old = [Charlie]

- parent([Alice], [Bob])
- parent([Bob], [Charlie])

### parent([Bob], [Charlie])

Clause 6, line 23:

?who = [Bob], ?father = [Charlie]

- father([Bob], [Charlie])

### question 2([Bob], [Alice])

Clause 15, line 60:

?parent = [Bob], ?who = [Alice]

- child([Bob], [Alice])

### child([Bob], [Alice])

Clause 7, line 27:

?who = [Alice], ?parent = [Bob]

- parent([Alice], [Bob])

### question 2([Charles], [Bob])

Clause 15, line 60:

?parent = [Charles], ?who = [Bob]

- child([Charles], [Bob])

### child([Charles], [Bob])

Clause 7, line 27:

?who = [Bob], ?parent = [Charles]

- parent([Bob], [Charles])

### question 2([Charlie], [Bob])

Clause 15, line 60:

?parent = [Charlie], ?who = [Bob]

- child([Charlie], [Bob])

### child([Charlie], [Bob])

Clause 7, line 27:

?who = [Bob], ?parent = [Charlie]

- parent([Bob], [Charlie])

### question 3([Alice])

Clause 17, line 61:

?who = [Alice]

- person([Alice])

### person([Alice])

Clause 9, line 36:

?who = [Alice], ?parent = [Bob]

- parent([Alice], [Bob])

### question 3([Bob])

Clause 17, line 61:

?who = [Bob]

- person([Bob])

### person([Bob])

Clause 9, line 36:

?who = [Bob], ?parent = [Charles]

- parent([Bob], [Charles])

### question 3([Charles])

Clause 17, line 61:

?who = [Charles]

- person([Charles])

### person([Charles])

Clause 10, line 40:

?who = [Bob], ?parent = [Charles]

- parent([Bob], [Charles])

### question 3([Charlie])

Clause 17, line 61:

?who = [Charlie]

- person([Charlie])

### person([Charlie])

Clause 10, line 40:

?who = [Bob], ?parent = [Charlie]

- parent([Bob], [Charlie])

### question 4([Charles], [Charlie])

Clause 19, line 62:

?a = [Charles], ?b = [Charlie]

- same([Charles], [Charlie])

### same([Charles], [Charlie])

Clause 11, line 46:

?who = [Bob], ?a = [Charles], ?b = [Charlie]

- father([Bob], [Charles])
- father([Bob], [Charlie])
- [Charles] \!= [Charlie]

### question 4([Charlie], [Charles])

Clause 19, line 62:

?a = [Charlie], ?b = [Charles]

- same([Charlie], [Charles])

### same([Charlie], [Charles])

Clause 11, line 46:

?who = [Bob], ?a = [Charlie], ?b = [Charles]

- father([Bob], [Charlie])
- father([Bob], [Charles])
- [Charlie] \!= [Charles]

### question 5([Charles], [Charlie])

Clause 21, line 63:

?a = [Charles], ?b = [Charlie]

- conflict([Charles], [Charlie])

### conflict([Charles], [Charlie])

Clause 12, line 52:

?a = [Charles], ?b = [Charlie]

- same([Charles], [Charlie])
- different([Charles], [Charlie])

### check 1 holds([Alice], [Charles])

Clause 23, line 67:

?who = [Alice], ?old = [Charles], ?between = [Bob]

- grandparent([Alice], [Charles])
- child([Charles], [Bob])
- child([Bob], [Alice])
- person([Charles])

### check 1 holds([Alice], [Charlie])

Clause 23, line 67:

?who = [Alice], ?old = [Charlie], ?between = [Bob]

- grandparent([Alice], [Charlie])
- child([Charlie], [Bob])
- child([Bob], [Alice])
- person([Charlie])

### check 2 holds([Charles], [Charlie])

Clause 27, line 73:

?a = [Charles], ?b = [Charlie], ?who = [Bob]

- conflict([Charles], [Charlie])
- father([Bob], [Charles])
- father([Bob], [Charlie])
- same([Charlie], [Charles])

### check 3 holds([Charles], [Charlie])

Clause 31, line 79:

?a = [Charles], ?b = [Charlie], `List0` = "\[\]", `Total0` = 0

- same([Charles], [Charlie])
- every "\[\]" for same([Charles], [Charles]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 3 holds([Charlie], [Charles])

Clause 31, line 79:

?a = [Charlie], ?b = [Charles], `List0` = "\[\]", `Total0` = 0

- same([Charlie], [Charles])
- every "\[\]" for same([Charlie], [Charlie]): \[\]
- 0 = count(\[\])
- 0 = 0

### check 4 holds([Alice])

Clause 35, line 85:

?who = [Alice], ?any = ?A, `List0` = \[[Alice], [Bob], [Charles], [Charlie]\], `Total0` = 4

- person([Alice])
- every ?A for person(?A): \[[Alice], [Bob], [Charles], [Charlie]\]
- 4 = count(\[[Alice], [Bob], [Charles], [Charlie]\])
- 4 = 4

### check 4 holds([Bob])

Clause 35, line 85:

?who = [Bob], ?any = ?A, `List0` = \[[Alice], [Bob], [Charles], [Charlie]\], `Total0` = 4

- person([Bob])
- every ?A for person(?A): \[[Alice], [Bob], [Charles], [Charlie]\]
- 4 = count(\[[Alice], [Bob], [Charles], [Charlie]\])
- 4 = 4

### check 4 holds([Charles])

Clause 35, line 85:

?who = [Charles], ?any = ?A, `List0` = \[[Alice], [Bob], [Charles], [Charlie]\], `Total0` = 4

- person([Charles])
- every ?A for person(?A): \[[Alice], [Bob], [Charles], [Charlie]\]
- 4 = count(\[[Alice], [Bob], [Charles], [Charlie]\])
- 4 = 4

### check 4 holds([Charlie])

Clause 35, line 85:

?who = [Charlie], ?any = ?A, `List0` = \[[Alice], [Bob], [Charles], [Charlie]\], `Total0` = 4

- person([Charlie])
- every ?A for person(?A): \[[Alice], [Bob], [Charles], [Charlie]\]
- 4 = count(\[[Alice], [Bob], [Charles], [Charlie]\])
- 4 = 4

## Derived facts

### question 1(?B, ?C)

- question 1([Alice], [Charles])
- question 1([Alice], [Charlie])

### grandparent(?B, ?C)

- grandparent([Alice], [Charles])
- grandparent([Alice], [Charlie])

### parent(?B, ?C)

- parent([Alice], [Bob])
- parent([Bob], [Charles])
- parent([Bob], [Charlie])

### question 2(?B, ?C)

- question 2([Bob], [Alice])
- question 2([Charles], [Bob])
- question 2([Charlie], [Bob])

### child(?B, ?C)

- child([Bob], [Alice])
- child([Charles], [Bob])
- child([Charlie], [Bob])

### question 3(?B)

- question 3([Alice])
- question 3([Bob])
- question 3([Charles])
- question 3([Charlie])

### person(?B)

- person([Alice])
- person([Bob])
- person([Charles])
- person([Charlie])

### question 4(?B, ?C)

- question 4([Charles], [Charlie])
- question 4([Charlie], [Charles])

### same(?B, ?C)

- same([Charles], [Charlie])
- same([Charlie], [Charles])

### question 5(?B, ?C)

- question 5([Charles], [Charlie])

### conflict(?B, ?C)

- conflict([Charles], [Charlie])

### check 1 holds(?B, ?C)

- check 1 holds([Alice], [Charles])
- check 1 holds([Alice], [Charlie])

### check 1 fails(?B, ?C)

No answers.

### check 2 holds(?B, ?C)

- check 2 holds([Charles], [Charlie])

### check 2 fails(?B, ?C)

No answers.

### check 3 holds(?B, ?C)

- check 3 holds([Charles], [Charlie])
- check 3 holds([Charlie], [Charles])

### check 3 fails(?B, ?C)

No answers.

### check 4 holds(?B)

- check 4 holds([Alice])
- check 4 holds([Bob])
- check 4 holds([Charles])
- check 4 holds([Charlie])

### check 4 fails(?B)

No answers.

## Calls

### question 1(?A, ?B)

- question 1([Alice], [Charles])
- question 1([Alice], [Charlie])

### grandparent(?C, ?D)

- grandparent([Alice], [Charles])
- grandparent([Alice], [Charlie])

### parent(?E, ?F)

- parent([Alice], [Bob])
- parent([Bob], [Charles])
- parent([Bob], [Charlie])

### parent([Bob], ?G)

- parent([Bob], [Charles])
- parent([Bob], [Charlie])

### parent([Charles], ?G)

No answers.

### parent([Charlie], ?G)

No answers.

### question 2(?H, ?I)

- question 2([Bob], [Alice])
- question 2([Charles], [Bob])
- question 2([Charlie], [Bob])

### child(?J, ?K)

- child([Bob], [Alice])
- child([Charles], [Bob])
- child([Charlie], [Bob])

### question 3(?L)

- question 3([Alice])
- question 3([Bob])
- question 3([Charles])
- question 3([Charlie])

### person(?M)

- person([Alice])
- person([Bob])
- person([Charles])
- person([Charlie])

### question 4(?N, ?O)

- question 4([Charles], [Charlie])
- question 4([Charlie], [Charles])

### same(?P, ?Q)

- same([Charles], [Charlie])
- same([Charlie], [Charles])

### question 5(?R, ?S)

- question 5([Charles], [Charlie])

### conflict(?T, ?U)

- conflict([Charles], [Charlie])

### check 1 holds(?V, ?W)

- check 1 holds([Alice], [Charles])
- check 1 holds([Alice], [Charlie])

### child([Charles], ?X)

- child([Charles], [Bob])

### child([Bob], [Alice])

Yes.

### person([Charles])

Yes.

### child([Charlie], ?X)

- child([Charlie], [Bob])

### person([Charlie])

Yes.

### check 1 fails(?Y, ?Z)

No answers.

### check 1 holds([Alice], [Charles])

Yes.

### check 1 holds([Alice], [Charlie])

Yes.

### check 2 holds(?A1, ?B1)

- check 2 holds([Charles], [Charlie])

### same([Charlie], [Charles])

Yes.

### check 2 fails(?C1, ?D1)

No answers.

### check 2 holds([Charles], [Charlie])

Yes.

### check 3 holds(?E1, ?F1)

- check 3 holds([Charles], [Charlie])
- check 3 holds([Charlie], [Charles])

### same([Charles], [Charles])

No.

### md:count("\[\]", ?G1)

- md:count("\[\]", 0)

### same([Charlie], [Charlie])

No.

### check 3 fails(?H1, ?I1)

No answers.

### check 3 holds([Charles], [Charlie])

Yes.

### check 3 holds([Charlie], [Charles])

Yes.

### check 4 holds(?J1)

- check 4 holds([Alice])
- check 4 holds([Bob])
- check 4 holds([Charles])
- check 4 holds([Charlie])

### md:count(\[[Alice], [Bob], [Charles], [Charlie]\], ?K1)

- md:count(\[[Alice], [Bob], [Charles], [Charlie]\], 4)

### check 4 fails(?L1)

No answers.

### check 4 holds([Alice])

Yes.

### check 4 holds([Bob])

Yes.

### check 4 holds([Charles])

Yes.

### check 4 holds([Charlie])

Yes.

### conflict([Charlie], [Charles])

No.

### grandparent([Alice], [Charles])

Yes.

### conflict([Charles], [Charlie])

Yes.

[Alice]: https://example.org/family#Alice
[Charles]: https://example.org/family#Charles
[Charlie]: https://example.org/family#Charlie
[Bob]: https://example.org/family#Bob
