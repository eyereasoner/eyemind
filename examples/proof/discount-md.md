# Proof in Logic Markdown

## Answers

### discount(?person)

| person |
| --- |
| Alice |
| Carol |

## Steps

### question 1(Alice)

Clause 7, line 33:

| ?person |
| --- |
| Alice |

- discount(Alice)

### discount(Alice)

Clause 5, line 21:

| ?person | ?age |
| --- | --- |
| Alice | 16 |

- passenger(Alice, 16, true)
- ?age must be a number or a date
- 16 \< 18

### question 1(Carol)

Clause 7, line 33:

| ?person |
| --- |
| Carol |

- discount(Carol)

### discount(Carol)

Clause 6, line 26:

| ?person | ?age |
| --- | --- |
| Carol | 72 |

- passenger(Carol, 72, true)
- ?age must be a number or a date
- 72 \>= 65

## Derived facts

### question 1(?A)

| ?A |
| --- |
| Alice |
| Carol |

### discount(?A)

| ?A |
| --- |
| Alice |
| Carol |

## Calls

### question 1(?A)

| ?A |
| --- |
| Alice |
| Carol |

### discount(?B)

| ?B |
| --- |
| Alice |
| Carol |

### discount(Alice)

Yes.

### discount(Carol)

Yes.

### discount(Bob)

No.

### discount(David)

No.
