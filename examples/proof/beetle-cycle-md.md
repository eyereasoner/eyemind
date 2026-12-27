# Proof in Logic Markdown

## Answers

### certain visible(?car)

| car |
| --- |
| beetle |

### certain heavy(?car)

No answers.

### open bright(?car)

| car | open case |
| --- | --- |
| beetle | blue(beetle), visible(beetle), never bright(beetle), never green(beetle) |

## Steps

### question 1(beetle)

Clause 9, line 55:

| ?car |
| --- |
| beetle |

- certain visible(beetle)

### certain visible(beetle)

Clause 68:

| `A` | `Cs` |
| --- | --- |
| visible(beetle) | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:possible(visible(beetle))
- cases:connected(visible(beetle), \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], none)

### cases:possible(visible(beetle))

Clause 22, line 35:

| ?car |
| --- |
| beetle |

- cases:possible(bright(beetle))

### cases:possible(bright(beetle))

Clause 20, line 27:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:possible(green(beetle))

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:connected(visible(beetle), \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 56:

| `A` | `Cs` |
| --- | --- |
| visible(beetle) | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:reach(\[visible(beetle)\], "\[\]", \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[visible(beetle)\], "\[\]", \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| visible(beetle) | "\[\]" | "\[\]" | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\] | ?A | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\] | \[visible(beetle), bright(beetle), visible(beetle), blue(beetle)\] | \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\] |

