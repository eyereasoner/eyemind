# Proof in Logic Markdown

## Answers

### hasParent(?child, ?parent)

- hasParent(Ann, some parent(Ann))
- hasParent(Bob, some parent(Bob))
- hasParent(Dan, Eve)
- hasParent(Fay, Eve)

### sibling(?one, ?other)

- sibling(Dan, Fay)
- sibling(Fay, Dan)

### invoice(?customer, ?invoice)

- invoice(Carl, some invoice(Carl))
- invoice(Dora, some invoice(Dora))

### attends(?person, ?meeting)

- attends(Ann, some meeting(Ann, Dora))
- attends(Dora, some meeting(Ann, Dora))

## Check results

### sibling(?one, ?other)

- [x] sibling(Dan, Fay)
- [x] sibling(Fay, Dan)

### person(?person)

- [x] person(Ann)
- [x] person(Bob)

### invoice(?customer, ?invoice)

- [x] invoice(Carl, some invoice(Carl))
- [x] invoice(Dora, some invoice(Dora))

### attends(?person, ?meeting)

- [x] attends(Ann, some meeting(Ann, Dora))
- [x] attends(Dora, some meeting(Ann, Dora))

## Steps

### question 1(Ann, some parent(Ann))

Clause 16, line 69:

?child = Ann, ?parent = some parent(Ann)

- hasParent(Ann, some parent(Ann))

### hasParent(Ann, some parent(Ann))

Clause 9, line 30:

?child = Ann, ?parent = some parent(Ann)

- person(Ann)

### question 1(Bob, some parent(Bob))

Clause 16, line 69:

?child = Bob, ?parent = some parent(Bob)

- hasParent(Bob, some parent(Bob))

### hasParent(Bob, some parent(Bob))

Clause 9, line 30:

?child = Bob, ?parent = some parent(Bob)

- person(Bob)

### question 1(Dan, Eve)

Clause 16, line 69:

?child = Dan, ?parent = Eve

- hasParent(Dan, Eve)

### hasParent(Dan, Eve)

Clause 10, line 35:

?child = Dan, ?parent = Eve

- knownParent(Dan, Eve)

### question 1(Fay, Eve)

Clause 16, line 69:

?child = Fay, ?parent = Eve

- hasParent(Fay, Eve)

### hasParent(Fay, Eve)

Clause 10, line 35:

?child = Fay, ?parent = Eve

- knownParent(Fay, Eve)

### question 2(Dan, Fay)

Clause 18, line 70:

?one = Dan, ?other = Fay

- sibling(Dan, Fay)

### sibling(Dan, Fay)

Clause 11, line 39:

?one = Dan, ?parent = Eve, ?other = Fay

- hasParent(Dan, Eve)
- hasParent(Fay, Eve)
- Dan \!= Fay

### question 2(Fay, Dan)

Clause 18, line 70:

?one = Fay, ?other = Dan

- sibling(Fay, Dan)

### sibling(Fay, Dan)

Clause 11, line 39:

?one = Fay, ?parent = Eve, ?other = Dan

- hasParent(Fay, Eve)
- hasParent(Dan, Eve)
- Fay \!= Dan

### question 3(Carl, some invoice(Carl))

Clause 20, line 71:

?customer = Carl, ?invoice = some invoice(Carl)

- invoice(Carl, some invoice(Carl))

### invoice(Carl, some invoice(Carl))

Clause 12, line 47:

?customer = Carl, ?product = lamp, ?invoice = some invoice(Carl)

- ordered(Carl, lamp)

### question 3(Dora, some invoice(Dora))

Clause 20, line 71:

?customer = Dora, ?invoice = some invoice(Dora)

- invoice(Dora, some invoice(Dora))

### invoice(Dora, some invoice(Dora))

Clause 12, line 47:

?customer = Dora, ?product = chair, ?invoice = some invoice(Dora)

- ordered(Dora, chair)

### question 4(Ann, some meeting(Ann, Dora))

Clause 22, line 72:

?person = Ann, ?meeting = some meeting(Ann, Dora)

- attends(Ann, some meeting(Ann, Dora))

### attends(Ann, some meeting(Ann, Dora))

Clause 14, line 59:

?person = Ann, ?other = Dora, ?meeting = some meeting(Ann, Dora)

- meeting(Ann, Dora, some meeting(Ann, Dora))

### meeting(Ann, Dora, some meeting(Ann, Dora))

Clause 13, line 54:

?one = Ann, ?other = Dora, ?meeting = some meeting(Ann, Dora)

- colleague(Ann, Dora)

### question 4(Dora, some meeting(Ann, Dora))

