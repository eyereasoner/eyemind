# Proof in Logic Markdown

## Answers

### certain inspect(?car)

No answers.

### open inspect(?car)

| car | open case |
| --- | --- |
| beetle | blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle) |

## Steps

### cases:possible(green(beetle))

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(blue(beetle))

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(matte(beetle))

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(glossy(beetle))

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(inspect(beetle))

Clause 15, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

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

### cases:clause(matte(beetle), \[matte(beetle), glossy(beetle)\])

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(glossy(beetle), \[matte(beetle), glossy(beetle)\])

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(inspect(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

Clause 15, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(green(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

Clause 15, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(matte(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

Clause 15, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 16, line 36:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 16, line 36:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 16, line 36:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 17, line 41:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 17, line 41:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 17, line 41:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### question 2(beetle, \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\])

Clause 9, line 49:

| ?car | `V1` |
| --- | --- |
| beetle | \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\] |

- open inspect(beetle)

### open inspect(beetle)

Clause 66:

| `A` | `Case` | `Cs` | `Ls` | `L` |
| --- | --- | --- | --- | --- |
| inspect(beetle) | \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\] | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\] | ?A |

- cases:possible(inspect(beetle))
- cases:connected(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(\[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]))
- `findall_sorted(A, struct('cases:member', A, [never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))]), [struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:matte', 'beetle'))])`

### cases:connected(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 52:

| `A` | `Cs` |
| --- | --- |
| inspect(beetle) | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- cases:reach(\[inspect(beetle)\], "\[\]", \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[inspect(beetle)\], "\[\]", \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 55:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| inspect(beetle) | "\[\]" | "\[\]" | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | ?B | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\] | \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- not cases:member(inspect(beetle), "\[\]")
- `findall_sorted(B, struct('cases:clause', struct('$md:inspect', 'beetle'), B), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", "\[\]", \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 54:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| inspect(beetle) | \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[inspect(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- cases:member(inspect(beetle), \[inspect(beetle)\])
- cases:reach(\[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 55:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[inspect(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | ?C | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\] | \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] |

- not cases:member(green(beetle), \[inspect(beetle)\])
- `findall_sorted(C, struct('cases:clause', struct('$md:green', 'beetle'), C), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

Clause 54:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[green(beetle), inspect(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] |

- cases:member(green(beetle), \[green(beetle), inspect(beetle)\])
- cases:reach(\[blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

Clause 55:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[green(beetle), inspect(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] | ?D | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\]\] | \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] |

- not cases:member(blue(beetle), \[green(beetle), inspect(beetle)\])
- `findall_sorted(D, struct('cases:clause', struct('$md:blue', 'beetle'), D), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[green(beetle), inspect(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], \[\[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

Clause 55:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| matte(beetle) | \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[blue(beetle), green(beetle), inspect(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] | ?E | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] | \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | "\[\]" |

- not cases:member(matte(beetle), \[blue(beetle), green(beetle), inspect(beetle)\])
- `findall_sorted(E, struct('cases:clause', struct('$md:matte', 'beetle'), E), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], "\[\]")
- cases:reach(\[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], "\[\]")

### cases:reach(\[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], "\[\]")

Clause 54:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| matte(beetle) | \[glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\] | "\[\]" |

- cases:member(matte(beetle), \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])
- cases:reach(\[glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], "\[\]")

### cases:reach(\[glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], "\[\]")

Clause 55:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| glossy(beetle) | \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\] | "\[\]" | ?F | \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] | \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | "\[\]" |

- not cases:member(glossy(beetle), \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])
- `findall_sorted(F, struct('cases:clause', struct('$md:glossy', 'beetle'), F), [[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], "\[\]", "\[\]")
- cases:reach(\[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], "\[\]")

## Derived facts

### question 1(?G)

No answers.

### cases:possible(?G)

| ?G |
| --- |
| green(beetle) |
| blue(beetle) |
| matte(beetle) |
| glossy(beetle) |
| inspect(beetle) |

### cases:clause(?G, ?H)

| ?G | ?H |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| matte(beetle) | \[matte(beetle), glossy(beetle)\] |
| glossy(beetle) | \[matte(beetle), glossy(beetle)\] |
| inspect(beetle) | \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| green(beetle) | \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| matte(beetle) | \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| inspect(beetle) | \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| green(beetle) | \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| glossy(beetle) | \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| inspect(beetle) | \[inspect(beetle), never blue(beetle), never matte(beetle)\] |
| blue(beetle) | \[inspect(beetle), never blue(beetle), never matte(beetle)\] |
| matte(beetle) | \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### inspect(?G)

No answers.

### question 2(?G, ?H)

| ?G | ?H |
| --- | --- |
| beetle | \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\] |

## Calls

### question 1(?A)

No answers.

### certain inspect(?B)

No answers.

### cases:possible(inspect(?C))

| ?C |
| --- |
| beetle |

### cases:connected(inspect(beetle), ?D)

| ?D |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:reach(\[inspect(beetle)\], "\[\]", ?E)

| ?E |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), "\[\]")

No.

### cases:clause(inspect(beetle), ?F)

| ?F |
| --- |
| \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", "\[\]", ?G, ?H, ?I)

| ?G | ?H | ?I |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...J]` | ?J |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], "\[\]")

No.

### cases:member(?K, \[inspect(beetle), never blue(beetle), never matte(beetle)\])

| ?K |
| --- |
| inspect(beetle) |
| never blue(beetle) |
| never matte(beetle) |

### cases:member(?L, \[never blue(beetle), never matte(beetle)\])

| ?L |
| --- |
| never blue(beetle) |
| never matte(beetle) |

### cases:member(?M, \[never matte(beetle)\])

| ?M |
| --- |
| never matte(beetle) |

### cases:member(?N, "\[\]")

No answers.

### cases:atom(inspect(beetle), ?O)

| ?O |
| --- |
| inspect(beetle) |

### cases:atom(never blue(beetle), ?O)

| ?O |
| --- |
| blue(beetle) |

### cases:member(blue(beetle), "\[\]")

No.

### cases:atom(never matte(beetle), ?O)

| ?O |
| --- |
| matte(beetle) |

### cases:member(matte(beetle), "\[\]")

No.

### cases:atoms(\[inspect(beetle), never blue(beetle), never matte(beetle)\], "\[\]", ?P)

| ?P |
| --- |
| \[inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never blue(beetle), never matte(beetle)\], "\[\]", ?Q)

| ?Q |
| --- |
| \[blue(beetle), matte(beetle)\] |

### cases:atoms(\[never matte(beetle)\], "\[\]", ?R)

| ?R |
| --- |
| \[matte(beetle)\] |

### cases:atoms("\[\]", "\[\]", ?S)

| ?S |
| --- |
| "\[\]" |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", \[inspect(beetle), blue(beetle), matte(beetle)\], ?T, ?U, ?V)

| ?T | ?U | ?V |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...W]` | ?W |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], "\[\]")

No.

### cases:member(?X, \[inspect(beetle), never green(beetle), never glossy(beetle)\])

| ?X |
| --- |
| inspect(beetle) |
| never green(beetle) |
| never glossy(beetle) |

### cases:member(?Y, \[never green(beetle), never glossy(beetle)\])

| ?Y |
| --- |
| never green(beetle) |
| never glossy(beetle) |

### cases:member(?Z, \[never glossy(beetle)\])

| ?Z |
| --- |
| never glossy(beetle) |

### cases:atom(never green(beetle), ?A1)

| ?A1 |
| --- |
| green(beetle) |

### cases:member(green(beetle), "\[\]")

No.

### cases:atom(never glossy(beetle), ?A1)

| ?A1 |
| --- |
| glossy(beetle) |

### cases:member(glossy(beetle), "\[\]")

No.

### cases:atoms(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle)\], ?B1)

| ?B1 |
| --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never green(beetle), never glossy(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle)\], ?C1)

| ?C1 |
| --- |
| \[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle)\], ?D1)

| ?D1 |
| --- |
| \[glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), blue(beetle), matte(beetle)\], ?E1)

| ?E1 |
| --- |
| \[inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?F1, ?G1, ?H1)

| ?F1 | ?G1 | ?H1 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...I1]` | ?I1 |

