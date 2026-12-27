# Proof in Logic Markdown

## Answers

### certain beautiful(?car)

| car |
| --- |
| beetle |

### open green(?car)

| car | open case |
| --- | --- |
| beetle | beautiful(beetle), blue(beetle), never green(beetle) |

## Steps

### question 1(beetle)

Clause 5, line 38:

| ?car |
| --- |
| beetle |

- certain beautiful(beetle)

### certain beautiful(beetle)

Clause 56:

| `A` | `Cs` |
| --- | --- |
| beautiful(beetle) | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:possible(beautiful(beetle))
- cases:connected(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

### cases:possible(beautiful(beetle))

Clause 12, line 28:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:possible(green(beetle))

Clause 2, line 22:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:connected(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 44:

| `A` | `Cs` |
| --- | --- |
| beautiful(beetle) | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:reach(\[beautiful(beetle)\], "\[\]", \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[beautiful(beetle)\], "\[\]", \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 47:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | "\[\]" | "\[\]" | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | ?A | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\] | \[beautiful(beetle), green(beetle), beautiful(beetle), blue(beetle)\] | \[\[green(beetle), blue(beetle)\]\] |

- not cases:member(beautiful(beetle), "\[\]")
- `findall_sorted(A, struct('cases:clause', struct('$md:beautiful', 'beetle'), A), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], "\[\]", "\[\]", \[beautiful(beetle), green(beetle), beautiful(beetle), blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])
- cases:reach(\[beautiful(beetle), green(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:reach(\[beautiful(beetle), green(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 46:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| beautiful(beetle) | \[green(beetle), beautiful(beetle), blue(beetle)\] | \[beautiful(beetle)\] | \[\[green(beetle), blue(beetle)\]\] |

- cases:member(beautiful(beetle), \[beautiful(beetle)\])
- cases:reach(\[green(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:reach(\[green(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 47:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[beautiful(beetle), blue(beetle)\] | \[beautiful(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | ?B | \[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(green(beetle), \[beautiful(beetle)\])
- `findall_sorted(B, struct('cases:clause', struct('$md:green', 'beetle'), B), [[struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- cases:collect(\[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], \[beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], "\[\]")
- cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), beautiful(beetle)\], "\[\]")

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), beautiful(beetle)\], "\[\]")

Clause 46:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), beautiful(beetle), blue(beetle)\] | \[green(beetle), beautiful(beetle)\] | "\[\]" |

- cases:member(green(beetle), \[green(beetle), beautiful(beetle)\])
- cases:reach(\[blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), beautiful(beetle)\], "\[\]")

### cases:reach(\[blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), beautiful(beetle)\], "\[\]")

Clause 47:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[beautiful(beetle), blue(beetle)\] | \[green(beetle), beautiful(beetle)\] | "\[\]" | ?C | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[beautiful(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(blue(beetle), \[green(beetle), beautiful(beetle)\])
- `findall_sorted(C, struct('cases:clause', struct('$md:blue', 'beetle'), C), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[green(beetle), beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle)\], "\[\]", "\[\]")
- cases:reach(\[beautiful(beetle), blue(beetle)\], \[blue(beetle), green(beetle), beautiful(beetle)\], "\[\]")

### cases:possible(blue(beetle))

Clause 2, line 22:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 22:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 22:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(beautiful(beetle), \[beautiful(beetle), never green(beetle)\])

Clause 12, line 28:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(green(beetle), \[beautiful(beetle), never green(beetle)\])

Clause 12, line 28:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 13, line 32:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(blue(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 13, line 32:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### question 2(beetle, \[beautiful(beetle), blue(beetle), never green(beetle)\])

Clause 7, line 39:

| ?car | `V1` |
| --- | --- |
| beetle | \[beautiful(beetle), blue(beetle), never green(beetle)\] |

- open green(beetle)

### open green(beetle)

Clause 58:

| `A` | `Case` | `Cs` | `Ls` | `L` |
| --- | --- | --- | --- | --- |
| green(beetle) | \[beautiful(beetle), blue(beetle), never green(beetle)\] | \[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] | \[never green(beetle), blue(beetle), beautiful(beetle)\] | ?D |

- cases:possible(green(beetle))
- cases:connected(green(beetle), \[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])
- cases:solve(\[\[never green(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], cases:open(\[never green(beetle), blue(beetle), beautiful(beetle)\]))
- `findall_sorted(D, struct('cases:member', D, [never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:beautiful', 'beetle')]), [struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:green', 'beetle'))])`

### cases:connected(green(beetle), \[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

Clause 44:

| `A` | `Cs` |
| --- | --- |
| green(beetle) | \[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

- cases:reach(\[green(beetle)\], "\[\]", \[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

### cases:reach(\[green(beetle)\], "\[\]", \[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

Clause 47:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | "\[\]" | "\[\]" | \[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] | ?E | \[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | \[green(beetle), blue(beetle), beautiful(beetle), green(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\]\] |

- not cases:member(green(beetle), "\[\]")
- `findall_sorted(E, struct('cases:clause', struct('$md:green', 'beetle'), E), [[struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- cases:collect(\[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], "\[\]", "\[\]", \[green(beetle), blue(beetle), beautiful(beetle), green(beetle)\], \[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\]\])
- cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), green(beetle)\], \[green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\])

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), green(beetle)\], \[green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\])