- not cases:member(visible(beetle), "\[\]")
- `findall_sorted(A, struct('cases:clause', struct('$md:visible', 'beetle'), A), [[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- cases:collect(\[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\], "\[\]", "\[\]", \[visible(beetle), bright(beetle), visible(beetle), blue(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:reach(\[visible(beetle), bright(beetle), visible(beetle), blue(beetle)\], \[visible(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[visible(beetle), bright(beetle), visible(beetle), blue(beetle)\], \[visible(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| visible(beetle) | \[bright(beetle), visible(beetle), blue(beetle)\] | \[visible(beetle)\] | \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:member(visible(beetle), \[visible(beetle)\])
- cases:reach(\[bright(beetle), visible(beetle), blue(beetle)\], \[visible(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[bright(beetle), visible(beetle), blue(beetle)\], \[visible(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| bright(beetle) | \[visible(beetle), blue(beetle)\] | \[visible(beetle)\] | \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\] | ?B | \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\]\] | \[green(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | \[\[green(beetle), blue(beetle)\]\] |

- not cases:member(bright(beetle), \[visible(beetle)\])
- `findall_sorted(B, struct('cases:clause', struct('$md:bright', 'beetle'), B), [[struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- cases:collect(\[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\]\], \[visible(beetle)\], \[visible(beetle), blue(beetle)\], \[green(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])
- cases:reach(\[green(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], \[bright(beetle), visible(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:reach(\[green(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], \[bright(beetle), visible(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | \[bright(beetle), visible(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | ?C | \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] | \[green(beetle), blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(green(beetle), \[bright(beetle), visible(beetle)\])
- `findall_sorted(C, struct('cases:clause', struct('$md:green', 'beetle'), C), [[struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- cases:collect(\[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], \[bright(beetle), visible(beetle)\], \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], \[green(beetle), blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], "\[\]")
- cases:reach(\[green(beetle), blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], \[green(beetle), bright(beetle), visible(beetle)\], "\[\]")

### cases:reach(\[green(beetle), blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], \[green(beetle), bright(beetle), visible(beetle)\], "\[\]")

Clause 58:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | \[green(beetle), bright(beetle), visible(beetle)\] | "\[\]" |

- cases:member(green(beetle), \[green(beetle), bright(beetle), visible(beetle)\])
- cases:reach(\[blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], \[green(beetle), bright(beetle), visible(beetle)\], "\[\]")

### cases:reach(\[blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], \[green(beetle), bright(beetle), visible(beetle)\], "\[\]")

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | \[green(beetle), bright(beetle), visible(beetle)\] | "\[\]" | ?D | \[\[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\] | \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(blue(beetle), \[green(beetle), bright(beetle), visible(beetle)\])
- `findall_sorted(D, struct('cases:clause', struct('$md:blue', 'beetle'), D), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[green(beetle), bright(beetle), visible(beetle)\], \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], "\[\]", "\[\]")
- cases:reach(\[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], \[blue(beetle), green(beetle), bright(beetle), visible(beetle)\], "\[\]")

### cases:possible(blue(beetle))

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(bright(beetle), \[bright(beetle), never green(beetle)\])

Clause 20, line 27:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(green(beetle), \[bright(beetle), never green(beetle)\])

Clause 20, line 27:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(green(beetle), \[green(beetle), never bright(beetle)\])

Clause 21, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(bright(beetle))

### cases:clause(bright(beetle), \[green(beetle), never bright(beetle)\])

Clause 21, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(bright(beetle))

### cases:clause(visible(beetle), \[visible(beetle), never bright(beetle)\])

Clause 22, line 35:

| ?car |
| --- |
| beetle |

- cases:possible(bright(beetle))

### cases:clause(bright(beetle), \[visible(beetle), never bright(beetle)\])

Clause 22, line 35:

| ?car |
| --- |
| beetle |

- cases:possible(bright(beetle))

### cases:clause(visible(beetle), \[visible(beetle), never blue(beetle)\])

Clause 23, line 39:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(blue(beetle), \[visible(beetle), never blue(beetle)\])

Clause 23, line 39:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### question 3(beetle, \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

Clause 13, line 57:

| ?car | `V1` |
| --- | --- |
| beetle | \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] |

- open bright(beetle)

### open bright(beetle)

Clause 70:

| `A` | `Case` | `Cs` | `Ls` | `L` |
| --- | --- | --- | --- | --- |
| bright(beetle) | \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] | \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[never bright(beetle), never green(beetle), blue(beetle), visible(beetle)\] | ?E |

- cases:possible(bright(beetle))
- cases:connected(bright(beetle), \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(\[never bright(beetle), never green(beetle), blue(beetle), visible(beetle)\]))
- `findall_sorted(E, struct('cases:member', E, [never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:visible', 'beetle')]), [struct('$md:blue', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))])`

### cases:connected(bright(beetle), \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 56:

| `A` | `Cs` |
| --- | --- |
| bright(beetle) | \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:reach(\[bright(beetle)\], "\[\]", \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[bright(beetle)\], "\[\]", \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| bright(beetle) | "\[\]" | "\[\]" | \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | ?F | \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\]\] | \[visible(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | \[\[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

- not cases:member(bright(beetle), "\[\]")
- `findall_sorted(F, struct('cases:clause', struct('$md:bright', 'beetle'), F), [[struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- cases:collect(\[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\]\], "\[\]", "\[\]", \[visible(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:reach(\[visible(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[bright(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[visible(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[bright(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| visible(beetle) | \[bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | \[bright(beetle)\] | \[\[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | ?G | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\] | \[visible(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | \[\[green(beetle), blue(beetle)\]\] |

- not cases:member(visible(beetle), \[bright(beetle)\])
- `findall_sorted(G, struct('cases:clause', struct('$md:visible', 'beetle'), G), [[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- cases:collect(\[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\], \[bright(beetle)\], \[bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[visible(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])
- cases:reach(\[visible(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[visible(beetle), bright(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:reach(\[visible(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[visible(beetle), bright(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| visible(beetle) | \[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | \[visible(beetle), bright(beetle)\] | \[\[green(beetle), blue(beetle)\]\] |

- cases:member(visible(beetle), \[visible(beetle), bright(beetle)\])
- cases:reach(\[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[visible(beetle), bright(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:reach(\[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[visible(beetle), bright(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | \[visible(beetle), bright(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | ?H | \[\[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\] | \[green(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | "\[\]" |

- not cases:member(blue(beetle), \[visible(beetle), bright(beetle)\])
- `findall_sorted(H, struct('cases:clause', struct('$md:blue', 'beetle'), H), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[visible(beetle), bright(beetle)\], \[bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[green(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], "\[\]")
- cases:reach(\[green(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[blue(beetle), visible(beetle), bright(beetle)\], "\[\]")

### cases:reach(\[green(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[blue(beetle), visible(beetle), bright(beetle)\], "\[\]")

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | \[blue(beetle), visible(beetle), bright(beetle)\] | "\[\]" | ?I | \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] | \[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | "\[\]" |

- not cases:member(green(beetle), \[blue(beetle), visible(beetle), bright(beetle)\])
- `findall_sorted(I, struct('cases:clause', struct('$md:green', 'beetle'), I), [[struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- cases:collect(\[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], \[blue(beetle), visible(beetle), bright(beetle)\], \[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], "\[\]", "\[\]")
- cases:reach(\[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[green(beetle), blue(beetle), visible(beetle), bright(beetle)\], "\[\]")

## Derived facts

### question 1(?J)

| ?J |
| --- |
| beetle |

### cases:possible(?J)

| ?J |
| --- |
| green(beetle) |
| blue(beetle) |
| bright(beetle) |
| visible(beetle) |

### cases:clause(?J, ?K)

| ?J | ?K |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| bright(beetle) | \[bright(beetle), never green(beetle)\] |
| green(beetle) | \[bright(beetle), never green(beetle)\] |
| green(beetle) | \[green(beetle), never bright(beetle)\] |
| bright(beetle) | \[green(beetle), never bright(beetle)\] |
| visible(beetle) | \[visible(beetle), never bright(beetle)\] |
| bright(beetle) | \[visible(beetle), never bright(beetle)\] |
| visible(beetle) | \[visible(beetle), never blue(beetle)\] |
| blue(beetle) | \[visible(beetle), never blue(beetle)\] |

### bright(?J)

No answers.

### green(?J)

No answers.

### visible(?J)

No answers.

### question 2(?J)

No answers.

### heavy(?J)

No answers.

### large(?J)

No answers.

### question 3(?J, ?K)

| ?J | ?K |
| --- | --- |
| beetle | \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] |

## Calls

### question 1(?A)

| ?A |
| --- |
| beetle |

### certain visible(?B)

| ?B |
| --- |
| beetle |

### cases:possible(visible(?C))

| ?C |
| --- |
| beetle |

### cases:connected(visible(beetle), ?D)

| ?D |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:reach(\[visible(beetle)\], "\[\]", ?E)

| ?E |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(visible(beetle), "\[\]")

No.

### cases:clause(visible(beetle), ?F)

| ?F |
| --- |
| \[visible(beetle), never bright(beetle)\] |
| \[visible(beetle), never blue(beetle)\] |

### cases:collect(\[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\], "\[\]", "\[\]", ?G, ?H, ?I)

| ?G | ?H | ?I |
| --- | --- | --- |
| \[visible(beetle), bright(beetle), visible(beetle), blue(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))], ...J]` | ?J |

### cases:known(\[visible(beetle), never blue(beetle)\], "\[\]")

No.

### cases:member(?K, \[visible(beetle), never blue(beetle)\])

| ?K |
| --- |
| visible(beetle) |
| never blue(beetle) |

### cases:member(?L, \[never blue(beetle)\])

| ?L |
| --- |
| never blue(beetle) |

### cases:member(?M, "\[\]")

No answers.

### cases:atom(visible(beetle), ?N)

| ?N |
| --- |
| visible(beetle) |

### cases:atom(never blue(beetle), ?N)

| ?N |
| --- |
| blue(beetle) |

### cases:member(blue(beetle), "\[\]")

No.

### cases:atoms(\[visible(beetle), never blue(beetle)\], "\[\]", ?O)

| ?O |
| --- |
| \[visible(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle)\], "\[\]", ?P)

| ?P |
| --- |
| \[blue(beetle)\] |

### cases:atoms("\[\]", "\[\]", ?Q)

| ?Q |
| --- |
| "\[\]" |

### cases:collect(\[\[visible(beetle), never bright(beetle)\]\], "\[\]", \[visible(beetle), blue(beetle)\], ?R, ?S, ?T)

| ?R | ?S | ?T |
| --- | --- | --- |
| \[visible(beetle), bright(beetle), visible(beetle), blue(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))], ...U]` | ?U |

### cases:known(\[visible(beetle), never bright(beetle)\], "\[\]")

No.

### cases:member(?V, \[visible(beetle), never bright(beetle)\])

| ?V |
| --- |
| visible(beetle) |
| never bright(beetle) |

### cases:member(?W, \[never bright(beetle)\])

| ?W |
| --- |
| never bright(beetle) |

### cases:atom(never bright(beetle), ?X)

| ?X |
| --- |
| bright(beetle) |

### cases:member(bright(beetle), "\[\]")

No.

### cases:atoms(\[visible(beetle), never bright(beetle)\], \[visible(beetle), blue(beetle)\], ?Y)

| ?Y |
| --- |
| \[visible(beetle), bright(beetle), visible(beetle), blue(beetle)\] |

### cases:atoms(\[never bright(beetle)\], \[visible(beetle), blue(beetle)\], ?Z)

| ?Z |
| --- |
| \[bright(beetle), visible(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[visible(beetle), blue(beetle)\], ?A1)

| ?A1 |
| --- |
| \[visible(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[visible(beetle), bright(beetle), visible(beetle), blue(beetle)\], ?B1, ?C1, ?D1)

| ?B1 | ?C1 | ?D1 |
| --- | --- | --- |
| \[visible(beetle), bright(beetle), visible(beetle), blue(beetle)\] | ?E1 | ?E1 |

### cases:reach(\[visible(beetle), bright(beetle), visible(beetle), blue(beetle)\], \[visible(beetle)\], ?F1)

| ?F1 |
| --- |
| \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(visible(beetle), \[visible(beetle)\])

Yes.

### cases:reach(\[bright(beetle), visible(beetle), blue(beetle)\], \[visible(beetle)\], ?G1)

| ?G1 |
| --- |
| \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(bright(beetle), \[visible(beetle)\])

No.

### cases:clause(bright(beetle), ?H1)

| ?H1 |
| --- |
| \[bright(beetle), never green(beetle)\] |
| \[green(beetle), never bright(beetle)\] |
| \[visible(beetle), never bright(beetle)\] |

### cases:collect(\[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\]\], \[visible(beetle)\], \[visible(beetle), blue(beetle)\], ?I1, ?J1, ?K1)

| ?I1 | ?J1 | ?K1 |
| --- | --- | --- |
| \[green(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | `[[struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], ...L1]` | ?L1 |

### cases:known(\[bright(beetle), never green(beetle)\], \[visible(beetle)\])

No.

### cases:member(?M1, \[bright(beetle), never green(beetle)\])

| ?M1 |
| --- |
| bright(beetle) |
| never green(beetle) |

### cases:member(?N1, \[never green(beetle)\])

| ?N1 |
| --- |
| never green(beetle) |

### cases:atom(bright(beetle), ?O1)

| ?O1 |
| --- |
| bright(beetle) |

### cases:atom(never green(beetle), ?O1)

| ?O1 |
| --- |
| green(beetle) |

### cases:member(green(beetle), \[visible(beetle)\])

No.

### cases:member(green(beetle), "\[\]")

No.

### cases:atoms(\[bright(beetle), never green(beetle)\], \[visible(beetle), blue(beetle)\], ?P1)

| ?P1 |
| --- |
| \[bright(beetle), green(beetle), visible(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[visible(beetle), blue(beetle)\], ?Q1)

| ?Q1 |
| --- |
| \[green(beetle), visible(beetle), blue(beetle)\] |

### cases:collect(\[\[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\]\], \[visible(beetle)\], \[bright(beetle), green(beetle), visible(beetle), blue(beetle)\], ?R1, ?S1, ?T1)

| ?R1 | ?S1 | ?T1 |
| --- | --- | --- |
| \[green(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], ...U1]` | ?U1 |

### cases:known(\[green(beetle), never bright(beetle)\], \[visible(beetle)\])

No.

### cases:member(?V1, \[green(beetle), never bright(beetle)\])

| ?V1 |
| --- |
| green(beetle) |
| never bright(beetle) |

### cases:atom(green(beetle), ?W1)

| ?W1 |
| --- |
| green(beetle) |

### cases:atoms(\[green(beetle), never bright(beetle)\], \[bright(beetle), green(beetle), visible(beetle), blue(beetle)\], ?X1)

| ?X1 |
| --- |
| \[green(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] |

### cases:atoms(\[never bright(beetle)\], \[bright(beetle), green(beetle), visible(beetle), blue(beetle)\], ?Y1)

| ?Y1 |
| --- |
| \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[bright(beetle), green(beetle), visible(beetle), blue(beetle)\], ?Z1)

| ?Z1 |
| --- |
| \[bright(beetle), green(beetle), visible(beetle), blue(beetle)\] |

### cases:collect(\[\[visible(beetle), never bright(beetle)\]\], \[visible(beetle)\], \[green(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], ?A2, ?B2, ?C2)

| ?A2 | ?B2 | ?C2 |
| --- | --- | --- |
| \[green(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | ?D2 | ?D2 |

### cases:known(\[visible(beetle), never bright(beetle)\], \[visible(beetle)\])

Yes.

### cases:collect("\[\]", \[visible(beetle)\], \[green(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], ?E2, ?F2, ?G2)

| ?E2 | ?F2 | ?G2 |
| --- | --- | --- |
| \[green(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | ?H2 | ?H2 |

### cases:reach(\[green(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], \[bright(beetle), visible(beetle)\], ?I2)

| ?I2 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(green(beetle), \[bright(beetle), visible(beetle)\])

No.

### cases:clause(green(beetle), ?J2)

| ?J2 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[bright(beetle), never green(beetle)\] |
| \[green(beetle), never bright(beetle)\] |

### cases:collect(\[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], \[bright(beetle), visible(beetle)\], \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], ?K2, ?L2, ?M2)

| ?K2 | ?L2 | ?M2 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...N2]` | ?N2 |

### cases:known(\[bright(beetle), never green(beetle)\], \[bright(beetle), visible(beetle)\])

Yes.

### cases:member(bright(beetle), \[bright(beetle), visible(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], \[bright(beetle), visible(beetle)\], \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], ?O2, ?P2, ?Q2)

| ?O2 | ?P2 | ?Q2 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...R2]` | ?R2 |

### cases:known(\[green(beetle), blue(beetle)\], \[bright(beetle), visible(beetle)\])

No.

### cases:member(?S2, \[green(beetle), blue(beetle)\])

| ?S2 |
| --- |
| green(beetle) |
| blue(beetle) |

### cases:member(?T2, \[blue(beetle)\])

| ?T2 |
| --- |
| blue(beetle) |

### cases:atom(blue(beetle), ?U2)

| ?U2 |
| --- |
| blue(beetle) |

### cases:member(blue(beetle), \[bright(beetle), visible(beetle)\])

No.

### cases:member(blue(beetle), \[visible(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], ?V2)

| ?V2 |
| --- |
| \[green(beetle), blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], ?W2)

| ?W2 |
| --- |
| \[blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], ?X2)

| ?X2 |
| --- |
| \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] |

### cases:collect(\[\[green(beetle), never bright(beetle)\]\], \[bright(beetle), visible(beetle)\], \[green(beetle), blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], ?Y2, ?Z2, ?A3)

| ?Y2 | ?Z2 | ?A3 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | ?B3 | ?B3 |

### cases:known(\[green(beetle), never bright(beetle)\], \[bright(beetle), visible(beetle)\])

Yes.

### cases:collect("\[\]", \[bright(beetle), visible(beetle)\], \[green(beetle), blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], ?C3, ?D3, ?E3)

| ?C3 | ?D3 | ?E3 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | ?F3 | ?F3 |

### cases:reach(\[green(beetle), blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], \[green(beetle), bright(beetle), visible(beetle)\], ?G3)

| ?G3 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), bright(beetle), visible(beetle)\])

Yes.

### cases:reach(\[blue(beetle), bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], \[green(beetle), bright(beetle), visible(beetle)\], ?H3)

| ?H3 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[green(beetle), bright(beetle), visible(beetle)\])

No.

### cases:clause(blue(beetle), ?I3)

| ?I3 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[visible(beetle), never blue(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[green(beetle), bright(beetle), visible(beetle)\], \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], ?J3, ?K3, ?L3)

| ?J3 | ?K3 | ?L3 |
| --- | --- | --- |
| \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | ?M3 | ?M3 |

### cases:known(\[green(beetle), blue(beetle)\], \[green(beetle), bright(beetle), visible(beetle)\])

Yes.

### cases:collect(\[\[visible(beetle), never blue(beetle)\]\], \[green(beetle), bright(beetle), visible(beetle)\], \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], ?N3, ?O3, ?P3)

| ?N3 | ?O3 | ?P3 |
| --- | --- | --- |
| \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | ?Q3 | ?Q3 |

### cases:known(\[visible(beetle), never blue(beetle)\], \[green(beetle), bright(beetle), visible(beetle)\])

Yes.

### cases:member(visible(beetle), \[green(beetle), bright(beetle), visible(beetle)\])

Yes.

### cases:member(visible(beetle), \[bright(beetle), visible(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), bright(beetle), visible(beetle)\], \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], ?R3, ?S3, ?T3)

| ?R3 | ?S3 | ?T3 |
| --- | --- | --- |
| \[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\] | ?U3 | ?U3 |

### cases:reach(\[bright(beetle), bright(beetle), green(beetle), visible(beetle), blue(beetle)\], \[blue(beetle), green(beetle), bright(beetle), visible(beetle)\], ?V3)

| ?V3 |
| --- |
| "\[\]" |

### cases:member(bright(beetle), \[blue(beetle), green(beetle), bright(beetle), visible(beetle)\])

Yes.

### cases:member(bright(beetle), \[green(beetle), bright(beetle), visible(beetle)\])

Yes.

### cases:reach(\[bright(beetle), green(beetle), visible(beetle), blue(beetle)\], \[blue(beetle), green(beetle), bright(beetle), visible(beetle)\], ?W3)

| ?W3 |
| --- |
| "\[\]" |

### cases:reach(\[green(beetle), visible(beetle), blue(beetle)\], \[blue(beetle), green(beetle), bright(beetle), visible(beetle)\], ?X3)

| ?X3 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[blue(beetle), green(beetle), bright(beetle), visible(beetle)\])

Yes.

### cases:reach(\[visible(beetle), blue(beetle)\], \[blue(beetle), green(beetle), bright(beetle), visible(beetle)\], ?Y3)

| ?Y3 |
| --- |
| "\[\]" |

### cases:member(visible(beetle), \[blue(beetle), green(beetle), bright(beetle), visible(beetle)\])

Yes.

### cases:reach(\[blue(beetle)\], \[blue(beetle), green(beetle), bright(beetle), visible(beetle)\], ?Z3)

| ?Z3 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[blue(beetle), green(beetle), bright(beetle), visible(beetle)\])

Yes.

### cases:reach("\[\]", \[blue(beetle), green(beetle), bright(beetle), visible(beetle)\], ?A4)

| ?A4 |
| --- |
| "\[\]" |

### cases:solve(\[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], none)

Yes.

### cases:next(\[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], ?B4)

| ?B4 |
| --- |
| cases:unit(never visible(beetle)) |
| cases:split(never visible(beetle)) |

### cases:member("\[\]", \[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", "\[\]")

No.

### cases:member(\[?C4\], \[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?C4 |
| --- |
| never visible(beetle) |

### cases:member(\[?D4\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?E4\], \[\[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?F4\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?G4\], \[\[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?H4\], \[\[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?I4\], "\[\]")

No answers.

### cases:step(cases:unit(never visible(beetle)), \[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], none)

Yes.

### cases:opposite(never visible(beetle), ?J4)

| ?J4 |
| --- |
| visible(beetle) |

### cases:branch(\[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], never visible(beetle), visible(beetle), none)

Yes.

### cases:assume(\[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], never visible(beetle), visible(beetle), ?K4)

| ?K4 |
| --- |
| \[\[never blue(beetle)\], \[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never visible(beetle), \[never visible(beetle)\])

Yes.

### cases:member(never visible(beetle), "\[\]")

No.

### cases:assume(\[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], never visible(beetle), visible(beetle), ?L4)

| ?L4 |
| --- |
| \[\[never blue(beetle)\], \[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never visible(beetle), \[visible(beetle), never blue(beetle)\])

No.

### cases:member(never visible(beetle), \[never blue(beetle)\])

No.

### cases:without(\[visible(beetle), never blue(beetle)\], visible(beetle), ?M4)

| ?M4 |
| --- |
| \[never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], visible(beetle), ?N4)

| ?N4 |
| --- |
| \[never blue(beetle)\] |

### cases:without("\[\]", visible(beetle), ?O4)

| ?O4 |
| --- |
| "\[\]" |

### cases:assume(\[\[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], never visible(beetle), visible(beetle), ?P4)

| ?P4 |
| --- |
| \[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never visible(beetle), \[visible(beetle), never bright(beetle)\])

No.

### cases:member(never visible(beetle), \[never bright(beetle)\])

No.

### cases:without(\[visible(beetle), never bright(beetle)\], visible(beetle), ?Q4)

| ?Q4 |
| --- |
| \[never bright(beetle)\] |

### cases:without(\[never bright(beetle)\], visible(beetle), ?R4)

| ?R4 |
| --- |
| \[never bright(beetle)\] |

### cases:assume(\[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], never visible(beetle), visible(beetle), ?S4)

| ?S4 |
| --- |
| \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never visible(beetle), \[bright(beetle), never green(beetle)\])

No.

### cases:member(never visible(beetle), \[never green(beetle)\])

No.

### cases:without(\[bright(beetle), never green(beetle)\], visible(beetle), ?T4)

| ?T4 |
| --- |
| \[bright(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], visible(beetle), ?U4)

| ?U4 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], never visible(beetle), visible(beetle), ?V4)

| ?V4 |
| --- |
| \[\[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never visible(beetle), \[green(beetle), never bright(beetle)\])

No.

### cases:without(\[green(beetle), never bright(beetle)\], visible(beetle), ?W4)

| ?W4 |
| --- |
| \[green(beetle), never bright(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never visible(beetle), visible(beetle), ?X4)

| ?X4 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(never visible(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never visible(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], visible(beetle), ?Y4)

| ?Y4 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], visible(beetle), ?Z4)

| ?Z4 |
| --- |
| \[blue(beetle)\] |

### cases:assume("\[\]", never visible(beetle), visible(beetle), ?A5)

| ?A5 |
| --- |
| "\[\]" |

### cases:solve(\[\[never blue(beetle)\], \[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], ?B5)

| ?B5 |
| --- |
| none |

### cases:next(\[\[never blue(beetle)\], \[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], ?C5)

| ?C5 |
| --- |
| cases:unit(never blue(beetle)) |
| cases:unit(never bright(beetle)) |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle)\], \[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?D5\], \[\[never blue(beetle)\], \[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?D5 |
| --- |
| never blue(beetle) |
| never bright(beetle) |

### cases:member(\[?E5\], \[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?E5 |
| --- |
| never bright(beetle) |

### cases:step(cases:unit(never blue(beetle)), \[\[never blue(beetle)\], \[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], ?F5)

| ?F5 |
| --- |
| none |

### cases:opposite(never blue(beetle), ?G5)

| ?G5 |
| --- |
| blue(beetle) |

### cases:branch(\[\[never blue(beetle)\], \[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?H5)

| ?H5 |
| --- |
| none |

### cases:assume(\[\[never blue(beetle)\], \[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?I5)

| ?I5 |
| --- |
| \[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle)\]\] |

### cases:member(never blue(beetle), \[never blue(beetle)\])

Yes.

### cases:member(never blue(beetle), "\[\]")

No.

### cases:assume(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?J5)

| ?J5 |
| --- |
| \[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle)\]\] |

### cases:member(never blue(beetle), \[never bright(beetle)\])

No.

### cases:without(\[never bright(beetle)\], blue(beetle), ?K5)

| ?K5 |
| --- |
| \[never bright(beetle)\] |

### cases:without("\[\]", blue(beetle), ?L5)

| ?L5 |
| --- |
| "\[\]" |

### cases:assume(\[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?M5)

| ?M5 |
| --- |
| \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle)\]\] |

### cases:member(never blue(beetle), \[bright(beetle), never green(beetle)\])

No.

### cases:member(never blue(beetle), \[never green(beetle)\])

No.

### cases:without(\[bright(beetle), never green(beetle)\], blue(beetle), ?N5)

| ?N5 |
| --- |
| \[bright(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], blue(beetle), ?O5)

| ?O5 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?P5)

| ?P5 |
| --- |
| \[\[green(beetle), never bright(beetle)\], \[green(beetle)\]\] |

### cases:member(never blue(beetle), \[green(beetle), never bright(beetle)\])

No.

### cases:without(\[green(beetle), never bright(beetle)\], blue(beetle), ?Q5)

| ?Q5 |
| --- |
| \[green(beetle), never bright(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?R5)

| ?R5 |
| --- |
| \[\[green(beetle)\]\] |

### cases:member(never blue(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never blue(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], blue(beetle), ?S5)

| ?S5 |
| --- |
| \[green(beetle)\] |

### cases:without(\[blue(beetle)\], blue(beetle), ?T5)

| ?T5 |
| --- |
| "\[\]" |

### cases:assume("\[\]", never blue(beetle), blue(beetle), ?U5)

| ?U5 |
| --- |
| "\[\]" |

### cases:solve(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle)\]\], ?V5)

| ?V5 |
| --- |
| none |

### cases:next(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle)\]\], ?W5)

| ?W5 |
| --- |
| cases:unit(never bright(beetle)) |
| cases:unit(green(beetle)) |
| cases:split(never bright(beetle)) |

### cases:member("\[\]", \[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle)\]\])

No.

### cases:member("\[\]", \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), never bright(beetle)\], \[green(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle)\]\])

No.

### cases:member(\[?X5\], \[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle)\]\])

| ?X5 |
| --- |
| never bright(beetle) |
| green(beetle) |

### cases:member(\[?Y5\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle)\]\])

| ?Y5 |
| --- |
| green(beetle) |

### cases:member(\[?Z5\], \[\[green(beetle), never bright(beetle)\], \[green(beetle)\]\])

| ?Z5 |
| --- |
| green(beetle) |

### cases:member(\[?A6\], \[\[green(beetle)\]\])

| ?A6 |
| --- |
| green(beetle) |

### cases:step(cases:unit(never bright(beetle)), \[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle)\]\], ?B6)

| ?B6 |
| --- |
| none |

### cases:opposite(never bright(beetle), ?C6)

| ?C6 |
| --- |
| bright(beetle) |

### cases:branch(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle)\]\], never bright(beetle), bright(beetle), ?D6)

| ?D6 |
| --- |
| none |

### cases:assume(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle)\]\], never bright(beetle), bright(beetle), ?E6)

| ?E6 |
| --- |
| \[\[never green(beetle)\], \[green(beetle)\]\] |

### cases:member(never bright(beetle), \[never bright(beetle)\])

Yes.

### cases:member(never bright(beetle), "\[\]")

No.

### cases:assume(\[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[green(beetle)\]\], never bright(beetle), bright(beetle), ?F6)

| ?F6 |
| --- |
| \[\[never green(beetle)\], \[green(beetle)\]\] |

### cases:member(never bright(beetle), \[bright(beetle), never green(beetle)\])

No.

### cases:member(never bright(beetle), \[never green(beetle)\])

No.

### cases:without(\[bright(beetle), never green(beetle)\], bright(beetle), ?G6)

| ?G6 |
| --- |
| \[never green(beetle)\] |

### cases:without(\[never green(beetle)\], bright(beetle), ?H6)

| ?H6 |
| --- |
| \[never green(beetle)\] |

### cases:without("\[\]", bright(beetle), ?I6)

| ?I6 |
| --- |
| "\[\]" |

### cases:assume(\[\[green(beetle), never bright(beetle)\], \[green(beetle)\]\], never bright(beetle), bright(beetle), ?J6)

| ?J6 |
| --- |
| \[\[green(beetle)\]\] |

### cases:member(never bright(beetle), \[green(beetle), never bright(beetle)\])

Yes.

### cases:assume(\[\[green(beetle)\]\], never bright(beetle), bright(beetle), ?K6)

| ?K6 |
| --- |
| \[\[green(beetle)\]\] |

### cases:member(never bright(beetle), \[green(beetle)\])

No.

### cases:without(\[green(beetle)\], bright(beetle), ?L6)

| ?L6 |
| --- |
| \[green(beetle)\] |

### cases:assume("\[\]", never bright(beetle), bright(beetle), ?M6)

| ?M6 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle)\]\], ?N6)

| ?N6 |
| --- |
| none |

### cases:next(\[\[never green(beetle)\], \[green(beetle)\]\], ?O6)

| ?O6 |
| --- |
| cases:unit(never green(beetle)) |
| cases:unit(green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[green(beetle)\]\])

No.

### cases:member(\[?P6\], \[\[never green(beetle)\], \[green(beetle)\]\])

| ?P6 |
| --- |
| never green(beetle) |
| green(beetle) |

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[green(beetle)\]\], ?Q6)

| ?Q6 |
| --- |
| none |

### cases:opposite(never green(beetle), ?R6)

| ?R6 |
| --- |
| green(beetle) |

### cases:branch(\[\[never green(beetle)\], \[green(beetle)\]\], never green(beetle), green(beetle), ?S6)

| ?S6 |
| --- |
| none |

### cases:assume(\[\[never green(beetle)\], \[green(beetle)\]\], never green(beetle), green(beetle), ?T6)

| ?T6 |
| --- |
| \["\[\]"\] |

### cases:member(never green(beetle), \[never green(beetle)\])

Yes.

### cases:member(never green(beetle), "\[\]")

No.

### cases:assume(\[\[green(beetle)\]\], never green(beetle), green(beetle), ?U6)

| ?U6 |
| --- |
| \["\[\]"\] |

### cases:member(never green(beetle), \[green(beetle)\])

No.

### cases:without(\[green(beetle)\], green(beetle), ?V6)

| ?V6 |
| --- |
| "\[\]" |

### cases:without("\[\]", green(beetle), ?W6)

| ?W6 |
| --- |
| "\[\]" |

### cases:assume("\[\]", never green(beetle), green(beetle), ?X6)

| ?X6 |
| --- |
| "\[\]" |

### cases:solve(\["\[\]"\], ?Y6)

| ?Y6 |
| --- |
| none |

### cases:next(\["\[\]"\], ?Z6)

| ?Z6 |
| --- |
| empty |

### cases:member("\[\]", \["\[\]"\])

Yes.

### cases:member(\[?A7\], \["\[\]"\])

No answers.

### cases:step(empty, \["\[\]"\], ?B7)

| ?B7 |
| --- |
| none |

### cases:possible(green(?C7))

| ?C7 |
| --- |
| beetle |

### cases:possible(bright(?D7))

| ?D7 |
| --- |
| beetle |

### cases:possible(blue(?E7))

| ?E7 |
| --- |
| beetle |

### bright(?F7)

No answers.

### green(?G7)

No answers.

### visible(?H7)

No answers.

### question 2(?I7)

No answers.

### certain heavy(?J7)

No answers.

### cases:possible(heavy(?K7))

No answers.

### heavy(?L7)

No answers.

### large(?M7)

No answers.

### question 3(?N7, ?O7)

| ?N7 | ?O7 |
| --- | --- |
| beetle | \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] |

### `open_case(struct('$md:bright', P7), Q7)`

| ?P7 | ?Q7 |
| --- | --- |
| beetle | \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] |

### cases:connected(bright(beetle), ?R7)

| ?R7 |
| --- |
| \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:reach(\[bright(beetle)\], "\[\]", ?S7)

| ?S7 |
| --- |
| \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:collect(\[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\]\], "\[\]", "\[\]", ?T7, ?U7, ?V7)

| ?T7 | ?U7 | ?V7 |
| --- | --- | --- |
| \[visible(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | `[[struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))], ...W7]` | ?W7 |

### cases:known(\[bright(beetle), never green(beetle)\], "\[\]")

No.

### cases:atoms(\[bright(beetle), never green(beetle)\], "\[\]", ?X7)

| ?X7 |
| --- |
| \[bright(beetle), green(beetle)\] |

### cases:atoms(\[never green(beetle)\], "\[\]", ?Y7)

| ?Y7 |
| --- |
| \[green(beetle)\] |

### cases:collect(\[\[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\]\], "\[\]", \[bright(beetle), green(beetle)\], ?Z7, ?A8, ?B8)

| ?Z7 | ?A8 | ?B8 |
| --- | --- | --- |
| \[visible(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))], ...C8]` | ?C8 |

### cases:known(\[green(beetle), never bright(beetle)\], "\[\]")

No.

### cases:atoms(\[green(beetle), never bright(beetle)\], \[bright(beetle), green(beetle)\], ?D8)

| ?D8 |
| --- |
| \[green(beetle), bright(beetle), bright(beetle), green(beetle)\] |

### cases:atoms(\[never bright(beetle)\], \[bright(beetle), green(beetle)\], ?E8)

| ?E8 |
| --- |
| \[bright(beetle), bright(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[bright(beetle), green(beetle)\], ?F8)

| ?F8 |
| --- |
| \[bright(beetle), green(beetle)\] |

### cases:collect(\[\[visible(beetle), never bright(beetle)\]\], "\[\]", \[green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?G8, ?H8, ?I8)

| ?G8 | ?H8 | ?I8 |
| --- | --- | --- |
| \[visible(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))], ...J8]` | ?J8 |

### cases:atoms(\[visible(beetle), never bright(beetle)\], \[green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?K8)

| ?K8 |
| --- |
| \[visible(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] |

### cases:atoms(\[never bright(beetle)\], \[green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?L8)

| ?L8 |
| --- |
| \[bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?M8)

| ?M8 |
| --- |
| \[green(beetle), bright(beetle), bright(beetle), green(beetle)\] |

### cases:collect("\[\]", "\[\]", \[visible(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?N8, ?O8, ?P8)

| ?N8 | ?O8 | ?P8 |
| --- | --- | --- |
| \[visible(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | ?Q8 | ?Q8 |

### cases:reach(\[visible(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[bright(beetle)\], ?R8)

| ?R8 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(visible(beetle), \[bright(beetle)\])

No.

### cases:collect(\[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\], \[bright(beetle)\], \[bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?S8, ?T8, ?U8)

| ?S8 | ?T8 | ?U8 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], ...V8]` | ?V8 |

### cases:known(\[visible(beetle), never blue(beetle)\], \[bright(beetle)\])

No.

### cases:member(blue(beetle), \[bright(beetle)\])

No.

### cases:atoms(\[visible(beetle), never blue(beetle)\], \[bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?W8)

| ?W8 |
| --- |
| \[visible(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?X8)

| ?X8 |
| --- |
| \[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?Y8)

| ?Y8 |
| --- |
| \[bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] |

### cases:collect(\[\[visible(beetle), never bright(beetle)\]\], \[bright(beetle)\], \[visible(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?Z8, ?A9, ?B9)

| ?Z8 | ?A9 | ?B9 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | ?C9 | ?C9 |

### cases:known(\[visible(beetle), never bright(beetle)\], \[bright(beetle)\])

Yes.

### cases:member(bright(beetle), \[bright(beetle)\])

Yes.

### cases:collect("\[\]", \[bright(beetle)\], \[visible(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?D9, ?E9, ?F9)

| ?D9 | ?E9 | ?F9 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | ?G9 | ?G9 |

### cases:reach(\[visible(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[visible(beetle), bright(beetle)\], ?H9)

| ?H9 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(visible(beetle), \[visible(beetle), bright(beetle)\])

Yes.

### cases:reach(\[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[visible(beetle), bright(beetle)\], ?I9)

| ?I9 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(blue(beetle), \[visible(beetle), bright(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[visible(beetle), bright(beetle)\], \[bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?J9, ?K9, ?L9)

| ?J9 | ?K9 | ?L9 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...M9]` | ?M9 |

### cases:known(\[green(beetle), blue(beetle)\], \[visible(beetle), bright(beetle)\])

No.

### cases:member(green(beetle), \[visible(beetle), bright(beetle)\])

No.

### cases:member(green(beetle), \[bright(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?N9)

| ?N9 |
| --- |
| \[green(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?O9)

| ?O9 |
| --- |
| \[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] |

### cases:collect(\[\[visible(beetle), never blue(beetle)\]\], \[visible(beetle), bright(beetle)\], \[green(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?P9, ?Q9, ?R9)

| ?P9 | ?Q9 | ?R9 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | ?S9 | ?S9 |

### cases:known(\[visible(beetle), never blue(beetle)\], \[visible(beetle), bright(beetle)\])

Yes.

### cases:collect("\[\]", \[visible(beetle), bright(beetle)\], \[green(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?T9, ?U9, ?V9)

| ?T9 | ?U9 | ?V9 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | ?W9 | ?W9 |

### cases:reach(\[green(beetle), blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[blue(beetle), visible(beetle), bright(beetle)\], ?X9)

| ?X9 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[blue(beetle), visible(beetle), bright(beetle)\])

No.

### cases:collect(\[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], \[blue(beetle), visible(beetle), bright(beetle)\], \[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?Y9, ?Z9, ?A10)

| ?Y9 | ?Z9 | ?A10 |
| --- | --- | --- |
| \[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | ?B10 | ?B10 |

### cases:known(\[bright(beetle), never green(beetle)\], \[blue(beetle), visible(beetle), bright(beetle)\])

Yes.

### cases:member(bright(beetle), \[blue(beetle), visible(beetle), bright(beetle)\])

Yes.

### cases:member(bright(beetle), \[visible(beetle), bright(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], \[blue(beetle), visible(beetle), bright(beetle)\], \[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?C10, ?D10, ?E10)

| ?C10 | ?D10 | ?E10 |
| --- | --- | --- |
| \[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | ?F10 | ?F10 |

### cases:known(\[green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), bright(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), visible(beetle), bright(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), never bright(beetle)\]\], \[blue(beetle), visible(beetle), bright(beetle)\], \[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?G10, ?H10, ?I10)

| ?G10 | ?H10 | ?I10 |
| --- | --- | --- |
| \[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | ?J10 | ?J10 |

### cases:known(\[green(beetle), never bright(beetle)\], \[blue(beetle), visible(beetle), bright(beetle)\])

Yes.

### cases:collect("\[\]", \[blue(beetle), visible(beetle), bright(beetle)\], \[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], ?K10, ?L10, ?M10)

| ?K10 | ?L10 | ?M10 |
| --- | --- | --- |
| \[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\] | ?N10 | ?N10 |

### cases:reach(\[blue(beetle), bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[green(beetle), blue(beetle), visible(beetle), bright(beetle)\], ?O10)

| ?O10 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[green(beetle), blue(beetle), visible(beetle), bright(beetle)\])

Yes.

### cases:reach(\[bright(beetle), green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[green(beetle), blue(beetle), visible(beetle), bright(beetle)\], ?P10)

| ?P10 |
| --- |
| "\[\]" |

### cases:member(bright(beetle), \[green(beetle), blue(beetle), visible(beetle), bright(beetle)\])

Yes.

### cases:reach(\[green(beetle), bright(beetle), bright(beetle), green(beetle)\], \[green(beetle), blue(beetle), visible(beetle), bright(beetle)\], ?Q10)

| ?Q10 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), blue(beetle), visible(beetle), bright(beetle)\])

Yes.

### cases:reach(\[bright(beetle), bright(beetle), green(beetle)\], \[green(beetle), blue(beetle), visible(beetle), bright(beetle)\], ?R10)

| ?R10 |
| --- |
| "\[\]" |

### cases:reach(\[bright(beetle), green(beetle)\], \[green(beetle), blue(beetle), visible(beetle), bright(beetle)\], ?S10)

| ?S10 |
| --- |
| "\[\]" |

### cases:reach(\[green(beetle)\], \[green(beetle), blue(beetle), visible(beetle), bright(beetle)\], ?T10)

| ?T10 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[green(beetle), blue(beetle), visible(beetle), bright(beetle)\], ?U10)

| ?U10 |
| --- |
| "\[\]" |

### cases:solve(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(?V10))

| ?V10 |
| --- |
| \[never bright(beetle), never green(beetle), blue(beetle), visible(beetle)\] |

### cases:next(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?W10)

| ?W10 |
| --- |
| cases:unit(never bright(beetle)) |
| cases:split(never bright(beetle)) |

### cases:member("\[\]", \[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?X10\], \[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?X10 |
| --- |
| never bright(beetle) |

### cases:member(\[?Y10\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?Z10\], \[\[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?A11\], \[\[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?B11\], \[\[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:step(cases:unit(never bright(beetle)), \[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(?C11))

| ?C11 |
| --- |
| \[never bright(beetle), never green(beetle), blue(beetle), visible(beetle)\] |

### cases:branch(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never bright(beetle), bright(beetle), cases:open(?D11))

| ?D11 |
| --- |
| \[never bright(beetle), never green(beetle), blue(beetle), visible(beetle)\] |

### cases:assume(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never bright(beetle), bright(beetle), ?E11)

| ?E11 |
| --- |
| \[\[never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never bright(beetle), bright(beetle), ?F11)

| ?F11 |
| --- |
| \[\[never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never bright(beetle), bright(beetle), ?G11)

| ?G11 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never bright(beetle), bright(beetle), ?H11)

| ?H11 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never bright(beetle), \[visible(beetle), never bright(beetle)\])

Yes.

### cases:assume(\[\[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never bright(beetle), bright(beetle), ?I11)

| ?I11 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never bright(beetle), \[visible(beetle), never blue(beetle)\])

No.

### cases:member(never bright(beetle), \[never blue(beetle)\])

No.

### cases:without(\[visible(beetle), never blue(beetle)\], bright(beetle), ?J11)

| ?J11 |
| --- |
| \[visible(beetle), never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], bright(beetle), ?K11)

| ?K11 |
| --- |
| \[never blue(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never bright(beetle), bright(beetle), ?L11)

| ?L11 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(never bright(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never bright(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], bright(beetle), ?M11)

| ?M11 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], bright(beetle), ?N11)

| ?N11 |
| --- |
| \[blue(beetle)\] |

### cases:solve(\[\[never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?O11)

| ?O11 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), visible(beetle)\]) |

### cases:next(\[\[never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?P11)

| ?P11 |
| --- |
| cases:unit(never green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?Q11\], \[\[never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?Q11 |
| --- |
| never green(beetle) |

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?R11)

| ?R11 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), visible(beetle)\]) |

### cases:branch(\[\[never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?S11)

| ?S11 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), visible(beetle)\]) |

### cases:assume(\[\[never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?T11)

| ?T11 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[blue(beetle)\]\] |

### cases:assume(\[\[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?U11)

| ?U11 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[blue(beetle)\]\] |

### cases:member(never green(beetle), \[visible(beetle), never blue(beetle)\])

No.

### cases:member(never green(beetle), \[never blue(beetle)\])

No.

### cases:without(\[visible(beetle), never blue(beetle)\], green(beetle), ?V11)

| ?V11 |
| --- |
| \[visible(beetle), never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], green(beetle), ?W11)

| ?W11 |
| --- |
| \[never blue(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?X11)

| ?X11 |
| --- |
| \[\[blue(beetle)\]\] |

### cases:member(never green(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never green(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], green(beetle), ?Y11)

| ?Y11 |
| --- |
| \[blue(beetle)\] |

### cases:without(\[blue(beetle)\], green(beetle), ?Z11)

| ?Z11 |
| --- |
| \[blue(beetle)\] |

### cases:solve(\[\[visible(beetle), never blue(beetle)\], \[blue(beetle)\]\], ?A12)

| ?A12 |
| --- |
| cases:open(\[blue(beetle), visible(beetle)\]) |

### cases:next(\[\[visible(beetle), never blue(beetle)\], \[blue(beetle)\]\], ?B12)

| ?B12 |
| --- |
| cases:unit(blue(beetle)) |
| cases:split(visible(beetle)) |

### cases:member("\[\]", \[\[visible(beetle), never blue(beetle)\], \[blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[blue(beetle)\]\])

No.

### cases:member(\[?C12\], \[\[visible(beetle), never blue(beetle)\], \[blue(beetle)\]\])

| ?C12 |
| --- |
| blue(beetle) |

### cases:member(\[?D12\], \[\[blue(beetle)\]\])

| ?D12 |
| --- |
| blue(beetle) |

### cases:step(cases:unit(blue(beetle)), \[\[visible(beetle), never blue(beetle)\], \[blue(beetle)\]\], ?E12)

| ?E12 |
| --- |
| cases:open(\[blue(beetle), visible(beetle)\]) |

### cases:opposite(blue(beetle), ?F12)

| ?F12 |
| --- |
| never blue(beetle) |

### cases:branch(\[\[visible(beetle), never blue(beetle)\], \[blue(beetle)\]\], blue(beetle), never blue(beetle), ?G12)

| ?G12 |
| --- |
| cases:open(\[blue(beetle), visible(beetle)\]) |

### cases:assume(\[\[visible(beetle), never blue(beetle)\], \[blue(beetle)\]\], blue(beetle), never blue(beetle), ?H12)

| ?H12 |
| --- |
| \[\[visible(beetle)\]\] |

### cases:member(blue(beetle), \[visible(beetle), never blue(beetle)\])

No.

### cases:member(blue(beetle), \[never blue(beetle)\])

No.

### cases:without(\[visible(beetle), never blue(beetle)\], never blue(beetle), ?I12)

| ?I12 |
| --- |
| \[visible(beetle)\] |

### cases:without(\[never blue(beetle)\], never blue(beetle), ?J12)

| ?J12 |
| --- |
| "\[\]" |

### cases:without("\[\]", never blue(beetle), ?K12)

| ?K12 |
| --- |
| "\[\]" |

### cases:assume(\[\[blue(beetle)\]\], blue(beetle), never blue(beetle), ?L12)

| ?L12 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[blue(beetle)\])

Yes.

### cases:assume("\[\]", blue(beetle), never blue(beetle), ?M12)

| ?M12 |
| --- |
| "\[\]" |

### cases:solve(\[\[visible(beetle)\]\], ?N12)

| ?N12 |
| --- |
| cases:open(\[visible(beetle)\]) |

### cases:next(\[\[visible(beetle)\]\], ?O12)

| ?O12 |
| --- |
| cases:unit(visible(beetle)) |
| cases:split(visible(beetle)) |

### cases:member("\[\]", \[\[visible(beetle)\]\])

No.

### cases:member(\[?P12\], \[\[visible(beetle)\]\])

| ?P12 |
| --- |
| visible(beetle) |

### cases:step(cases:unit(visible(beetle)), \[\[visible(beetle)\]\], ?Q12)

| ?Q12 |
| --- |
| cases:open(\[visible(beetle)\]) |

### cases:opposite(visible(beetle), ?R12)

| ?R12 |
| --- |
| never visible(beetle) |

### cases:branch(\[\[visible(beetle)\]\], visible(beetle), never visible(beetle), ?S12)

| ?S12 |
| --- |
| cases:open(\[visible(beetle)\]) |

### cases:assume(\[\[visible(beetle)\]\], visible(beetle), never visible(beetle), ?T12)

| ?T12 |
| --- |
| "\[\]" |

### cases:assume("\[\]", visible(beetle), never visible(beetle), ?U12)

| ?U12 |
| --- |
| "\[\]" |

### cases:solve("\[\]", ?V12)

| ?V12 |
| --- |
| cases:open("\[\]") |

### cases:member(?W12, \[never bright(beetle), never green(beetle), blue(beetle), visible(beetle)\])

| ?W12 |
| --- |
| never bright(beetle) |
| never green(beetle) |
| blue(beetle) |
| visible(beetle) |

### cases:member(?X12, \[never green(beetle), blue(beetle), visible(beetle)\])

| ?X12 |
| --- |
| never green(beetle) |
| blue(beetle) |
| visible(beetle) |

### cases:member(?Y12, \[blue(beetle), visible(beetle)\])

| ?Y12 |
| --- |
| blue(beetle) |
| visible(beetle) |

### cases:member(?Z12, \[visible(beetle)\])

| ?Z12 |
| --- |
| visible(beetle) |

### certain visible(beetle)

Yes.

### cases:possible(visible(beetle))

Yes.

### certain bright(beetle)

No.

### cases:possible(bright(beetle))

Yes.

### cases:solve(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:step(cases:unit(never bright(beetle)), \[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:branch(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never bright(beetle), bright(beetle), none)

No.

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:connected(green(beetle), ?A13)

| ?A13 |
| --- |
| \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:reach(\[green(beetle)\], "\[\]", ?B13)

| ?B13 |
| --- |
| \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:collect(\[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], "\[\]", "\[\]", ?C13, ?D13, ?E13)

| ?C13 | ?D13 | ?E13 |
| --- | --- | --- |
| \[green(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] | `[[struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], ...F13]` | ?F13 |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], "\[\]", \[bright(beetle), green(beetle)\], ?G13, ?H13, ?I13)

| ?G13 | ?H13 | ?I13 |
| --- | --- | --- |
| \[green(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], ...J13]` | ?J13 |

### cases:known(\[green(beetle), blue(beetle)\], "\[\]")

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[bright(beetle), green(beetle)\], ?K13)

| ?K13 |
| --- |
| \[green(beetle), blue(beetle), bright(beetle), green(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[bright(beetle), green(beetle)\], ?L13)

| ?L13 |
| --- |
| \[blue(beetle), bright(beetle), green(beetle)\] |

### cases:collect(\[\[green(beetle), never bright(beetle)\]\], "\[\]", \[green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?M13, ?N13, ?O13)

| ?M13 | ?N13 | ?O13 |
| --- | --- | --- |
| \[green(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], ...P13]` | ?P13 |

### cases:atoms(\[green(beetle), never bright(beetle)\], \[green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?Q13)

| ?Q13 |
| --- |
| \[green(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] |

### cases:atoms(\[never bright(beetle)\], \[green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?R13)

| ?R13 |
| --- |
| \[bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?S13)

| ?S13 |
| --- |
| \[green(beetle), blue(beetle), bright(beetle), green(beetle)\] |

### cases:collect("\[\]", "\[\]", \[green(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?T13, ?U13, ?V13)

| ?T13 | ?U13 | ?V13 |
| --- | --- | --- |
| \[green(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] | ?W13 | ?W13 |

### cases:reach(\[green(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], \[green(beetle)\], ?X13)

| ?X13 |
| --- |
| \[\[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:member(green(beetle), \[green(beetle)\])

Yes.

### cases:reach(\[bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], \[green(beetle)\], ?Y13)

| ?Y13 |
| --- |
| \[\[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:member(bright(beetle), \[green(beetle)\])

No.

### cases:collect(\[\[bright(beetle), never green(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\]\], \[green(beetle)\], \[green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?Z13, ?A14, ?B14)

| ?Z13 | ?A14 | ?B14 |
| --- | --- | --- |
| \[visible(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))], ...C14]` | ?C14 |

### cases:known(\[bright(beetle), never green(beetle)\], \[green(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\]\], \[green(beetle)\], \[green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?D14, ?E14, ?F14)

| ?D14 | ?E14 | ?F14 |
| --- | --- | --- |
| \[visible(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))], ...G14]` | ?G14 |

### cases:known(\[green(beetle), never bright(beetle)\], \[green(beetle)\])

Yes.

### cases:collect(\[\[visible(beetle), never bright(beetle)\]\], \[green(beetle)\], \[green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?H14, ?I14, ?J14)

| ?H14 | ?I14 | ?J14 |
| --- | --- | --- |
| \[visible(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))], ...K14]` | ?K14 |

### cases:known(\[visible(beetle), never bright(beetle)\], \[green(beetle)\])

No.

### cases:member(visible(beetle), \[green(beetle)\])

No.

### cases:atoms(\[visible(beetle), never bright(beetle)\], \[green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?L14)

| ?L14 |
| --- |
| \[visible(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] |

### cases:collect("\[\]", \[green(beetle)\], \[visible(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?M14, ?N14, ?O14)

| ?M14 | ?N14 | ?O14 |
| --- | --- | --- |
| \[visible(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] | ?P14 | ?P14 |

### cases:reach(\[visible(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], \[bright(beetle), green(beetle)\], ?Q14)

| ?Q14 |
| --- |
| \[\[visible(beetle), never blue(beetle)\]\] |

### cases:member(visible(beetle), \[bright(beetle), green(beetle)\])

No.

### cases:collect(\[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\], \[bright(beetle), green(beetle)\], \[bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?R14, ?S14, ?T14)

| ?R14 | ?S14 | ?T14 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], ...U14]` | ?U14 |

### cases:known(\[visible(beetle), never blue(beetle)\], \[bright(beetle), green(beetle)\])

No.

### cases:member(blue(beetle), \[bright(beetle), green(beetle)\])

No.

### cases:member(blue(beetle), \[green(beetle)\])

No.

### cases:atoms(\[visible(beetle), never blue(beetle)\], \[bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?V14)

| ?V14 |
| --- |
| \[visible(beetle), blue(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?W14)

| ?W14 |
| --- |
| \[blue(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?X14)

| ?X14 |
| --- |
| \[bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] |

### cases:collect(\[\[visible(beetle), never bright(beetle)\]\], \[bright(beetle), green(beetle)\], \[visible(beetle), blue(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?Y14, ?Z14, ?A15)

| ?Y14 | ?Z14 | ?A15 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] | ?B15 | ?B15 |

### cases:known(\[visible(beetle), never bright(beetle)\], \[bright(beetle), green(beetle)\])

Yes.

### cases:member(bright(beetle), \[bright(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[bright(beetle), green(beetle)\], \[visible(beetle), blue(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?C15, ?D15, ?E15)

| ?C15 | ?D15 | ?E15 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] | ?F15 | ?F15 |

### cases:reach(\[visible(beetle), blue(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], \[visible(beetle), bright(beetle), green(beetle)\], ?G15)

| ?G15 |
| --- |
| "\[\]" |

### cases:member(visible(beetle), \[visible(beetle), bright(beetle), green(beetle)\])

Yes.

### cases:reach(\[blue(beetle), bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], \[visible(beetle), bright(beetle), green(beetle)\], ?H15)

| ?H15 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[visible(beetle), bright(beetle), green(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[visible(beetle), bright(beetle), green(beetle)\], \[bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?I15, ?J15, ?K15)

| ?I15 | ?J15 | ?K15 |
| --- | --- | --- |
| \[bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] | ?L15 | ?L15 |

### cases:known(\[green(beetle), blue(beetle)\], \[visible(beetle), bright(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[visible(beetle), bright(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[bright(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[visible(beetle), never blue(beetle)\]\], \[visible(beetle), bright(beetle), green(beetle)\], \[bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?M15, ?N15, ?O15)

| ?M15 | ?N15 | ?O15 |
| --- | --- | --- |
| \[bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] | ?P15 | ?P15 |

### cases:known(\[visible(beetle), never blue(beetle)\], \[visible(beetle), bright(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[visible(beetle), bright(beetle), green(beetle)\], \[bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], ?Q15, ?R15, ?S15)

| ?Q15 | ?R15 | ?S15 |
| --- | --- | --- |
| \[bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\] | ?T15 | ?T15 |

### cases:reach(\[bright(beetle), green(beetle), blue(beetle), bright(beetle), green(beetle)\], \[blue(beetle), visible(beetle), bright(beetle), green(beetle)\], ?U15)

| ?U15 |
| --- |
| "\[\]" |

### cases:member(bright(beetle), \[blue(beetle), visible(beetle), bright(beetle), green(beetle)\])

Yes.

### cases:member(bright(beetle), \[visible(beetle), bright(beetle), green(beetle)\])

Yes.

### cases:reach(\[green(beetle), blue(beetle), bright(beetle), green(beetle)\], \[blue(beetle), visible(beetle), bright(beetle), green(beetle)\], ?V15)

| ?V15 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[blue(beetle), visible(beetle), bright(beetle), green(beetle)\])

Yes.

### cases:reach(\[blue(beetle), bright(beetle), green(beetle)\], \[blue(beetle), visible(beetle), bright(beetle), green(beetle)\], ?W15)

| ?W15 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[blue(beetle), visible(beetle), bright(beetle), green(beetle)\])

Yes.

### cases:reach(\[bright(beetle), green(beetle)\], \[blue(beetle), visible(beetle), bright(beetle), green(beetle)\], ?X15)

| ?X15 |
| --- |
| "\[\]" |

### cases:reach(\[green(beetle)\], \[blue(beetle), visible(beetle), bright(beetle), green(beetle)\], ?Y15)

| ?Y15 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[blue(beetle), visible(beetle), bright(beetle), green(beetle)\], ?Z15)

| ?Z15 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\], none)

No.

### cases:next(\[\[never green(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\], ?A16)

| ?A16 |
| --- |
| cases:unit(never green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never blue(beetle)\]\])

No.

### cases:member(\[?B16\], \[\[never green(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\])

| ?B16 |
| --- |
| never green(beetle) |

### cases:member(\[?C16\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?D16\], \[\[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?E16\], \[\[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?F16\], \[\[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?G16\], \[\[visible(beetle), never blue(beetle)\]\])

No answers.

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\], none)

No.

### cases:branch(\[\[never green(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), none)

No.

### cases:assume(\[\[never green(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?H16)

| ?H16 |
| --- |
| \[\[blue(beetle)\], \[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:assume(\[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?I16)

| ?I16 |
| --- |
| \[\[blue(beetle)\], \[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:member(never green(beetle), \[bright(beetle), never green(beetle)\])

Yes.

### cases:assume(\[\[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?J16)

| ?J16 |
| --- |
| \[\[blue(beetle)\], \[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:assume(\[\[green(beetle), never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?K16)

| ?K16 |
| --- |
| \[\[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:member(never green(beetle), \[green(beetle), never bright(beetle)\])

No.

### cases:member(never green(beetle), \[never bright(beetle)\])

No.

### cases:without(\[green(beetle), never bright(beetle)\], green(beetle), ?L16)

| ?L16 |
| --- |
| \[never bright(beetle)\] |

### cases:without(\[never bright(beetle)\], green(beetle), ?M16)

| ?M16 |
| --- |
| \[never bright(beetle)\] |

### cases:assume(\[\[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?N16)

| ?N16 |
| --- |
| \[\[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:member(never green(beetle), \[visible(beetle), never bright(beetle)\])

No.

### cases:without(\[visible(beetle), never bright(beetle)\], green(beetle), ?O16)

| ?O16 |
| --- |
| \[visible(beetle), never bright(beetle)\] |

### cases:assume(\[\[visible(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?P16)

| ?P16 |
| --- |
| \[\[visible(beetle), never blue(beetle)\]\] |

### cases:solve(\[\[blue(beetle)\], \[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\], ?Q16)

| ?Q16 |
| --- |
| cases:open(\[blue(beetle), never bright(beetle), visible(beetle)\]) |

### cases:next(\[\[blue(beetle)\], \[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\], ?R16)

| ?R16 |
| --- |
| cases:unit(blue(beetle)) |
| cases:unit(never bright(beetle)) |
| cases:split(blue(beetle)) |

### cases:member("\[\]", \[\[blue(beetle)\], \[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No.

### cases:member(\[?S16\], \[\[blue(beetle)\], \[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\])

| ?S16 |
| --- |
| blue(beetle) |
| never bright(beetle) |

### cases:member(\[?T16\], \[\[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\])

| ?T16 |
| --- |
| never bright(beetle) |

### cases:step(cases:unit(blue(beetle)), \[\[blue(beetle)\], \[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\], ?U16)

| ?U16 |
| --- |
| cases:open(\[blue(beetle), never bright(beetle), visible(beetle)\]) |

### cases:branch(\[\[blue(beetle)\], \[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?V16)

| ?V16 |
| --- |
| cases:open(\[blue(beetle), never bright(beetle), visible(beetle)\]) |

### cases:assume(\[\[blue(beetle)\], \[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?W16)

| ?W16 |
| --- |
| \[\[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle)\]\] |

### cases:assume(\[\[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?X16)

| ?X16 |
| --- |
| \[\[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle)\]\] |

### cases:member(blue(beetle), \[never bright(beetle)\])

No.

### cases:without(\[never bright(beetle)\], never blue(beetle), ?Y16)

| ?Y16 |
| --- |
| \[never bright(beetle)\] |

### cases:assume(\[\[visible(beetle), never bright(beetle)\], \[visible(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?Z16)

| ?Z16 |
| --- |
| \[\[visible(beetle), never bright(beetle)\], \[visible(beetle)\]\] |

### cases:member(blue(beetle), \[visible(beetle), never bright(beetle)\])

No.

### cases:without(\[visible(beetle), never bright(beetle)\], never blue(beetle), ?A17)

| ?A17 |
| --- |
| \[visible(beetle), never bright(beetle)\] |

### cases:assume(\[\[visible(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?B17)

| ?B17 |
| --- |
| \[\[visible(beetle)\]\] |

### cases:solve(\[\[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle)\]\], ?C17)

| ?C17 |
| --- |
| cases:open(\[never bright(beetle), visible(beetle)\]) |

### cases:next(\[\[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle)\]\], ?D17)

| ?D17 |
| --- |
| cases:unit(never bright(beetle)) |
| cases:unit(visible(beetle)) |
| cases:split(never bright(beetle)) |

### cases:member("\[\]", \[\[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never bright(beetle)\], \[visible(beetle)\]\])

No.

### cases:member(\[?E17\], \[\[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle)\]\])

| ?E17 |
| --- |
| never bright(beetle) |
| visible(beetle) |

### cases:member(\[?F17\], \[\[visible(beetle), never bright(beetle)\], \[visible(beetle)\]\])

| ?F17 |
| --- |
| visible(beetle) |

### cases:step(cases:unit(never bright(beetle)), \[\[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle)\]\], ?G17)

| ?G17 |
| --- |
| cases:open(\[never bright(beetle), visible(beetle)\]) |

### cases:branch(\[\[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle)\]\], never bright(beetle), bright(beetle), ?H17)

| ?H17 |
| --- |
| cases:open(\[never bright(beetle), visible(beetle)\]) |

### cases:assume(\[\[never bright(beetle)\], \[visible(beetle), never bright(beetle)\], \[visible(beetle)\]\], never bright(beetle), bright(beetle), ?I17)

| ?I17 |
| --- |
| \[\[visible(beetle)\]\] |

### cases:assume(\[\[visible(beetle), never bright(beetle)\], \[visible(beetle)\]\], never bright(beetle), bright(beetle), ?J17)

| ?J17 |
| --- |
| \[\[visible(beetle)\]\] |

### cases:assume(\[\[visible(beetle)\]\], never bright(beetle), bright(beetle), ?K17)

| ?K17 |
| --- |
| \[\[visible(beetle)\]\] |

### cases:member(never bright(beetle), \[visible(beetle)\])

No.

### cases:without(\[visible(beetle)\], bright(beetle), ?L17)

| ?L17 |
| --- |
| \[visible(beetle)\] |

### certain large(beetle)

No.

### cases:possible(large(beetle))

No.

### large(beetle)

No.

### certain heavy(beetle)

No.

### cases:possible(heavy(beetle))

No.

### heavy(beetle)

No.