### cases:known(\[inspect(beetle), never green(beetle), never matte(beetle)\], "\[\]")

No.

### cases:member(?J1, \[inspect(beetle), never green(beetle), never matte(beetle)\])

| ?J1 |
| --- |
| inspect(beetle) |
| never green(beetle) |
| never matte(beetle) |

### cases:member(?K1, \[never green(beetle), never matte(beetle)\])

| ?K1 |
| --- |
| never green(beetle) |
| never matte(beetle) |

### cases:atoms(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?L1)

| ?L1 |
| --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never green(beetle), never matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?M1)

| ?M1 |
| --- |
| \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?N1)

| ?N1 |
| --- |
| \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?O1)

| ?O1 |
| --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect("\[\]", "\[\]", \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?P1, ?Q1, ?R1)

| ?P1 | ?Q1 | ?R1 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?S1 | ?S1 |

### cases:reach(\[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[inspect(beetle)\], ?T1)

| ?T1 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[inspect(beetle)\])

Yes.

### cases:reach(\[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[inspect(beetle)\], ?U1)

| ?U1 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[inspect(beetle)\])

No.

### cases:clause(green(beetle), ?V1)

| ?V1 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?W1, ?X1, ?Y1)

| ?W1 | ?X1 | ?Y1 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...Z1]` | ?Z1 |

### cases:known(\[green(beetle), blue(beetle)\], \[inspect(beetle)\])

No.

### cases:member(?A2, \[green(beetle), blue(beetle)\])

| ?A2 |
| --- |
| green(beetle) |
| blue(beetle) |

### cases:member(?B2, \[blue(beetle)\])

| ?B2 |
| --- |
| blue(beetle) |

### cases:atom(green(beetle), ?C2)

| ?C2 |
| --- |
| green(beetle) |

### cases:atom(blue(beetle), ?C2)

| ?C2 |
| --- |
| blue(beetle) |

### cases:member(blue(beetle), \[inspect(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?D2)

| ?D2 |
| --- |
| \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?E2)

| ?E2 |
| --- |
| \[blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms("\[\]", \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?F2)

| ?F2 |
| --- |
| \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle)\], \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?G2, ?H2, ?I2)

| ?G2 | ?H2 | ?I2 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?J2 | ?J2 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle)\])

Yes.

### cases:member(glossy(beetle), \[inspect(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle)\], \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?K2, ?L2, ?M2)

| ?K2 | ?L2 | ?M2 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?N2 | ?N2 |

### cases:known(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle)\])

Yes.

### cases:member(matte(beetle), \[inspect(beetle)\])

No.

### cases:collect("\[\]", \[inspect(beetle)\], \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?O2, ?P2, ?Q2)

| ?O2 | ?P2 | ?Q2 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?R2 | ?R2 |

### cases:reach(\[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), inspect(beetle)\], ?S2)

| ?S2 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[green(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), inspect(beetle)\], ?T2)

| ?T2 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[green(beetle), inspect(beetle)\])

No.

### cases:clause(blue(beetle), ?U2)

| ?U2 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[green(beetle), inspect(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?V2, ?W2, ?X2)

| ?V2 | ?W2 | ?X2 |
| --- | --- | --- |
| \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?Y2 | ?Y2 |

### cases:known(\[green(beetle), blue(beetle)\], \[green(beetle), inspect(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[green(beetle), inspect(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?Z2, ?A3, ?B3)

| ?Z2 | ?A3 | ?B3 |
| --- | --- | --- |
| \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?C3 | ?C3 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[green(beetle), inspect(beetle)\])

Yes.

### cases:member(inspect(beetle), \[green(beetle), inspect(beetle)\])

Yes.

### cases:member(matte(beetle), \[green(beetle), inspect(beetle)\])

No.

### cases:collect("\[\]", \[green(beetle), inspect(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?D3, ?E3, ?F3)

| ?D3 | ?E3 | ?F3 |
| --- | --- | --- |
| \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?G3 | ?G3 |

### cases:reach(\[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle)\], ?H3)

| ?H3 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(matte(beetle), \[blue(beetle), green(beetle), inspect(beetle)\])

No.

### cases:clause(matte(beetle), ?I3)

| ?I3 |
| --- |
| \[matte(beetle), glossy(beetle)\] |
| \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?J3, ?K3, ?L3)

| ?J3 | ?K3 | ?L3 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...M3]` | ?M3 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?N3, ?O3, ?P3)

| ?N3 | ?O3 | ?P3 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...Q3]` | ?Q3 |

### cases:known(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle)\])

Yes.
Yes.

### cases:member(green(beetle), \[blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:collect(\[\[matte(beetle), glossy(beetle)\]\], \[blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?R3, ?S3, ?T3)

| ?R3 | ?S3 | ?T3 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...U3]` | ?U3 |

### cases:known(\[matte(beetle), glossy(beetle)\], \[blue(beetle), green(beetle), inspect(beetle)\])

No.

### cases:member(?V3, \[matte(beetle), glossy(beetle)\])

| ?V3 |
| --- |
| matte(beetle) |
| glossy(beetle) |

### cases:member(?W3, \[glossy(beetle)\])

| ?W3 |
| --- |
| glossy(beetle) |

### cases:atom(matte(beetle), ?X3)

| ?X3 |
| --- |
| matte(beetle) |

### cases:atom(glossy(beetle), ?X3)

| ?X3 |
| --- |
| glossy(beetle) |

### cases:member(glossy(beetle), \[blue(beetle), green(beetle), inspect(beetle)\])

No.

### cases:member(glossy(beetle), \[green(beetle), inspect(beetle)\])

No.

### cases:atoms(\[matte(beetle), glossy(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?Y3)

| ?Y3 |
| --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[glossy(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?Z3)

| ?Z3 |
| --- |
| \[glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect("\[\]", \[blue(beetle), green(beetle), inspect(beetle)\], \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?A4, ?B4, ?C4)

| ?A4 | ?B4 | ?C4 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?D4 | ?D4 |

### cases:reach(\[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?E4)

| ?E4 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?F4)

| ?F4 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

No.

### cases:clause(glossy(beetle), ?G4)

| ?G4 |
| --- |
| \[matte(beetle), glossy(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?H4, ?I4, ?J4)

| ?H4 | ?I4 | ?J4 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?K4 | ?K4 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:member(green(beetle), \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:collect(\[\[matte(beetle), glossy(beetle)\]\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?L4, ?M4, ?N4)

| ?L4 | ?M4 | ?N4 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?O4 | ?O4 |

### cases:known(\[matte(beetle), glossy(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:collect("\[\]", \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?P4, ?Q4, ?R4)

| ?P4 | ?Q4 | ?R4 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?S4 | ?S4 |

### cases:reach(\[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?T4)

| ?T4 |
| --- |
| "\[\]" |

### cases:member(inspect(beetle), \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?U4)

| ?U4 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?V4)

| ?V4 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[inspect(beetle), blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?W4)

| ?W4 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?X4)

| ?X4 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:member(blue(beetle), \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?Y4)

| ?Y4 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:reach("\[\]", \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?Z4)

| ?Z4 |
| --- |
| "\[\]" |

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:next(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?A5)

| ?A5 |
| --- |
| cases:unit(never inspect(beetle)) |
| cases:split(never inspect(beetle)) |

### cases:member("\[\]", \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", "\[\]")

No.

### cases:member(\[?B5\], \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?B5 |
| --- |
| never inspect(beetle) |

### cases:member(\[?C5\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?D5\], \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?E5\], \[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?F5\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?G5\], \[\[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?H5\], "\[\]")

No answers.

### cases:step(cases:unit(never inspect(beetle)), \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:opposite(never inspect(beetle), ?I5)

| ?I5 |
| --- |
| inspect(beetle) |

### cases:branch(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), none)

No.

### cases:assume(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?J5)

| ?J5 |
| --- |
| \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[never inspect(beetle)\])

Yes.

### cases:member(never inspect(beetle), "\[\]")

No.

### cases:assume(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?K5)

| ?K5 |
| --- |
| \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

No.

### cases:member(never inspect(beetle), \[never blue(beetle), never matte(beetle)\])

No.

### cases:member(never inspect(beetle), \[never matte(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never matte(beetle)\], inspect(beetle), ?L5)

| ?L5 |
| --- |
| \[never blue(beetle), never matte(beetle)\] |

### cases:without(\[never blue(beetle), never matte(beetle)\], inspect(beetle), ?M5)

| ?M5 |
| --- |
| \[never blue(beetle), never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], inspect(beetle), ?N5)

