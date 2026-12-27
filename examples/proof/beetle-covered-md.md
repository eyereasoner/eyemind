# Proof in Logic Markdown

## Answers

### certain inspect(?car)

| car |
| --- |
| beetle |

### open inspect(?car)

No answers.

### open green(?car)

| car | open case |
| --- | --- |
| beetle | blue(beetle), inspect(beetle), matte(beetle), never green(beetle) |

## Steps

### question 1(beetle)

Clause 8, line 53:

| ?car |
| --- |
| beetle |

- certain inspect(beetle)

### certain inspect(beetle)

Clause 67:

| `A` | `Cs` |
| --- | --- |
| inspect(beetle) | \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- cases:possible(inspect(beetle))
- cases:connected(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

### cases:possible(inspect(beetle))

Clause 17, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:possible(green(beetle))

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

### cases:connected(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 55:

| `A` | `Cs` |
| --- | --- |
| inspect(beetle) | \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- cases:reach(\[inspect(beetle)\], "\[\]", \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[inspect(beetle)\], "\[\]", \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| inspect(beetle) | "\[\]" | "\[\]" | \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | ?A | \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\] | \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- not cases:member(inspect(beetle), "\[\]")
- `findall_sorted(A, struct('cases:clause', struct('$md:inspect', 'beetle'), A), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", "\[\]", \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| inspect(beetle) | \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | \[inspect(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- cases:member(inspect(beetle), \[inspect(beetle)\])
- cases:reach(\[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | \[inspect(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | ?B | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\] | \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] |

- not cases:member(green(beetle), \[inspect(beetle)\])
- `findall_sorted(B, struct('cases:clause', struct('$md:green', 'beetle'), B), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[green(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[green(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | \[green(beetle), inspect(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] |

- cases:member(green(beetle), \[green(beetle), inspect(beetle)\])
- cases:reach(\[blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[green(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[green(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | \[green(beetle), inspect(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] | ?C | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\]\] | \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] |

- not cases:member(blue(beetle), \[green(beetle), inspect(beetle)\])
- `findall_sorted(C, struct('cases:clause', struct('$md:blue', 'beetle'), C), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[green(beetle), inspect(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], \[\[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), green(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), green(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| matte(beetle) | \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | \[blue(beetle), green(beetle), inspect(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] | ?D | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] | \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | "\[\]" |

- not cases:member(matte(beetle), \[blue(beetle), green(beetle), inspect(beetle)\])
- `findall_sorted(D, struct('cases:clause', struct('$md:matte', 'beetle'), D), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], "\[\]")
- cases:reach(\[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], "\[\]")

### cases:reach(\[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], "\[\]")

Clause 57:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| matte(beetle) | \[glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\] | "\[\]" |

- cases:member(matte(beetle), \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])
- cases:reach(\[glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], "\[\]")

### cases:reach(\[glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], "\[\]")

Clause 58:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| glossy(beetle) | \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\] | "\[\]" | ?E | \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] | \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | "\[\]" |

- not cases:member(glossy(beetle), \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])
- `findall_sorted(E, struct('cases:clause', struct('$md:glossy', 'beetle'), E), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- cases:collect(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], "\[\]", "\[\]")
- cases:reach(\[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], "\[\]")

### cases:possible(blue(beetle))

Clause 2, line 21:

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

Clause 17, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(green(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

Clause 17, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(matte(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

Clause 17, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 18, line 36:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 18, line 36:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 18, line 36:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 19, line 41:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 19, line 41:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 19, line 41:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

Clause 20, line 46:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(glossy(beetle))

### cases:clause(blue(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

Clause 20, line 46:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(glossy(beetle))

### cases:clause(glossy(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

Clause 20, line 46:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(glossy(beetle))

### question 3(beetle, \[blue(beetle), inspect(beetle), matte(beetle), never green(beetle)\])

Clause 12, line 55:

| ?car | `V1` |
| --- | --- |
| beetle | \[blue(beetle), inspect(beetle), matte(beetle), never green(beetle)\] |

- open green(beetle)

### open green(beetle)

Clause 69:

| `A` | `Case` | `Cs` | `Ls` | `L` |
| --- | --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), inspect(beetle), matte(beetle), never green(beetle)\] | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] | \[never green(beetle), blue(beetle), inspect(beetle), matte(beetle)\] | ?F |

- cases:possible(green(beetle))
- cases:connected(green(beetle), \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(\[never green(beetle), blue(beetle), inspect(beetle), matte(beetle)\]))
- `findall_sorted(F, struct('cases:member', F, [never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:inspect', 'beetle'), struct('$md:matte', 'beetle')]), [struct('$md:blue', 'beetle'), struct('$md:inspect', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])`

### cases:connected(green(beetle), \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 55:

| `A` | `Cs` |
| --- | --- |
| green(beetle) | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- cases:reach(\[green(beetle)\], "\[\]", \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[green(beetle)\], "\[\]", \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | "\[\]" | "\[\]" | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] | ?G | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\] | \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- not cases:member(green(beetle), "\[\]")
- `findall_sorted(G, struct('cases:clause', struct('$md:green', 'beetle'), G), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", "\[\]", \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[green(beetle)\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[green(beetle)\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| inspect(beetle) | \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | \[green(beetle)\] | \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] | ?H | \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\] | \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] |

- not cases:member(inspect(beetle), \[green(beetle)\])
- `findall_sorted(H, struct('cases:clause', struct('$md:inspect', 'beetle'), H), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[green(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[inspect(beetle), green(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[inspect(beetle), green(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| inspect(beetle) | \[blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | \[inspect(beetle), green(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] |

- cases:member(inspect(beetle), \[inspect(beetle), green(beetle)\])
- cases:reach(\[blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[inspect(beetle), green(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[inspect(beetle), green(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | \[inspect(beetle), green(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] | ?I | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\]\] | \[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] |

- not cases:member(blue(beetle), \[inspect(beetle), green(beetle)\])
- `findall_sorted(I, struct('cases:clause', struct('$md:blue', 'beetle'), I), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[inspect(beetle), green(beetle)\], \[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], \[\[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[blue(beetle), inspect(beetle), green(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[blue(beetle), inspect(beetle), green(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| matte(beetle) | \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | \[blue(beetle), inspect(beetle), green(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] | ?J | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] | \[matte(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(matte(beetle), \[blue(beetle), inspect(beetle), green(beetle)\])
- `findall_sorted(J, struct('cases:clause', struct('$md:matte', 'beetle'), J), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[blue(beetle), inspect(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], "\[\]")
- cases:reach(\[matte(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], "\[\]")

### cases:reach(\[matte(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], "\[\]")

Clause 57:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| matte(beetle) | \[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\] | "\[\]" |

- cases:member(matte(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])
- cases:reach(\[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], "\[\]")

### cases:reach(\[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], "\[\]")

Clause 58:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| glossy(beetle) | \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\] | "\[\]" | ?K | \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] | \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(glossy(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])
- `findall_sorted(K, struct('cases:clause', struct('$md:glossy', 'beetle'), K), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- cases:collect(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], "\[\]", "\[\]")
- cases:reach(\[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], "\[\]")

## Derived facts

### question 1(?L)

| ?L |
| --- |
| beetle |

### cases:possible(?L)

| ?L |
| --- |
| green(beetle) |
| blue(beetle) |
| matte(beetle) |
| glossy(beetle) |
| inspect(beetle) |

### cases:clause(?L, ?M)

| ?L | ?M |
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
| inspect(beetle) | \[inspect(beetle), never blue(beetle), never glossy(beetle)\] |
| blue(beetle) | \[inspect(beetle), never blue(beetle), never glossy(beetle)\] |
| glossy(beetle) | \[inspect(beetle), never blue(beetle), never glossy(beetle)\] |

### inspect(?L)

No answers.

### question 2(?L, ?M)

No answers.

### question 3(?L, ?M)

| ?L | ?M |
| --- | --- |
| beetle | \[blue(beetle), inspect(beetle), matte(beetle), never green(beetle)\] |

## Calls

### question 1(?A)

| ?A |
| --- |
| beetle |

### certain inspect(?B)

| ?B |
| --- |
| beetle |

### cases:possible(inspect(?C))

| ?C |
| --- |
| beetle |

### cases:connected(inspect(beetle), ?D)

| ?D |
| --- |
| \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:reach(\[inspect(beetle)\], "\[\]", ?E)

| ?E |
| --- |
| \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), "\[\]")

No.

### cases:clause(inspect(beetle), ?F)

| ?F |
| --- |
| \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |
| \[inspect(beetle), never blue(beetle), never glossy(beetle)\] |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", "\[\]", ?G, ?H, ?I)

| ?G | ?H | ?I |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...J]` | ?J |

### cases:known(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], "\[\]")

No.

### cases:member(?K, \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

| ?K |
| --- |
| inspect(beetle) |
| never blue(beetle) |
| never glossy(beetle) |

### cases:member(?L, \[never blue(beetle), never glossy(beetle)\])

| ?L |
| --- |
| never blue(beetle) |
| never glossy(beetle) |

### cases:member(?M, \[never glossy(beetle)\])

| ?M |
| --- |
| never glossy(beetle) |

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

### cases:atom(never glossy(beetle), ?O)

| ?O |
| --- |
| glossy(beetle) |

### cases:member(glossy(beetle), "\[\]")

No.

### cases:atoms(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], "\[\]", ?P)

| ?P |
| --- |
| \[inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:atoms(\[never blue(beetle), never glossy(beetle)\], "\[\]", ?Q)

| ?Q |
| --- |
| \[blue(beetle), glossy(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], "\[\]", ?R)

| ?R |
| --- |
| \[glossy(beetle)\] |

### cases:atoms("\[\]", "\[\]", ?S)

| ?S |
| --- |
| "\[\]" |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", \[inspect(beetle), blue(beetle), glossy(beetle)\], ?T, ?U, ?V)

| ?T | ?U | ?V |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...W]` | ?W |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], "\[\]")

No.

### cases:member(?X, \[inspect(beetle), never blue(beetle), never matte(beetle)\])

| ?X |
| --- |
| inspect(beetle) |
| never blue(beetle) |
| never matte(beetle) |

### cases:member(?Y, \[never blue(beetle), never matte(beetle)\])

| ?Y |
| --- |
| never blue(beetle) |
| never matte(beetle) |

### cases:member(?Z, \[never matte(beetle)\])

| ?Z |
| --- |
| never matte(beetle) |

### cases:atom(never matte(beetle), ?A1)

| ?A1 |
| --- |
| matte(beetle) |

### cases:member(matte(beetle), "\[\]")

No.

### cases:atoms(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle)\], ?B1)

| ?B1 |
| --- |
| \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:atoms(\[never blue(beetle), never matte(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle)\], ?C1)

| ?C1 |
| --- |
| \[blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle)\], ?D1)

| ?D1 |
| --- |
| \[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), blue(beetle), glossy(beetle)\], ?E1)

| ?E1 |
| --- |
| \[inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?F1, ?G1, ?H1)

| ?F1 | ?G1 | ?H1 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...I1]` | ?I1 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], "\[\]")

No.

### cases:member(?J1, \[inspect(beetle), never green(beetle), never glossy(beetle)\])

| ?J1 |
| --- |
| inspect(beetle) |
| never green(beetle) |
| never glossy(beetle) |

### cases:member(?K1, \[never green(beetle), never glossy(beetle)\])

| ?K1 |
| --- |
| never green(beetle) |
| never glossy(beetle) |

### cases:atom(never green(beetle), ?L1)

| ?L1 |
| --- |
| green(beetle) |

### cases:member(green(beetle), "\[\]")

No.

### cases:atoms(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?M1)

| ?M1 |
| --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:atoms(\[never green(beetle), never glossy(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?N1)

| ?N1 |
| --- |
| \[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?O1)

| ?O1 |
| --- |
| \[glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?P1)

| ?P1 |
| --- |
| \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?Q1, ?R1, ?S1)

| ?Q1 | ?R1 | ?S1 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...T1]` | ?T1 |

### cases:known(\[inspect(beetle), never green(beetle), never matte(beetle)\], "\[\]")

No.

### cases:member(?U1, \[inspect(beetle), never green(beetle), never matte(beetle)\])

| ?U1 |
| --- |
| inspect(beetle) |
| never green(beetle) |
| never matte(beetle) |

### cases:member(?V1, \[never green(beetle), never matte(beetle)\])

| ?V1 |
| --- |
| never green(beetle) |
| never matte(beetle) |

### cases:atoms(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?W1)

| ?W1 |
| --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:atoms(\[never green(beetle), never matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?X1)

| ?X1 |
| --- |
| \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?Y1)

| ?Y1 |
| --- |
| \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?Z1)

| ?Z1 |
| --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:collect("\[\]", "\[\]", \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?A2, ?B2, ?C2)

| ?A2 | ?B2 | ?C2 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | ?D2 | ?D2 |

### cases:reach(\[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[inspect(beetle)\], ?E2)

| ?E2 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[inspect(beetle)\])

Yes.

### cases:reach(\[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[inspect(beetle)\], ?F2)

| ?F2 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[inspect(beetle)\])

No.

### cases:clause(green(beetle), ?G2)

| ?G2 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?H2, ?I2, ?J2)

| ?H2 | ?I2 | ?J2 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...K2]` | ?K2 |

### cases:known(\[green(beetle), blue(beetle)\], \[inspect(beetle)\])

No.

### cases:member(?L2, \[green(beetle), blue(beetle)\])

| ?L2 |
| --- |
| green(beetle) |
| blue(beetle) |

### cases:member(?M2, \[blue(beetle)\])

| ?M2 |
| --- |
| blue(beetle) |

### cases:atom(green(beetle), ?N2)

| ?N2 |
| --- |
| green(beetle) |

### cases:atom(blue(beetle), ?N2)

| ?N2 |
| --- |
| blue(beetle) |

### cases:member(blue(beetle), \[inspect(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?O2)

| ?O2 |
| --- |
| \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?P2)

| ?P2 |
| --- |
| \[blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:atoms("\[\]", \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?Q2)

| ?Q2 |
| --- |
| \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle)\], \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?R2, ?S2, ?T2)

| ?R2 | ?S2 | ?T2 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | ?U2 | ?U2 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle)\])

Yes.

### cases:member(glossy(beetle), \[inspect(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle)\], \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?V2, ?W2, ?X2)

| ?V2 | ?W2 | ?X2 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | ?Y2 | ?Y2 |

### cases:known(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle)\])

Yes.

### cases:member(matte(beetle), \[inspect(beetle)\])

No.

### cases:collect("\[\]", \[inspect(beetle)\], \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?Z2, ?A3, ?B3)

| ?Z2 | ?A3 | ?B3 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | ?C3 | ?C3 |

### cases:reach(\[green(beetle), blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[green(beetle), inspect(beetle)\], ?D3)

| ?D3 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[green(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[blue(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[green(beetle), inspect(beetle)\], ?E3)

| ?E3 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[green(beetle), inspect(beetle)\])

No.

### cases:clause(blue(beetle), ?F3)

| ?F3 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |
| \[inspect(beetle), never blue(beetle), never glossy(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[green(beetle), inspect(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?G3, ?H3, ?I3)

| ?G3 | ?H3 | ?I3 |
| --- | --- | --- |
| \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | ?J3 | ?J3 |

### cases:known(\[green(beetle), blue(beetle)\], \[green(beetle), inspect(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[green(beetle), inspect(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?K3, ?L3, ?M3)

| ?K3 | ?L3 | ?M3 |
| --- | --- | --- |
| \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | ?N3 | ?N3 |

### cases:known(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[green(beetle), inspect(beetle)\])

Yes.

### cases:member(inspect(beetle), \[green(beetle), inspect(beetle)\])

Yes.

### cases:member(glossy(beetle), \[green(beetle), inspect(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[green(beetle), inspect(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?O3, ?P3, ?Q3)

| ?O3 | ?P3 | ?Q3 |
| --- | --- | --- |
| \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | ?R3 | ?R3 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[green(beetle), inspect(beetle)\])

Yes.

### cases:member(matte(beetle), \[green(beetle), inspect(beetle)\])

No.

### cases:collect("\[\]", \[green(beetle), inspect(beetle)\], \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?S3, ?T3, ?U3)

| ?S3 | ?T3 | ?U3 |
| --- | --- | --- |
| \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | ?V3 | ?V3 |

### cases:reach(\[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), green(beetle), inspect(beetle)\], ?W3)

| ?W3 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(matte(beetle), \[blue(beetle), green(beetle), inspect(beetle)\])

No.

### cases:clause(matte(beetle), ?X3)

| ?X3 |
| --- |
| \[matte(beetle), glossy(beetle)\] |
| \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?Y3, ?Z3, ?A4)

| ?Y3 | ?Z3 | ?A4 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...B4]` | ?B4 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?C4, ?D4, ?E4)

| ?C4 | ?D4 | ?E4 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...F4]` | ?F4 |

### cases:known(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle)\])

Yes.
Yes.

### cases:member(green(beetle), \[blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:collect(\[\[matte(beetle), glossy(beetle)\]\], \[blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?G4, ?H4, ?I4)

| ?G4 | ?H4 | ?I4 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...J4]` | ?J4 |

### cases:known(\[matte(beetle), glossy(beetle)\], \[blue(beetle), green(beetle), inspect(beetle)\])

No.

### cases:member(?K4, \[matte(beetle), glossy(beetle)\])

| ?K4 |
| --- |
| matte(beetle) |
| glossy(beetle) |

### cases:member(?L4, \[glossy(beetle)\])

| ?L4 |
| --- |
| glossy(beetle) |

### cases:atom(matte(beetle), ?M4)

| ?M4 |
| --- |
| matte(beetle) |

### cases:atom(glossy(beetle), ?M4)

| ?M4 |
| --- |
| glossy(beetle) |

### cases:member(glossy(beetle), \[blue(beetle), green(beetle), inspect(beetle)\])

No.

### cases:atoms(\[matte(beetle), glossy(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?N4)

| ?N4 |
| --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:atoms(\[glossy(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?O4)

| ?O4 |
| --- |
| \[glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] |

### cases:collect("\[\]", \[blue(beetle), green(beetle), inspect(beetle)\], \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?P4, ?Q4, ?R4)

| ?P4 | ?Q4 | ?R4 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | ?S4 | ?S4 |

### cases:reach(\[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?T4)

| ?T4 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?U4)

| ?U4 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

No.

### cases:clause(glossy(beetle), ?V4)

| ?V4 |
| --- |
| \[matte(beetle), glossy(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| \[inspect(beetle), never blue(beetle), never glossy(beetle)\] |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?W4, ?X4, ?Y4)

| ?W4 | ?X4 | ?Y4 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | ?Z4 | ?Z4 |

### cases:known(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:member(blue(beetle), \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?A5, ?B5, ?C5)

| ?A5 | ?B5 | ?C5 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | ?D5 | ?D5 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.
Yes.

### cases:member(green(beetle), \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:collect(\[\[matte(beetle), glossy(beetle)\]\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?E5, ?F5, ?G5)

| ?E5 | ?F5 | ?G5 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | ?H5 | ?H5 |

### cases:known(\[matte(beetle), glossy(beetle)\], \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:collect("\[\]", \[matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], ?I5, ?J5, ?K5)

| ?I5 | ?J5 | ?K5 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\] | ?L5 | ?L5 |

### cases:reach(\[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?M5)

| ?M5 |
| --- |
| "\[\]" |

### cases:member(inspect(beetle), \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?N5)

| ?N5 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?O5)

| ?O5 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?P5)

| ?P5 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?Q5)

| ?Q5 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?R5)

| ?R5 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[inspect(beetle), blue(beetle), glossy(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?S5)

| ?S5 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle), glossy(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?T5)

| ?T5 |
| --- |
| "\[\]" |

### cases:reach(\[glossy(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?U5)

| ?U5 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), inspect(beetle)\], ?V5)

| ?V5 |
| --- |
| "\[\]" |

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

Yes.

### cases:next(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?W5)

| ?W5 |
| --- |
| cases:unit(never inspect(beetle)) |
| cases:split(never inspect(beetle)) |

### cases:member("\[\]", \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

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

### cases:member(\[?X5\], \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?X5 |
| --- |
| never inspect(beetle) |

### cases:member(\[?Y5\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?Z5\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?A6\], \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?B6\], \[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?C6\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?D6\], \[\[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?E6\], "\[\]")

No answers.

### cases:step(cases:unit(never inspect(beetle)), \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

Yes.

### cases:opposite(never inspect(beetle), ?F6)

| ?F6 |
| --- |
| inspect(beetle) |

### cases:branch(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), none)

Yes.

### cases:assume(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?G6)

| ?G6 |
| --- |
| \[\[never blue(beetle), never glossy(beetle)\], \[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[never inspect(beetle)\])

Yes.

### cases:member(never inspect(beetle), "\[\]")

No.

### cases:assume(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?H6)

| ?H6 |
| --- |
| \[\[never blue(beetle), never glossy(beetle)\], \[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

No.

### cases:member(never inspect(beetle), \[never blue(beetle), never glossy(beetle)\])

No.

### cases:member(never inspect(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], inspect(beetle), ?I6)

| ?I6 |
| --- |
| \[never blue(beetle), never glossy(beetle)\] |

### cases:without(\[never blue(beetle), never glossy(beetle)\], inspect(beetle), ?J6)

| ?J6 |
| --- |
| \[never blue(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], inspect(beetle), ?K6)

| ?K6 |
| --- |
| \[never glossy(beetle)\] |

### cases:without("\[\]", inspect(beetle), ?L6)

| ?L6 |
| --- |
| "\[\]" |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?M6)

| ?M6 |
| --- |
| \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

No.

### cases:member(never inspect(beetle), \[never blue(beetle), never matte(beetle)\])

No.

### cases:member(never inspect(beetle), \[never matte(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never matte(beetle)\], inspect(beetle), ?N6)

| ?N6 |
| --- |
| \[never blue(beetle), never matte(beetle)\] |

### cases:without(\[never blue(beetle), never matte(beetle)\], inspect(beetle), ?O6)

| ?O6 |
| --- |
| \[never blue(beetle), never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], inspect(beetle), ?P6)

| ?P6 |
| --- |
| \[never matte(beetle)\] |

### cases:assume(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?Q6)

| ?Q6 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

No.

### cases:member(never inspect(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never green(beetle), never glossy(beetle)\], inspect(beetle), ?R6)

| ?R6 |
| --- |
| \[never green(beetle), never glossy(beetle)\] |

### cases:without(\[never green(beetle), never glossy(beetle)\], inspect(beetle), ?S6)

| ?S6 |
| --- |
| \[never green(beetle), never glossy(beetle)\] |

### cases:assume(\[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?T6)

| ?T6 |
| --- |
| \[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

No.

### cases:member(never inspect(beetle), \[never green(beetle), never matte(beetle)\])

No.

### cases:without(\[inspect(beetle), never green(beetle), never matte(beetle)\], inspect(beetle), ?U6)

| ?U6 |
| --- |
| \[never green(beetle), never matte(beetle)\] |

### cases:without(\[never green(beetle), never matte(beetle)\], inspect(beetle), ?V6)

| ?V6 |
| --- |
| \[never green(beetle), never matte(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?W6)

| ?W6 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never inspect(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], inspect(beetle), ?X6)

| ?X6 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], inspect(beetle), ?Y6)

| ?Y6 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?Z6)

| ?Z6 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(never inspect(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], inspect(beetle), ?A7)

| ?A7 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], inspect(beetle), ?B7)

| ?B7 |
| --- |
| \[glossy(beetle)\] |

### cases:assume("\[\]", never inspect(beetle), inspect(beetle), ?C7)

| ?C7 |
| --- |
| "\[\]" |

### cases:solve(\[\[never blue(beetle), never glossy(beetle)\], \[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?D7)

| ?D7 |
| --- |
| none |

### cases:next(\[\[never blue(beetle), never glossy(beetle)\], \[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?E7)

| ?E7 |
| --- |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle), never glossy(beetle)\], \[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?F7\], \[\[never blue(beetle), never glossy(beetle)\], \[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?G7\], \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?H7\], \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?I7\], \[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:split(never blue(beetle)), \[\[never blue(beetle), never glossy(beetle)\], \[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?J7)

| ?J7 |
| --- |
| none |

### cases:opposite(never blue(beetle), ?K7)

| ?K7 |
| --- |
| blue(beetle) |

### cases:branch(\[\[never blue(beetle), never glossy(beetle)\], \[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?L7)

| ?L7 |
| --- |
| none |

### cases:assume(\[\[never blue(beetle), never glossy(beetle)\], \[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?M7)

| ?M7 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[never blue(beetle), never glossy(beetle)\])

Yes.

### cases:member(never blue(beetle), \[never glossy(beetle)\])

No.

### cases:member(never blue(beetle), "\[\]")

No.

### cases:assume(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?N7)

| ?N7 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[never blue(beetle), never matte(beetle)\])

Yes.

### cases:member(never blue(beetle), \[never matte(beetle)\])

No.

### cases:assume(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?O7)

| ?O7 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:without(\[never green(beetle), never glossy(beetle)\], blue(beetle), ?P7)

| ?P7 |
| --- |
| \[never green(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], blue(beetle), ?Q7)

| ?Q7 |
| --- |
| \[never glossy(beetle)\] |

### cases:without("\[\]", blue(beetle), ?R7)

| ?R7 |
| --- |
| "\[\]" |

### cases:assume(\[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?S7)

| ?S7 |
| --- |
| \[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[never green(beetle), never matte(beetle)\])

No.

### cases:without(\[never green(beetle), never matte(beetle)\], blue(beetle), ?T7)

| ?T7 |
| --- |
| \[never green(beetle), never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], blue(beetle), ?U7)

| ?U7 |
| --- |
| \[never matte(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?V7)

| ?V7 |
| --- |
| \[\[green(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never blue(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], blue(beetle), ?W7)

| ?W7 |
| --- |
| \[green(beetle)\] |

### cases:without(\[blue(beetle)\], blue(beetle), ?X7)

| ?X7 |
| --- |
| "\[\]" |

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?Y7)

| ?Y7 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(never blue(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], blue(beetle), ?Z7)

| ?Z7 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], blue(beetle), ?A8)

| ?A8 |
| --- |
| \[glossy(beetle)\] |

### cases:assume("\[\]", never blue(beetle), blue(beetle), ?B8)

| ?B8 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?C8)

| ?C8 |
| --- |
| none |

### cases:next(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?D8)

| ?D8 |
| --- |
| cases:unit(green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?E8\], \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?E8 |
| --- |
| green(beetle) |

### cases:member(\[?F8\], \[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?F8 |
| --- |
| green(beetle) |

### cases:member(\[?G8\], \[\[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?G8 |
| --- |
| green(beetle) |

### cases:step(cases:unit(green(beetle)), \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?H8)

| ?H8 |
| --- |
| none |

### cases:opposite(green(beetle), ?I8)

| ?I8 |
| --- |
| never green(beetle) |

### cases:branch(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?J8)

| ?J8 |
| --- |
| none |

### cases:assume(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?K8)

| ?K8 |
| --- |
| \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:member(green(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[never green(beetle), never glossy(beetle)\], never green(beetle), ?L8)

| ?L8 |
| --- |
| \[never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], never green(beetle), ?M8)

| ?M8 |
| --- |
| \[never glossy(beetle)\] |

### cases:without("\[\]", never green(beetle), ?N8)

| ?N8 |
| --- |
| "\[\]" |

### cases:assume(\[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?O8)

| ?O8 |
| --- |
| \[\[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[never green(beetle), never matte(beetle)\])

No.

### cases:member(green(beetle), \[never matte(beetle)\])

No.

### cases:without(\[never green(beetle), never matte(beetle)\], never green(beetle), ?P8)

| ?P8 |
| --- |
| \[never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], never green(beetle), ?Q8)

| ?Q8 |
| --- |
| \[never matte(beetle)\] |

### cases:assume(\[\[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?R8)

| ?R8 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[green(beetle)\])

Yes.

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?S8)

| ?S8 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(green(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], never green(beetle), ?T8)

| ?T8 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], never green(beetle), ?U8)

| ?U8 |
| --- |
| \[glossy(beetle)\] |

### cases:assume("\[\]", green(beetle), never green(beetle), ?V8)

| ?V8 |
| --- |
| "\[\]" |

### cases:solve(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?W8)

| ?W8 |
| --- |
| none |

### cases:next(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?X8)

| ?X8 |
| --- |
| cases:unit(never glossy(beetle)) |
| cases:unit(never matte(beetle)) |
| cases:split(never glossy(beetle)) |

### cases:member("\[\]", \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?Y8\], \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?Y8 |
| --- |
| never glossy(beetle) |
| never matte(beetle) |

### cases:member(\[?Z8\], \[\[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?Z8 |
| --- |
| never matte(beetle) |

### cases:step(cases:unit(never glossy(beetle)), \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?A9)

| ?A9 |
| --- |
| none |

### cases:opposite(never glossy(beetle), ?B9)

| ?B9 |
| --- |
| glossy(beetle) |

### cases:branch(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?C9)

| ?C9 |
| --- |
| none |

### cases:assume(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?D9)

| ?D9 |
| --- |
| \[\[never matte(beetle)\], \[matte(beetle)\]\] |

### cases:member(never glossy(beetle), \[never glossy(beetle)\])

Yes.

### cases:member(never glossy(beetle), "\[\]")

No.

### cases:assume(\[\[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?E9)

| ?E9 |
| --- |
| \[\[never matte(beetle)\], \[matte(beetle)\]\] |

### cases:member(never glossy(beetle), \[never matte(beetle)\])

No.

### cases:without(\[never matte(beetle)\], glossy(beetle), ?F9)

| ?F9 |
| --- |
| \[never matte(beetle)\] |

### cases:without("\[\]", glossy(beetle), ?G9)

| ?G9 |
| --- |
| "\[\]" |

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?H9)

| ?H9 |
| --- |
| \[\[matte(beetle)\]\] |

### cases:member(never glossy(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(never glossy(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], glossy(beetle), ?I9)

| ?I9 |
| --- |
| \[matte(beetle)\] |

### cases:without(\[glossy(beetle)\], glossy(beetle), ?J9)

| ?J9 |
| --- |
| "\[\]" |

### cases:assume("\[\]", never glossy(beetle), glossy(beetle), ?K9)

| ?K9 |
| --- |
| "\[\]" |

### cases:solve(\[\[never matte(beetle)\], \[matte(beetle)\]\], ?L9)

| ?L9 |
| --- |
| none |

### cases:next(\[\[never matte(beetle)\], \[matte(beetle)\]\], ?M9)

| ?M9 |
| --- |
| cases:unit(never matte(beetle)) |
| cases:unit(matte(beetle)) |
| cases:split(never matte(beetle)) |

### cases:member("\[\]", \[\[never matte(beetle)\], \[matte(beetle)\]\])

No.

### cases:member("\[\]", \[\[matte(beetle)\]\])

No.

### cases:member(\[?N9\], \[\[never matte(beetle)\], \[matte(beetle)\]\])

| ?N9 |
| --- |
| never matte(beetle) |
| matte(beetle) |

### cases:member(\[?O9\], \[\[matte(beetle)\]\])

| ?O9 |
| --- |
| matte(beetle) |

### cases:step(cases:unit(never matte(beetle)), \[\[never matte(beetle)\], \[matte(beetle)\]\], ?P9)

| ?P9 |
| --- |
| none |

### cases:opposite(never matte(beetle), ?Q9)

| ?Q9 |
| --- |
| matte(beetle) |

### cases:branch(\[\[never matte(beetle)\], \[matte(beetle)\]\], never matte(beetle), matte(beetle), ?R9)

| ?R9 |
| --- |
| none |

### cases:assume(\[\[never matte(beetle)\], \[matte(beetle)\]\], never matte(beetle), matte(beetle), ?S9)

| ?S9 |
| --- |
| \["\[\]"\] |

### cases:member(never matte(beetle), \[never matte(beetle)\])

Yes.

### cases:member(never matte(beetle), "\[\]")

No.

### cases:assume(\[\[matte(beetle)\]\], never matte(beetle), matte(beetle), ?T9)

| ?T9 |
| --- |
| \["\[\]"\] |

### cases:member(never matte(beetle), \[matte(beetle)\])

No.

### cases:without(\[matte(beetle)\], matte(beetle), ?U9)

| ?U9 |
| --- |
| "\[\]" |

### cases:without("\[\]", matte(beetle), ?V9)

| ?V9 |
| --- |
| "\[\]" |

### cases:assume("\[\]", never matte(beetle), matte(beetle), ?W9)

| ?W9 |
| --- |
| "\[\]" |

### cases:solve(\["\[\]"\], ?X9)

| ?X9 |
| --- |
| none |

### cases:next(\["\[\]"\], ?Y9)

| ?Y9 |
| --- |
| empty |

### cases:member("\[\]", \["\[\]"\])

Yes.

### cases:member(\[?Z9\], \["\[\]"\])

No answers.

### cases:step(empty, \["\[\]"\], ?A10)

| ?A10 |
| --- |
| none |

### cases:otherwise(none, \[\[never blue(beetle), never glossy(beetle)\], \[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?B10)

| ?B10 |
| --- |
| none |

### cases:branch(\[\[never blue(beetle), never glossy(beetle)\], \[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?C10)

| ?C10 |
| --- |
| none |

### cases:assume(\[\[never blue(beetle), never glossy(beetle)\], \[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?D10)

| ?D10 |
| --- |
| \[\[never glossy(beetle)\], \[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[never blue(beetle), never glossy(beetle)\])

No.

### cases:member(blue(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[never blue(beetle), never glossy(beetle)\], never blue(beetle), ?E10)

| ?E10 |
| --- |
| \[never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], never blue(beetle), ?F10)

| ?F10 |
| --- |
| \[never glossy(beetle)\] |

### cases:without("\[\]", never blue(beetle), ?G10)

| ?G10 |
| --- |
| "\[\]" |

### cases:assume(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?H10)

| ?H10 |
| --- |
| \[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[never blue(beetle), never matte(beetle)\])

No.

### cases:member(blue(beetle), \[never matte(beetle)\])

No.

### cases:without(\[never blue(beetle), never matte(beetle)\], never blue(beetle), ?I10)

| ?I10 |
| --- |
| \[never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], never blue(beetle), ?J10)

| ?J10 |
| --- |
| \[never matte(beetle)\] |

### cases:assume(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?K10)

| ?K10 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:without(\[never green(beetle), never glossy(beetle)\], never blue(beetle), ?L10)

| ?L10 |
| --- |
| \[never green(beetle), never glossy(beetle)\] |

### cases:assume(\[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?M10)

| ?M10 |
| --- |
| \[\[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[never green(beetle), never matte(beetle)\])

No.

### cases:without(\[never green(beetle), never matte(beetle)\], never blue(beetle), ?N10)

| ?N10 |
| --- |
| \[never green(beetle), never matte(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?O10)

| ?O10 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[green(beetle), blue(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle)\])

Yes.

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?P10)

| ?P10 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(blue(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], never blue(beetle), ?Q10)

| ?Q10 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], never blue(beetle), ?R10)

| ?R10 |
| --- |
| \[glossy(beetle)\] |

### cases:assume("\[\]", blue(beetle), never blue(beetle), ?S10)

| ?S10 |
| --- |
| "\[\]" |

### cases:solve(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?T10)

| ?T10 |
| --- |
| none |

### cases:next(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?U10)

| ?U10 |
| --- |
| cases:unit(never glossy(beetle)) |
| cases:unit(never matte(beetle)) |
| cases:split(never glossy(beetle)) |

### cases:member("\[\]", \[\[never glossy(beetle)\], \[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?V10\], \[\[never glossy(beetle)\], \[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?V10 |
| --- |
| never glossy(beetle) |
| never matte(beetle) |

### cases:member(\[?W10\], \[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?W10 |
| --- |
| never matte(beetle) |

### cases:member(\[?X10\], \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?Y10\], \[\[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:unit(never glossy(beetle)), \[\[never glossy(beetle)\], \[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?Z10)

| ?Z10 |
| --- |
| none |

### cases:branch(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?A11)

| ?A11 |
| --- |
| none |

### cases:assume(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?B11)

| ?B11 |
| --- |
| \[\[never matte(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle)\]\] |

### cases:assume(\[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?C11)

| ?C11 |
| --- |
| \[\[never matte(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle)\]\] |

### cases:assume(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?D11)

| ?D11 |
| --- |
| \[\[never green(beetle), never matte(beetle)\], \[matte(beetle)\]\] |

### cases:member(never glossy(beetle), \[never green(beetle), never glossy(beetle)\])

Yes.

### cases:assume(\[\[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?E11)

| ?E11 |
| --- |
| \[\[never green(beetle), never matte(beetle)\], \[matte(beetle)\]\] |

### cases:member(never glossy(beetle), \[never green(beetle), never matte(beetle)\])

No.

### cases:without(\[never green(beetle), never matte(beetle)\], glossy(beetle), ?F11)

| ?F11 |
| --- |
| \[never green(beetle), never matte(beetle)\] |

### cases:solve(\[\[never matte(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle)\]\], ?G11)

| ?G11 |
| --- |
| none |

### cases:next(\[\[never matte(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle)\]\], ?H11)

| ?H11 |
| --- |
| cases:unit(never matte(beetle)) |
| cases:unit(matte(beetle)) |
| cases:split(never matte(beetle)) |

### cases:member("\[\]", \[\[never matte(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never matte(beetle)\], \[matte(beetle)\]\])

No.

### cases:member(\[?I11\], \[\[never matte(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle)\]\])

| ?I11 |
| --- |
| never matte(beetle) |
| matte(beetle) |

### cases:member(\[?J11\], \[\[never green(beetle), never matte(beetle)\], \[matte(beetle)\]\])

| ?J11 |
| --- |
| matte(beetle) |

### cases:step(cases:unit(never matte(beetle)), \[\[never matte(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle)\]\], ?K11)

| ?K11 |
| --- |
| none |

### cases:branch(\[\[never matte(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle)\]\], never matte(beetle), matte(beetle), ?L11)

| ?L11 |
| --- |
| none |

### cases:assume(\[\[never matte(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle)\]\], never matte(beetle), matte(beetle), ?M11)

| ?M11 |
| --- |
| \["\[\]"\] |

### cases:assume(\[\[never green(beetle), never matte(beetle)\], \[matte(beetle)\]\], never matte(beetle), matte(beetle), ?N11)

| ?N11 |
| --- |
| \["\[\]"\] |

### cases:member(never matte(beetle), \[never green(beetle), never matte(beetle)\])

Yes.

### cases:possible(green(?O11))

| ?O11 |
| --- |
| beetle |

### cases:possible(matte(beetle))

Yes.

### cases:possible(glossy(beetle))

Yes.

### cases:possible(blue(?P11))

| ?P11 |
| --- |
| beetle |

### inspect(?Q11)

No answers.

### question 2(?R11, ?S11)

No answers.

### `open_case(struct('$md:inspect', T11), U11)`

No answers.

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(?V11))

No answers.

### cases:step(cases:unit(never inspect(beetle)), \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(?W11))

No answers.

### cases:branch(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), cases:open(?X11))

No answers.

### question 3(?Y11, ?Z11)

| ?Y11 | ?Z11 |
| --- | --- |
| beetle | \[blue(beetle), inspect(beetle), matte(beetle), never green(beetle)\] |

### `open_case(struct('$md:green', A12), B12)`

| ?A12 | ?B12 |
| --- | --- |
| beetle | \[blue(beetle), inspect(beetle), matte(beetle), never green(beetle)\] |

### cases:connected(green(beetle), ?C12)

| ?C12 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:reach(\[green(beetle)\], "\[\]", ?D12)

| ?D12 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", "\[\]", ?E12, ?F12, ?G12)

| ?E12 | ?F12 | ?G12 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...H12]` | ?H12 |

### cases:known(\[green(beetle), blue(beetle)\], "\[\]")

No.

### cases:atoms(\[green(beetle), blue(beetle)\], "\[\]", ?I12)

| ?I12 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:atoms(\[blue(beetle)\], "\[\]", ?J12)

| ?J12 |
| --- |
| \[blue(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", \[green(beetle), blue(beetle)\], ?K12, ?L12, ?M12)

| ?K12 | ?L12 | ?M12 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...N12]` | ?N12 |

### cases:atoms(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\], ?O12)

| ?O12 |
| --- |
| \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\], ?P12)

| ?P12 |
| --- |
| \[green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[green(beetle), blue(beetle)\], ?Q12)

| ?Q12 |
| --- |
| \[glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle)\], ?R12)

| ?R12 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?S12, ?T12, ?U12)

| ?S12 | ?T12 | ?U12 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...V12]` | ?V12 |

### cases:atoms(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?W12)

| ?W12 |
| --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle), never matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?X12)

| ?X12 |
| --- |
| \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?Y12)

| ?Y12 |
| --- |
| \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?Z12)

| ?Z12 |
| --- |
| \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?A13, ?B13, ?C13)

| ?A13 | ?B13 | ?C13 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?D13 | ?D13 |

### cases:reach(\[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[green(beetle)\], ?E13)

| ?E13 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[green(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[green(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?F13, ?G13, ?H13)

| ?F13 | ?G13 | ?H13 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], ...I13]` | ?I13 |

### cases:known(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[green(beetle)\])

No.

### cases:member(blue(beetle), \[green(beetle)\])

No.

### cases:member(glossy(beetle), \[green(beetle)\])

No.

### cases:atoms(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?J13)

| ?J13 |
| --- |
| \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle), never glossy(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?K13)

| ?K13 |
| --- |
| \[blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?L13)

| ?L13 |
| --- |
| \[glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?M13)

| ?M13 |
| --- |
| \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[green(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?N13, ?O13, ?P13)

| ?N13 | ?O13 | ?P13 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], ...Q13]` | ?Q13 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[green(beetle)\])

No.

### cases:member(matte(beetle), \[green(beetle)\])

No.

### cases:atoms(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?R13)

| ?R13 |
| --- |
| \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle), never matte(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?S13)

| ?S13 |
| --- |
| \[blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?T13)

| ?T13 |
| --- |
| \[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?U13)

| ?U13 |
| --- |
| \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[green(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?V13, ?W13, ?X13)

| ?V13 | ?W13 | ?X13 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?Y13 | ?Y13 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[green(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?Z13, ?A14, ?B14)

| ?Z13 | ?A14 | ?B14 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?C14 | ?C14 |

### cases:known(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?D14, ?E14, ?F14)

| ?D14 | ?E14 | ?F14 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?G14 | ?G14 |

### cases:reach(\[inspect(beetle), blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[inspect(beetle), green(beetle)\], ?H14)

| ?H14 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[inspect(beetle), green(beetle)\])

Yes.

### cases:reach(\[blue(beetle), matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[inspect(beetle), green(beetle)\], ?I14)

| ?I14 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[inspect(beetle), green(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[inspect(beetle), green(beetle)\], \[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?J14, ?K14, ?L14)

| ?J14 | ?K14 | ?L14 |
| --- | --- | --- |
| \[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?M14 | ?M14 |

### cases:known(\[green(beetle), blue(beetle)\], \[inspect(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[inspect(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[inspect(beetle), green(beetle)\], \[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?N14, ?O14, ?P14)

| ?N14 | ?O14 | ?P14 |
| --- | --- | --- |
| \[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?Q14 | ?Q14 |

### cases:known(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), green(beetle)\])

Yes.

### cases:member(glossy(beetle), \[inspect(beetle), green(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[inspect(beetle), green(beetle)\], \[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?R14, ?S14, ?T14)

| ?R14 | ?S14 | ?T14 |
| --- | --- | --- |
| \[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?U14 | ?U14 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), green(beetle)\])

Yes.

### cases:member(matte(beetle), \[inspect(beetle), green(beetle)\])

No.

### cases:collect("\[\]", \[inspect(beetle), green(beetle)\], \[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?V14, ?W14, ?X14)

| ?V14 | ?W14 | ?X14 |
| --- | --- | --- |
| \[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?Y14 | ?Y14 |

### cases:reach(\[matte(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[blue(beetle), inspect(beetle), green(beetle)\], ?Z14)

| ?Z14 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(matte(beetle), \[blue(beetle), inspect(beetle), green(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[blue(beetle), inspect(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?A15, ?B15, ?C15)

| ?A15 | ?B15 | ?C15 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...D15]` | ?D15 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[blue(beetle), inspect(beetle), green(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[blue(beetle), inspect(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?E15, ?F15, ?G15)

| ?E15 | ?F15 | ?G15 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...H15]` | ?H15 |

### cases:known(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[blue(beetle), inspect(beetle), green(beetle)\])

Yes.
Yes.

### cases:member(green(beetle), \[blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[matte(beetle), glossy(beetle)\]\], \[blue(beetle), inspect(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?I15, ?J15, ?K15)

| ?I15 | ?J15 | ?K15 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...L15]` | ?L15 |

### cases:known(\[matte(beetle), glossy(beetle)\], \[blue(beetle), inspect(beetle), green(beetle)\])

No.

### cases:member(glossy(beetle), \[blue(beetle), inspect(beetle), green(beetle)\])

No.

### cases:atoms(\[matte(beetle), glossy(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?M15)

| ?M15 |
| --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[glossy(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?N15)

| ?N15 |
| --- |
| \[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[blue(beetle), inspect(beetle), green(beetle)\], \[matte(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?O15, ?P15, ?Q15)

| ?O15 | ?P15 | ?Q15 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?R15 | ?R15 |

### cases:reach(\[matte(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?S15)

| ?S15 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?T15)

| ?T15 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?U15, ?V15, ?W15)

| ?U15 | ?V15 | ?W15 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?X15 | ?X15 |

### cases:known(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:member(blue(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?Y15, ?Z15, ?A16)

| ?Y15 | ?Z15 | ?A16 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?B16 | ?B16 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.
Yes.

### cases:member(green(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[matte(beetle), glossy(beetle)\]\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?C16, ?D16, ?E16)

| ?C16 | ?D16 | ?E16 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?F16 | ?F16 |

### cases:known(\[matte(beetle), glossy(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?G16, ?H16, ?I16)

| ?G16 | ?H16 | ?I16 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?J16 | ?J16 |

### cases:reach(\[inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?K16)

| ?K16 |
| --- |
| "\[\]" |

### cases:member(inspect(beetle), \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:reach(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?L16)

| ?L16 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?M16)

| ?M16 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:reach(\[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?N16)

| ?N16 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:reach(\[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?O16)

| ?O16 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\])

Yes.

### cases:reach(\[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?P16)

| ?P16 |
| --- |
| "\[\]" |

### cases:reach(\[green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?Q16)

| ?Q16 |
| --- |
| "\[\]" |

### cases:reach(\[glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?R16)

| ?R16 |
| --- |
| "\[\]" |

### cases:reach(\[green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?S16)

| ?S16 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?T16)

| ?T16 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle)\], ?U16)

| ?U16 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(?V16))

| ?V16 |
| --- |
| \[never green(beetle), blue(beetle), inspect(beetle), matte(beetle)\] |

### cases:next(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?W16)

| ?W16 |
| --- |
| cases:unit(never green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?X16\], \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?X16 |
| --- |
| never green(beetle) |

### cases:member(\[?Y16\], \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?Z16\], \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?A17\], \[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?B17\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?C17\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(?D17))

| ?D17 |
| --- |
| \[never green(beetle), blue(beetle), inspect(beetle), matte(beetle)\] |

### cases:opposite(never green(beetle), ?E17)

| ?E17 |
| --- |
| green(beetle) |

### cases:branch(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), cases:open(?F17))

| ?F17 |
| --- |
| \[never green(beetle), blue(beetle), inspect(beetle), matte(beetle)\] |

### cases:assume(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?G17)

| ?G17 |
| --- |
| \[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[never green(beetle)\])

Yes.

### cases:member(never green(beetle), "\[\]")

No.

### cases:assume(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?H17)

| ?H17 |
| --- |
| \[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never green(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], green(beetle), ?I17)

| ?I17 |
| --- |
| \[blue(beetle)\] |

### cases:without(\[blue(beetle)\], green(beetle), ?J17)

| ?J17 |
| --- |
| \[blue(beetle)\] |

### cases:without("\[\]", green(beetle), ?K17)

| ?K17 |
| --- |
| "\[\]" |

### cases:assume(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?L17)

| ?L17 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Yes.

### cases:member(never green(beetle), \[never green(beetle), never glossy(beetle)\])

Yes.

### cases:member(never green(beetle), \[never glossy(beetle)\])

No.

### cases:assume(\[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?M17)

| ?M17 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

Yes.

### cases:member(never green(beetle), \[never green(beetle), never matte(beetle)\])

Yes.

### cases:member(never green(beetle), \[never matte(beetle)\])

No.

### cases:assume(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?N17)

| ?N17 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

No.

### cases:member(never green(beetle), \[never blue(beetle), never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], green(beetle), ?O17)

| ?O17 |
| --- |
| \[inspect(beetle), never blue(beetle), never glossy(beetle)\] |

### cases:without(\[never blue(beetle), never glossy(beetle)\], green(beetle), ?P17)

| ?P17 |
| --- |
| \[never blue(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], green(beetle), ?Q17)

| ?Q17 |
| --- |
| \[never glossy(beetle)\] |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?R17)

| ?R17 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

No.

### cases:member(never green(beetle), \[never blue(beetle), never matte(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never matte(beetle)\], green(beetle), ?S17)

| ?S17 |
| --- |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:without(\[never blue(beetle), never matte(beetle)\], green(beetle), ?T17)

| ?T17 |
| --- |
| \[never blue(beetle), never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], green(beetle), ?U17)

| ?U17 |
| --- |
| \[never matte(beetle)\] |

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?V17)

| ?V17 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(never green(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], green(beetle), ?W17)

| ?W17 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], green(beetle), ?X17)

| ?X17 |
| --- |
| \[glossy(beetle)\] |

### cases:assume("\[\]", never green(beetle), green(beetle), ?Y17)

| ?Y17 |
| --- |
| "\[\]" |

### cases:solve(\[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?Z17)

| ?Z17 |
| --- |
| cases:open(\[blue(beetle), inspect(beetle), matte(beetle)\]) |

### cases:next(\[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?A18)

| ?A18 |
| --- |
| cases:unit(blue(beetle)) |
| cases:split(blue(beetle)) |

### cases:member("\[\]", \[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?B18\], \[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?B18 |
| --- |
| blue(beetle) |

### cases:step(cases:unit(blue(beetle)), \[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?C18)

| ?C18 |
| --- |
| cases:open(\[blue(beetle), inspect(beetle), matte(beetle)\]) |

### cases:opposite(blue(beetle), ?D18)

| ?D18 |
| --- |
| never blue(beetle) |

### cases:branch(\[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?E18)

| ?E18 |
| --- |
| cases:open(\[blue(beetle), inspect(beetle), matte(beetle)\]) |

### cases:assume(\[\[blue(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?F18)

| ?F18 |
| --- |
| \[\[inspect(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?G18)

| ?G18 |
| --- |
| \[\[inspect(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], never blue(beetle), ?H18)

| ?H18 |
| --- |
| \[inspect(beetle), never glossy(beetle)\] |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?I18)

| ?I18 |
| --- |
| \[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never matte(beetle)\], never blue(beetle), ?J18)

| ?J18 |
| --- |
| \[inspect(beetle), never matte(beetle)\] |

### cases:solve(\[\[inspect(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?K18)

| ?K18 |
| --- |
| cases:open(\[inspect(beetle), matte(beetle)\]) |

### cases:next(\[\[inspect(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?L18)

| ?L18 |
| --- |
| cases:split(inspect(beetle)) |

### cases:member("\[\]", \[\[inspect(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?M18\], \[\[inspect(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?N18\], \[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:split(inspect(beetle)), \[\[inspect(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?O18)

| ?O18 |
| --- |
| cases:open(\[inspect(beetle), matte(beetle)\]) |

### cases:opposite(inspect(beetle), ?P18)

| ?P18 |
| --- |
| never inspect(beetle) |

### cases:branch(\[\[inspect(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], inspect(beetle), never inspect(beetle), ?Q18)

| ?Q18 |
| --- |
| cases:open(\[inspect(beetle), matte(beetle)\]) |

### cases:assume(\[\[inspect(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], inspect(beetle), never inspect(beetle), ?R18)

| ?R18 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[inspect(beetle), never glossy(beetle)\])

Yes.

### cases:member(inspect(beetle), \[never glossy(beetle)\])

No.

### cases:assume(\[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], inspect(beetle), never inspect(beetle), ?S18)

| ?S18 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[inspect(beetle), never matte(beetle)\])

Yes.

### cases:member(inspect(beetle), \[never matte(beetle)\])

No.

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], inspect(beetle), never inspect(beetle), ?T18)

| ?T18 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(inspect(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], never inspect(beetle), ?U18)

| ?U18 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], never inspect(beetle), ?V18)

| ?V18 |
| --- |
| \[glossy(beetle)\] |

### cases:without("\[\]", never inspect(beetle), ?W18)

| ?W18 |
| --- |
| "\[\]" |

### cases:assume("\[\]", inspect(beetle), never inspect(beetle), ?X18)

| ?X18 |
| --- |
| "\[\]" |

### cases:solve(\[\[matte(beetle), glossy(beetle)\]\], ?Y18)

| ?Y18 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:next(\[\[matte(beetle), glossy(beetle)\]\], ?Z18)

| ?Z18 |
| --- |
| cases:split(matte(beetle)) |

### cases:step(cases:split(matte(beetle)), \[\[matte(beetle), glossy(beetle)\]\], ?A19)

| ?A19 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:opposite(matte(beetle), ?B19)

| ?B19 |
| --- |
| never matte(beetle) |

### cases:branch(\[\[matte(beetle), glossy(beetle)\]\], matte(beetle), never matte(beetle), ?C19)

| ?C19 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], matte(beetle), never matte(beetle), ?D19)

| ?D19 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[matte(beetle), glossy(beetle)\])

Yes.

### cases:member(matte(beetle), \[glossy(beetle)\])

No.

### cases:assume("\[\]", matte(beetle), never matte(beetle), ?E19)

| ?E19 |
| --- |
| "\[\]" |

### cases:solve("\[\]", ?F19)

| ?F19 |
| --- |
| cases:open("\[\]") |

### cases:otherwise(cases:open(\[matte(beetle)\]), \[\[matte(beetle), glossy(beetle)\]\], matte(beetle), never matte(beetle), ?G19)

| ?G19 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:otherwise(cases:open(\[inspect(beetle), matte(beetle)\]), \[\[inspect(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], inspect(beetle), never inspect(beetle), ?H19)

| ?H19 |
| --- |
| cases:open(\[inspect(beetle), matte(beetle)\]) |

### cases:member(?I19, \[never green(beetle), blue(beetle), inspect(beetle), matte(beetle)\])

| ?I19 |
| --- |
| never green(beetle) |
| blue(beetle) |
| inspect(beetle) |
| matte(beetle) |

### cases:member(?J19, \[blue(beetle), inspect(beetle), matte(beetle)\])

| ?J19 |
| --- |
| blue(beetle) |
| inspect(beetle) |
| matte(beetle) |

### cases:member(?K19, \[inspect(beetle), matte(beetle)\])

| ?K19 |
| --- |
| inspect(beetle) |
| matte(beetle) |

### cases:member(?L19, \[matte(beetle)\])

| ?L19 |
| --- |
| matte(beetle) |

### certain inspect(beetle)

Yes.

### cases:possible(inspect(beetle))

Yes.

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:branch(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), none)

No.

### certain matte(beetle)

No.

### cases:connected(matte(beetle), ?M19)

| ?M19 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:reach(\[matte(beetle)\], "\[\]", ?N19)

| ?N19 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], "\[\]", "\[\]", ?O19, ?P19, ?Q19)

| ?O19 | ?P19 | ?Q19 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...R19]` | ?R19 |

### cases:atoms(\[inspect(beetle), never blue(beetle), never matte(beetle)\], "\[\]", ?S19)

| ?S19 |
| --- |
| \[inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never blue(beetle), never matte(beetle)\], "\[\]", ?T19)

| ?T19 |
| --- |
| \[blue(beetle), matte(beetle)\] |

### cases:atoms(\[never matte(beetle)\], "\[\]", ?U19)

| ?U19 |
| --- |
| \[matte(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], "\[\]", \[inspect(beetle), blue(beetle), matte(beetle)\], ?V19, ?W19, ?X19)

| ?V19 | ?W19 | ?X19 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...Y19]` | ?Y19 |

### cases:atoms(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle)\], ?Z19)

| ?Z19 |
| --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never green(beetle), never matte(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle)\], ?A20)

| ?A20 |
| --- |
| \[green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle)\], ?B20)

| ?B20 |
| --- |
| \[matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), blue(beetle), matte(beetle)\], ?C20)

| ?C20 |
| --- |
| \[inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect(\[\[matte(beetle), glossy(beetle)\]\], "\[\]", \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?D20, ?E20, ?F20)

| ?D20 | ?E20 | ?F20 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...G20]` | ?G20 |

### cases:known(\[matte(beetle), glossy(beetle)\], "\[\]")

No.

### cases:atoms(\[matte(beetle), glossy(beetle)\], \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?H20)

| ?H20 |
| --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[glossy(beetle)\], \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?I20)

| ?I20 |
| --- |
| \[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?J20)

| ?J20 |
| --- |
| \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect("\[\]", "\[\]", \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?K20, ?L20, ?M20)

| ?K20 | ?L20 | ?M20 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?N20 | ?N20 |

### cases:reach(\[matte(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle)\], ?O20)

| ?O20 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(matte(beetle), \[matte(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle)\], ?P20)

| ?P20 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(glossy(beetle), \[matte(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[matte(beetle)\], \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?Q20, ?R20, ?S20)

| ?Q20 | ?R20 | ?S20 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], ...T20]` | ?T20 |

### cases:known(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle)\])

No.

### cases:member(inspect(beetle), \[matte(beetle)\])

No.

### cases:member(blue(beetle), \[matte(beetle)\])

No.

### cases:atoms(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?U20)

| ?U20 |
| --- |
| \[inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never blue(beetle), never glossy(beetle)\], \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?V20)

| ?V20 |
| --- |
| \[blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?W20)

| ?W20 |
| --- |
| \[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[matte(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?X20, ?Y20, ?Z20)

| ?X20 | ?Y20 | ?Z20 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], ...A21]` | ?A21 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle)\])

No.

### cases:member(green(beetle), \[matte(beetle)\])

No.

### cases:atoms(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?B21)

| ?B21 |
| --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never green(beetle), never glossy(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?C21)

| ?C21 |
| --- |
| \[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?D21)

| ?D21 |
| --- |
| \[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?E21)

| ?E21 |
| --- |
| \[inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect(\[\[matte(beetle), glossy(beetle)\]\], \[matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?F21, ?G21, ?H21)

| ?F21 | ?G21 | ?H21 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?I21 | ?I21 |

### cases:known(\[matte(beetle), glossy(beetle)\], \[matte(beetle)\])

Yes.

### cases:collect("\[\]", \[matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?J21, ?K21, ?L21)

| ?J21 | ?K21 | ?L21 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?M21 | ?M21 |

### cases:reach(\[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle)\], ?N21)

| ?N21 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(inspect(beetle), \[glossy(beetle), matte(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[glossy(beetle), matte(beetle)\], \[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?O21, ?P21, ?Q21)

| ?O21 | ?P21 | ?Q21 |
| --- | --- | --- |
| \[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?R21 | ?R21 |

### cases:known(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[glossy(beetle), matte(beetle)\])

Yes.

### cases:member(blue(beetle), \[glossy(beetle), matte(beetle)\])

No.

### cases:member(glossy(beetle), \[glossy(beetle), matte(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[glossy(beetle), matte(beetle)\], \[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?S21, ?T21, ?U21)

| ?S21 | ?T21 | ?U21 |
| --- | --- | --- |
| \[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?V21 | ?V21 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[glossy(beetle), matte(beetle)\])

Yes.

### cases:member(matte(beetle), \[glossy(beetle), matte(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[glossy(beetle), matte(beetle)\], \[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?W21, ?X21, ?Y21)

| ?W21 | ?X21 | ?Y21 |
| --- | --- | --- |
| \[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?Z21 | ?Z21 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[glossy(beetle), matte(beetle)\])

Yes.

### cases:member(green(beetle), \[glossy(beetle), matte(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[glossy(beetle), matte(beetle)\], \[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?A22, ?B22, ?C22)

| ?A22 | ?B22 | ?C22 |
| --- | --- | --- |
| \[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?D22 | ?D22 |

### cases:known(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[glossy(beetle), matte(beetle)\])

Yes.

### cases:collect("\[\]", \[glossy(beetle), matte(beetle)\], \[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?E22, ?F22, ?G22)

| ?E22 | ?F22 | ?G22 |
| --- | --- | --- |
| \[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?H22 | ?H22 |

### cases:reach(\[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[inspect(beetle), glossy(beetle), matte(beetle)\], ?I22)

| ?I22 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(green(beetle), \[inspect(beetle), glossy(beetle), matte(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle), glossy(beetle), matte(beetle)\], \[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?J22, ?K22, ?L22)

| ?J22 | ?K22 | ?L22 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...M22]` | ?M22 |

### cases:known(\[green(beetle), blue(beetle)\], \[inspect(beetle), glossy(beetle), matte(beetle)\])

No.

### cases:member(blue(beetle), \[inspect(beetle), glossy(beetle), matte(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?N22)

| ?N22 |
| --- |
| \[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?O22)

| ?O22 |
| --- |
| \[blue(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms("\[\]", \[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?P22)

| ?P22 |
| --- |
| \[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle), glossy(beetle), matte(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?Q22, ?R22, ?S22)

| ?Q22 | ?R22 | ?S22 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?T22 | ?T22 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:member(glossy(beetle), \[inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle), glossy(beetle), matte(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?U22, ?V22, ?W22)

| ?U22 | ?V22 | ?W22 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?X22 | ?X22 |

### cases:known(\[inspect(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.
Yes.

### cases:member(matte(beetle), \[inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:collect("\[\]", \[inspect(beetle), glossy(beetle), matte(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?Y22, ?Z22, ?A23)

| ?Y22 | ?Z22 | ?A23 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?B23 | ?B23 |

### cases:reach(\[green(beetle), blue(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?C23)

| ?C23 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:reach(\[blue(beetle), glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?D23)

| ?D23 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], \[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?E23, ?F23, ?G23)

| ?E23 | ?F23 | ?G23 |
| --- | --- | --- |
| \[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?H23 | ?H23 |

### cases:known(\[green(beetle), blue(beetle)\], \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], \[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?I23, ?J23, ?K23)

| ?I23 | ?J23 | ?K23 |
| --- | --- | --- |
| \[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?L23 | ?L23 |

### cases:known(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:member(glossy(beetle), \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\]\], \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], \[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?M23, ?N23, ?O23)

| ?M23 | ?N23 | ?O23 |
| --- | --- | --- |
| \[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?P23 | ?P23 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.
Yes.

### cases:member(matte(beetle), \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], \[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?Q23, ?R23, ?S23)

| ?Q23 | ?R23 | ?S23 |
| --- | --- | --- |
| \[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?T23 | ?T23 |

### cases:reach(\[glossy(beetle), inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?U23)

| ?U23 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:reach(\[inspect(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?V23)

| ?V23 |
| --- |
| "\[\]" |

### cases:member(inspect(beetle), \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:reach(\[blue(beetle), glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?W23)

| ?W23 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?X23)

| ?X23 |
| --- |
| "\[\]" |

### cases:reach(\[inspect(beetle), green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?Y23)

| ?Y23 |
| --- |
| "\[\]" |

### cases:reach(\[green(beetle), matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?Z23)

| ?Z23 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:reach(\[matte(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?A24)

| ?A24 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\])

Yes.

### cases:reach(\[inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?B24)

| ?B24 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?C24)

| ?C24 |
| --- |
| "\[\]" |

### cases:reach(\[matte(beetle)\], \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?D24)

| ?D24 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[blue(beetle), green(beetle), inspect(beetle), glossy(beetle), matte(beetle)\], ?E24)

| ?E24 |
| --- |
| "\[\]" |

### cases:solve(\[\[never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:next(\[\[never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], ?F24)

| ?F24 |
| --- |
| cases:unit(never matte(beetle)) |
| cases:split(never matte(beetle)) |

### cases:member("\[\]", \[\[never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?G24\], \[\[never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?G24 |
| --- |
| never matte(beetle) |

### cases:member(\[?H24\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?I24\], \[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?J24\], \[\[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?K24\], \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?L24\], \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?M24\], \[\[green(beetle), blue(beetle)\]\])

No answers.

### cases:step(cases:unit(never matte(beetle)), \[\[never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:branch(\[\[never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), none)

No.

### cases:assume(\[\[never matte(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?N24)

| ?N24 |
| --- |
| \[\[glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?O24)

| ?O24 |
| --- |
| \[\[glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Yes.

### cases:member(never matte(beetle), \[never blue(beetle), never matte(beetle)\])

Yes.

### cases:assume(\[\[inspect(beetle), never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?P24)

| ?P24 |
| --- |
| \[\[glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never matte(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

Yes.

### cases:assume(\[\[matte(beetle), glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?Q24)

| ?Q24 |
| --- |
| \[\[glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never matte(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(never matte(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], matte(beetle), ?R24)

| ?R24 |
| --- |
| \[glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], matte(beetle), ?S24)

| ?S24 |
| --- |
| \[glossy(beetle)\] |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?T24)

| ?T24 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never matte(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

No.

### cases:member(never matte(beetle), \[never blue(beetle), never glossy(beetle)\])

No.

### cases:member(never matte(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], matte(beetle), ?U24)

| ?U24 |
| --- |
| \[inspect(beetle), never blue(beetle), never glossy(beetle)\] |

### cases:without(\[never blue(beetle), never glossy(beetle)\], matte(beetle), ?V24)

| ?V24 |
| --- |
| \[never blue(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], matte(beetle), ?W24)

| ?W24 |
| --- |
| \[never glossy(beetle)\] |

### cases:assume(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?X24)

| ?X24 |
| --- |
| \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never matte(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

No.

### cases:member(never matte(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never green(beetle), never glossy(beetle)\], matte(beetle), ?Y24)

| ?Y24 |
| --- |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:without(\[never green(beetle), never glossy(beetle)\], matte(beetle), ?Z24)

| ?Z24 |
| --- |
| \[never green(beetle), never glossy(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?A25)

| ?A25 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(never matte(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never matte(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], matte(beetle), ?B25)

| ?B25 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], matte(beetle), ?C25)

| ?C25 |
| --- |
| \[blue(beetle)\] |

### cases:solve(\[\[glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], ?D25)

| ?D25 |
| --- |
| cases:open(\[glossy(beetle), inspect(beetle), green(beetle)\]) |

### cases:next(\[\[glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], ?E25)

| ?E25 |
| --- |
| cases:unit(glossy(beetle)) |
| cases:split(glossy(beetle)) |

### cases:member("\[\]", \[\[glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?F25\], \[\[glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?F25 |
| --- |
| glossy(beetle) |

### cases:step(cases:unit(glossy(beetle)), \[\[glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], ?G25)

| ?G25 |
| --- |
| cases:open(\[glossy(beetle), inspect(beetle), green(beetle)\]) |

### cases:opposite(glossy(beetle), ?H25)

| ?H25 |
| --- |
| never glossy(beetle) |

### cases:branch(\[\[glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], glossy(beetle), never glossy(beetle), ?I25)

| ?I25 |
| --- |
| cases:open(\[glossy(beetle), inspect(beetle), green(beetle)\]) |

### cases:assume(\[\[glossy(beetle)\], \[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], glossy(beetle), never glossy(beetle), ?J25)

| ?J25 |
| --- |
| \[\[inspect(beetle), never blue(beetle)\], \[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(glossy(beetle), \[glossy(beetle)\])

Yes.

### cases:assume(\[\[inspect(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], glossy(beetle), never glossy(beetle), ?K25)

| ?K25 |
| --- |
| \[\[inspect(beetle), never blue(beetle)\], \[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(glossy(beetle), \[inspect(beetle), never blue(beetle), never glossy(beetle)\])

No.

### cases:member(glossy(beetle), \[never blue(beetle), never glossy(beetle)\])

No.

### cases:member(glossy(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never glossy(beetle)\], never glossy(beetle), ?L25)

| ?L25 |
| --- |
| \[inspect(beetle), never blue(beetle)\] |

### cases:without(\[never blue(beetle), never glossy(beetle)\], never glossy(beetle), ?M25)

| ?M25 |
| --- |
| \[never blue(beetle)\] |

### cases:without(\[never glossy(beetle)\], never glossy(beetle), ?N25)

| ?N25 |
| --- |
| "\[\]" |

### cases:without("\[\]", never glossy(beetle), ?O25)

| ?O25 |
| --- |
| "\[\]" |

### cases:assume(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\]\], glossy(beetle), never glossy(beetle), ?P25)

| ?P25 |
| --- |
| \[\[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

No.

### cases:member(glossy(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never green(beetle), never glossy(beetle)\], never glossy(beetle), ?Q25)

| ?Q25 |
| --- |
| \[inspect(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle), never glossy(beetle)\], never glossy(beetle), ?R25)

| ?R25 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], glossy(beetle), never glossy(beetle), ?S25)

| ?S25 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(glossy(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(glossy(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], never glossy(beetle), ?T25)

| ?T25 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], never glossy(beetle), ?U25)

| ?U25 |
| --- |
| \[blue(beetle)\] |

### cases:assume("\[\]", glossy(beetle), never glossy(beetle), ?V25)

| ?V25 |
| --- |
| "\[\]" |

### cases:solve(\[\[inspect(beetle), never blue(beetle)\], \[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?W25)

| ?W25 |
| --- |
| cases:open(\[inspect(beetle), green(beetle)\]) |

### cases:next(\[\[inspect(beetle), never blue(beetle)\], \[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?X25)

| ?X25 |
| --- |
| cases:split(inspect(beetle)) |

### cases:member("\[\]", \[\[inspect(beetle), never blue(beetle)\], \[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?Y25\], \[\[inspect(beetle), never blue(beetle)\], \[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?Z25\], \[\[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:step(cases:split(inspect(beetle)), \[\[inspect(beetle), never blue(beetle)\], \[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?A26)

| ?A26 |
| --- |
| cases:open(\[inspect(beetle), green(beetle)\]) |

### cases:branch(\[\[inspect(beetle), never blue(beetle)\], \[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], inspect(beetle), never inspect(beetle), ?B26)

| ?B26 |
| --- |
| cases:open(\[inspect(beetle), green(beetle)\]) |

### cases:assume(\[\[inspect(beetle), never blue(beetle)\], \[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], inspect(beetle), never inspect(beetle), ?C26)

| ?C26 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(inspect(beetle), \[inspect(beetle), never blue(beetle)\])

Yes.

### cases:member(inspect(beetle), \[never blue(beetle)\])

No.

### cases:assume(\[\[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], inspect(beetle), never inspect(beetle), ?D26)

| ?D26 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(inspect(beetle), \[inspect(beetle), never green(beetle)\])

Yes.

### cases:member(inspect(beetle), \[never green(beetle)\])

No.

### cases:assume(\[\[green(beetle), blue(beetle)\]\], inspect(beetle), never inspect(beetle), ?E26)

| ?E26 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(inspect(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(inspect(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], never inspect(beetle), ?F26)

| ?F26 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], never inspect(beetle), ?G26)

| ?G26 |
| --- |
| \[blue(beetle)\] |

### cases:solve(\[\[green(beetle), blue(beetle)\]\], ?H26)

| ?H26 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:next(\[\[green(beetle), blue(beetle)\]\], ?I26)

| ?I26 |
| --- |
| cases:split(green(beetle)) |

### cases:step(cases:split(green(beetle)), \[\[green(beetle), blue(beetle)\]\], ?J26)

| ?J26 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:branch(\[\[green(beetle), blue(beetle)\]\], green(beetle), never green(beetle), ?K26)

| ?K26 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], green(beetle), never green(beetle), ?L26)

| ?L26 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), blue(beetle)\])

Yes.

### cases:member(green(beetle), \[blue(beetle)\])

No.

### cases:otherwise(cases:open(\[green(beetle)\]), \[\[green(beetle), blue(beetle)\]\], green(beetle), never green(beetle), ?M26)

| ?M26 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:otherwise(cases:open(\[inspect(beetle), green(beetle)\]), \[\[inspect(beetle), never blue(beetle)\], \[inspect(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], inspect(beetle), never inspect(beetle), ?N26)

| ?N26 |
| --- |
| cases:open(\[inspect(beetle), green(beetle)\]) |