Clause 46:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), beautiful(beetle), green(beetle)\] | \[green(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\]\] |

- cases:member(green(beetle), \[green(beetle)\])
- cases:reach(\[blue(beetle), beautiful(beetle), green(beetle)\], \[green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\])

### cases:reach(\[blue(beetle), beautiful(beetle), green(beetle)\], \[green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\])

Clause 47:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[beautiful(beetle), green(beetle)\] | \[green(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\]\] | ?F | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[beautiful(beetle), blue(beetle), beautiful(beetle), green(beetle)\] | "\[\]" |

- not cases:member(blue(beetle), \[green(beetle)\])
- `findall_sorted(F, struct('cases:clause', struct('$md:blue', 'beetle'), F), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[green(beetle)\], \[beautiful(beetle), green(beetle)\], \[beautiful(beetle), blue(beetle), beautiful(beetle), green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], "\[\]")
- cases:reach(\[beautiful(beetle), blue(beetle), beautiful(beetle), green(beetle)\], \[blue(beetle), green(beetle)\], "\[\]")

### cases:reach(\[beautiful(beetle), blue(beetle), beautiful(beetle), green(beetle)\], \[blue(beetle), green(beetle)\], "\[\]")

Clause 47:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | \[blue(beetle), beautiful(beetle), green(beetle)\] | \[blue(beetle), green(beetle)\] | "\[\]" | ?G | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\] | \[blue(beetle), beautiful(beetle), green(beetle)\] | "\[\]" |

- not cases:member(beautiful(beetle), \[blue(beetle), green(beetle)\])
- `findall_sorted(G, struct('cases:clause', struct('$md:beautiful', 'beetle'), G), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], \[blue(beetle), green(beetle)\], \[blue(beetle), beautiful(beetle), green(beetle)\], \[blue(beetle), beautiful(beetle), green(beetle)\], "\[\]", "\[\]")
- cases:reach(\[blue(beetle), beautiful(beetle), green(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle)\], "\[\]")

## Derived facts

### question 1(?H)

| ?H |
| --- |
| beetle |

### cases:possible(?H)

| ?H |
| --- |
| green(beetle) |
| blue(beetle) |
| beautiful(beetle) |

### cases:clause(?H, ?I)

| ?H | ?I |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| beautiful(beetle) | \[beautiful(beetle), never green(beetle)\] |
| green(beetle) | \[beautiful(beetle), never green(beetle)\] |
| beautiful(beetle) | \[beautiful(beetle), never blue(beetle)\] |
| blue(beetle) | \[beautiful(beetle), never blue(beetle)\] |

### beautiful(?H)

No answers.

### question 2(?H, ?I)

| ?H | ?I |
| --- | --- |
| beetle | \[beautiful(beetle), blue(beetle), never green(beetle)\] |

## Calls

### question 1(?A)

| ?A |
| --- |
| beetle |

### certain beautiful(?B)

| ?B |
| --- |
| beetle |

### cases:possible(beautiful(?C))

| ?C |
| --- |
| beetle |

### cases:connected(beautiful(beetle), ?D)

| ?D |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:reach(\[beautiful(beetle)\], "\[\]", ?E)

| ?E |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(beautiful(beetle), "\[\]")

No.

### cases:clause(beautiful(beetle), ?F)

| ?F |
| --- |
| \[beautiful(beetle), never green(beetle)\] |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], "\[\]", "\[\]", ?G, ?H, ?I)

| ?G | ?H | ?I |
| --- | --- | --- |
| \[beautiful(beetle), green(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))], ...J]` | ?J |

### cases:known(\[beautiful(beetle), never blue(beetle)\], "\[\]")

No.

### cases:member(?K, \[beautiful(beetle), never blue(beetle)\])

| ?K |
| --- |
| beautiful(beetle) |
| never blue(beetle) |

### cases:member(?L, \[never blue(beetle)\])

| ?L |
| --- |
| never blue(beetle) |

### cases:member(?M, "\[\]")

No answers.

### cases:atom(beautiful(beetle), ?N)

| ?N |
| --- |
| beautiful(beetle) |

### cases:atom(never blue(beetle), ?N)

| ?N |
| --- |
| blue(beetle) |

### cases:member(blue(beetle), "\[\]")

No.

### cases:atoms(\[beautiful(beetle), never blue(beetle)\], "\[\]", ?O)

| ?O |
| --- |
| \[beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle)\], "\[\]", ?P)

| ?P |
| --- |
| \[blue(beetle)\] |

### cases:atoms("\[\]", "\[\]", ?Q)

| ?Q |
| --- |
| "\[\]" |

### cases:collect(\[\[beautiful(beetle), never green(beetle)\]\], "\[\]", \[beautiful(beetle), blue(beetle)\], ?R, ?S, ?T)

| ?R | ?S | ?T |
| --- | --- | --- |
| \[beautiful(beetle), green(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))], ...U]` | ?U |