| ?N5 |
| --- |
| \[never matte(beetle)\] |

### cases:without("\[\]", inspect(beetle), ?O5)

| ?O5 |
| --- |
| "\[\]" |

### cases:assume(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?P5)

| ?P5 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

No.

### cases:member(never inspect(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:member(never inspect(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never green(beetle), never glossy(beetle)\], inspect(beetle), ?Q5)

| ?Q5 |
| --- |
| \[never green(beetle), never glossy(beetle)\] |

### cases:without(\[never green(beetle), never glossy(beetle)\], inspect(beetle), ?R5)

| ?R5 |
| --- |
| \[never green(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], inspect(beetle), ?S5)

| ?S5 |
| --- |
| \[never glossy(beetle)\] |

### cases:assume(\[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?T5)

| ?T5 |
| --- |
| \[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

No.

### cases:member(never inspect(beetle), \[never green(beetle), never matte(beetle)\])

No.

### cases:without(\[inspect(beetle), never green(beetle), never matte(beetle)\], inspect(beetle), ?U5)

| ?U5 |
| --- |
| \[never green(beetle), never matte(beetle)\] |

### cases:without(\[never green(beetle), never matte(beetle)\], inspect(beetle), ?V5)

| ?V5 |
| --- |
| \[never green(beetle), never matte(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?W5)

| ?W5 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never inspect(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], inspect(beetle), ?X5)

| ?X5 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], inspect(beetle), ?Y5)

| ?Y5 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?Z5)

| ?Z5 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(never inspect(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], inspect(beetle), ?A6)

| ?A6 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], inspect(beetle), ?B6)

| ?B6 |
| --- |
| \[glossy(beetle)\] |

### cases:assume("\[\]", never inspect(beetle), inspect(beetle), ?C6)

| ?C6 |
| --- |
| "\[\]" |

### cases:solve(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?D6)

| ?D6 |
| --- |
| cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]) |

### cases:next(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?E6)

| ?E6 |
| --- |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?F6\], \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?G6\], \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?H6\], \[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:split(never blue(beetle)), \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?I6)

| ?I6 |
| --- |
| cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]) |

### cases:opposite(never blue(beetle), ?J6)

| ?J6 |
| --- |
| blue(beetle) |

### cases:branch(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?K6)

| ?K6 |
| --- |
| none |

### cases:assume(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?L6)

| ?L6 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[never blue(beetle), never matte(beetle)\])

Yes.

### cases:member(never blue(beetle), \[never matte(beetle)\])

No.

### cases:member(never blue(beetle), "\[\]")

No.

### cases:assume(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?M6)

| ?M6 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:member(never blue(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[never green(beetle), never glossy(beetle)\], blue(beetle), ?N6)

| ?N6 |
| --- |
| \[never green(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], blue(beetle), ?O6)

| ?O6 |
| --- |
| \[never glossy(beetle)\] |

### cases:without("\[\]", blue(beetle), ?P6)

| ?P6 |
| --- |
| "\[\]" |

### cases:assume(\[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?Q6)

| ?Q6 |
| --- |
| \[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[never green(beetle), never matte(beetle)\])

No.

### cases:without(\[never green(beetle), never matte(beetle)\], blue(beetle), ?R6)

| ?R6 |
| --- |
| \[never green(beetle), never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], blue(beetle), ?S6)

| ?S6 |
| --- |
| \[never matte(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?T6)

| ?T6 |
| --- |
| \[\[green(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never blue(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], blue(beetle), ?U6)

| ?U6 |
| --- |
| \[green(beetle)\] |

### cases:without(\[blue(beetle)\], blue(beetle), ?V6)

| ?V6 |
| --- |
| "\[\]" |

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?W6)

| ?W6 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(never blue(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], blue(beetle), ?X6)

| ?X6 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], blue(beetle), ?Y6)

| ?Y6 |
| --- |
| \[glossy(beetle)\] |

### cases:assume("\[\]", never blue(beetle), blue(beetle), ?Z6)

| ?Z6 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?A7)

| ?A7 |
| --- |
| none |

### cases:next(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?B7)

| ?B7 |
| --- |
| cases:unit(green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?C7\], \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?C7 |
| --- |
| green(beetle) |

### cases:member(\[?D7\], \[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?D7 |
| --- |
| green(beetle) |

### cases:member(\[?E7\], \[\[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?E7 |
| --- |
| green(beetle) |

### cases:step(cases:unit(green(beetle)), \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?F7)

| ?F7 |
| --- |
| none |

### cases:opposite(green(beetle), ?G7)

| ?G7 |
| --- |
| never green(beetle) |

### cases:branch(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?H7)

| ?H7 |
| --- |
| none |

### cases:assume(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?I7)

| ?I7 |
| --- |
| \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:member(green(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[never green(beetle), never glossy(beetle)\], never green(beetle), ?J7)

| ?J7 |
| --- |
| \[never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], never green(beetle), ?K7)

| ?K7 |
| --- |
| \[never glossy(beetle)\] |

### cases:without("\[\]", never green(beetle), ?L7)

| ?L7 |
| --- |
| "\[\]" |

### cases:assume(\[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?M7)

| ?M7 |
| --- |
| \[\[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[never green(beetle), never matte(beetle)\])

No.

### cases:member(green(beetle), \[never matte(beetle)\])

No.

### cases:without(\[never green(beetle), never matte(beetle)\], never green(beetle), ?N7)

| ?N7 |
| --- |
| \[never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], never green(beetle), ?O7)

| ?O7 |
| --- |
| \[never matte(beetle)\] |

### cases:assume(\[\[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?P7)

| ?P7 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[green(beetle)\])

Yes.

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?Q7)

| ?Q7 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(green(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], never green(beetle), ?R7)

| ?R7 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], never green(beetle), ?S7)

| ?S7 |
| --- |
| \[glossy(beetle)\] |

### cases:assume("\[\]", green(beetle), never green(beetle), ?T7)

| ?T7 |
| --- |
| "\[\]" |

### cases:solve(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?U7)

| ?U7 |
| --- |
| none |

### cases:next(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?V7)

| ?V7 |
| --- |
| cases:unit(never glossy(beetle)) |
| cases:unit(never matte(beetle)) |
| cases:split(never glossy(beetle)) |

### cases:member("\[\]", \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?W7\], \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?W7 |
| --- |
| never glossy(beetle) |
| never matte(beetle) |

