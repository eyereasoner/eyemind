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

### ancestor(Alice, Eli)

Yes.

### ancestor(Cleo, Finn)

Yes.