### cases:known(\[beautiful(beetle), never green(beetle)\], "\[\]")

No.

### cases:member(?V, \[beautiful(beetle), never green(beetle)\])

| ?V |
| --- |
| beautiful(beetle) |
| never green(beetle) |

### cases:member(?W, \[never green(beetle)\])

| ?W |
| --- |
| never green(beetle) |

### cases:atom(never green(beetle), ?X)

| ?X |
| --- |
| green(beetle) |

### cases:member(green(beetle), "\[\]")

No.

### cases:atoms(\[beautiful(beetle), never green(beetle)\], \[beautiful(beetle), blue(beetle)\], ?Y)

| ?Y |
| --- |
| \[beautiful(beetle), green(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[beautiful(beetle), blue(beetle)\], ?Z)

| ?Z |
| --- |
| \[green(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[beautiful(beetle), blue(beetle)\], ?A1)

| ?A1 |
| --- |
| \[beautiful(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[beautiful(beetle), green(beetle), beautiful(beetle), blue(beetle)\], ?B1, ?C1, ?D1)

| ?B1 | ?C1 | ?D1 |
| --- | --- | --- |
| \[beautiful(beetle), green(beetle), beautiful(beetle), blue(beetle)\] | ?E1 | ?E1 |

### cases:reach(\[beautiful(beetle), green(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle)\], ?F1)

| ?F1 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(beautiful(beetle), \[beautiful(beetle)\])

Yes.

### cases:reach(\[green(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle)\], ?G1)

| ?G1 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(green(beetle), \[beautiful(beetle)\])

No.

### cases:clause(green(beetle), ?H1)

| ?H1 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[beautiful(beetle), never green(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], \[beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], ?I1, ?J1, ?K1)

| ?I1 | ?J1 | ?K1 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...L1]` | ?L1 |

### cases:known(\[beautiful(beetle), never green(beetle)\], \[beautiful(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), blue(beetle)\]\], \[beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], ?M1, ?N1, ?O1)

| ?M1 | ?N1 | ?O1 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...P1]` | ?P1 |

### cases:known(\[green(beetle), blue(beetle)\], \[beautiful(beetle)\])

No.

### cases:member(?Q1, \[green(beetle), blue(beetle)\])

| ?Q1 |
| --- |
| green(beetle) |
| blue(beetle) |

### cases:member(?R1, \[blue(beetle)\])

| ?R1 |
| --- |
| blue(beetle) |

### cases:atom(green(beetle), ?S1)

| ?S1 |
| --- |
| green(beetle) |

### cases:atom(blue(beetle), ?S1)

| ?S1 |
| --- |
| blue(beetle) |

### cases:member(blue(beetle), \[beautiful(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle)\], ?T1)

| ?T1 |
| --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[beautiful(beetle), blue(beetle)\], ?U1)

| ?U1 |
| --- |
| \[blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[beautiful(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?V1, ?W1, ?X1)

| ?V1 | ?W1 | ?X1 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?Y1 | ?Y1 |

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), beautiful(beetle)\], ?Z1)

| ?Z1 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), beautiful(beetle)\])

Yes.

### cases:reach(\[blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), beautiful(beetle)\], ?A2)

| ?A2 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[green(beetle), beautiful(beetle)\])

No.

### cases:clause(blue(beetle), ?B2)

| ?B2 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[green(beetle), beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], ?C2, ?D2, ?E2)

| ?C2 | ?D2 | ?E2 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle)\] | ?F2 | ?F2 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[green(beetle), beautiful(beetle)\])

Yes.

### cases:member(beautiful(beetle), \[green(beetle), beautiful(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), blue(beetle)\]\], \[green(beetle), beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], ?G2, ?H2, ?I2)

| ?G2 | ?H2 | ?I2 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle)\] | ?J2 | ?J2 |

### cases:known(\[green(beetle), blue(beetle)\], \[green(beetle), beautiful(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], ?K2, ?L2, ?M2)

| ?K2 | ?L2 | ?M2 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle)\] | ?N2 | ?N2 |

### cases:reach(\[beautiful(beetle), blue(beetle)\], \[blue(beetle), green(beetle), beautiful(beetle)\], ?O2)

| ?O2 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[blue(beetle), green(beetle), beautiful(beetle)\])

Yes.

### cases:reach(\[blue(beetle)\], \[blue(beetle), green(beetle), beautiful(beetle)\], ?P2)

| ?P2 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[blue(beetle), green(beetle), beautiful(beetle)\])

Yes.

### cases:reach("\[\]", \[blue(beetle), green(beetle), beautiful(beetle)\], ?Q2)

| ?Q2 |
| --- |
| "\[\]" |

### cases:solve(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

Yes.

### cases:next(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?R2)

| ?R2 |
| --- |
| cases:unit(never beautiful(beetle)) |
| cases:split(never beautiful(beetle)) |

### cases:member("\[\]", \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", "\[\]")

No.