### cases:member(\[?X7\], \[\[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?X7 |
| --- |
| never matte(beetle) |

### cases:step(cases:unit(never glossy(beetle)), \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?Y7)

| ?Y7 |
| --- |
| none |

### cases:opposite(never glossy(beetle), ?Z7)

| ?Z7 |
| --- |
| glossy(beetle) |

### cases:branch(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?A8)

| ?A8 |
| --- |
| none |

### cases:assume(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?B8)

| ?B8 |
| --- |
| \[\[never matte(beetle)\], \[matte(beetle)\]\] |

### cases:member(never glossy(beetle), \[never glossy(beetle)\])

Yes.

### cases:member(never glossy(beetle), "\[\]")

No.

### cases:assume(\[\[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?C8)

| ?C8 |
| --- |
| \[\[never matte(beetle)\], \[matte(beetle)\]\] |

### cases:member(never glossy(beetle), \[never matte(beetle)\])

No.

### cases:without(\[never matte(beetle)\], glossy(beetle), ?D8)

| ?D8 |
| --- |
| \[never matte(beetle)\] |

### cases:without("\[\]", glossy(beetle), ?E8)

| ?E8 |
| --- |
| "\[\]" |

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?F8)

| ?F8 |
| --- |
| \[\[matte(beetle)\]\] |

### cases:member(never glossy(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(never glossy(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], glossy(beetle), ?G8)

| ?G8 |
| --- |
| \[matte(beetle)\] |

### cases:without(\[glossy(beetle)\], glossy(beetle), ?H8)

| ?H8 |
| --- |
| "\[\]" |

### cases:assume("\[\]", never glossy(beetle), glossy(beetle), ?I8)

| ?I8 |
| --- |
| "\[\]" |

### cases:solve(\[\[never matte(beetle)\], \[matte(beetle)\]\], ?J8)

| ?J8 |
| --- |
| none |

### cases:next(\[\[never matte(beetle)\], \[matte(beetle)\]\], ?K8)

| ?K8 |
| --- |
| cases:unit(never matte(beetle)) |
| cases:unit(matte(beetle)) |
| cases:split(never matte(beetle)) |

### cases:member("\[\]", \[\[never matte(beetle)\], \[matte(beetle)\]\])

No.

### cases:member("\[\]", \[\[matte(beetle)\]\])

No.

### cases:member(\[?L8\], \[\[never matte(beetle)\], \[matte(beetle)\]\])

| ?L8 |
| --- |
| never matte(beetle) |
| matte(beetle) |

### cases:member(\[?M8\], \[\[matte(beetle)\]\])

| ?M8 |
| --- |
| matte(beetle) |

### cases:step(cases:unit(never matte(beetle)), \[\[never matte(beetle)\], \[matte(beetle)\]\], ?N8)

| ?N8 |
| --- |
| none |

### cases:opposite(never matte(beetle), ?O8)

| ?O8 |
| --- |
| matte(beetle) |

### cases:branch(\[\[never matte(beetle)\], \[matte(beetle)\]\], never matte(beetle), matte(beetle), ?P8)

| ?P8 |
| --- |
| none |

### cases:assume(\[\[never matte(beetle)\], \[matte(beetle)\]\], never matte(beetle), matte(beetle), ?Q8)

| ?Q8 |
| --- |
| \["\[\]"\] |

### cases:member(never matte(beetle), \[never matte(beetle)\])

Yes.

### cases:member(never matte(beetle), "\[\]")

No.

### cases:assume(\[\[matte(beetle)\]\], never matte(beetle), matte(beetle), ?R8)

| ?R8 |
| --- |
| \["\[\]"\] |

### cases:member(never matte(beetle), \[matte(beetle)\])

No.

### cases:without(\[matte(beetle)\], matte(beetle), ?S8)

| ?S8 |
| --- |
| "\[\]" |

### cases:without("\[\]", matte(beetle), ?T8)

| ?T8 |
| --- |
| "\[\]" |

### cases:assume("\[\]", never matte(beetle), matte(beetle), ?U8)

| ?U8 |
| --- |
| "\[\]" |

### cases:solve(\["\[\]"\], ?V8)

| ?V8 |
| --- |
| none |

### cases:next(\["\[\]"\], ?W8)

| ?W8 |
| --- |
| empty |

### cases:member("\[\]", \["\[\]"\])

Yes.

### cases:member(\[?X8\], \["\[\]"\])

No answers.

### cases:step(empty, \["\[\]"\], ?Y8)

| ?Y8 |
| --- |
| none |

### cases:otherwise(none, \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?Z8)

| ?Z8 |
| --- |
| cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]) |

### cases:branch(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?A9)

| ?A9 |
| --- |
| cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]) |

### cases:assume(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?B9)

| ?B9 |
| --- |
| \[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[never blue(beetle), never matte(beetle)\])

No.

### cases:member(blue(beetle), \[never matte(beetle)\])

No.

### cases:without(\[never blue(beetle), never matte(beetle)\], never blue(beetle), ?C9)

| ?C9 |
| --- |
| \[never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], never blue(beetle), ?D9)

| ?D9 |
| --- |
| \[never matte(beetle)\] |

### cases:without("\[\]", never blue(beetle), ?E9)

| ?E9 |
| --- |
| "\[\]" |

### cases:assume(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?F9)

| ?F9 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:member(blue(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[never green(beetle), never glossy(beetle)\], never blue(beetle), ?G9)

| ?G9 |
| --- |
| \[never green(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], never blue(beetle), ?H9)

| ?H9 |
| --- |
| \[never glossy(beetle)\] |

### cases:assume(\[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?I9)

| ?I9 |
| --- |
| \[\[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[never green(beetle), never matte(beetle)\])

No.

### cases:without(\[never green(beetle), never matte(beetle)\], never blue(beetle), ?J9)

| ?J9 |
| --- |
| \[never green(beetle), never matte(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?K9)

| ?K9 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[green(beetle), blue(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle)\])

Yes.

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?L9)

| ?L9 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(blue(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], never blue(beetle), ?M9)

| ?M9 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], never blue(beetle), ?N9)

| ?N9 |
| --- |
| \[glossy(beetle)\] |

### cases:assume("\[\]", blue(beetle), never blue(beetle), ?O9)

| ?O9 |
| --- |
| "\[\]" |

### cases:solve(\[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?P9)

| ?P9 |
| --- |
| cases:open(\[never matte(beetle), glossy(beetle), never green(beetle)\]) |

### cases:next(\[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?Q9)

| ?Q9 |
| --- |
| cases:unit(never matte(beetle)) |
| cases:split(never matte(beetle)) |

### cases:member("\[\]", \[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?R9\], \[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?R9 |
| --- |
| never matte(beetle) |

### cases:member(\[?S9\], \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?T9\], \[\[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:unit(never matte(beetle)), \[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?U9)

| ?U9 |
| --- |
| cases:open(\[never matte(beetle), glossy(beetle), never green(beetle)\]) |

### cases:branch(\[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never matte(beetle), matte(beetle), ?V9)

| ?V9 |
| --- |
| cases:open(\[never matte(beetle), glossy(beetle), never green(beetle)\]) |

### cases:assume(\[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never matte(beetle), matte(beetle), ?W9)

| ?W9 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[glossy(beetle)\]\] |

### cases:assume(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never matte(beetle), matte(beetle), ?X9)

| ?X9 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[glossy(beetle)\]\] |

### cases:member(never matte(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:member(never matte(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[never green(beetle), never glossy(beetle)\], matte(beetle), ?Y9)

| ?Y9 |
| --- |
| \[never green(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], matte(beetle), ?Z9)

| ?Z9 |
| --- |
| \[never glossy(beetle)\] |

### cases:assume(\[\[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never matte(beetle), matte(beetle), ?A10)

