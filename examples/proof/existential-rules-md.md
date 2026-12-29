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

## Derived facts

### question 1(?A, ?B)

- question 1(Ann, some parent(Ann))
- question 1(Bob, some parent(Bob))
- question 1(Dan, Eve)
- question 1(Fay, Eve)

### hasParent(?A, ?B)

- hasParent(Ann, some parent(Ann))
- hasParent(Bob, some parent(Bob))
- hasParent(Dan, Eve)
- hasParent(Fay, Eve)

### question 2(?A, ?B)

- question 2(Dan, Fay)
- question 2(Fay, Dan)

### sibling(?A, ?B)

- sibling(Dan, Fay)
- sibling(Fay, Dan)

### question 3(?A, ?B)

- question 3(Carl, some invoice(Carl))
- question 3(Dora, some invoice(Dora))

### invoice(?A, ?B)

- invoice(Carl, some invoice(Carl))
- invoice(Dora, some invoice(Dora))

### question 4(?A, ?B)

- question 4(Ann, some meeting(Ann, Dora))
- question 4(Dora, some meeting(Ann, Dora))

### attends(?A, ?B)

- attends(Ann, some meeting(Ann, Dora))
- attends(Dora, some meeting(Ann, Dora))

### meeting(?A, ?B, ?C)

- meeting(Ann, Dora, some meeting(Ann, Dora))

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

### sibling(Dan, Fay)

Yes.

### sibling(Ann, Bob)

No.

### hasParent(Ann, Eve)

No.