### cases:member(\[?S2\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?S2 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?T2\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?U2\], \[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?V2\], \[\[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?W2\], "\[\]")

No answers.

### cases:step(cases:unit(never beautiful(beetle)), \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

Yes.

### cases:opposite(never beautiful(beetle), ?X2)

| ?X2 |
| --- |
| beautiful(beetle) |

### cases:branch(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), none)

Yes.

### cases:assume(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?Y2)

| ?Y2 |
| --- |
| \[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[never beautiful(beetle)\])

Yes.

### cases:member(never beautiful(beetle), "\[\]")

No.

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?Z2)

| ?Z2 |
| --- |
| \[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:member(never beautiful(beetle), \[never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], beautiful(beetle), ?A3)

| ?A3 |
| --- |
| \[never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], beautiful(beetle), ?B3)

| ?B3 |
| --- |
| \[never blue(beetle)\] |

### cases:without("\[\]", beautiful(beetle), ?C3)

| ?C3 |
| --- |
| "\[\]" |

### cases:assume(\[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?D3)

| ?D3 |
| --- |
| \[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[beautiful(beetle), never green(beetle)\])

No.

### cases:member(never beautiful(beetle), \[never green(beetle)\])

No.

### cases:without(\[beautiful(beetle), never green(beetle)\], beautiful(beetle), ?E3)

| ?E3 |
| --- |
| \[never green(beetle)\] |

### cases:without(\[never green(beetle)\], beautiful(beetle), ?F3)

| ?F3 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?G3)

| ?G3 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never beautiful(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], beautiful(beetle), ?H3)

| ?H3 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], beautiful(beetle), ?I3)

| ?I3 |
| --- |
| \[blue(beetle)\] |

### cases:assume("\[\]", never beautiful(beetle), beautiful(beetle), ?J3)

| ?J3 |
| --- |
| "\[\]" |

### cases:solve(\[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?K3)

| ?K3 |
| --- |
| none |

### cases:next(\[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?L3)

| ?L3 |
| --- |
| cases:unit(never blue(beetle)) |
| cases:unit(never green(beetle)) |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?M3\], \[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?M3 |
| --- |
| never blue(beetle) |
| never green(beetle) |

### cases:member(\[?N3\], \[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?N3 |
| --- |
| never green(beetle) |

### cases:step(cases:unit(never blue(beetle)), \[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?O3)

| ?O3 |
| --- |
| none |

### cases:opposite(never blue(beetle), ?P3)

| ?P3 |
| --- |
| blue(beetle) |

### cases:branch(\[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?Q3)

| ?Q3 |
| --- |
| none |

### cases:assume(\[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?R3)

| ?R3 |
| --- |
| \[\[never green(beetle)\], \[green(beetle)\]\] |

### cases:member(never blue(beetle), \[never blue(beetle)\])

Yes.

### cases:member(never blue(beetle), "\[\]")

No.

### cases:assume(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?S3)

| ?S3 |
| --- |
| \[\[never green(beetle)\], \[green(beetle)\]\] |

### cases:member(never blue(beetle), \[never green(beetle)\])

No.

### cases:without(\[never green(beetle)\], blue(beetle), ?T3)

| ?T3 |
| --- |
| \[never green(beetle)\] |

### cases:without("\[\]", blue(beetle), ?U3)

| ?U3 |
| --- |
| "\[\]" |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?V3)

| ?V3 |
| --- |
| \[\[green(beetle)\]\] |

### cases:member(never blue(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never blue(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], blue(beetle), ?W3)

| ?W3 |
| --- |
| \[green(beetle)\] |

### cases:without(\[blue(beetle)\], blue(beetle), ?X3)

| ?X3 |
| --- |
| "\[\]" |

### cases:assume("\[\]", never blue(beetle), blue(beetle), ?Y3)

| ?Y3 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle)\]\], ?Z3)

| ?Z3 |
| --- |
| none |

### cases:next(\[\[never green(beetle)\], \[green(beetle)\]\], ?A4)

| ?A4 |
| --- |
| cases:unit(never green(beetle)) |
| cases:unit(green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[green(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle)\]\])

No.

### cases:member(\[?B4\], \[\[never green(beetle)\], \[green(beetle)\]\])

| ?B4 |
| --- |
| never green(beetle) |
| green(beetle) |

### cases:member(\[?C4\], \[\[green(beetle)\]\])

| ?C4 |
| --- |
| green(beetle) |

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[green(beetle)\]\], ?D4)

| ?D4 |
| --- |
| none |

### cases:opposite(never green(beetle), ?E4)

| ?E4 |
| --- |
| green(beetle) |

### cases:branch(\[\[never green(beetle)\], \[green(beetle)\]\], never green(beetle), green(beetle), ?F4)

| ?F4 |
| --- |
| none |

### cases:assume(\[\[never green(beetle)\], \[green(beetle)\]\], never green(beetle), green(beetle), ?G4)

| ?G4 |
| --- |
| \["\[\]"\] |

### cases:member(never green(beetle), \[never green(beetle)\])

Yes.