| ?A10 |
| --- |
| \[\[glossy(beetle)\]\] |

### cases:member(never matte(beetle), \[never green(beetle), never matte(beetle)\])

Yes.

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], never matte(beetle), matte(beetle), ?B10)

| ?B10 |
| --- |
| \[\[glossy(beetle)\]\] |

### cases:member(never matte(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(never matte(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], matte(beetle), ?C10)

| ?C10 |
| --- |
| \[glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], matte(beetle), ?D10)

| ?D10 |
| --- |
| \[glossy(beetle)\] |

### cases:solve(\[\[never green(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], ?E10)

| ?E10 |
| --- |
| cases:open(\[glossy(beetle), never green(beetle)\]) |

### cases:next(\[\[never green(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], ?F10)

| ?F10 |
| --- |
| cases:unit(glossy(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle), never glossy(beetle)\], \[glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[glossy(beetle)\]\])

No.

### cases:member(\[?G10\], \[\[never green(beetle), never glossy(beetle)\], \[glossy(beetle)\]\])

| ?G10 |
| --- |
| glossy(beetle) |

### cases:member(\[?H10\], \[\[glossy(beetle)\]\])

| ?H10 |
| --- |
| glossy(beetle) |

### cases:step(cases:unit(glossy(beetle)), \[\[never green(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], ?I10)

| ?I10 |
| --- |
| cases:open(\[glossy(beetle), never green(beetle)\]) |

### cases:opposite(glossy(beetle), ?J10)

| ?J10 |
| --- |
| never glossy(beetle) |

### cases:branch(\[\[never green(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], glossy(beetle), never glossy(beetle), ?K10)

| ?K10 |
| --- |
| cases:open(\[glossy(beetle), never green(beetle)\]) |

### cases:assume(\[\[never green(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], glossy(beetle), never glossy(beetle), ?L10)

| ?L10 |
| --- |
| \[\[never green(beetle)\]\] |

### cases:member(glossy(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:member(glossy(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[never green(beetle), never glossy(beetle)\], never glossy(beetle), ?M10)

| ?M10 |
| --- |
| \[never green(beetle)\] |

### cases:without(\[never glossy(beetle)\], never glossy(beetle), ?N10)

| ?N10 |
| --- |
| "\[\]" |

### cases:without("\[\]", never glossy(beetle), ?O10)

| ?O10 |
| --- |
| "\[\]" |

### cases:assume(\[\[glossy(beetle)\]\], glossy(beetle), never glossy(beetle), ?P10)

| ?P10 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[glossy(beetle)\])

Yes.

### cases:assume("\[\]", glossy(beetle), never glossy(beetle), ?Q10)

| ?Q10 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\]\], ?R10)

| ?R10 |
| --- |
| cases:open(\[never green(beetle)\]) |

### cases:next(\[\[never green(beetle)\]\], ?S10)

| ?S10 |
| --- |
| cases:unit(never green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\]\])

No.

### cases:member(\[?T10\], \[\[never green(beetle)\]\])

| ?T10 |
| --- |
| never green(beetle) |

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\]\], ?U10)

| ?U10 |
| --- |
| cases:open(\[never green(beetle)\]) |

### cases:opposite(never green(beetle), ?V10)

| ?V10 |
| --- |
| green(beetle) |

### cases:branch(\[\[never green(beetle)\]\], never green(beetle), green(beetle), ?W10)

| ?W10 |
| --- |
| cases:open(\[never green(beetle)\]) |

### cases:assume(\[\[never green(beetle)\]\], never green(beetle), green(beetle), ?X10)

| ?X10 |
| --- |
| "\[\]" |

### cases:member(never green(beetle), \[never green(beetle)\])

Yes.

### cases:member(never green(beetle), "\[\]")

No.

### cases:assume("\[\]", never green(beetle), green(beetle), ?Y10)

| ?Y10 |
| --- |
| "\[\]" |

### cases:solve("\[\]", ?Z10)

| ?Z10 |
| --- |
| cases:open("\[\]") |

### cases:possible(green(?A11))

| ?A11 |
| --- |
| beetle |

### cases:possible(matte(beetle))

Yes.

### cases:possible(glossy(beetle))

Yes.

### cases:possible(blue(?B11))

| ?B11 |
| --- |
| beetle |

### inspect(?C11)

No answers.

### question 2(?D11, ?E11)

| ?D11 | ?E11 |
| --- | --- |
| beetle | \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\] |

### `open_case(struct('$md:inspect', F11), G11)`

| ?F11 | ?G11 |
| --- | --- |
| beetle | \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\] |

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(?H11))

| ?H11 |
| --- |
| \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\] |

### cases:step(cases:unit(never inspect(beetle)), \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(?I11))

| ?I11 |
| --- |
| \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\] |

### cases:branch(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), cases:open(?J11))

| ?J11 |
| --- |
| \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\] |

### cases:member(?K11, \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\])

| ?K11 |
| --- |
| never inspect(beetle) |
| blue(beetle) |
| never matte(beetle) |
| glossy(beetle) |
| never green(beetle) |

### cases:member(?L11, \[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\])

| ?L11 |
| --- |
| blue(beetle) |
| never matte(beetle) |
| glossy(beetle) |
| never green(beetle) |

### cases:member(?M11, \[never matte(beetle), glossy(beetle), never green(beetle)\])

| ?M11 |
| --- |
| never matte(beetle) |
| glossy(beetle) |
| never green(beetle) |

### cases:member(?N11, \[glossy(beetle), never green(beetle)\])

| ?N11 |
| --- |
| glossy(beetle) |
| never green(beetle) |

### cases:member(?O11, \[never green(beetle)\])

| ?O11 |
| --- |
| never green(beetle) |

### `open_case(struct('$md:inspect', 'beetle'), _301)`

| ?_301 |
| --- |
| \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\] |

### cases:possible(inspect(beetle))

Yes.

### certain inspect(beetle)

No.

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:connected(green(beetle), ?Q11)

| ?Q11 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:reach(\[green(beetle)\], "\[\]", ?R11)

| ?R11 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", "\[\]", ?S11, ?T11, ?U11)

| ?S11 | ?T11 | ?U11 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...V11]` | ?V11 |

### cases:known(\[green(beetle), blue(beetle)\], "\[\]")

No.

### cases:atoms(\[green(beetle), blue(beetle)\], "\[\]", ?W11)

| ?W11 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:atoms(\[blue(beetle)\], "\[\]", ?X11)

| ?X11 |
| --- |
| \[blue(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", \[green(beetle), blue(beetle)\], ?Y11, ?Z11, ?A12)

| ?Y11 | ?Z11 | ?A12 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...B12]` | ?B12 |

### cases:atoms(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\], ?C12)

| ?C12 |
| --- |
| \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\], ?D12)

| ?D12 |
| --- |
| \[green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[green(beetle), blue(beetle)\], ?E12)

| ?E12 |
| --- |
| \[glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle)\], ?F12)

| ?F12 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?G12, ?H12, ?I12)

| ?G12 | ?H12 | ?I12 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...J12]` | ?J12 |

### cases:atoms(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?K12)

| ?K12 |
| --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle), never matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?L12)

| ?L12 |
| --- |
| \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?M12)

| ?M12 |
| --- |
| \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?N12)

| ?N12 |
| --- |
| \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?O12, ?P12, ?Q12)

| ?O12 | ?P12 | ?Q12 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?R12 | ?R12 |

### cases:reach(\[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[green(beetle)\], ?S12)

| ?S12 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[green(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[green(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?T12, ?U12, ?V12)

| ?T12 | ?U12 | ?V12 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], ...W12]` | ?W12 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[green(beetle)\])

No.

### cases:member(blue(beetle), \[green(beetle)\])

