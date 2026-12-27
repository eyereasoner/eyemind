# Proof in Logic Markdown

## Answers

### ancestor(Alice, ?descendant)

| descendant |
| --- |
| Ben |
| Cleo |
| Dana |
| Finn |
| Eli |

### ancestor(Ben, Finn)

No.

## Steps

### question 1(Ben)

Clause 8, line 35:

| ?descendant |
| --- |
| Ben |

- ancestor(Alice, Ben)

### ancestor(Alice, Ben)

Clause 6, line 24:

| ?person | ?child |
| --- | --- |
| Alice | Ben |

- parent(Alice, Ben)

### question 1(Cleo)

Clause 8, line 35:

| ?descendant |
| --- |
| Cleo |

- ancestor(Alice, Cleo)

### ancestor(Alice, Cleo)

Clause 6, line 24:

| ?person | ?child |
| --- | --- |
| Alice | Cleo |

- parent(Alice, Cleo)

### question 1(Dana)

Clause 8, line 35:

| ?descendant |
| --- |
| Dana |

- ancestor(Alice, Dana)

### ancestor(Alice, Dana)

Clause 7, line 28:

| ?person | ?middle | ?child |
| --- | --- | --- |
| Alice | Ben | Dana |

- ancestor(Alice, Ben)
- parent(Ben, Dana)

### question 1(Finn)

Clause 8, line 35:

| ?descendant |
| --- |
| Finn |

- ancestor(Alice, Finn)

### ancestor(Alice, Finn)

Clause 7, line 28:

| ?person | ?middle | ?child |
| --- | --- | --- |
| Alice | Cleo | Finn |

- ancestor(Alice, Cleo)
- parent(Cleo, Finn)

### question 1(Eli)

Clause 8, line 35:

| ?descendant |
| --- |
| Eli |

- ancestor(Alice, Eli)

### ancestor(Alice, Eli)

Clause 7, line 28:

| ?person | ?middle | ?child |
| --- | --- | --- |
| Alice | Dana | Eli |

- ancestor(Alice, Dana)
- parent(Dana, Eli)

### ancestor(Ben, Dana)

Clause 6, line 24:

| ?person | ?child |
| --- | --- |
| Ben | Dana |

- parent(Ben, Dana)

### ancestor(Dana, Eli)

Clause 6, line 24:

| ?person | ?child |
| --- | --- |
| Dana | Eli |

- parent(Dana, Eli)

### ancestor(Cleo, Finn)

Clause 6, line 24:

| ?person | ?child |
| --- | --- |
| Cleo | Finn |

- parent(Cleo, Finn)

### ancestor(Ben, Eli)

Clause 7, line 28:

| ?person | ?middle | ?child |
| --- | --- | --- |
| Ben | Dana | Eli |

- ancestor(Ben, Dana)
- parent(Dana, Eli)

## Derived facts

### question 1(?A)

| ?A |
| --- |
| Ben |
| Cleo |
| Dana |
| Finn |
| Eli |

### ancestor(?A, ?B)

| ?A | ?B |
| --- | --- |
| Alice | Ben |
| Alice | Cleo |
| Ben | Dana |
| Dana | Eli |
| Cleo | Finn |
| Alice | Dana |
| Alice | Finn |
| Ben | Eli |
| Alice | Eli |

### "$answer:1"

No.

## Calls

### question 1(?A)

| ?A |
| --- |
| Ben |
| Cleo |
| Dana |
| Finn |
| Eli |

### ancestor(Alice, ?B)

| ?B |
| --- |
| Ben |
| Cleo |
| Dana |
| Finn |
| Eli |

### ancestor(?C, ?D)

| ?C | ?D |
| --- | --- |
| Alice | Ben |
| Alice | Cleo |
| Ben | Dana |
| Dana | Eli |
| Cleo | Finn |
| Alice | Dana |
| Alice | Finn |
| Ben | Eli |
| Alice | Eli |

### "$answer:1"

No.

### ancestor(Ben, Finn)

No.

### ancestor(Alice, Eli)

Yes.

### ancestor(Cleo, Finn)

Yes.
