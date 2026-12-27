# Proof in Logic Markdown

## Answers

### hasParent(?child, ?parent)

| child | parent |
| --- | --- |
| Ann | some parent(Ann) |
| Bob | some parent(Bob) |
| Dan | Eve |
| Fay | Eve |

### sibling(?one, ?other)

| one | other |
| --- | --- |
| Dan | Fay |
| Fay | Dan |

### invoice(?customer, ?invoice)

| customer | invoice |
| --- | --- |
| Carl | some invoice(Carl) |
| Dora | some invoice(Dora) |

### attends(?person, ?meeting)

| person | meeting |
| --- | --- |
| Ann | some meeting(Ann, Dora) |
| Dora | some meeting(Ann, Dora) |

## Steps

### question 1(Ann, some parent(Ann))

Clause 16, line 83:

| ?child | ?parent |
| --- | --- |
| Ann | some parent(Ann) |

- hasParent(Ann, some parent(Ann))

### hasParent(Ann, some parent(Ann))

Clause 9, line 44:

| ?child | ?parent |
| --- | --- |
| Ann | some parent(Ann) |

- person(Ann)

### question 1(Bob, some parent(Bob))

Clause 16, line 83:

| ?child | ?parent |
| --- | --- |
| Bob | some parent(Bob) |

- hasParent(Bob, some parent(Bob))

### hasParent(Bob, some parent(Bob))

Clause 9, line 44:

| ?child | ?parent |
| --- | --- |
| Bob | some parent(Bob) |

- person(Bob)

### question 1(Dan, Eve)

Clause 16, line 83:

| ?child | ?parent |
| --- | --- |
| Dan | Eve |

- hasParent(Dan, Eve)

### hasParent(Dan, Eve)

Clause 10, line 49:

| ?child | ?parent |
| --- | --- |
| Dan | Eve |

- knownParent(Dan, Eve)

### question 1(Fay, Eve)

Clause 16, line 83:

| ?child | ?parent |
| --- | --- |
| Fay | Eve |

- hasParent(Fay, Eve)

### hasParent(Fay, Eve)

Clause 10, line 49:

| ?child | ?parent |
| --- | --- |
| Fay | Eve |

- knownParent(Fay, Eve)

### question 2(Dan, Fay)

Clause 18, line 84:

| ?one | ?other |
| --- | --- |
| Dan | Fay |

- sibling(Dan, Fay)

### sibling(Dan, Fay)

Clause 11, line 53:

| ?one | ?parent | ?other |
| --- | --- | --- |
| Dan | Eve | Fay |

- hasParent(Dan, Eve)
- hasParent(Fay, Eve)
- Dan \!= Fay

### question 2(Fay, Dan)

Clause 18, line 84:

| ?one | ?other |
| --- | --- |
| Fay | Dan |

- sibling(Fay, Dan)

### sibling(Fay, Dan)

Clause 11, line 53:

| ?one | ?parent | ?other |
| --- | --- | --- |
| Fay | Eve | Dan |

- hasParent(Fay, Eve)
- hasParent(Dan, Eve)
- Fay \!= Dan

### question 3(Carl, some invoice(Carl))

Clause 20, line 85:

| ?customer | ?invoice |
| --- | --- |
| Carl | some invoice(Carl) |

- invoice(Carl, some invoice(Carl))

### invoice(Carl, some invoice(Carl))

Clause 12, line 61:

| ?customer | ?product | ?invoice |
| --- | --- | --- |
| Carl | lamp | some invoice(Carl) |

- ordered(Carl, lamp)

### question 3(Dora, some invoice(Dora))

Clause 20, line 85:

| ?customer | ?invoice |
| --- | --- |
| Dora | some invoice(Dora) |

- invoice(Dora, some invoice(Dora))

### invoice(Dora, some invoice(Dora))

Clause 12, line 61:

| ?customer | ?product | ?invoice |
| --- | --- | --- |
| Dora | chair | some invoice(Dora) |

- ordered(Dora, chair)

### question 4(Ann, some meeting(Ann, Dora))

Clause 22, line 86:

| ?person | ?meeting |
| --- | --- |
| Ann | some meeting(Ann, Dora) |

- attends(Ann, some meeting(Ann, Dora))

### attends(Ann, some meeting(Ann, Dora))

Clause 14, line 73:

| ?person | ?other | ?meeting |
| --- | --- | --- |
| Ann | Dora | some meeting(Ann, Dora) |

- meeting(Ann, Dora, some meeting(Ann, Dora))

### meeting(Ann, Dora, some meeting(Ann, Dora))

Clause 13, line 68:

| ?one | ?other | ?meeting |
| --- | --- | --- |
| Ann | Dora | some meeting(Ann, Dora) |

- colleague(Ann, Dora)

### question 4(Dora, some meeting(Ann, Dora))

Clause 22, line 86:

| ?person | ?meeting |
| --- | --- |
| Dora | some meeting(Ann, Dora) |

- attends(Dora, some meeting(Ann, Dora))

### attends(Dora, some meeting(Ann, Dora))

Clause 15, line 77:

| ?other | ?person | ?meeting |
| --- | --- | --- |
| Ann | Dora | some meeting(Ann, Dora) |

- meeting(Ann, Dora, some meeting(Ann, Dora))

## Derived facts

### question 1(?A, ?B)

| ?A | ?B |
| --- | --- |
| Ann | some parent(Ann) |
| Bob | some parent(Bob) |
| Dan | Eve |
| Fay | Eve |

### hasParent(?A, ?B)

| ?A | ?B |
| --- | --- |
| Ann | some parent(Ann) |
| Bob | some parent(Bob) |
| Dan | Eve |
| Fay | Eve |

### question 2(?A, ?B)

| ?A | ?B |
| --- | --- |
| Dan | Fay |
| Fay | Dan |

### sibling(?A, ?B)

| ?A | ?B |
| --- | --- |
| Dan | Fay |
| Fay | Dan |

### question 3(?A, ?B)

| ?A | ?B |
| --- | --- |
| Carl | some invoice(Carl) |
| Dora | some invoice(Dora) |

### invoice(?A, ?B)

| ?A | ?B |
| --- | --- |
| Carl | some invoice(Carl) |
| Dora | some invoice(Dora) |

### question 4(?A, ?B)

| ?A | ?B |
| --- | --- |
| Ann | some meeting(Ann, Dora) |
| Dora | some meeting(Ann, Dora) |

### attends(?A, ?B)

| ?A | ?B |
| --- | --- |
| Ann | some meeting(Ann, Dora) |
| Dora | some meeting(Ann, Dora) |

### meeting(?A, ?B, ?C)

| ?A | ?B | ?C |
| --- | --- | --- |
| Ann | Dora | some meeting(Ann, Dora) |

## Calls

### question 1(?A, ?B)

| ?A | ?B |
| --- | --- |
| Ann | some parent(Ann) |
| Bob | some parent(Bob) |
| Dan | Eve |
| Fay | Eve |

### hasParent(?C, ?D)

| ?C | ?D |
| --- | --- |
| Ann | some parent(Ann) |
| Bob | some parent(Bob) |
| Dan | Eve |
| Fay | Eve |

### question 2(?E, ?F)

| ?E | ?F |
| --- | --- |
| Dan | Fay |
| Fay | Dan |

### sibling(?G, ?H)

| ?G | ?H |
| --- | --- |
| Dan | Fay |
| Fay | Dan |

### hasParent(?I, some parent(Ann))

| ?I |
| --- |
| Ann |

### hasParent(?I, some parent(Bob))

| ?I |
| --- |
| Bob |

### hasParent(?I, Eve)

| ?I |
| --- |
| Dan |
| Fay |

### question 3(?J, ?K)

| ?J | ?K |
| --- | --- |
| Carl | some invoice(Carl) |
| Dora | some invoice(Dora) |

### invoice(?L, ?M)

| ?L | ?M |
| --- | --- |
| Carl | some invoice(Carl) |
| Dora | some invoice(Dora) |

### question 4(?N, ?O)

| ?N | ?O |
| --- | --- |
| Ann | some meeting(Ann, Dora) |
| Dora | some meeting(Ann, Dora) |

### attends(?P, ?Q)

| ?P | ?Q |
| --- | --- |
| Ann | some meeting(Ann, Dora) |
| Dora | some meeting(Ann, Dora) |

### meeting(?R, ?S, ?T)

| ?R | ?S | ?T |
| --- | --- | --- |
| Ann | Dora | some meeting(Ann, Dora) |

### sibling(Dan, Fay)

Yes.

### sibling(Ann, Bob)

No.

### hasParent(Ann, Eve)

No.