No.

### cases:member(matte(beetle), \[green(beetle)\])

No.

### cases:atoms(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?X12)

| ?X12 |
| --- |
| \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle), never matte(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?Y12)

| ?Y12 |
| --- |
| \[blue(beetle), matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?Z12)

| ?Z12 |
| --- |
| \[matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?A13)

| ?A13 |
| --- |
| \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[green(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?B13, ?C13, ?D13)

| ?B13 | ?C13 | ?D13 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?E13 | ?E13 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle)\])

Yes.

### cases:member(glossy(beetle), \[green(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[green(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?F13, ?G13, ?H13)

| ?F13 | ?G13 | ?H13 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?I13 | ?I13 |

### cases:known(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?J13, ?K13, ?L13)

| ?J13 | ?K13 | ?L13 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?M13 | ?M13 |

### cases:reach(\[inspect(beetle), blue(beetle), matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[inspect(beetle), green(beetle)\], ?N13)

| ?N13 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[inspect(beetle), green(beetle)\])

Yes.

### cases:reach(\[blue(beetle), matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[inspect(beetle), green(beetle)\], ?O13)

| ?O13 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[inspect(beetle), green(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[inspect(beetle), green(beetle)\], \[matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?P13, ?Q13, ?R13)

| ?P13 | ?Q13 | ?R13 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?S13 | ?S13 |

### cases:known(\[green(beetle), blue(beetle)\], \[inspect(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[inspect(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[inspect(beetle), green(beetle)\], \[matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?T13, ?U13, ?V13)

| ?T13 | ?U13 | ?V13 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?W13 | ?W13 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), green(beetle)\])

Yes.

### cases:member(matte(beetle), \[inspect(beetle), green(beetle)\])

No.

### cases:collect("\[\]", \[inspect(beetle), green(beetle)\], \[matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?X13, ?Y13, ?Z13)

| ?X13 | ?Y13 | ?Z13 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?A14 | ?A14 |

### cases:reach(\[matte(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[blue(beetle), inspect(beetle), green(beetle)\], ?B14)

| ?B14 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(matte(beetle), \[blue(beetle), inspect(beetle), green(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[blue(beetle), inspect(beetle), green(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?C14, ?D14, ?E14)

| ?C14 | ?D14 | ?E14 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...F14]` | ?F14 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[blue(beetle), inspect(beetle), green(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[blue(beetle), inspect(beetle), green(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?G14, ?H14, ?I14)

| ?G14 | ?H14 | ?I14 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...J14]` | ?J14 |

### cases:known(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[blue(beetle), inspect(beetle), green(beetle)\])

Yes.
Yes.

### cases:member(green(beetle), \[blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[matte(beetle), glossy(beetle)\]\], \[blue(beetle), inspect(beetle), green(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?K14, ?L14, ?M14)

| ?K14 | ?L14 | ?M14 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...N14]` | ?N14 |

### cases:known(\[matte(beetle), glossy(beetle)\], \[blue(beetle), inspect(beetle), green(beetle)\])

No.

### cases:member(glossy(beetle), \[blue(beetle), inspect(beetle), green(beetle)\])

No.

### cases:member(glossy(beetle), \[inspect(beetle), green(beetle)\])

No.

### cases:atoms(\[matte(beetle), glossy(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?O14)

| ?O14 |
| --- |
| \[matte(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[glossy(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?P14)

| ?P14 |
| --- |
| \[glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[blue(beetle), inspect(beetle), green(beetle)\], \[matte(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?Q14, ?R14, ?S14)

| ?Q14 | ?R14 | ?S14 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?T14 | ?T14 |

### cases:reach(\[matte(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?U14)

| ?U14 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?V14)

| ?V14 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?W14, ?X14, ?Y14)

| ?W14 | ?X14 | ?Y14 |
| --- | --- | --- |
| \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?Z14 | ?Z14 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[matte(beetle), glossy(beetle)\]\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?A15, ?B15, ?C15)

| ?A15 | ?B15 | ?C15 |
| --- | --- | --- |
| \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?D15 | ?D15 |

### cases:known(\[matte(beetle), glossy(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?E15, ?F15, ?G15)

| ?E15 | ?F15 | ?G15 |
| --- | --- | --- |
| \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?H15 | ?H15 |

### cases:reach(\[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?I15)

| ?I15 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:reach(\[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?J15)

| ?J15 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:reach(\[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?K15)

| ?K15 |
| --- |
| "\[\]" |

### cases:member(inspect(beetle), \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:reach(\[green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?L15)

| ?L15 |
| --- |
| "\[\]" |

### cases:reach(\[glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?M15)

| ?M15 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:reach(\[green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?N15)

| ?N15 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?O15)

| ?O15 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:member(blue(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:reach("\[\]", \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?P15)

| ?P15 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:next(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?Q15)

| ?Q15 |
| --- |
| cases:unit(never green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?R15\], \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?R15 |
| --- |
| never green(beetle) |

### cases:member(\[?S15\], \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?T15\], \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?U15\], \[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?V15\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:branch(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), none)

No.

### cases:assume(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?W15)

| ?W15 |
| --- |
| \[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?X15)

| ?X15 |
| --- |
| \[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never green(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], green(beetle), ?Y15)

| ?Y15 |
| --- |
| \[blue(beetle)\] |

### cases:without(\[blue(beetle)\], green(beetle), ?Z15)

| ?Z15 |
| --- |
| \[blue(beetle)\] |

### cases:without("\[\]", green(beetle), ?A16)

| ?A16 |
| --- |
| "\[\]" |

### cases:assume(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?B16)

| ?B16 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Yes.

### cases:member(never green(beetle), \[never green(beetle), never glossy(beetle)\])

Yes.

### cases:member(never green(beetle), \[never glossy(beetle)\])

No.

### cases:assume(\[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?C16)

| ?C16 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

Yes.

### cases:member(never green(beetle), \[never green(beetle), never matte(beetle)\])

Yes.

### cases:member(never green(beetle), \[never matte(beetle)\])

No.

### cases:assume(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?D16)

| ?D16 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

No.

### cases:member(never green(beetle), \[never blue(beetle), never matte(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never matte(beetle)\], green(beetle), ?E16)

| ?E16 |
| --- |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:without(\[never blue(beetle), never matte(beetle)\], green(beetle), ?F16)

| ?F16 |
| --- |
| \[never blue(beetle), never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], green(beetle), ?G16)

| ?G16 |
| --- |
| \[never matte(beetle)\] |

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?H16)

| ?H16 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(never green(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], green(beetle), ?I16)

| ?I16 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], green(beetle), ?J16)

| ?J16 |
| --- |
| \[glossy(beetle)\] |

### cases:solve(\[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?K16)

| ?K16 |
| --- |
| cases:open(\[blue(beetle), inspect(beetle), matte(beetle)\]) |

### cases:next(\[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?L16)

| ?L16 |
| --- |
| cases:unit(blue(beetle)) |
| cases:split(blue(beetle)) |

### cases:member("\[\]", \[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?M16\], \[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?M16 |
| --- |
| blue(beetle) |

### cases:step(cases:unit(blue(beetle)), \[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?N16)

| ?N16 |
| --- |
| cases:open(\[blue(beetle), inspect(beetle), matte(beetle)\]) |

### cases:opposite(blue(beetle), ?O16)

| ?O16 |
| --- |
| never blue(beetle) |

### cases:branch(\[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?P16)

| ?P16 |
| --- |
| cases:open(\[blue(beetle), inspect(beetle), matte(beetle)\]) |

### cases:assume(\[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?Q16)

| ?Q16 |
| --- |
| \[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?R16)

| ?R16 |
| --- |
| \[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never matte(beetle)\], never blue(beetle), ?S16)

| ?S16 |
| --- |
| \[inspect(beetle), never matte(beetle)\] |

### cases:solve(\[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?T16)

| ?T16 |
| --- |
| cases:open(\[inspect(beetle), matte(beetle)\]) |

### cases:next(\[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?U16)

| ?U16 |
| --- |
| cases:split(inspect(beetle)) |

### cases:member("\[\]", \[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?V16\], \[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:split(inspect(beetle)), \[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?W16)

| ?W16 |
| --- |
| cases:open(\[inspect(beetle), matte(beetle)\]) |

### cases:opposite(inspect(beetle), ?X16)

| ?X16 |
| --- |
| never inspect(beetle) |

### cases:branch(\[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], inspect(beetle), never inspect(beetle), ?Y16)

| ?Y16 |
| --- |
| cases:open(\[inspect(beetle), matte(beetle)\]) |

### cases:assume(\[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], inspect(beetle), never inspect(beetle), ?Z16)

| ?Z16 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[inspect(beetle), never matte(beetle)\])

Yes.

### cases:member(inspect(beetle), \[never matte(beetle)\])

No.

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], inspect(beetle), never inspect(beetle), ?A17)

| ?A17 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(inspect(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], never inspect(beetle), ?B17)

| ?B17 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], never inspect(beetle), ?C17)

| ?C17 |
| --- |
| \[glossy(beetle)\] |

### cases:without("\[\]", never inspect(beetle), ?D17)

| ?D17 |
| --- |
| "\[\]" |

### cases:assume("\[\]", inspect(beetle), never inspect(beetle), ?E17)

| ?E17 |
| --- |
| "\[\]" |

### cases:solve(\[\[matte(beetle), glossy(beetle)\]\], ?F17)

| ?F17 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:next(\[\[matte(beetle), glossy(beetle)\]\], ?G17)

| ?G17 |
| --- |
| cases:split(matte(beetle)) |

### cases:step(cases:split(matte(beetle)), \[\[matte(beetle), glossy(beetle)\]\], ?H17)

| ?H17 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:opposite(matte(beetle), ?I17)

| ?I17 |
| --- |
| never matte(beetle) |

### cases:branch(\[\[matte(beetle), glossy(beetle)\]\], matte(beetle), never matte(beetle), ?J17)

| ?J17 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], matte(beetle), never matte(beetle), ?K17)

| ?K17 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[matte(beetle), glossy(beetle)\])

Yes.

### cases:member(matte(beetle), \[glossy(beetle)\])

No.

### cases:assume("\[\]", matte(beetle), never matte(beetle), ?L17)

| ?L17 |
| --- |
| "\[\]" |

### cases:otherwise(cases:open(\[matte(beetle)\]), \[\[matte(beetle), glossy(beetle)\]\], matte(beetle), never matte(beetle), ?M17)

| ?M17 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:otherwise(cases:open(\[inspect(beetle), matte(beetle)\]), \[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], inspect(beetle), never inspect(beetle), ?N17)

| ?N17 |
| --- |
| cases:open(\[inspect(beetle), matte(beetle)\]) |

### certain matte(beetle)

No.

### cases:connected(matte(beetle), ?O17)

| ?O17 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:reach(\[matte(beetle)\], "\[\]", ?P17)

| ?P17 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], "\[\]", "\[\]", ?Q17, ?R17, ?S17)

| ?Q17 | ?R17 | ?S17 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...T17]` | ?T17 |

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], "\[\]", \[inspect(beetle), blue(beetle), matte(beetle)\], ?U17, ?V17, ?W17)