### cases:member(never green(beetle), "\[\]")

No.

### cases:assume(\[\[green(beetle)\]\], never green(beetle), green(beetle), ?H4)

| ?H4 |
| --- |
| \["\[\]"\] |

### cases:member(never green(beetle), \[green(beetle)\])

No.

### cases:without(\[green(beetle)\], green(beetle), ?I4)

| ?I4 |
| --- |
| "\[\]" |

### cases:without("\[\]", green(beetle), ?J4)

| ?J4 |
| --- |
| "\[\]" |

### cases:assume("\[\]", never green(beetle), green(beetle), ?K4)

| ?K4 |
| --- |
| "\[\]" |

### cases:solve(\["\[\]"\], ?L4)

| ?L4 |
| --- |
| none |

### cases:next(\["\[\]"\], ?M4)

| ?M4 |
| --- |
| empty |

### cases:member("\[\]", \["\[\]"\])

Yes.

### cases:member(\[?N4\], \["\[\]"\])

No answers.

### cases:step(empty, \["\[\]"\], ?O4)

| ?O4 |
| --- |
| none |

### cases:possible(green(?P4))

| ?P4 |
| --- |
| beetle |

### cases:possible(blue(?Q4))

| ?Q4 |
| --- |
| beetle |

### beautiful(?R4)

No answers.

### question 2(?S4, ?T4)

| ?S4 | ?T4 |
| --- | --- |
| beetle | \[beautiful(beetle), blue(beetle), never green(beetle)\] |

### `open_case(struct('$md:green', U4), V4)`

| ?U4 | ?V4 |
| --- | --- |
| beetle | \[beautiful(beetle), blue(beetle), never green(beetle)\] |

### cases:connected(green(beetle), ?W4)

| ?W4 |
| --- |
| \[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:reach(\[green(beetle)\], "\[\]", ?X4)

| ?X4 |
| --- |
| \[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:collect(\[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], "\[\]", "\[\]", ?Y4, ?Z4, ?A5)

| ?Y4 | ?Z4 | ?A5 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), green(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...B5]` | ?B5 |

### cases:atoms(\[beautiful(beetle), never green(beetle)\], "\[\]", ?C5)

| ?C5 |
| --- |
| \[beautiful(beetle), green(beetle)\] |

### cases:atoms(\[never green(beetle)\], "\[\]", ?D5)

| ?D5 |
| --- |
| \[green(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\]\], "\[\]", \[beautiful(beetle), green(beetle)\], ?E5, ?F5, ?G5)

| ?E5 | ?F5 | ?G5 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...H5]` | ?H5 |

### cases:known(\[green(beetle), blue(beetle)\], "\[\]")

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[beautiful(beetle), green(beetle)\], ?I5)

| ?I5 |
| --- |
| \[green(beetle), blue(beetle), beautiful(beetle), green(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[beautiful(beetle), green(beetle)\], ?J5)

| ?J5 |
| --- |
| \[blue(beetle), beautiful(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[beautiful(beetle), green(beetle)\], ?K5)

| ?K5 |
| --- |
| \[beautiful(beetle), green(beetle)\] |

### cases:collect("\[\]", "\[\]", \[green(beetle), blue(beetle), beautiful(beetle), green(beetle)\], ?L5, ?M5, ?N5)

| ?L5 | ?M5 | ?N5 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), green(beetle)\] | ?O5 | ?O5 |

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), green(beetle)\], \[green(beetle)\], ?P5)

| ?P5 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(green(beetle), \[green(beetle)\])

Yes.

### cases:reach(\[blue(beetle), beautiful(beetle), green(beetle)\], \[green(beetle)\], ?Q5)

