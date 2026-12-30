# Proof in Logic Markdown

## Answers

### ancestor(Alice, ?descendant)

- ancestor(Alice, Ben)
- ancestor(Alice, Cleo)
- ancestor(Alice, Dana)
- ancestor(Alice, Finn)
- ancestor(Alice, Eli)

### ancestor(Ben, Finn)

No.

## Check results

### ancestor(?person, ?descendant)

- [x] ancestor(Alice, Ben)
- [x] ancestor(Alice, Cleo)
- [x] ancestor(Ben, Dana)
- [x] ancestor(Dana, Eli)
- [x] ancestor(Cleo, Finn)
- [x] ancestor(Alice, Dana)
- [x] ancestor(Alice, Finn)
- [x] ancestor(Ben, Eli)
- [x] ancestor(Alice, Eli)

## Steps

### question 1(Ben)

Clause 8, line 33:

?descendant = Ben

- ancestor(Alice, Ben)

### ancestor(Alice, Ben)

Clause 6, line 22:

?person = Alice, ?child = Ben

- parent(Alice, Ben)

### question 1(Cleo)

Clause 8, line 33:

?descendant = Cleo

- ancestor(Alice, Cleo)

### ancestor(Alice, Cleo)

Clause 6, line 22:

?person = Alice, ?child = Cleo

- parent(Alice, Cleo)

### question 1(Dana)

Clause 8, line 33:

?descendant = Dana

- ancestor(Alice, Dana)

### ancestor(Alice, Dana)

Clause 7, line 26:

?person = Alice, ?middle = Ben, ?child = Dana

- ancestor(Alice, Ben)
- parent(Ben, Dana)

### question 1(Finn)

Clause 8, line 33:

?descendant = Finn

- ancestor(Alice, Finn)

### ancestor(Alice, Finn)

Clause 7, line 26:

?person = Alice, ?middle = Cleo, ?child = Finn

- ancestor(Alice, Cleo)
- parent(Cleo, Finn)

### question 1(Eli)

Clause 8, line 33:

?descendant = Eli

- ancestor(Alice, Eli)

### ancestor(Alice, Eli)

Clause 7, line 26:

?person = Alice, ?middle = Dana, ?child = Eli

- ancestor(Alice, Dana)
- parent(Dana, Eli)

### ancestor(Ben, Dana)

Clause 6, line 22:

?person = Ben, ?child = Dana

- parent(Ben, Dana)

### ancestor(Dana, Eli)

Clause 6, line 22:

?person = Dana, ?child = Eli

- parent(Dana, Eli)

### ancestor(Cleo, Finn)

Clause 6, line 22:

?person = Cleo, ?child = Finn

- parent(Cleo, Finn)

### ancestor(Ben, Eli)

Clause 7, line 26:

?person = Ben, ?middle = Dana, ?child = Eli

- ancestor(Ben, Dana)
- parent(Dana, Eli)

### check 1 holds(Alice, Ben)

Clause 12, line 41:

?person = Alice, ?descendant = Ben, ?child = Ben, ?parent = Alice

- ancestor(Alice, Ben)
- parent(Alice, Ben)
- parent(Alice, Ben)
- not ancestor(Ben, Alice)

### check 1 holds(Alice, Cleo)

Clause 12, line 41:

?person = Alice, ?descendant = Cleo, ?child = Ben, ?parent = Alice

- ancestor(Alice, Cleo)
- parent(Alice, Ben)
- parent(Alice, Cleo)
- not ancestor(Cleo, Alice)

### check 1 holds(Ben, Dana)

Clause 12, line 41:

?person = Ben, ?descendant = Dana, ?child = Dana, ?parent = Ben

- ancestor(Ben, Dana)
- parent(Ben, Dana)
- parent(Ben, Dana)
- not ancestor(Dana, Ben)

### check 1 holds(Dana, Eli)

Clause 12, line 41:

?person = Dana, ?descendant = Eli, ?child = Eli, ?parent = Dana

- ancestor(Dana, Eli)
- parent(Dana, Eli)
- parent(Dana, Eli)
- not ancestor(Eli, Dana)

### check 1 holds(Cleo, Finn)

Clause 12, line 41:

?person = Cleo, ?descendant = Finn, ?child = Finn, ?parent = Cleo

- ancestor(Cleo, Finn)
- parent(Cleo, Finn)
- parent(Cleo, Finn)
- not ancestor(Finn, Cleo)

### check 1 holds(Alice, Dana)

Clause 12, line 41:

?person = Alice, ?descendant = Dana, ?child = Ben, ?parent = Ben

- ancestor(Alice, Dana)
- parent(Alice, Ben)
- parent(Ben, Dana)
- not ancestor(Dana, Alice)

### check 1 holds(Alice, Finn)

Clause 12, line 41:

?person = Alice, ?descendant = Finn, ?child = Ben, ?parent = Cleo

- ancestor(Alice, Finn)
- parent(Alice, Ben)
- parent(Cleo, Finn)
- not ancestor(Finn, Alice)

### check 1 holds(Ben, Eli)

Clause 12, line 41:

?person = Ben, ?descendant = Eli, ?child = Dana, ?parent = Dana

- ancestor(Ben, Eli)
- parent(Ben, Dana)
- parent(Dana, Eli)
- not ancestor(Eli, Ben)

### check 1 holds(Alice, Eli)

Clause 12, line 41:

?person = Alice, ?descendant = Eli, ?child = Ben, ?parent = Dana

- ancestor(Alice, Eli)
- parent(Alice, Ben)
- parent(Dana, Eli)
- not ancestor(Eli, Alice)

## Derived facts

### question 1(?A)

- question 1(Ben)
- question 1(Cleo)
- question 1(Dana)
- question 1(Finn)
- question 1(Eli)

### ancestor(?A, ?B)

- ancestor(Alice, Ben)
- ancestor(Alice, Cleo)
- ancestor(Ben, Dana)
- ancestor(Dana, Eli)
- ancestor(Cleo, Finn)
- ancestor(Alice, Dana)
- ancestor(Alice, Finn)
- ancestor(Ben, Eli)
- ancestor(Alice, Eli)

### "$answer:1"

No.

### check 1 holds(?A, ?B)

- check 1 holds(Alice, Ben)
- check 1 holds(Alice, Cleo)
- check 1 holds(Ben, Dana)
- check 1 holds(Dana, Eli)
- check 1 holds(Cleo, Finn)
- check 1 holds(Alice, Dana)
- check 1 holds(Alice, Finn)
- check 1 holds(Ben, Eli)
- check 1 holds(Alice, Eli)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A)

- question 1(Ben)
- question 1(Cleo)
- question 1(Dana)
- question 1(Finn)
- question 1(Eli)

### ancestor(Alice, ?B)

- ancestor(Alice, Ben)
- ancestor(Alice, Cleo)
- ancestor(Alice, Dana)
- ancestor(Alice, Finn)
- ancestor(Alice, Eli)

### ancestor(?C, ?D)

- ancestor(Alice, Ben)
- ancestor(Alice, Cleo)
- ancestor(Ben, Dana)
- ancestor(Dana, Eli)
- ancestor(Cleo, Finn)
- ancestor(Alice, Dana)
- ancestor(Alice, Finn)
- ancestor(Ben, Eli)
- ancestor(Alice, Eli)

### "$answer:1"

No.

### ancestor(Ben, Finn)

No.

### check 1 holds(?E, ?F)

- check 1 holds(Alice, Ben)
- check 1 holds(Alice, Cleo)
- check 1 holds(Ben, Dana)
- check 1 holds(Dana, Eli)
- check 1 holds(Cleo, Finn)
- check 1 holds(Alice, Dana)
- check 1 holds(Alice, Finn)
- check 1 holds(Ben, Eli)
- check 1 holds(Alice, Eli)

### ancestor(Ben, Alice)

No.

### ancestor(Cleo, Alice)

No.

### ancestor(Dana, Ben)

No.

### ancestor(Eli, Dana)

No.

### ancestor(Finn, Cleo)

No.

### ancestor(Dana, Alice)

No.

### ancestor(Finn, Alice)

No.

### ancestor(Eli, Ben)

No.

### ancestor(Eli, Alice)

No.

### check 1 fails(?G, ?H)

No answers.

### check 1 holds(Alice, Ben)

Yes.

### check 1 holds(Alice, Cleo)

Yes.

### check 1 holds(Ben, Dana)

Yes.

### check 1 holds(Dana, Eli)

Yes.

### check 1 holds(Cleo, Finn)

Yes.

### check 1 holds(Alice, Dana)

Yes.

### check 1 holds(Alice, Finn)

Yes.

### check 1 holds(Ben, Eli)

Yes.

### check 1 holds(Alice, Eli)

Yes.

### ancestor(Alice, Eli)

Yes.

### ancestor(Cleo, Finn)

Yes.