Clause 22, line 72:

?person = Dora, ?meeting = some meeting(Ann, Dora)

- attends(Dora, some meeting(Ann, Dora))

### attends(Dora, some meeting(Ann, Dora))

Clause 15, line 63:

?other = Ann, ?person = Dora, ?meeting = some meeting(Ann, Dora)

- meeting(Ann, Dora, some meeting(Ann, Dora))

### check 1 holds(Dan, Fay)

Clause 24, line 80:

?one = Dan, ?other = Fay, `List0` = "\[\]", `Total0` = 0

- sibling(Dan, Fay)
- sibling(Fay, Dan)
- every "\[\]" for sibling(Dan, Dan): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(Fay, Dan)

Clause 24, line 80:

?one = Fay, ?other = Dan, `List0` = "\[\]", `Total0` = 0

- sibling(Fay, Dan)
- sibling(Dan, Fay)
- every "\[\]" for sibling(Fay, Fay): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(Ann)

Clause 28, line 85:

?person = Ann, ?parent = some parent(Ann)

- person(Ann)
- hasParent(Ann, some parent(Ann))

### check 2 holds(Bob)

Clause 28, line 85:

?person = Bob, ?parent = some parent(Bob)

- person(Bob)
- hasParent(Bob, some parent(Bob))

### check 3 holds(Carl, some invoice(Carl))

Clause 32, line 89:

?customer = Carl, ?invoice = some invoice(Carl), ?product = lamp, ?any = ?A, `List0` = \[some invoice(Carl)\], `Total0` = 1

- invoice(Carl, some invoice(Carl))
- ordered(Carl, lamp)
- every ?A for invoice(Carl, ?A): \[some invoice(Carl)\]
- 1 = count(\[some invoice(Carl)\])
- 1 = 1

### check 3 holds(Dora, some invoice(Dora))

Clause 32, line 89:

?customer = Dora, ?invoice = some invoice(Dora), ?product = chair, ?any = ?A, `List0` = \[some invoice(Dora)\], `Total0` = 1

- invoice(Dora, some invoice(Dora))
- ordered(Dora, chair)
- every ?A for invoice(Dora, ?A): \[some invoice(Dora)\]
- 1 = count(\[some invoice(Dora)\])
- 1 = 1

### check 4 holds(Ann, some meeting(Ann, Dora))

Clause 36, line 94:

?person = Ann, ?meeting = some meeting(Ann, Dora), ?anybody = ?B, `List0` = \[Ann, Dora\], `Total0` = 2

- attends(Ann, some meeting(Ann, Dora))
- every ?B for attends(?B, some meeting(Ann, Dora)): \[Ann, Dora\]
- 2 = count(\[Ann, Dora\])
- 2 = 2

### check 4 holds(Dora, some meeting(Ann, Dora))

Clause 36, line 94:

?person = Dora, ?meeting = some meeting(Ann, Dora), ?anybody = ?B, `List0` = \[Ann, Dora\], `Total0` = 2

- attends(Dora, some meeting(Ann, Dora))
- every ?B for attends(?B, some meeting(Ann, Dora)): \[Ann, Dora\]
- 2 = count(\[Ann, Dora\])
- 2 = 2

## Derived facts

### question 1(?C, ?D)

- question 1(Ann, some parent(Ann))
- question 1(Bob, some parent(Bob))
- question 1(Dan, Eve)
- question 1(Fay, Eve)

### hasParent(?C, ?D)

- hasParent(Ann, some parent(Ann))
- hasParent(Bob, some parent(Bob))
- hasParent(Dan, Eve)
- hasParent(Fay, Eve)

### question 2(?C, ?D)

- question 2(Dan, Fay)
- question 2(Fay, Dan)

### sibling(?C, ?D)

- sibling(Dan, Fay)
- sibling(Fay, Dan)

### question 3(?C, ?D)

- question 3(Carl, some invoice(Carl))
- question 3(Dora, some invoice(Dora))

### invoice(?C, ?D)

- invoice(Carl, some invoice(Carl))
- invoice(Dora, some invoice(Dora))

### question 4(?C, ?D)

- question 4(Ann, some meeting(Ann, Dora))
- question 4(Dora, some meeting(Ann, Dora))

### attends(?C, ?D)

- attends(Ann, some meeting(Ann, Dora))
- attends(Dora, some meeting(Ann, Dora))

### meeting(?C, ?D, ?E)

- meeting(Ann, Dora, some meeting(Ann, Dora))

### check 1 holds(?C, ?D)

- check 1 holds(Dan, Fay)
- check 1 holds(Fay, Dan)