| ?Q5 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(blue(beetle), \[green(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[green(beetle)\], \[beautiful(beetle), green(beetle)\], ?R5, ?S5, ?T5)

| ?R5 | ?S5 | ?T5 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), green(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], ...U5]` | ?U5 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[green(beetle)\])

No.

### cases:member(beautiful(beetle), \[green(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), green(beetle)\], ?V5)

| ?V5 |
| --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), green(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[beautiful(beetle), green(beetle)\], ?W5)

| ?W5 |
| --- |
| \[blue(beetle), beautiful(beetle), green(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\]\], \[green(beetle)\], \[beautiful(beetle), blue(beetle), beautiful(beetle), green(beetle)\], ?X5, ?Y5, ?Z5)

| ?X5 | ?Y5 | ?Z5 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), green(beetle)\] | ?A6 | ?A6 |

### cases:known(\[green(beetle), blue(beetle)\], \[green(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle)\], \[beautiful(beetle), blue(beetle), beautiful(beetle), green(beetle)\], ?B6, ?C6, ?D6)

| ?B6 | ?C6 | ?D6 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), green(beetle)\] | ?E6 | ?E6 |

### cases:reach(\[beautiful(beetle), blue(beetle), beautiful(beetle), green(beetle)\], \[blue(beetle), green(beetle)\], ?F6)

| ?F6 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[blue(beetle), green(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], \[blue(beetle), green(beetle)\], \[blue(beetle), beautiful(beetle), green(beetle)\], ?G6, ?H6, ?I6)

| ?G6 | ?H6 | ?I6 |
| --- | --- | --- |
| \[blue(beetle), beautiful(beetle), green(beetle)\] | ?J6 | ?J6 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[blue(beetle), green(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[beautiful(beetle), never green(beetle)\]\], \[blue(beetle), green(beetle)\], \[blue(beetle), beautiful(beetle), green(beetle)\], ?K6, ?L6, ?M6)

| ?K6 | ?L6 | ?M6 |
| --- | --- | --- |
| \[blue(beetle), beautiful(beetle), green(beetle)\] | ?N6 | ?N6 |

### cases:known(\[beautiful(beetle), never green(beetle)\], \[blue(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[blue(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[blue(beetle), green(beetle)\], \[blue(beetle), beautiful(beetle), green(beetle)\], ?O6, ?P6, ?Q6)

| ?O6 | ?P6 | ?Q6 |
| --- | --- | --- |
| \[blue(beetle), beautiful(beetle), green(beetle)\] | ?R6 | ?R6 |

### cases:reach(\[blue(beetle), beautiful(beetle), green(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle)\], ?S6)

| ?S6 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[beautiful(beetle), blue(beetle), green(beetle)\])

Yes.

### cases:reach(\[beautiful(beetle), green(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle)\], ?T6)

| ?T6 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[beautiful(beetle), blue(beetle), green(beetle)\])

Yes.

### cases:reach(\[green(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle)\], ?U6)

| ?U6 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[beautiful(beetle), blue(beetle), green(beetle)\])

Yes.

### cases:reach("\[\]", \[beautiful(beetle), blue(beetle), green(beetle)\], ?V6)

| ?V6 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], cases:open(?W6))

| ?W6 |
| --- |
| \[never green(beetle), blue(beetle), beautiful(beetle)\] |

### cases:next(\[\[never green(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], ?X6)

| ?X6 |
| --- |
| cases:unit(never green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member(\[?Y6\], \[\[never green(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

| ?Y6 |
| --- |
| never green(beetle) |

### cases:member(\[?Z6\], \[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?A7\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?B7\], \[\[beautiful(beetle), never blue(beetle)\]\])

No answers.

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], cases:open(?C7))

| ?C7 |
| --- |
| \[never green(beetle), blue(beetle), beautiful(beetle)\] |

### cases:branch(\[\[never green(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), cases:open(?D7))

| ?D7 |
| --- |
| \[never green(beetle), blue(beetle), beautiful(beetle)\] |

### cases:assume(\[\[never green(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?E7)

| ?E7 |
| --- |
| \[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?F7)

| ?F7 |
| --- |
| \[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never green(beetle), \[beautiful(beetle), never green(beetle)\])

Yes.

### cases:assume(\[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?G7)

| ?G7 |
| --- |
| \[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never green(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never green(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], green(beetle), ?H7)

| ?H7 |
| --- |
| \[blue(beetle)\] |

### cases:without(\[blue(beetle)\], green(beetle), ?I7)

| ?I7 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?J7)

| ?J7 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never green(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:member(never green(beetle), \[never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], green(beetle), ?K7)

| ?K7 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], green(beetle), ?L7)

| ?L7 |
| --- |
| \[never blue(beetle)\] |

### cases:solve(\[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], ?M7)

| ?M7 |
| --- |
| cases:open(\[blue(beetle), beautiful(beetle)\]) |

### cases:next(\[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], ?N7)

| ?N7 |
| --- |
| cases:unit(blue(beetle)) |
| cases:split(blue(beetle)) |

### cases:member("\[\]", \[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member(\[?O7\], \[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

| ?O7 |
| --- |
| blue(beetle) |

### cases:step(cases:unit(blue(beetle)), \[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], ?P7)

| ?P7 |
| --- |
| cases:open(\[blue(beetle), beautiful(beetle)\]) |

### cases:opposite(blue(beetle), ?Q7)

| ?Q7 |
| --- |
| never blue(beetle) |

### cases:branch(\[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?R7)

| ?R7 |
| --- |
| cases:open(\[blue(beetle), beautiful(beetle)\]) |

### cases:assume(\[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?S7)

| ?S7 |
| --- |
| \[\[beautiful(beetle)\]\] |

### cases:member(blue(beetle), \[blue(beetle)\])

Yes.

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?T7)

| ?T7 |
| --- |
| \[\[beautiful(beetle)\]\] |

### cases:member(blue(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:member(blue(beetle), \[never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], never blue(beetle), ?U7)

| ?U7 |
| --- |
| \[beautiful(beetle)\] |

### cases:without(\[never blue(beetle)\], never blue(beetle), ?V7)

| ?V7 |
| --- |
| "\[\]" |

### cases:without("\[\]", never blue(beetle), ?W7)

| ?W7 |
| --- |
| "\[\]" |

### cases:assume("\[\]", blue(beetle), never blue(beetle), ?X7)

| ?X7 |
| --- |
| "\[\]" |

### cases:solve(\[\[beautiful(beetle)\]\], ?Y7)

| ?Y7 |
| --- |
| cases:open(\[beautiful(beetle)\]) |

### cases:next(\[\[beautiful(beetle)\]\], ?Z7)

| ?Z7 |
| --- |
| cases:unit(beautiful(beetle)) |
| cases:split(beautiful(beetle)) |

### cases:member("\[\]", \[\[beautiful(beetle)\]\])

No.

### cases:member(\[?A8\], \[\[beautiful(beetle)\]\])

| ?A8 |
| --- |
| beautiful(beetle) |

### cases:step(cases:unit(beautiful(beetle)), \[\[beautiful(beetle)\]\], ?B8)

| ?B8 |
| --- |
| cases:open(\[beautiful(beetle)\]) |

### cases:opposite(beautiful(beetle), ?C8)

| ?C8 |
| --- |
| never beautiful(beetle) |

### cases:branch(\[\[beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?D8)

| ?D8 |
| --- |
| cases:open(\[beautiful(beetle)\]) |

### cases:assume(\[\[beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?E8)

| ?E8 |
| --- |
| "\[\]" |

### cases:assume("\[\]", beautiful(beetle), never beautiful(beetle), ?F8)

| ?F8 |
| --- |
| "\[\]" |

### cases:solve("\[\]", ?G8)

| ?G8 |
| --- |
| cases:open("\[\]") |

### cases:member(?H8, \[never green(beetle), blue(beetle), beautiful(beetle)\])

| ?H8 |
| --- |
| never green(beetle) |
| blue(beetle) |
| beautiful(beetle) |

### cases:member(?I8, \[blue(beetle), beautiful(beetle)\])

| ?I8 |
| --- |
| blue(beetle) |
| beautiful(beetle) |

### cases:member(?J8, \[beautiful(beetle)\])

| ?J8 |
| --- |
| beautiful(beetle) |

### certain beautiful(beetle)

Yes.

### cases:possible(beautiful(beetle))

Yes.

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:solve(\[\[never green(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], none)

No.

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], none)

No.

### cases:branch(\[\[never green(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), none)

No.

### certain blue(beetle)

No.

### cases:possible(blue(beetle))

Yes.

### cases:connected(blue(beetle), ?K8)

| ?K8 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\] |

### cases:reach(\[blue(beetle)\], "\[\]", ?L8)

| ?L8 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\] |

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], "\[\]", "\[\]", ?M8, ?N8, ?O8)

| ?M8 | ?N8 | ?O8 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...P8]` | ?P8 |