| ?U17 | ?V17 | ?W17 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...X17]` | ?X17 |

### cases:atoms(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle)\], ?Y17)

| ?Y17 |
| --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never green(beetle), never matte(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle)\], ?Z17)

| ?Z17 |
| --- |
| \[green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle)\], ?A18)

| ?A18 |
| --- |
| \[matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect(\[\[matte(beetle), glossy(beetle)\]\], "\[\]", \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?B18, ?C18, ?D18)

| ?B18 | ?C18 | ?D18 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...E18]` | ?E18 |

### cases:known(\[matte(beetle), glossy(beetle)\], "\[\]")

No.

### cases:atoms(\[matte(beetle), glossy(beetle)\], \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?F18)

| ?F18 |
| --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[glossy(beetle)\], \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?G18)

| ?G18 |
| --- |
| \[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?H18)

| ?H18 |
| --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect("\[\]", "\[\]", \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?I18, ?J18, ?K18)

| ?I18 | ?J18 | ?K18 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?L18 | ?L18 |

### cases:reach(\[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle)\], ?M18)

| ?M18 |
| --- |
| \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(matte(beetle), \[matte(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle)\], ?N18)

| ?N18 |
| --- |
| \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(glossy(beetle), \[matte(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[matte(beetle)\], \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?O18, ?P18, ?Q18)

| ?O18 | ?P18 | ?Q18 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], ...R18]` | ?R18 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle)\])

No.

### cases:member(inspect(beetle), \[matte(beetle)\])

No.

### cases:member(green(beetle), \[matte(beetle)\])

No.

### cases:atoms(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?S18)

| ?S18 |
| --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never green(beetle), never glossy(beetle)\], \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?T18)

| ?T18 |
| --- |
| \[green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?U18)

| ?U18 |
| --- |
| \[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect(\[\[matte(beetle), glossy(beetle)\]\], \[matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?V18, ?W18, ?X18)

| ?V18 | ?W18 | ?X18 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?Y18 | ?Y18 |

### cases:known(\[matte(beetle), glossy(beetle)\], \[matte(beetle)\])

Yes.

### cases:collect("\[\]", \[matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?Z18, ?A19, ?B19)

| ?Z18 | ?A19 | ?B19 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?C19 | ?C19 |

### cases:reach(\[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle)\], ?D19)

| ?D19 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(inspect(beetle), \[glossy(beetle), matte(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[glossy(beetle), matte(beetle)\], \[green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?E19, ?F19, ?G19)

| ?E19 | ?F19 | ?G19 |
| --- | --- | --- |
| \[green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?H19 | ?H19 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[glossy(beetle), matte(beetle)\])

Yes.

### cases:member(blue(beetle), \[glossy(beetle), matte(beetle)\])

No.

### cases:member(blue(beetle), \[matte(beetle)\])

No.

### cases:member(matte(beetle), \[glossy(beetle), matte(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[glossy(beetle), matte(beetle)\], \[green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?I19, ?J19, ?K19)

| ?I19 | ?J19 | ?K19 |
| --- | --- | --- |
| \[green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?L19 | ?L19 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[glossy(beetle), matte(beetle)\])

Yes.

### cases:member(green(beetle), \[glossy(beetle), matte(beetle)\])

No.

### cases:member(glossy(beetle), \[glossy(beetle), matte(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[glossy(beetle), matte(beetle)\], \[green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?M19, ?N19, ?O19)

| ?M19 | ?N19 | ?O19 |
| --- | --- | --- |
| \[green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?P19 | ?P19 |

### cases:known(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[glossy(beetle), matte(beetle)\])

Yes.

### cases:collect("\[\]", \[glossy(beetle), matte(beetle)\], \[green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?Q19, ?R19, ?S19)

| ?Q19 | ?R19 | ?S19 |
| --- | --- | --- |
| \[green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?T19 | ?T19 |

### cases:reach(\[green(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[inspect(beetle), glossy(beetle), matte(beetle)\], ?U19)

| ?U19 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(green(beetle), \[inspect(beetle), glossy(beetle), matte(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle), glossy(beetle), matte(beetle)\], \[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?V19, ?W19, ?X19)

| ?V19 | ?W19 | ?X19 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...Y19]` | ?Y19 |