### check 1 fails(?C, ?D)

No answers.

### check 2 holds(?C)

- check 2 holds(Ann)
- check 2 holds(Bob)

### check 2 fails(?C)

No answers.

### check 3 holds(?C, ?D)

- check 3 holds(Carl, some invoice(Carl))
- check 3 holds(Dora, some invoice(Dora))

### check 3 fails(?C, ?D)

No answers.

### check 4 holds(?C, ?D)

- check 4 holds(Ann, some meeting(Ann, Dora))
- check 4 holds(Dora, some meeting(Ann, Dora))

### check 4 fails(?C, ?D)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(Ann, some parent(Ann))
- question 1(Bob, some parent(Bob))
- question 1(Dan, Eve)
- question 1(Fay, Eve)

### hasParent(?C, ?D)

- hasParent(Ann, some parent(Ann))
- hasParent(Bob, some parent(Bob))
- hasParent(Dan, Eve)
- hasParent(Fay, Eve)

### question 2(?E, ?F)

- question 2(Dan, Fay)
- question 2(Fay, Dan)

### sibling(?G, ?H)

- sibling(Dan, Fay)
- sibling(Fay, Dan)

### hasParent(?I, some parent(Ann))

- hasParent(Ann, some parent(Ann))

### hasParent(?I, some parent(Bob))

- hasParent(Bob, some parent(Bob))

### hasParent(?I, Eve)

- hasParent(Dan, Eve)
- hasParent(Fay, Eve)

### question 3(?J, ?K)

- question 3(Carl, some invoice(Carl))
- question 3(Dora, some invoice(Dora))

### invoice(?L, ?M)

- invoice(Carl, some invoice(Carl))
- invoice(Dora, some invoice(Dora))

### question 4(?N, ?O)

- question 4(Ann, some meeting(Ann, Dora))
- question 4(Dora, some meeting(Ann, Dora))

### attends(?P, ?Q)

- attends(Ann, some meeting(Ann, Dora))
- attends(Dora, some meeting(Ann, Dora))

### meeting(?R, ?S, ?T)

- meeting(Ann, Dora, some meeting(Ann, Dora))

### check 1 holds(?U, ?V)

- check 1 holds(Dan, Fay)
- check 1 holds(Fay, Dan)

### sibling(Fay, Dan)

Yes.

### sibling(Dan, Dan)

No.

### md:count("\[\]", ?W)

- md:count("\[\]", 0)

### sibling(Dan, Fay)

Yes.

### sibling(Fay, Fay)

No.

### check 1 fails(?X, ?Y)

No answers.

### check 1 holds(Dan, Fay)

Yes.

### check 1 holds(Fay, Dan)

Yes.

### check 2 holds(?Z)

- check 2 holds(Ann)
- check 2 holds(Bob)

### hasParent(Ann, ?A1)

- hasParent(Ann, some parent(Ann))

### hasParent(Bob, ?A1)

- hasParent(Bob, some parent(Bob))

### check 2 fails(?B1)

No answers.

### check 2 holds(Ann)

Yes.

### check 2 holds(Bob)

Yes.

### check 3 holds(?C1, ?D1)

- check 3 holds(Carl, some invoice(Carl))
- check 3 holds(Dora, some invoice(Dora))

### invoice(Carl, ?E1)

- invoice(Carl, some invoice(Carl))

### md:count(\[some invoice(Carl)\], ?F1)

- md:count(\[some invoice(Carl)\], 1)

### invoice(Dora, ?E1)

- invoice(Dora, some invoice(Dora))

### md:count(\[some invoice(Dora)\], ?F1)

- md:count(\[some invoice(Dora)\], 1)

### check 3 fails(?G1, ?H1)

No answers.

### check 3 holds(Carl, some invoice(Carl))

Yes.

### check 3 holds(Dora, some invoice(Dora))

Yes.

### check 4 holds(?I1, ?J1)

- check 4 holds(Ann, some meeting(Ann, Dora))
- check 4 holds(Dora, some meeting(Ann, Dora))

### attends(?K1, some meeting(Ann, Dora))

- attends(Ann, some meeting(Ann, Dora))
- attends(Dora, some meeting(Ann, Dora))

### md:count(\[Ann, Dora\], ?L1)

- md:count(\[Ann, Dora\], 2)

### check 4 fails(?M1, ?N1)

No answers.

### check 4 holds(Ann, some meeting(Ann, Dora))

Yes.

### check 4 holds(Dora, some meeting(Ann, Dora))

Yes.

### sibling(Ann, Bob)

No.

### hasParent(Ann, Eve)

No.