### cases:collect(\[\[green(beetle), blue(beetle)\]\], "\[\]", \[beautiful(beetle), blue(beetle)\], ?Q8, ?R8, ?S8)

| ?Q8 | ?R8 | ?S8 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...T8]` | ?T8 |

### cases:collect("\[\]", "\[\]", \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?U8, ?V8, ?W8)

| ?U8 | ?V8 | ?W8 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?X8 | ?X8 |

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[blue(beetle)\], ?Y8)

| ?Y8 |
| --- |
| \[\[beautiful(beetle), never green(beetle)\]\] |

### cases:member(green(beetle), \[blue(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], \[blue(beetle)\], \[blue(beetle), beautiful(beetle), blue(beetle)\], ?Z8, ?A9, ?B9)

| ?Z8 | ?A9 | ?B9 |
| --- | --- | --- |
| \[beautiful(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))], ...C9]` | ?C9 |

### cases:known(\[beautiful(beetle), never green(beetle)\], \[blue(beetle)\])

No.

### cases:member(beautiful(beetle), \[blue(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never green(beetle)\], \[blue(beetle), beautiful(beetle), blue(beetle)\], ?D9)

| ?D9 |
| --- |
| \[beautiful(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[blue(beetle), beautiful(beetle), blue(beetle)\], ?E9)

| ?E9 |
| --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[blue(beetle), beautiful(beetle), blue(beetle)\], ?F9)

| ?F9 |
| --- |
| \[blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\]\], \[blue(beetle)\], \[beautiful(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?G9, ?H9, ?I9)

| ?G9 | ?H9 | ?I9 |
| --- | --- | --- |
| \[beautiful(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?J9 | ?J9 |

### cases:known(\[green(beetle), blue(beetle)\], \[blue(beetle)\])

Yes.

### cases:collect("\[\]", \[blue(beetle)\], \[beautiful(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?K9, ?L9, ?M9)

| ?K9 | ?L9 | ?M9 |
| --- | --- | --- |
| \[beautiful(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?N9 | ?N9 |

### cases:reach(\[beautiful(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\], ?O9)

| ?O9 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], \[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?P9, ?Q9, ?R9)

| ?P9 | ?Q9 | ?R9 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?S9 | ?S9 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\])

Yes.

### cases:member(blue(beetle), \[green(beetle), blue(beetle)\])

Yes.

### cases:collect(\[\[beautiful(beetle), never green(beetle)\]\], \[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?T9, ?U9, ?V9)

| ?T9 | ?U9 | ?V9 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?W9 | ?W9 |

### cases:known(\[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\])

Yes.

### cases:member(green(beetle), \[green(beetle), blue(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?X9, ?Y9, ?Z9)

| ?X9 | ?Y9 | ?Z9 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?A10 | ?A10 |

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), green(beetle), blue(beetle)\], ?B10)