### cases:known(\[green(beetle), blue(beetle)\], \[inspect(beetle), glossy(beetle), matte(beetle)\])

No.

### cases:member(blue(beetle), \[inspect(beetle), glossy(beetle), matte(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?Z19)

| ?Z19 |
| --- |
| \[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?A20)

| ?A20 |
| --- |
| \[blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms("\[\]", \[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?B20)

| ?B20 |
| --- |
| \[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle), glossy(beetle), matte(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?C20, ?D20, ?E20)

| ?C20 | ?D20 | ?E20 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?F20 | ?F20 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:member(glossy(beetle), \[inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle), glossy(beetle), matte(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?G20, ?H20, ?I20)

| ?G20 | ?H20 | ?I20 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?J20 | ?J20 |

### cases:known(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.
Yes.

### cases:member(matte(beetle), \[inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:collect("\[\]", \[inspect(beetle), glossy(beetle), matte(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?K20, ?L20, ?M20)

| ?K20 | ?L20 | ?M20 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?N20 | ?N20 |

### cases:reach(\[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?O20)

| ?O20 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:reach(\[blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?P20)

| ?P20 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], \[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?Q20, ?R20, ?S20)

| ?Q20 | ?R20 | ?S20 |
| --- | --- | --- |
| \[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?T20 | ?T20 |

### cases:known(\[green(beetle), blue(beetle)\], \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], \[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?U20, ?V20, ?W20)

| ?U20 | ?V20 | ?W20 |
| --- | --- | --- |
| \[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?X20 | ?X20 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:member(matte(beetle), \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], \[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?Y20, ?Z20, ?A21)

| ?Y20 | ?Z20 | ?A21 |
| --- | --- | --- |
| \[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?B21 | ?B21 |

### cases:reach(\[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?C21)

| ?C21 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:member(glossy(beetle), \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:reach(\[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?D21)

| ?D21 |
| --- |
| "\[\]" |

### cases:member(inspect(beetle), \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:reach(\[green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?E21)

| ?E21 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:reach(\[matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?F21)

| ?F21 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:reach(\[inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?G21)

| ?G21 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?H21)

| ?H21 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:reach(\[matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?I21)

| ?I21 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?J21)

| ?J21 |
| --- |
| "\[\]" |

### cases:solve(\[\[never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:next(\[\[never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], ?K21)

| ?K21 |
| --- |
| cases:unit(never matte(beetle)) |
| cases:split(never matte(beetle)) |

### cases:member("\[\]", \[\[never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?L21\], \[\[never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?L21 |
| --- |
| never matte(beetle) |

### cases:member(\[?M21\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?N21\], \[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?O21\], \[\[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?P21\], \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?Q21\], \[\[green(beetle), blue(beetle)\]\])

No answers.

### cases:step(cases:unit(never matte(beetle)), \[\[never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:branch(\[\[never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), none)

No.

### cases:assume(\[\[never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?R21)

| ?R21 |
| --- |
| \[\[glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?S21)

| ?S21 |
| --- |
| \[\[glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Yes.

### cases:member(never matte(beetle), \[never blue(beetle), never matte(beetle)\])

Yes.

### cases:assume(\[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?T21)

| ?T21 |
| --- |
| \[\[glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never matte(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

Yes.

### cases:assume(\[\[matte(beetle), glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?U21)

| ?U21 |
| --- |
| \[\[glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?V21)

| ?V21 |
| --- |
| \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never matte(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never green(beetle), never glossy(beetle)\], matte(beetle), ?W21)

| ?W21 |
| --- |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?X21)

| ?X21 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(never matte(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never matte(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], matte(beetle), ?Y21)

| ?Y21 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], matte(beetle), ?Z21)

| ?Z21 |
| --- |
| \[blue(beetle)\] |

### cases:solve(\[\[glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], ?A22)

| ?A22 |
| --- |
| cases:open(\[glossy(beetle), inspect(beetle), green(beetle)\]) |

### cases:next(\[\[glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], ?B22)

| ?B22 |
| --- |
| cases:unit(glossy(beetle)) |
| cases:split(glossy(beetle)) |

### cases:member("\[\]", \[\[glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?C22\], \[\[glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?C22 |
| --- |
| glossy(beetle) |

### cases:step(cases:unit(glossy(beetle)), \[\[glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], ?D22)

| ?D22 |
| --- |
| cases:open(\[glossy(beetle), inspect(beetle), green(beetle)\]) |

### cases:branch(\[\[glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], glossy(beetle), never glossy(beetle), ?E22)

| ?E22 |
| --- |
| cases:open(\[glossy(beetle), inspect(beetle), green(beetle)\]) |

### cases:assume(\[\[glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], glossy(beetle), never glossy(beetle), ?F22)

| ?F22 |
| --- |
| \[\[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], glossy(beetle), never glossy(beetle), ?G22)

| ?G22 |
| --- |
| \[\[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never green(beetle), never glossy(beetle)\], never glossy(beetle), ?H22)

| ?H22 |
| --- |
| \[inspect(beetle), never green(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], glossy(beetle), never glossy(beetle), ?I22)

| ?I22 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(glossy(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(glossy(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], never glossy(beetle), ?J22)

| ?J22 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], never glossy(beetle), ?K22)

| ?K22 |
| --- |
| \[blue(beetle)\] |

### cases:solve(\[\[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?L22)

| ?L22 |
| --- |
| cases:open(\[inspect(beetle), green(beetle)\]) |

### cases:next(\[\[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?M22)

| ?M22 |
| --- |
| cases:split(inspect(beetle)) |

### cases:member("\[\]", \[\[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?N22\], \[\[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:step(cases:split(inspect(beetle)), \[\[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?O22)

| ?O22 |
| --- |
| cases:open(\[inspect(beetle), green(beetle)\]) |

### cases:branch(\[\[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], inspect(beetle), never inspect(beetle), ?P22)

| ?P22 |
| --- |
| cases:open(\[inspect(beetle), green(beetle)\]) |

### cases:assume(\[\[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], inspect(beetle), never inspect(beetle), ?Q22)

| ?Q22 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(inspect(beetle), \[inspect(beetle), never green(beetle)\])

Yes.

### cases:member(inspect(beetle), \[never green(beetle)\])

No.

### cases:assume(\[\[green(beetle), blue(beetle)\]\], inspect(beetle), never inspect(beetle), ?R22)

| ?R22 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(inspect(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(inspect(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], never inspect(beetle), ?S22)

| ?S22 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], never inspect(beetle), ?T22)

| ?T22 |
| --- |
| \[blue(beetle)\] |

### cases:solve(\[\[green(beetle), blue(beetle)\]\], ?U22)

| ?U22 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:next(\[\[green(beetle), blue(beetle)\]\], ?V22)

| ?V22 |
| --- |
| cases:split(green(beetle)) |

### cases:step(cases:split(green(beetle)), \[\[green(beetle), blue(beetle)\]\], ?W22)

| ?W22 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:branch(\[\[green(beetle), blue(beetle)\]\], green(beetle), never green(beetle), ?X22)

| ?X22 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], green(beetle), never green(beetle), ?Y22)

| ?Y22 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), blue(beetle)\])

Yes.

### cases:member(green(beetle), \[blue(beetle)\])

No.

### cases:otherwise(cases:open(\[green(beetle)\]), \[\[green(beetle), blue(beetle)\]\], green(beetle), never green(beetle), ?Z22)

| ?Z22 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:otherwise(cases:open(\[inspect(beetle), green(beetle)\]), \[\[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], inspect(beetle), never inspect(beetle), ?A23)

| ?A23 |
| --- |
| cases:open(\[inspect(beetle), green(beetle)\]) |