| ?B10 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[beautiful(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:reach(\[blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), green(beetle), blue(beetle)\], ?C10)

| ?C10 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[beautiful(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:reach(\[beautiful(beetle), blue(beetle)\], \[beautiful(beetle), green(beetle), blue(beetle)\], ?D10)

| ?D10 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[beautiful(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:reach(\[blue(beetle)\], \[beautiful(beetle), green(beetle), blue(beetle)\], ?E10)

| ?E10 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[beautiful(beetle), green(beetle), blue(beetle)\], ?F10)

| ?F10 |
| --- |
| "\[\]" |

### cases:solve(\[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], none)

No.

### cases:next(\[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], ?G10)

| ?G10 |
| --- |
| cases:unit(never blue(beetle)) |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never green(beetle)\]\])

No.

### cases:member(\[?H10\], \[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\])

| ?H10 |
| --- |
| never blue(beetle) |

### cases:member(\[?I10\], \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\])

No answers.

### cases:member(\[?J10\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\])

No answers.

### cases:member(\[?K10\], \[\[beautiful(beetle), never green(beetle)\]\])

No answers.

### cases:step(cases:unit(never blue(beetle)), \[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], none)

No.

### cases:branch(\[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], never blue(beetle), blue(beetle), none)

No.

### cases:assume(\[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], never blue(beetle), blue(beetle), ?L10)

| ?L10 |
| --- |
| \[\[green(beetle)\], \[beautiful(beetle), never green(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], never blue(beetle), blue(beetle), ?M10)

| ?M10 |
| --- |
| \[\[green(beetle)\], \[beautiful(beetle), never green(beetle)\]\] |

### cases:member(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

Yes.

### cases:assume(\[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], never blue(beetle), blue(beetle), ?N10)

| ?N10 |
| --- |
| \[\[green(beetle)\], \[beautiful(beetle), never green(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never green(beetle)\]\], never blue(beetle), blue(beetle), ?O10)

| ?O10 |
| --- |
| \[\[beautiful(beetle), never green(beetle)\]\] |

### cases:member(never blue(beetle), \[beautiful(beetle), never green(beetle)\])

No.

### cases:without(\[beautiful(beetle), never green(beetle)\], blue(beetle), ?P10)

| ?P10 |
| --- |
| \[beautiful(beetle), never green(beetle)\] |

### cases:solve(\[\[green(beetle)\], \[beautiful(beetle), never green(beetle)\]\], ?Q10)

| ?Q10 |
| --- |
| cases:open(\[green(beetle), beautiful(beetle)\]) |

### cases:next(\[\[green(beetle)\], \[beautiful(beetle), never green(beetle)\]\], ?R10)

| ?R10 |
| --- |
| cases:unit(green(beetle)) |
| cases:split(green(beetle)) |

### cases:member("\[\]", \[\[green(beetle)\], \[beautiful(beetle), never green(beetle)\]\])

No.

### cases:member(\[?S10\], \[\[green(beetle)\], \[beautiful(beetle), never green(beetle)\]\])

| ?S10 |
| --- |
| green(beetle) |

### cases:step(cases:unit(green(beetle)), \[\[green(beetle)\], \[beautiful(beetle), never green(beetle)\]\], ?T10)

| ?T10 |
| --- |
| cases:open(\[green(beetle), beautiful(beetle)\]) |

### cases:opposite(green(beetle), ?U10)

| ?U10 |
| --- |
| never green(beetle) |

### cases:branch(\[\[green(beetle)\], \[beautiful(beetle), never green(beetle)\]\], green(beetle), never green(beetle), ?V10)

| ?V10 |
| --- |
| cases:open(\[green(beetle), beautiful(beetle)\]) |

### cases:assume(\[\[green(beetle)\], \[beautiful(beetle), never green(beetle)\]\], green(beetle), never green(beetle), ?W10)

| ?W10 |
| --- |
| \[\[beautiful(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never green(beetle)\]\], green(beetle), never green(beetle), ?X10)

| ?X10 |
| --- |
| \[\[beautiful(beetle)\]\] |

### cases:member(green(beetle), \[beautiful(beetle), never green(beetle)\])

No.

### cases:member(green(beetle), \[never green(beetle)\])

No.

### cases:without(\[beautiful(beetle), never green(beetle)\], never green(beetle), ?Y10)

| ?Y10 |
| --- |
| \[beautiful(beetle)\] |

### cases:without(\[never green(beetle)\], never green(beetle), ?Z10)

| ?Z10 |
| --- |
| "\[\]" |

### cases:without("\[\]", never green(beetle), ?A11)

| ?A11 |
| --- |
| "\[\]" |

### cases:assume("\[\]", green(beetle), never green(beetle), ?B11)

| ?B11 |
| --- |
| "\[\]" |
