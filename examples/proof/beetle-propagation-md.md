# Proof in Logic Markdown

## Answers

### certain varnished(?car)

| car |
| --- |
| beetle |

### open matte(?car)

| car | open case |
| --- | --- |
| beetle | blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle) |

### open glossy(?car)

| car | open case |
| --- | --- |
| beetle | green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle) |

## Steps

### question 1(beetle)

Clause 7, line 47:

| ?car |
| --- |
| beetle |

- certain varnished(beetle)

### certain varnished(beetle)

Clause 68:

| `A` | `Cs` |
| --- | --- |
| varnished(beetle) | \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

- cases:possible(varnished(beetle))
- cases:connected(varnished(beetle), \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])
- cases:solve(\[\[never varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], none)

### cases:possible(varnished(beetle))

Clause 20, line 37:

| ?car |
| --- |
| beetle |

- cases:possible(matte(beetle))

### cases:possible(matte(beetle))

Clause 18, line 27:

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

### cases:connected(varnished(beetle), \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

Clause 56:

| `A` | `Cs` |
| --- | --- |
| varnished(beetle) | \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

- cases:reach(\[varnished(beetle)\], "\[\]", \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:reach(\[varnished(beetle)\], "\[\]", \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| varnished(beetle) | "\[\]" | "\[\]" | \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] | ?A | \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\] | \[varnished(beetle), matte(beetle), varnished(beetle), glossy(beetle)\] | \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

- not cases:member(varnished(beetle), "\[\]")
- `findall_sorted(A, struct('cases:clause', struct('$md:varnished', 'beetle'), A), [[struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\], "\[\]", "\[\]", \[varnished(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])
- cases:reach(\[varnished(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], \[varnished(beetle)\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:reach(\[varnished(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], \[varnished(beetle)\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| varnished(beetle) | \[matte(beetle), varnished(beetle), glossy(beetle)\] | \[varnished(beetle)\] | \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

- cases:member(varnished(beetle), \[varnished(beetle)\])
- cases:reach(\[matte(beetle), varnished(beetle), glossy(beetle)\], \[varnished(beetle)\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:reach(\[matte(beetle), varnished(beetle), glossy(beetle)\], \[varnished(beetle)\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| matte(beetle) | \[varnished(beetle), glossy(beetle)\] | \[varnished(beetle)\] | \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] | ?B | \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\]\] | \[matte(beetle), green(beetle), varnished(beetle), glossy(beetle)\] | \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

- not cases:member(matte(beetle), \[varnished(beetle)\])
- `findall_sorted(B, struct('cases:clause', struct('$md:matte', 'beetle'), B), [[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\]\], \[varnished(beetle)\], \[varnished(beetle), glossy(beetle)\], \[matte(beetle), green(beetle), varnished(beetle), glossy(beetle)\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])
- cases:reach(\[matte(beetle), green(beetle), varnished(beetle), glossy(beetle)\], \[matte(beetle), varnished(beetle)\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:reach(\[matte(beetle), green(beetle), varnished(beetle), glossy(beetle)\], \[matte(beetle), varnished(beetle)\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| matte(beetle) | \[green(beetle), varnished(beetle), glossy(beetle)\] | \[matte(beetle), varnished(beetle)\] | \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

- cases:member(matte(beetle), \[matte(beetle), varnished(beetle)\])
- cases:reach(\[green(beetle), varnished(beetle), glossy(beetle)\], \[matte(beetle), varnished(beetle)\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:reach(\[green(beetle), varnished(beetle), glossy(beetle)\], \[matte(beetle), varnished(beetle)\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[varnished(beetle), glossy(beetle)\] | \[matte(beetle), varnished(beetle)\] | \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] | ?C | \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] | \[green(beetle), blue(beetle), varnished(beetle), glossy(beetle)\] | \[\[glossy(beetle), never blue(beetle)\]\] |

- not cases:member(green(beetle), \[matte(beetle), varnished(beetle)\])
- `findall_sorted(C, struct('cases:clause', struct('$md:green', 'beetle'), C), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], \[matte(beetle), varnished(beetle)\], \[varnished(beetle), glossy(beetle)\], \[green(beetle), blue(beetle), varnished(beetle), glossy(beetle)\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], \[\[glossy(beetle), never blue(beetle)\]\])
- cases:reach(\[green(beetle), blue(beetle), varnished(beetle), glossy(beetle)\], \[green(beetle), matte(beetle), varnished(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\])

### cases:reach(\[green(beetle), blue(beetle), varnished(beetle), glossy(beetle)\], \[green(beetle), matte(beetle), varnished(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), varnished(beetle), glossy(beetle)\] | \[green(beetle), matte(beetle), varnished(beetle)\] | \[\[glossy(beetle), never blue(beetle)\]\] |

- cases:member(green(beetle), \[green(beetle), matte(beetle), varnished(beetle)\])
- cases:reach(\[blue(beetle), varnished(beetle), glossy(beetle)\], \[green(beetle), matte(beetle), varnished(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\])

### cases:reach(\[blue(beetle), varnished(beetle), glossy(beetle)\], \[green(beetle), matte(beetle), varnished(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[varnished(beetle), glossy(beetle)\] | \[green(beetle), matte(beetle), varnished(beetle)\] | \[\[glossy(beetle), never blue(beetle)\]\] | ?D | \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[glossy(beetle), blue(beetle), varnished(beetle), glossy(beetle)\] | "\[\]" |

- not cases:member(blue(beetle), \[green(beetle), matte(beetle), varnished(beetle)\])
- `findall_sorted(D, struct('cases:clause', struct('$md:blue', 'beetle'), D), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- cases:collect(\[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[green(beetle), matte(beetle), varnished(beetle)\], \[varnished(beetle), glossy(beetle)\], \[glossy(beetle), blue(beetle), varnished(beetle), glossy(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\], "\[\]")
- cases:reach(\[glossy(beetle), blue(beetle), varnished(beetle), glossy(beetle)\], \[blue(beetle), green(beetle), matte(beetle), varnished(beetle)\], "\[\]")

### cases:reach(\[glossy(beetle), blue(beetle), varnished(beetle), glossy(beetle)\], \[blue(beetle), green(beetle), matte(beetle), varnished(beetle)\], "\[\]")

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| glossy(beetle) | \[blue(beetle), varnished(beetle), glossy(beetle)\] | \[blue(beetle), green(beetle), matte(beetle), varnished(beetle)\] | "\[\]" | ?E | \[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] | \[blue(beetle), varnished(beetle), glossy(beetle)\] | "\[\]" |

- not cases:member(glossy(beetle), \[blue(beetle), green(beetle), matte(beetle), varnished(beetle)\])
- `findall_sorted(E, struct('cases:clause', struct('$md:glossy', 'beetle'), E), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))]])`
- cases:collect(\[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], \[blue(beetle), green(beetle), matte(beetle), varnished(beetle)\], \[blue(beetle), varnished(beetle), glossy(beetle)\], \[blue(beetle), varnished(beetle), glossy(beetle)\], "\[\]", "\[\]")
- cases:reach(\[blue(beetle), varnished(beetle), glossy(beetle)\], \[glossy(beetle), blue(beetle), green(beetle), matte(beetle), varnished(beetle)\], "\[\]")

### cases:possible(blue(beetle))

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(glossy(beetle))

Clause 19, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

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

### cases:clause(matte(beetle), \[matte(beetle), never green(beetle)\])

Clause 18, line 27:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(green(beetle), \[matte(beetle), never green(beetle)\])

Clause 18, line 27:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(glossy(beetle), \[glossy(beetle), never blue(beetle)\])

Clause 19, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(blue(beetle), \[glossy(beetle), never blue(beetle)\])

Clause 19, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(varnished(beetle), \[varnished(beetle), never matte(beetle)\])

Clause 20, line 37:

| ?car |
| --- |
| beetle |

- cases:possible(matte(beetle))

### cases:clause(matte(beetle), \[varnished(beetle), never matte(beetle)\])

Clause 20, line 37:

| ?car |
| --- |
| beetle |

- cases:possible(matte(beetle))

### cases:clause(varnished(beetle), \[varnished(beetle), never glossy(beetle)\])

Clause 21, line 41:

| ?car |
| --- |
| beetle |

- cases:possible(glossy(beetle))

### cases:clause(glossy(beetle), \[varnished(beetle), never glossy(beetle)\])

Clause 21, line 41:

| ?car |
| --- |
| beetle |

- cases:possible(glossy(beetle))

### question 2(beetle, \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

Clause 9, line 48:

| ?car | `V1` |
| --- | --- |
| beetle | \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] |

- open matte(beetle)

### open matte(beetle)

Clause 70:

| `A` | `Case` | `Cs` | `Ls` | `L` |
| --- | --- | --- | --- | --- |
| matte(beetle) | \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] | \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle), varnished(beetle)\] | ?F |

- cases:possible(matte(beetle))
- cases:connected(matte(beetle), \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(\[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle), varnished(beetle)\]))
- `findall_sorted(F, struct('cases:member', F, [never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:varnished', 'beetle')]), [struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:varnished', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`

### cases:connected(matte(beetle), \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 56:

| `A` | `Cs` |
| --- | --- |
| matte(beetle) | \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:reach(\[matte(beetle)\], "\[\]", \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[matte(beetle)\], "\[\]", \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| matte(beetle) | "\[\]" | "\[\]" | \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | ?G | \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\]\] | \[varnished(beetle), matte(beetle), matte(beetle), green(beetle)\] | \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

- not cases:member(matte(beetle), "\[\]")
- `findall_sorted(G, struct('cases:clause', struct('$md:matte', 'beetle'), G), [[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\]\], "\[\]", "\[\]", \[varnished(beetle), matte(beetle), matte(beetle), green(beetle)\], \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:reach(\[varnished(beetle), matte(beetle), matte(beetle), green(beetle)\], \[matte(beetle)\], \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[varnished(beetle), matte(beetle), matte(beetle), green(beetle)\], \[matte(beetle)\], \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| varnished(beetle) | \[matte(beetle), matte(beetle), green(beetle)\] | \[matte(beetle)\] | \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | ?H | \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\] | \[varnished(beetle), glossy(beetle), matte(beetle), matte(beetle), green(beetle)\] | \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

- not cases:member(varnished(beetle), \[matte(beetle)\])
- `findall_sorted(H, struct('cases:clause', struct('$md:varnished', 'beetle'), H), [[struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\], \[matte(beetle)\], \[matte(beetle), matte(beetle), green(beetle)\], \[varnished(beetle), glossy(beetle), matte(beetle), matte(beetle), green(beetle)\], \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:reach(\[varnished(beetle), glossy(beetle), matte(beetle), matte(beetle), green(beetle)\], \[varnished(beetle), matte(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[varnished(beetle), glossy(beetle), matte(beetle), matte(beetle), green(beetle)\], \[varnished(beetle), matte(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| varnished(beetle) | \[glossy(beetle), matte(beetle), matte(beetle), green(beetle)\] | \[varnished(beetle), matte(beetle)\] | \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:member(varnished(beetle), \[varnished(beetle), matte(beetle)\])
- cases:reach(\[glossy(beetle), matte(beetle), matte(beetle), green(beetle)\], \[varnished(beetle), matte(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[glossy(beetle), matte(beetle), matte(beetle), green(beetle)\], \[varnished(beetle), matte(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| glossy(beetle) | \[matte(beetle), matte(beetle), green(beetle)\] | \[varnished(beetle), matte(beetle)\] | \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | ?I | \[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] | \[glossy(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\] | \[\[green(beetle), blue(beetle)\]\] |

- not cases:member(glossy(beetle), \[varnished(beetle), matte(beetle)\])
- `findall_sorted(I, struct('cases:clause', struct('$md:glossy', 'beetle'), I), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))]])`
- cases:collect(\[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], \[varnished(beetle), matte(beetle)\], \[matte(beetle), matte(beetle), green(beetle)\], \[glossy(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])
- cases:reach(\[glossy(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:reach(\[glossy(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| glossy(beetle) | \[blue(beetle), matte(beetle), matte(beetle), green(beetle)\] | \[glossy(beetle), varnished(beetle), matte(beetle)\] | \[\[green(beetle), blue(beetle)\]\] |

- cases:member(glossy(beetle), \[glossy(beetle), varnished(beetle), matte(beetle)\])
- cases:reach(\[blue(beetle), matte(beetle), matte(beetle), green(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:reach(\[blue(beetle), matte(beetle), matte(beetle), green(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[matte(beetle), matte(beetle), green(beetle)\] | \[glossy(beetle), varnished(beetle), matte(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | ?J | \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[green(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\] | "\[\]" |

- not cases:member(blue(beetle), \[glossy(beetle), varnished(beetle), matte(beetle)\])
- `findall_sorted(J, struct('cases:clause', struct('$md:blue', 'beetle'), J), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- cases:collect(\[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[glossy(beetle), varnished(beetle), matte(beetle)\], \[matte(beetle), matte(beetle), green(beetle)\], \[green(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], "\[\]")
- cases:reach(\[green(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\], "\[\]")

### cases:reach(\[green(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\], "\[\]")

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), matte(beetle), matte(beetle), green(beetle)\] | \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\] | "\[\]" | ?K | \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] | \[blue(beetle), matte(beetle), matte(beetle), green(beetle)\] | "\[\]" |

- not cases:member(green(beetle), \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\])
- `findall_sorted(K, struct('cases:clause', struct('$md:green', 'beetle'), K), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\], \[blue(beetle), matte(beetle), matte(beetle), green(beetle)\], \[blue(beetle), matte(beetle), matte(beetle), green(beetle)\], "\[\]", "\[\]")
- cases:reach(\[blue(beetle), matte(beetle), matte(beetle), green(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\], "\[\]")

### question 3(beetle, \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

Clause 11, line 49:

| ?car | `V1` |
| --- | --- |
| beetle | \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] |

- open glossy(beetle)

### open glossy(beetle)

Clause 70:

| `A` | `Case` | `Cs` | `Ls` | `L` |
| --- | --- | --- | --- | --- |
| glossy(beetle) | \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] | \[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle), varnished(beetle)\] | ?L |

- cases:possible(glossy(beetle))
- cases:connected(glossy(beetle), \[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(\[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle), varnished(beetle)\]))
- `findall_sorted(L, struct('cases:member', L, [never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:varnished', 'beetle')]), [struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:varnished', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))])`

### cases:connected(glossy(beetle), \[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 56:

| `A` | `Cs` |
| --- | --- |
| glossy(beetle) | \[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:reach(\[glossy(beetle)\], "\[\]", \[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[glossy(beetle)\], "\[\]", \[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| glossy(beetle) | "\[\]" | "\[\]" | \[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | ?M | \[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] | \[varnished(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

- not cases:member(glossy(beetle), "\[\]")
- `findall_sorted(M, struct('cases:clause', struct('$md:glossy', 'beetle'), M), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))]])`
- cases:collect(\[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], "\[\]", "\[\]", \[varnished(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:reach(\[varnished(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[glossy(beetle)\], \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[varnished(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[glossy(beetle)\], \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| varnished(beetle) | \[glossy(beetle), glossy(beetle), blue(beetle)\] | \[glossy(beetle)\] | \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | ?N | \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\] | \[varnished(beetle), matte(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

- not cases:member(varnished(beetle), \[glossy(beetle)\])
- `findall_sorted(N, struct('cases:clause', struct('$md:varnished', 'beetle'), N), [[struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\], \[glossy(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], \[varnished(beetle), matte(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:reach(\[varnished(beetle), matte(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[varnished(beetle), glossy(beetle)\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[varnished(beetle), matte(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[varnished(beetle), glossy(beetle)\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| varnished(beetle) | \[matte(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | \[varnished(beetle), glossy(beetle)\] | \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:member(varnished(beetle), \[varnished(beetle), glossy(beetle)\])
- cases:reach(\[matte(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[varnished(beetle), glossy(beetle)\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[matte(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[varnished(beetle), glossy(beetle)\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| matte(beetle) | \[glossy(beetle), glossy(beetle), blue(beetle)\] | \[varnished(beetle), glossy(beetle)\] | \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | ?O | \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\]\] | \[matte(beetle), green(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | \[\[green(beetle), blue(beetle)\]\] |

- not cases:member(matte(beetle), \[varnished(beetle), glossy(beetle)\])
- `findall_sorted(O, struct('cases:clause', struct('$md:matte', 'beetle'), O), [[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\]\], \[varnished(beetle), glossy(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], \[matte(beetle), green(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])
- cases:reach(\[matte(beetle), green(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[matte(beetle), varnished(beetle), glossy(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:reach(\[matte(beetle), green(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[matte(beetle), varnished(beetle), glossy(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 58:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| matte(beetle) | \[green(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | \[matte(beetle), varnished(beetle), glossy(beetle)\] | \[\[green(beetle), blue(beetle)\]\] |

- cases:member(matte(beetle), \[matte(beetle), varnished(beetle), glossy(beetle)\])
- cases:reach(\[green(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[matte(beetle), varnished(beetle), glossy(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:reach(\[green(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[matte(beetle), varnished(beetle), glossy(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[glossy(beetle), glossy(beetle), blue(beetle)\] | \[matte(beetle), varnished(beetle), glossy(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | ?P | \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] | \[green(beetle), blue(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(green(beetle), \[matte(beetle), varnished(beetle), glossy(beetle)\])
- `findall_sorted(P, struct('cases:clause', struct('$md:green', 'beetle'), P), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], \[matte(beetle), varnished(beetle), glossy(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], "\[\]")
- cases:reach(\[green(beetle), blue(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], "\[\]")

### cases:reach(\[green(beetle), blue(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], "\[\]")

Clause 58:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\] | "\[\]" |

- cases:member(green(beetle), \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\])
- cases:reach(\[blue(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], "\[\]")

### cases:reach(\[blue(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], "\[\]")

Clause 59:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[glossy(beetle), glossy(beetle), blue(beetle)\] | \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\] | "\[\]" | ?Q | \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[glossy(beetle), glossy(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(blue(beetle), \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\])
- `findall_sorted(Q, struct('cases:clause', struct('$md:blue', 'beetle'), Q), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- cases:collect(\[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], "\[\]", "\[\]")
- cases:reach(\[glossy(beetle), glossy(beetle), blue(beetle)\], \[blue(beetle), green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], "\[\]")

## Derived facts

### question 1(?R)

| ?R |
| --- |
| beetle |

### cases:possible(?R)

| ?R |
| --- |
| green(beetle) |
| blue(beetle) |
| matte(beetle) |
| glossy(beetle) |
| varnished(beetle) |

### cases:clause(?R, ?S)

| ?R | ?S |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| matte(beetle) | \[matte(beetle), never green(beetle)\] |
| green(beetle) | \[matte(beetle), never green(beetle)\] |
| glossy(beetle) | \[glossy(beetle), never blue(beetle)\] |
| blue(beetle) | \[glossy(beetle), never blue(beetle)\] |
| varnished(beetle) | \[varnished(beetle), never matte(beetle)\] |
| matte(beetle) | \[varnished(beetle), never matte(beetle)\] |
| varnished(beetle) | \[varnished(beetle), never glossy(beetle)\] |
| glossy(beetle) | \[varnished(beetle), never glossy(beetle)\] |

### glossy(?R)

No answers.

### matte(?R)

No answers.

### varnished(?R)

No answers.

### question 2(?R, ?S)

| ?R | ?S |
| --- | --- |
| beetle | \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] |

### question 3(?R, ?S)

| ?R | ?S |
| --- | --- |
| beetle | \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] |

## Calls

### question 1(?A)

| ?A |
| --- |
| beetle |

### certain varnished(?B)

| ?B |
| --- |
| beetle |

### cases:possible(varnished(?C))

| ?C |
| --- |
| beetle |

### cases:connected(varnished(beetle), ?D)

| ?D |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:reach(\[varnished(beetle)\], "\[\]", ?E)

| ?E |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:member(varnished(beetle), "\[\]")

No.

### cases:clause(varnished(beetle), ?F)

| ?F |
| --- |
| \[varnished(beetle), never matte(beetle)\] |
| \[varnished(beetle), never glossy(beetle)\] |

### cases:collect(\[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\], "\[\]", "\[\]", ?G, ?H, ?I)

| ?G | ?H | ?I |
| --- | --- | --- |
| \[varnished(beetle), matte(beetle), varnished(beetle), glossy(beetle)\] | `[[struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))], ...J]` | ?J |

### cases:known(\[varnished(beetle), never glossy(beetle)\], "\[\]")

No.

### cases:member(?K, \[varnished(beetle), never glossy(beetle)\])

| ?K |
| --- |
| varnished(beetle) |
| never glossy(beetle) |

### cases:member(?L, \[never glossy(beetle)\])

| ?L |
| --- |
| never glossy(beetle) |

### cases:member(?M, "\[\]")

No answers.

### cases:atom(varnished(beetle), ?N)

| ?N |
| --- |
| varnished(beetle) |

### cases:atom(never glossy(beetle), ?N)

| ?N |
| --- |
| glossy(beetle) |

### cases:member(glossy(beetle), "\[\]")

No.

### cases:atoms(\[varnished(beetle), never glossy(beetle)\], "\[\]", ?O)

| ?O |
| --- |
| \[varnished(beetle), glossy(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], "\[\]", ?P)

| ?P |
| --- |
| \[glossy(beetle)\] |

### cases:atoms("\[\]", "\[\]", ?Q)

| ?Q |
| --- |
| "\[\]" |

### cases:collect(\[\[varnished(beetle), never matte(beetle)\]\], "\[\]", \[varnished(beetle), glossy(beetle)\], ?R, ?S, ?T)

| ?R | ?S | ?T |
| --- | --- | --- |
| \[varnished(beetle), matte(beetle), varnished(beetle), glossy(beetle)\] | `[[struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))], ...U]` | ?U |

### cases:known(\[varnished(beetle), never matte(beetle)\], "\[\]")

No.

### cases:member(?V, \[varnished(beetle), never matte(beetle)\])

| ?V |
| --- |
| varnished(beetle) |
| never matte(beetle) |

### cases:member(?W, \[never matte(beetle)\])

| ?W |
| --- |
| never matte(beetle) |

### cases:atom(never matte(beetle), ?X)

| ?X |
| --- |
| matte(beetle) |

### cases:member(matte(beetle), "\[\]")

No.

### cases:atoms(\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), glossy(beetle)\], ?Y)

| ?Y |
| --- |
| \[varnished(beetle), matte(beetle), varnished(beetle), glossy(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[varnished(beetle), glossy(beetle)\], ?Z)

| ?Z |
| --- |
| \[matte(beetle), varnished(beetle), glossy(beetle)\] |

### cases:atoms("\[\]", \[varnished(beetle), glossy(beetle)\], ?A1)

| ?A1 |
| --- |
| \[varnished(beetle), glossy(beetle)\] |

### cases:collect("\[\]", "\[\]", \[varnished(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], ?B1, ?C1, ?D1)

| ?B1 | ?C1 | ?D1 |
| --- | --- | --- |
| \[varnished(beetle), matte(beetle), varnished(beetle), glossy(beetle)\] | ?E1 | ?E1 |

### cases:reach(\[varnished(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], \[varnished(beetle)\], ?F1)

| ?F1 |
| --- |
| \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:member(varnished(beetle), \[varnished(beetle)\])

Yes.

### cases:reach(\[matte(beetle), varnished(beetle), glossy(beetle)\], \[varnished(beetle)\], ?G1)

| ?G1 |
| --- |
| \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:member(matte(beetle), \[varnished(beetle)\])

No.

### cases:clause(matte(beetle), ?H1)

| ?H1 |
| --- |
| \[matte(beetle), never green(beetle)\] |
| \[varnished(beetle), never matte(beetle)\] |

### cases:collect(\[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\]\], \[varnished(beetle)\], \[varnished(beetle), glossy(beetle)\], ?I1, ?J1, ?K1)

| ?I1 | ?J1 | ?K1 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), varnished(beetle), glossy(beetle)\] | `[[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], ...L1]` | ?L1 |

### cases:known(\[matte(beetle), never green(beetle)\], \[varnished(beetle)\])

No.

### cases:member(?M1, \[matte(beetle), never green(beetle)\])

| ?M1 |
| --- |
| matte(beetle) |
| never green(beetle) |

### cases:member(?N1, \[never green(beetle)\])

| ?N1 |
| --- |
| never green(beetle) |

### cases:atom(matte(beetle), ?O1)

| ?O1 |
| --- |
| matte(beetle) |

### cases:atom(never green(beetle), ?O1)

| ?O1 |
| --- |
| green(beetle) |

### cases:member(green(beetle), \[varnished(beetle)\])

No.

### cases:member(green(beetle), "\[\]")

No.

### cases:atoms(\[matte(beetle), never green(beetle)\], \[varnished(beetle), glossy(beetle)\], ?P1)

| ?P1 |
| --- |
| \[matte(beetle), green(beetle), varnished(beetle), glossy(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[varnished(beetle), glossy(beetle)\], ?Q1)

| ?Q1 |
| --- |
| \[green(beetle), varnished(beetle), glossy(beetle)\] |

### cases:collect(\[\[varnished(beetle), never matte(beetle)\]\], \[varnished(beetle)\], \[matte(beetle), green(beetle), varnished(beetle), glossy(beetle)\], ?R1, ?S1, ?T1)

| ?R1 | ?S1 | ?T1 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), varnished(beetle), glossy(beetle)\] | ?U1 | ?U1 |

### cases:known(\[varnished(beetle), never matte(beetle)\], \[varnished(beetle)\])

Yes.

### cases:collect("\[\]", \[varnished(beetle)\], \[matte(beetle), green(beetle), varnished(beetle), glossy(beetle)\], ?V1, ?W1, ?X1)

| ?V1 | ?W1 | ?X1 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), varnished(beetle), glossy(beetle)\] | ?Y1 | ?Y1 |

### cases:reach(\[matte(beetle), green(beetle), varnished(beetle), glossy(beetle)\], \[matte(beetle), varnished(beetle)\], ?Z1)

| ?Z1 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:member(matte(beetle), \[matte(beetle), varnished(beetle)\])

Yes.

### cases:reach(\[green(beetle), varnished(beetle), glossy(beetle)\], \[matte(beetle), varnished(beetle)\], ?A2)

| ?A2 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:member(green(beetle), \[matte(beetle), varnished(beetle)\])

No.

### cases:clause(green(beetle), ?B2)

| ?B2 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[matte(beetle), never green(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], \[matte(beetle), varnished(beetle)\], \[varnished(beetle), glossy(beetle)\], ?C2, ?D2, ?E2)

| ?C2 | ?D2 | ?E2 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), varnished(beetle), glossy(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...F2]` | ?F2 |

### cases:known(\[green(beetle), blue(beetle)\], \[matte(beetle), varnished(beetle)\])

No.

### cases:member(?G2, \[green(beetle), blue(beetle)\])

| ?G2 |
| --- |
| green(beetle) |
| blue(beetle) |

### cases:member(?H2, \[blue(beetle)\])

| ?H2 |
| --- |
| blue(beetle) |

### cases:atom(green(beetle), ?I2)

| ?I2 |
| --- |
| green(beetle) |

### cases:atom(blue(beetle), ?I2)

| ?I2 |
| --- |
| blue(beetle) |

### cases:member(blue(beetle), \[matte(beetle), varnished(beetle)\])

No.

### cases:member(blue(beetle), \[varnished(beetle)\])

No.

### cases:member(blue(beetle), "\[\]")

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[varnished(beetle), glossy(beetle)\], ?J2)

| ?J2 |
| --- |
| \[green(beetle), blue(beetle), varnished(beetle), glossy(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[varnished(beetle), glossy(beetle)\], ?K2)

| ?K2 |
| --- |
| \[blue(beetle), varnished(beetle), glossy(beetle)\] |

### cases:collect(\[\[matte(beetle), never green(beetle)\]\], \[matte(beetle), varnished(beetle)\], \[green(beetle), blue(beetle), varnished(beetle), glossy(beetle)\], ?L2, ?M2, ?N2)

| ?L2 | ?M2 | ?N2 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), varnished(beetle), glossy(beetle)\] | ?O2 | ?O2 |

### cases:known(\[matte(beetle), never green(beetle)\], \[matte(beetle), varnished(beetle)\])

Yes.

### cases:collect("\[\]", \[matte(beetle), varnished(beetle)\], \[green(beetle), blue(beetle), varnished(beetle), glossy(beetle)\], ?P2, ?Q2, ?R2)

| ?P2 | ?Q2 | ?R2 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), varnished(beetle), glossy(beetle)\] | ?S2 | ?S2 |

### cases:reach(\[green(beetle), blue(beetle), varnished(beetle), glossy(beetle)\], \[green(beetle), matte(beetle), varnished(beetle)\], ?T2)

| ?T2 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\]\] |

### cases:member(green(beetle), \[green(beetle), matte(beetle), varnished(beetle)\])

Yes.

### cases:reach(\[blue(beetle), varnished(beetle), glossy(beetle)\], \[green(beetle), matte(beetle), varnished(beetle)\], ?U2)

| ?U2 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\]\] |

### cases:member(blue(beetle), \[green(beetle), matte(beetle), varnished(beetle)\])

No.

### cases:clause(blue(beetle), ?V2)

| ?V2 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[glossy(beetle), never blue(beetle)\] |

### cases:collect(\[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[green(beetle), matte(beetle), varnished(beetle)\], \[varnished(beetle), glossy(beetle)\], ?W2, ?X2, ?Y2)

| ?W2 | ?X2 | ?Y2 |
| --- | --- | --- |
| \[glossy(beetle), blue(beetle), varnished(beetle), glossy(beetle)\] | `[[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], ...Z2]` | ?Z2 |

### cases:known(\[glossy(beetle), never blue(beetle)\], \[green(beetle), matte(beetle), varnished(beetle)\])

No.

### cases:member(?A3, \[glossy(beetle), never blue(beetle)\])

| ?A3 |
| --- |
| glossy(beetle) |
| never blue(beetle) |

### cases:member(?B3, \[never blue(beetle)\])

| ?B3 |
| --- |
| never blue(beetle) |

### cases:atom(glossy(beetle), ?C3)

| ?C3 |
| --- |
| glossy(beetle) |

### cases:member(glossy(beetle), \[green(beetle), matte(beetle), varnished(beetle)\])

No.

### cases:member(glossy(beetle), \[matte(beetle), varnished(beetle)\])

No.

### cases:member(glossy(beetle), \[varnished(beetle)\])

No.

### cases:atom(never blue(beetle), ?C3)

| ?C3 |
| --- |
| blue(beetle) |

### cases:atoms(\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), glossy(beetle)\], ?D3)

| ?D3 |
| --- |
| \[glossy(beetle), blue(beetle), varnished(beetle), glossy(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[varnished(beetle), glossy(beetle)\], ?E3)

| ?E3 |
| --- |
| \[blue(beetle), varnished(beetle), glossy(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\]\], \[green(beetle), matte(beetle), varnished(beetle)\], \[glossy(beetle), blue(beetle), varnished(beetle), glossy(beetle)\], ?F3, ?G3, ?H3)

| ?F3 | ?G3 | ?H3 |
| --- | --- | --- |
| \[glossy(beetle), blue(beetle), varnished(beetle), glossy(beetle)\] | ?I3 | ?I3 |

### cases:known(\[green(beetle), blue(beetle)\], \[green(beetle), matte(beetle), varnished(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), matte(beetle), varnished(beetle)\], \[glossy(beetle), blue(beetle), varnished(beetle), glossy(beetle)\], ?J3, ?K3, ?L3)

| ?J3 | ?K3 | ?L3 |
| --- | --- | --- |
| \[glossy(beetle), blue(beetle), varnished(beetle), glossy(beetle)\] | ?M3 | ?M3 |

### cases:reach(\[glossy(beetle), blue(beetle), varnished(beetle), glossy(beetle)\], \[blue(beetle), green(beetle), matte(beetle), varnished(beetle)\], ?N3)

| ?N3 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[blue(beetle), green(beetle), matte(beetle), varnished(beetle)\])

No.

### cases:clause(glossy(beetle), ?O3)

| ?O3 |
| --- |
| \[glossy(beetle), never blue(beetle)\] |
| \[varnished(beetle), never glossy(beetle)\] |

### cases:collect(\[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], \[blue(beetle), green(beetle), matte(beetle), varnished(beetle)\], \[blue(beetle), varnished(beetle), glossy(beetle)\], ?P3, ?Q3, ?R3)

| ?P3 | ?Q3 | ?R3 |
| --- | --- | --- |
| \[blue(beetle), varnished(beetle), glossy(beetle)\] | ?S3 | ?S3 |

### cases:known(\[glossy(beetle), never blue(beetle)\], \[blue(beetle), green(beetle), matte(beetle), varnished(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), green(beetle), matte(beetle), varnished(beetle)\])

Yes.

### cases:collect(\[\[varnished(beetle), never glossy(beetle)\]\], \[blue(beetle), green(beetle), matte(beetle), varnished(beetle)\], \[blue(beetle), varnished(beetle), glossy(beetle)\], ?T3, ?U3, ?V3)

| ?T3 | ?U3 | ?V3 |
| --- | --- | --- |
| \[blue(beetle), varnished(beetle), glossy(beetle)\] | ?W3 | ?W3 |

### cases:known(\[varnished(beetle), never glossy(beetle)\], \[blue(beetle), green(beetle), matte(beetle), varnished(beetle)\])

Yes.

### cases:member(varnished(beetle), \[blue(beetle), green(beetle), matte(beetle), varnished(beetle)\])

Yes.

### cases:member(varnished(beetle), \[green(beetle), matte(beetle), varnished(beetle)\])

Yes.

### cases:member(varnished(beetle), \[matte(beetle), varnished(beetle)\])

Yes.

### cases:collect("\[\]", \[blue(beetle), green(beetle), matte(beetle), varnished(beetle)\], \[blue(beetle), varnished(beetle), glossy(beetle)\], ?X3, ?Y3, ?Z3)

| ?X3 | ?Y3 | ?Z3 |
| --- | --- | --- |
| \[blue(beetle), varnished(beetle), glossy(beetle)\] | ?A4 | ?A4 |

### cases:reach(\[blue(beetle), varnished(beetle), glossy(beetle)\], \[glossy(beetle), blue(beetle), green(beetle), matte(beetle), varnished(beetle)\], ?B4)

| ?B4 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[glossy(beetle), blue(beetle), green(beetle), matte(beetle), varnished(beetle)\])

Yes.

### cases:reach(\[varnished(beetle), glossy(beetle)\], \[glossy(beetle), blue(beetle), green(beetle), matte(beetle), varnished(beetle)\], ?C4)

| ?C4 |
| --- |
| "\[\]" |

### cases:member(varnished(beetle), \[glossy(beetle), blue(beetle), green(beetle), matte(beetle), varnished(beetle)\])

Yes.

### cases:reach(\[glossy(beetle)\], \[glossy(beetle), blue(beetle), green(beetle), matte(beetle), varnished(beetle)\], ?D4)

| ?D4 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[glossy(beetle), blue(beetle), green(beetle), matte(beetle), varnished(beetle)\])

Yes.

### cases:reach("\[\]", \[glossy(beetle), blue(beetle), green(beetle), matte(beetle), varnished(beetle)\], ?E4)

| ?E4 |
| --- |
| "\[\]" |

### cases:solve(\[\[never varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], none)

Yes.

### cases:next(\[\[never varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], ?F4)

| ?F4 |
| --- |
| cases:unit(never varnished(beetle)) |
| cases:split(never varnished(beetle)) |

### cases:member("\[\]", \[\[never varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[glossy(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", "\[\]")

No.

### cases:member(\[?G4\], \[\[never varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

| ?G4 |
| --- |
| never varnished(beetle) |

### cases:member(\[?H4\], \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?I4\], \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?J4\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?K4\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?L4\], \[\[glossy(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?M4\], "\[\]")

No answers.

### cases:step(cases:unit(never varnished(beetle)), \[\[never varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], none)

Yes.

### cases:opposite(never varnished(beetle), ?N4)

| ?N4 |
| --- |
| varnished(beetle) |

### cases:branch(\[\[never varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never varnished(beetle), varnished(beetle), none)

Yes.

### cases:assume(\[\[never varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never varnished(beetle), varnished(beetle), ?O4)

| ?O4 |
| --- |
| \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:member(never varnished(beetle), \[never varnished(beetle)\])

Yes.

### cases:member(never varnished(beetle), "\[\]")

No.

### cases:assume(\[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never varnished(beetle), varnished(beetle), ?P4)

| ?P4 |
| --- |
| \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:member(never varnished(beetle), \[varnished(beetle), never glossy(beetle)\])

No.

### cases:member(never varnished(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[varnished(beetle), never glossy(beetle)\], varnished(beetle), ?Q4)

| ?Q4 |
| --- |
| \[never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], varnished(beetle), ?R4)

| ?R4 |
| --- |
| \[never glossy(beetle)\] |

### cases:without("\[\]", varnished(beetle), ?S4)

| ?S4 |
| --- |
| "\[\]" |

### cases:assume(\[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never varnished(beetle), varnished(beetle), ?T4)

| ?T4 |
| --- |
| \[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:member(never varnished(beetle), \[varnished(beetle), never matte(beetle)\])

No.

### cases:member(never varnished(beetle), \[never matte(beetle)\])

No.

### cases:without(\[varnished(beetle), never matte(beetle)\], varnished(beetle), ?U4)

| ?U4 |
| --- |
| \[never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], varnished(beetle), ?V4)

| ?V4 |
| --- |
| \[never matte(beetle)\] |

### cases:assume(\[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never varnished(beetle), varnished(beetle), ?W4)

| ?W4 |
| --- |
| \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:member(never varnished(beetle), \[matte(beetle), never green(beetle)\])

No.

### cases:member(never varnished(beetle), \[never green(beetle)\])

No.

### cases:without(\[matte(beetle), never green(beetle)\], varnished(beetle), ?X4)

| ?X4 |
| --- |
| \[matte(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], varnished(beetle), ?Y4)

| ?Y4 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never varnished(beetle), varnished(beetle), ?Z4)

| ?Z4 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:member(never varnished(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never varnished(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], varnished(beetle), ?A5)

| ?A5 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], varnished(beetle), ?B5)

| ?B5 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[glossy(beetle), never blue(beetle)\]\], never varnished(beetle), varnished(beetle), ?C5)

| ?C5 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\]\] |

### cases:member(never varnished(beetle), \[glossy(beetle), never blue(beetle)\])

No.

### cases:member(never varnished(beetle), \[never blue(beetle)\])

No.

### cases:without(\[glossy(beetle), never blue(beetle)\], varnished(beetle), ?D5)

| ?D5 |
| --- |
| \[glossy(beetle), never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], varnished(beetle), ?E5)

| ?E5 |
| --- |
| \[never blue(beetle)\] |

### cases:assume("\[\]", never varnished(beetle), varnished(beetle), ?F5)

| ?F5 |
| --- |
| "\[\]" |

### cases:solve(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], ?G5)

| ?G5 |
| --- |
| none |

### cases:next(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], ?H5)

| ?H5 |
| --- |
| cases:unit(never glossy(beetle)) |
| cases:unit(never matte(beetle)) |
| cases:split(never glossy(beetle)) |

### cases:member("\[\]", \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No.

### cases:member(\[?I5\], \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

| ?I5 |
| --- |
| never glossy(beetle) |
| never matte(beetle) |

### cases:member(\[?J5\], \[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

| ?J5 |
| --- |
| never matte(beetle) |

### cases:step(cases:unit(never glossy(beetle)), \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], ?K5)

| ?K5 |
| --- |
| none |

### cases:opposite(never glossy(beetle), ?L5)

| ?L5 |
| --- |
| glossy(beetle) |

### cases:branch(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never glossy(beetle), glossy(beetle), ?M5)

| ?M5 |
| --- |
| none |

### cases:assume(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never glossy(beetle), glossy(beetle), ?N5)

| ?N5 |
| --- |
| \[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\] |

### cases:member(never glossy(beetle), \[never glossy(beetle)\])

Yes.

### cases:member(never glossy(beetle), "\[\]")

No.

### cases:assume(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never glossy(beetle), glossy(beetle), ?O5)

| ?O5 |
| --- |
| \[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\] |

### cases:member(never glossy(beetle), \[never matte(beetle)\])

No.

### cases:without(\[never matte(beetle)\], glossy(beetle), ?P5)

| ?P5 |
| --- |
| \[never matte(beetle)\] |

### cases:without("\[\]", glossy(beetle), ?Q5)

| ?Q5 |
| --- |
| "\[\]" |

### cases:assume(\[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never glossy(beetle), glossy(beetle), ?R5)

| ?R5 |
| --- |
| \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\] |

### cases:member(never glossy(beetle), \[matte(beetle), never green(beetle)\])

No.

### cases:member(never glossy(beetle), \[never green(beetle)\])

No.

### cases:without(\[matte(beetle), never green(beetle)\], glossy(beetle), ?S5)

| ?S5 |
| --- |
| \[matte(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], glossy(beetle), ?T5)

| ?T5 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never glossy(beetle), glossy(beetle), ?U5)

| ?U5 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[never blue(beetle)\]\] |

### cases:member(never glossy(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never glossy(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], glossy(beetle), ?V5)

| ?V5 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], glossy(beetle), ?W5)

| ?W5 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[glossy(beetle), never blue(beetle)\]\], never glossy(beetle), glossy(beetle), ?X5)

| ?X5 |
| --- |
| \[\[never blue(beetle)\]\] |

### cases:member(never glossy(beetle), \[glossy(beetle), never blue(beetle)\])

No.

### cases:member(never glossy(beetle), \[never blue(beetle)\])

No.

### cases:without(\[glossy(beetle), never blue(beetle)\], glossy(beetle), ?Y5)

| ?Y5 |
| --- |
| \[never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], glossy(beetle), ?Z5)

| ?Z5 |
| --- |
| \[never blue(beetle)\] |

### cases:assume("\[\]", never glossy(beetle), glossy(beetle), ?A6)

| ?A6 |
| --- |
| "\[\]" |

### cases:solve(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], ?B6)

| ?B6 |
| --- |
| none |

### cases:next(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], ?C6)

| ?C6 |
| --- |
| cases:unit(never matte(beetle)) |
| cases:unit(never blue(beetle)) |
| cases:split(never matte(beetle)) |

### cases:member("\[\]", \[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[never blue(beetle)\]\])

No.

### cases:member(\[?D6\], \[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\])

| ?D6 |
| --- |
| never matte(beetle) |
| never blue(beetle) |

### cases:member(\[?E6\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\])

| ?E6 |
| --- |
| never blue(beetle) |

### cases:member(\[?F6\], \[\[green(beetle), blue(beetle)\], \[never blue(beetle)\]\])

| ?F6 |
| --- |
| never blue(beetle) |

### cases:member(\[?G6\], \[\[never blue(beetle)\]\])

| ?G6 |
| --- |
| never blue(beetle) |

### cases:step(cases:unit(never matte(beetle)), \[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], ?H6)

| ?H6 |
| --- |
| none |

### cases:opposite(never matte(beetle), ?I6)

| ?I6 |
| --- |
| matte(beetle) |

### cases:branch(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], never matte(beetle), matte(beetle), ?J6)

| ?J6 |
| --- |
| none |

### cases:assume(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], never matte(beetle), matte(beetle), ?K6)

| ?K6 |
| --- |
| \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\] |

### cases:member(never matte(beetle), \[never matte(beetle)\])

Yes.

### cases:member(never matte(beetle), "\[\]")

No.

### cases:assume(\[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], never matte(beetle), matte(beetle), ?L6)

| ?L6 |
| --- |
| \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\] |

### cases:member(never matte(beetle), \[matte(beetle), never green(beetle)\])

No.

### cases:member(never matte(beetle), \[never green(beetle)\])

No.

### cases:without(\[matte(beetle), never green(beetle)\], matte(beetle), ?M6)

| ?M6 |
| --- |
| \[never green(beetle)\] |

### cases:without(\[never green(beetle)\], matte(beetle), ?N6)

| ?N6 |
| --- |
| \[never green(beetle)\] |

### cases:without("\[\]", matte(beetle), ?O6)

| ?O6 |
| --- |
| "\[\]" |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], never matte(beetle), matte(beetle), ?P6)

| ?P6 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[never blue(beetle)\]\] |

### cases:member(never matte(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never matte(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], matte(beetle), ?Q6)

| ?Q6 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], matte(beetle), ?R6)

| ?R6 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[never blue(beetle)\]\], never matte(beetle), matte(beetle), ?S6)

| ?S6 |
| --- |
| \[\[never blue(beetle)\]\] |

### cases:member(never matte(beetle), \[never blue(beetle)\])

No.

### cases:without(\[never blue(beetle)\], matte(beetle), ?T6)

| ?T6 |
| --- |
| \[never blue(beetle)\] |

### cases:assume("\[\]", never matte(beetle), matte(beetle), ?U6)

| ?U6 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], ?V6)

| ?V6 |
| --- |
| none |

### cases:next(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], ?W6)

| ?W6 |
| --- |
| cases:unit(never green(beetle)) |
| cases:unit(never blue(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\])

No.

### cases:member(\[?X6\], \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\])

| ?X6 |
| --- |
| never green(beetle) |
| never blue(beetle) |

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], ?Y6)

| ?Y6 |
| --- |
| none |

### cases:opposite(never green(beetle), ?Z6)

| ?Z6 |
| --- |
| green(beetle) |

### cases:branch(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], never green(beetle), green(beetle), ?A7)

| ?A7 |
| --- |
| none |

### cases:assume(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], never green(beetle), green(beetle), ?B7)

| ?B7 |
| --- |
| \[\[blue(beetle)\], \[never blue(beetle)\]\] |

### cases:member(never green(beetle), \[never green(beetle)\])

Yes.

### cases:member(never green(beetle), "\[\]")

No.

### cases:assume(\[\[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], never green(beetle), green(beetle), ?C7)

| ?C7 |
| --- |
| \[\[blue(beetle)\], \[never blue(beetle)\]\] |

### cases:member(never green(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never green(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], green(beetle), ?D7)

| ?D7 |
| --- |
| \[blue(beetle)\] |

### cases:without(\[blue(beetle)\], green(beetle), ?E7)

| ?E7 |
| --- |
| \[blue(beetle)\] |

### cases:without("\[\]", green(beetle), ?F7)

| ?F7 |
| --- |
| "\[\]" |

### cases:assume(\[\[never blue(beetle)\]\], never green(beetle), green(beetle), ?G7)

| ?G7 |
| --- |
| \[\[never blue(beetle)\]\] |

### cases:member(never green(beetle), \[never blue(beetle)\])

No.

### cases:without(\[never blue(beetle)\], green(beetle), ?H7)

| ?H7 |
| --- |
| \[never blue(beetle)\] |

### cases:assume("\[\]", never green(beetle), green(beetle), ?I7)

| ?I7 |
| --- |
| "\[\]" |

### cases:solve(\[\[blue(beetle)\], \[never blue(beetle)\]\], ?J7)

| ?J7 |
| --- |
| none |

### cases:next(\[\[blue(beetle)\], \[never blue(beetle)\]\], ?K7)

| ?K7 |
| --- |
| cases:unit(blue(beetle)) |
| cases:unit(never blue(beetle)) |
| cases:split(blue(beetle)) |

### cases:member("\[\]", \[\[blue(beetle)\], \[never blue(beetle)\]\])

No.

### cases:member(\[?L7\], \[\[blue(beetle)\], \[never blue(beetle)\]\])

| ?L7 |
| --- |
| blue(beetle) |
| never blue(beetle) |

### cases:step(cases:unit(blue(beetle)), \[\[blue(beetle)\], \[never blue(beetle)\]\], ?M7)

| ?M7 |
| --- |
| none |

### cases:opposite(blue(beetle), ?N7)

| ?N7 |
| --- |
| never blue(beetle) |

### cases:branch(\[\[blue(beetle)\], \[never blue(beetle)\]\], blue(beetle), never blue(beetle), ?O7)

| ?O7 |
| --- |
| none |

### cases:assume(\[\[blue(beetle)\], \[never blue(beetle)\]\], blue(beetle), never blue(beetle), ?P7)

| ?P7 |
| --- |
| \["\[\]"\] |

### cases:member(blue(beetle), \[blue(beetle)\])

Yes.

### cases:assume(\[\[never blue(beetle)\]\], blue(beetle), never blue(beetle), ?Q7)

| ?Q7 |
| --- |
| \["\[\]"\] |

### cases:member(blue(beetle), \[never blue(beetle)\])

No.

### cases:without(\[never blue(beetle)\], never blue(beetle), ?R7)

| ?R7 |
| --- |
| "\[\]" |

### cases:without("\[\]", never blue(beetle), ?S7)

| ?S7 |
| --- |
| "\[\]" |

### cases:assume("\[\]", blue(beetle), never blue(beetle), ?T7)

| ?T7 |
| --- |
| "\[\]" |

### cases:solve(\["\[\]"\], ?U7)

| ?U7 |
| --- |
| none |

### cases:next(\["\[\]"\], ?V7)

| ?V7 |
| --- |
| empty |

### cases:member("\[\]", \["\[\]"\])

Yes.

### cases:member(\[?W7\], \["\[\]"\])

No answers.

### cases:step(empty, \["\[\]"\], ?X7)

| ?X7 |
| --- |
| none |

### cases:possible(green(?Y7))

| ?Y7 |
| --- |
| beetle |

### cases:possible(blue(?Z7))

| ?Z7 |
| --- |
| beetle |

### cases:possible(matte(?A8))

| ?A8 |
| --- |
| beetle |

### cases:possible(glossy(?B8))

| ?B8 |
| --- |
| beetle |

### glossy(?C8)

No answers.

### matte(?D8)

No answers.

### varnished(?E8)

No answers.

### question 2(?F8, ?G8)

| ?F8 | ?G8 |
| --- | --- |
| beetle | \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] |

### `open_case(struct('$md:matte', H8), I8)`

| ?H8 | ?I8 |
| --- | --- |
| beetle | \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] |

### cases:connected(matte(beetle), ?J8)

| ?J8 |
| --- |
| \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:reach(\[matte(beetle)\], "\[\]", ?K8)

| ?K8 |
| --- |
| \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:collect(\[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\]\], "\[\]", "\[\]", ?L8, ?M8, ?N8)

| ?L8 | ?M8 | ?N8 |
| --- | --- | --- |
| \[varnished(beetle), matte(beetle), matte(beetle), green(beetle)\] | `[[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))], ...O8]` | ?O8 |

### cases:known(\[matte(beetle), never green(beetle)\], "\[\]")

No.

### cases:atoms(\[matte(beetle), never green(beetle)\], "\[\]", ?P8)

| ?P8 |
| --- |
| \[matte(beetle), green(beetle)\] |

### cases:atoms(\[never green(beetle)\], "\[\]", ?Q8)

| ?Q8 |
| --- |
| \[green(beetle)\] |

### cases:collect(\[\[varnished(beetle), never matte(beetle)\]\], "\[\]", \[matte(beetle), green(beetle)\], ?R8, ?S8, ?T8)

| ?R8 | ?S8 | ?T8 |
| --- | --- | --- |
| \[varnished(beetle), matte(beetle), matte(beetle), green(beetle)\] | `[[struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))], ...U8]` | ?U8 |

### cases:atoms(\[varnished(beetle), never matte(beetle)\], \[matte(beetle), green(beetle)\], ?V8)

| ?V8 |
| --- |
| \[varnished(beetle), matte(beetle), matte(beetle), green(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[matte(beetle), green(beetle)\], ?W8)

| ?W8 |
| --- |
| \[matte(beetle), matte(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[matte(beetle), green(beetle)\], ?X8)

| ?X8 |
| --- |
| \[matte(beetle), green(beetle)\] |

### cases:collect("\[\]", "\[\]", \[varnished(beetle), matte(beetle), matte(beetle), green(beetle)\], ?Y8, ?Z8, ?A9)

| ?Y8 | ?Z8 | ?A9 |
| --- | --- | --- |
| \[varnished(beetle), matte(beetle), matte(beetle), green(beetle)\] | ?B9 | ?B9 |

### cases:reach(\[varnished(beetle), matte(beetle), matte(beetle), green(beetle)\], \[matte(beetle)\], ?C9)

| ?C9 |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(varnished(beetle), \[matte(beetle)\])

No.

### cases:collect(\[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\], \[matte(beetle)\], \[matte(beetle), matte(beetle), green(beetle)\], ?D9, ?E9, ?F9)

| ?D9 | ?E9 | ?F9 |
| --- | --- | --- |
| \[varnished(beetle), glossy(beetle), matte(beetle), matte(beetle), green(beetle)\] | `[[struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], ...G9]` | ?G9 |

### cases:known(\[varnished(beetle), never glossy(beetle)\], \[matte(beetle)\])

No.

### cases:member(glossy(beetle), \[matte(beetle)\])

No.

### cases:atoms(\[varnished(beetle), never glossy(beetle)\], \[matte(beetle), matte(beetle), green(beetle)\], ?H9)

| ?H9 |
| --- |
| \[varnished(beetle), glossy(beetle), matte(beetle), matte(beetle), green(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[matte(beetle), matte(beetle), green(beetle)\], ?I9)

| ?I9 |
| --- |
| \[glossy(beetle), matte(beetle), matte(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[matte(beetle), matte(beetle), green(beetle)\], ?J9)

| ?J9 |
| --- |
| \[matte(beetle), matte(beetle), green(beetle)\] |

### cases:collect(\[\[varnished(beetle), never matte(beetle)\]\], \[matte(beetle)\], \[varnished(beetle), glossy(beetle), matte(beetle), matte(beetle), green(beetle)\], ?K9, ?L9, ?M9)

| ?K9 | ?L9 | ?M9 |
| --- | --- | --- |
| \[varnished(beetle), glossy(beetle), matte(beetle), matte(beetle), green(beetle)\] | ?N9 | ?N9 |

### cases:known(\[varnished(beetle), never matte(beetle)\], \[matte(beetle)\])

Yes.

### cases:member(matte(beetle), \[matte(beetle)\])

Yes.

### cases:collect("\[\]", \[matte(beetle)\], \[varnished(beetle), glossy(beetle), matte(beetle), matte(beetle), green(beetle)\], ?O9, ?P9, ?Q9)

| ?O9 | ?P9 | ?Q9 |
| --- | --- | --- |
| \[varnished(beetle), glossy(beetle), matte(beetle), matte(beetle), green(beetle)\] | ?R9 | ?R9 |

### cases:reach(\[varnished(beetle), glossy(beetle), matte(beetle), matte(beetle), green(beetle)\], \[varnished(beetle), matte(beetle)\], ?S9)

| ?S9 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(varnished(beetle), \[varnished(beetle), matte(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), matte(beetle), matte(beetle), green(beetle)\], \[varnished(beetle), matte(beetle)\], ?T9)

| ?T9 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(glossy(beetle), \[varnished(beetle), matte(beetle)\])

No.

### cases:collect(\[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], \[varnished(beetle), matte(beetle)\], \[matte(beetle), matte(beetle), green(beetle)\], ?U9, ?V9, ?W9)

| ?U9 | ?V9 | ?W9 |
| --- | --- | --- |
| \[glossy(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\] | `[[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], ...X9]` | ?X9 |

### cases:known(\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), matte(beetle)\])

No.

### cases:member(blue(beetle), \[varnished(beetle), matte(beetle)\])

No.

### cases:member(blue(beetle), \[matte(beetle)\])

No.

### cases:atoms(\[glossy(beetle), never blue(beetle)\], \[matte(beetle), matte(beetle), green(beetle)\], ?Y9)

| ?Y9 |
| --- |
| \[glossy(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[matte(beetle), matte(beetle), green(beetle)\], ?Z9)

| ?Z9 |
| --- |
| \[blue(beetle), matte(beetle), matte(beetle), green(beetle)\] |

### cases:collect(\[\[varnished(beetle), never glossy(beetle)\]\], \[varnished(beetle), matte(beetle)\], \[glossy(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\], ?A10, ?B10, ?C10)

| ?A10 | ?B10 | ?C10 |
| --- | --- | --- |
| \[glossy(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\] | ?D10 | ?D10 |

### cases:known(\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), matte(beetle)\])

Yes.

### cases:collect("\[\]", \[varnished(beetle), matte(beetle)\], \[glossy(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\], ?E10, ?F10, ?G10)

| ?E10 | ?F10 | ?G10 |
| --- | --- | --- |
| \[glossy(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\] | ?H10 | ?H10 |

### cases:reach(\[glossy(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle)\], ?I10)

| ?I10 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(glossy(beetle), \[glossy(beetle), varnished(beetle), matte(beetle)\])

Yes.

### cases:reach(\[blue(beetle), matte(beetle), matte(beetle), green(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle)\], ?J10)

| ?J10 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(blue(beetle), \[glossy(beetle), varnished(beetle), matte(beetle)\])

No.

### cases:collect(\[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[glossy(beetle), varnished(beetle), matte(beetle)\], \[matte(beetle), matte(beetle), green(beetle)\], ?K10, ?L10, ?M10)

| ?K10 | ?L10 | ?M10 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...N10]` | ?N10 |

### cases:known(\[glossy(beetle), never blue(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), blue(beetle)\]\], \[glossy(beetle), varnished(beetle), matte(beetle)\], \[matte(beetle), matte(beetle), green(beetle)\], ?O10, ?P10, ?Q10)

| ?O10 | ?P10 | ?Q10 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...R10]` | ?R10 |

### cases:known(\[green(beetle), blue(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle)\])

No.

### cases:member(green(beetle), \[glossy(beetle), varnished(beetle), matte(beetle)\])

No.

### cases:member(green(beetle), \[varnished(beetle), matte(beetle)\])

No.

### cases:member(green(beetle), \[matte(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[matte(beetle), matte(beetle), green(beetle)\], ?S10)

| ?S10 |
| --- |
| \[green(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[matte(beetle), matte(beetle), green(beetle)\], ?T10)

| ?T10 |
| --- |
| \[blue(beetle), matte(beetle), matte(beetle), green(beetle)\] |

### cases:collect("\[\]", \[glossy(beetle), varnished(beetle), matte(beetle)\], \[green(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\], ?U10, ?V10, ?W10)

| ?U10 | ?V10 | ?W10 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\] | ?X10 | ?X10 |

### cases:reach(\[green(beetle), blue(beetle), matte(beetle), matte(beetle), green(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\], ?Y10)

| ?Y10 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\], \[blue(beetle), matte(beetle), matte(beetle), green(beetle)\], ?Z10, ?A11, ?B11)

| ?Z10 | ?A11 | ?B11 |
| --- | --- | --- |
| \[blue(beetle), matte(beetle), matte(beetle), green(beetle)\] | ?C11 | ?C11 |

### cases:known(\[green(beetle), blue(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\])

Yes.

### cases:collect(\[\[matte(beetle), never green(beetle)\]\], \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\], \[blue(beetle), matte(beetle), matte(beetle), green(beetle)\], ?D11, ?E11, ?F11)

| ?D11 | ?E11 | ?F11 |
| --- | --- | --- |
| \[blue(beetle), matte(beetle), matte(beetle), green(beetle)\] | ?G11 | ?G11 |

### cases:known(\[matte(beetle), never green(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\])

Yes.

### cases:member(matte(beetle), \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\])

Yes.

### cases:member(matte(beetle), \[glossy(beetle), varnished(beetle), matte(beetle)\])

Yes.

### cases:member(matte(beetle), \[varnished(beetle), matte(beetle)\])

Yes.

### cases:collect("\[\]", \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\], \[blue(beetle), matte(beetle), matte(beetle), green(beetle)\], ?H11, ?I11, ?J11)

| ?H11 | ?I11 | ?J11 |
| --- | --- | --- |
| \[blue(beetle), matte(beetle), matte(beetle), green(beetle)\] | ?K11 | ?K11 |

### cases:reach(\[blue(beetle), matte(beetle), matte(beetle), green(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\], ?L11)

| ?L11 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[green(beetle), blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\])

Yes.

### cases:reach(\[matte(beetle), matte(beetle), green(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\], ?M11)

| ?M11 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[green(beetle), blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\])

Yes.

### cases:reach(\[matte(beetle), green(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\], ?N11)

| ?N11 |
| --- |
| "\[\]" |

### cases:reach(\[green(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\], ?O11)

| ?O11 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\])

Yes.

### cases:reach("\[\]", \[green(beetle), blue(beetle), glossy(beetle), varnished(beetle), matte(beetle)\], ?P11)

| ?P11 |
| --- |
| "\[\]" |

### cases:solve(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(?Q11))

| ?Q11 |
| --- |
| \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle), varnished(beetle)\] |

### cases:next(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?R11)

| ?R11 |
| --- |
| cases:unit(never matte(beetle)) |
| cases:split(never matte(beetle)) |

### cases:member("\[\]", \[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?S11\], \[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?S11 |
| --- |
| never matte(beetle) |

### cases:member(\[?T11\], \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?U11\], \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?V11\], \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?W11\], \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?X11\], \[\[green(beetle), blue(beetle)\]\])

No answers.

### cases:step(cases:unit(never matte(beetle)), \[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(?Y11))

| ?Y11 |
| --- |
| \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle), varnished(beetle)\] |

### cases:branch(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), cases:open(?Z11))

| ?Z11 |
| --- |
| \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle), varnished(beetle)\] |

### cases:assume(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?A12)

| ?A12 |
| --- |
| \[\[never green(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?B12)

| ?B12 |
| --- |
| \[\[never green(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?C12)

| ?C12 |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never matte(beetle), \[varnished(beetle), never matte(beetle)\])

Yes.

### cases:assume(\[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?D12)

| ?D12 |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never matte(beetle), \[varnished(beetle), never glossy(beetle)\])

No.

### cases:member(never matte(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[varnished(beetle), never glossy(beetle)\], matte(beetle), ?E12)

| ?E12 |
| --- |
| \[varnished(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], matte(beetle), ?F12)

| ?F12 |
| --- |
| \[never glossy(beetle)\] |

### cases:assume(\[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?G12)

| ?G12 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never matte(beetle), \[glossy(beetle), never blue(beetle)\])

No.

### cases:without(\[glossy(beetle), never blue(beetle)\], matte(beetle), ?H12)

| ?H12 |
| --- |
| \[glossy(beetle), never blue(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), ?I12)

| ?I12 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:solve(\[\[never green(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?J12)

| ?J12 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), glossy(beetle), varnished(beetle)\]) |

### cases:next(\[\[never green(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?K12)

| ?K12 |
| --- |
| cases:unit(never green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?L12\], \[\[never green(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?L12 |
| --- |
| never green(beetle) |

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?M12)

| ?M12 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), glossy(beetle), varnished(beetle)\]) |

### cases:branch(\[\[never green(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?N12)

| ?N12 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), glossy(beetle), varnished(beetle)\]) |

### cases:assume(\[\[never green(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?O12)

| ?O12 |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[blue(beetle)\]\] |

### cases:assume(\[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?P12)

| ?P12 |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[blue(beetle)\]\] |

### cases:member(never green(beetle), \[varnished(beetle), never glossy(beetle)\])

No.

### cases:member(never green(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[varnished(beetle), never glossy(beetle)\], green(beetle), ?Q12)

| ?Q12 |
| --- |
| \[varnished(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], green(beetle), ?R12)

| ?R12 |
| --- |
| \[never glossy(beetle)\] |

### cases:assume(\[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?S12)

| ?S12 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\], \[blue(beetle)\]\] |

### cases:member(never green(beetle), \[glossy(beetle), never blue(beetle)\])

No.

### cases:without(\[glossy(beetle), never blue(beetle)\], green(beetle), ?T12)

| ?T12 |
| --- |
| \[glossy(beetle), never blue(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?U12)

| ?U12 |
| --- |
| \[\[blue(beetle)\]\] |

### cases:solve(\[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[blue(beetle)\]\], ?V12)

| ?V12 |
| --- |
| cases:open(\[blue(beetle), glossy(beetle), varnished(beetle)\]) |

### cases:next(\[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[blue(beetle)\]\], ?W12)

| ?W12 |
| --- |
| cases:unit(blue(beetle)) |
| cases:split(varnished(beetle)) |

### cases:member("\[\]", \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[glossy(beetle), never blue(beetle)\], \[blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[blue(beetle)\]\])

No.

### cases:member(\[?X12\], \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[blue(beetle)\]\])

| ?X12 |
| --- |
| blue(beetle) |

### cases:member(\[?Y12\], \[\[glossy(beetle), never blue(beetle)\], \[blue(beetle)\]\])

| ?Y12 |
| --- |
| blue(beetle) |

### cases:member(\[?Z12\], \[\[blue(beetle)\]\])

| ?Z12 |
| --- |
| blue(beetle) |

### cases:step(cases:unit(blue(beetle)), \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[blue(beetle)\]\], ?A13)

| ?A13 |
| --- |
| cases:open(\[blue(beetle), glossy(beetle), varnished(beetle)\]) |

### cases:branch(\[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[blue(beetle)\]\], blue(beetle), never blue(beetle), ?B13)

| ?B13 |
| --- |
| cases:open(\[blue(beetle), glossy(beetle), varnished(beetle)\]) |

### cases:assume(\[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[blue(beetle)\]\], blue(beetle), never blue(beetle), ?C13)

| ?C13 |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\] |

### cases:member(blue(beetle), \[varnished(beetle), never glossy(beetle)\])

No.

### cases:member(blue(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[varnished(beetle), never glossy(beetle)\], never blue(beetle), ?D13)

| ?D13 |
| --- |
| \[varnished(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], never blue(beetle), ?E13)

| ?E13 |
| --- |
| \[never glossy(beetle)\] |

### cases:assume(\[\[glossy(beetle), never blue(beetle)\], \[blue(beetle)\]\], blue(beetle), never blue(beetle), ?F13)

| ?F13 |
| --- |
| \[\[glossy(beetle)\]\] |

### cases:member(blue(beetle), \[glossy(beetle), never blue(beetle)\])

No.

### cases:without(\[glossy(beetle), never blue(beetle)\], never blue(beetle), ?G13)

| ?G13 |
| --- |
| \[glossy(beetle)\] |

### cases:assume(\[\[blue(beetle)\]\], blue(beetle), never blue(beetle), ?H13)

| ?H13 |
| --- |
| "\[\]" |

### cases:solve(\[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], ?I13)

| ?I13 |
| --- |
| cases:open(\[glossy(beetle), varnished(beetle)\]) |

### cases:next(\[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], ?J13)

| ?J13 |
| --- |
| cases:unit(glossy(beetle)) |
| cases:split(varnished(beetle)) |

### cases:member("\[\]", \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[glossy(beetle)\]\])

No.

### cases:member(\[?K13\], \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\])

| ?K13 |
| --- |
| glossy(beetle) |

### cases:member(\[?L13\], \[\[glossy(beetle)\]\])

| ?L13 |
| --- |
| glossy(beetle) |

### cases:step(cases:unit(glossy(beetle)), \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], ?M13)

| ?M13 |
| --- |
| cases:open(\[glossy(beetle), varnished(beetle)\]) |

### cases:opposite(glossy(beetle), ?N13)

| ?N13 |
| --- |
| never glossy(beetle) |

### cases:branch(\[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], glossy(beetle), never glossy(beetle), ?O13)

| ?O13 |
| --- |
| cases:open(\[glossy(beetle), varnished(beetle)\]) |

### cases:assume(\[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], glossy(beetle), never glossy(beetle), ?P13)

| ?P13 |
| --- |
| \[\[varnished(beetle)\]\] |

### cases:member(glossy(beetle), \[varnished(beetle), never glossy(beetle)\])

No.

### cases:member(glossy(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[varnished(beetle), never glossy(beetle)\], never glossy(beetle), ?Q13)

| ?Q13 |
| --- |
| \[varnished(beetle)\] |

### cases:without(\[never glossy(beetle)\], never glossy(beetle), ?R13)

| ?R13 |
| --- |
| "\[\]" |

### cases:without("\[\]", never glossy(beetle), ?S13)

| ?S13 |
| --- |
| "\[\]" |

### cases:assume(\[\[glossy(beetle)\]\], glossy(beetle), never glossy(beetle), ?T13)

| ?T13 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[glossy(beetle)\])

Yes.

### cases:assume("\[\]", glossy(beetle), never glossy(beetle), ?U13)

| ?U13 |
| --- |
| "\[\]" |

### cases:solve(\[\[varnished(beetle)\]\], ?V13)

| ?V13 |
| --- |
| cases:open(\[varnished(beetle)\]) |

### cases:next(\[\[varnished(beetle)\]\], ?W13)

| ?W13 |
| --- |
| cases:unit(varnished(beetle)) |
| cases:split(varnished(beetle)) |

### cases:member("\[\]", \[\[varnished(beetle)\]\])

No.

### cases:member(\[?X13\], \[\[varnished(beetle)\]\])

| ?X13 |
| --- |
| varnished(beetle) |

### cases:step(cases:unit(varnished(beetle)), \[\[varnished(beetle)\]\], ?Y13)

| ?Y13 |
| --- |
| cases:open(\[varnished(beetle)\]) |

### cases:opposite(varnished(beetle), ?Z13)

| ?Z13 |
| --- |
| never varnished(beetle) |

### cases:branch(\[\[varnished(beetle)\]\], varnished(beetle), never varnished(beetle), ?A14)

| ?A14 |
| --- |
| cases:open(\[varnished(beetle)\]) |

### cases:assume(\[\[varnished(beetle)\]\], varnished(beetle), never varnished(beetle), ?B14)

| ?B14 |
| --- |
| "\[\]" |

### cases:assume("\[\]", varnished(beetle), never varnished(beetle), ?C14)

| ?C14 |
| --- |
| "\[\]" |

### cases:solve("\[\]", ?D14)

| ?D14 |
| --- |
| cases:open("\[\]") |

### cases:member(?E14, \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle), varnished(beetle)\])

| ?E14 |
| --- |
| never matte(beetle) |
| never green(beetle) |
| blue(beetle) |
| glossy(beetle) |
| varnished(beetle) |

### cases:member(?F14, \[never green(beetle), blue(beetle), glossy(beetle), varnished(beetle)\])

| ?F14 |
| --- |
| never green(beetle) |
| blue(beetle) |
| glossy(beetle) |
| varnished(beetle) |

### cases:member(?G14, \[blue(beetle), glossy(beetle), varnished(beetle)\])

| ?G14 |
| --- |
| blue(beetle) |
| glossy(beetle) |
| varnished(beetle) |

### cases:member(?H14, \[glossy(beetle), varnished(beetle)\])

| ?H14 |
| --- |
| glossy(beetle) |
| varnished(beetle) |

### cases:member(?I14, \[varnished(beetle)\])

| ?I14 |
| --- |
| varnished(beetle) |

### question 3(?J14, ?K14)

| ?J14 | ?K14 |
| --- | --- |
| beetle | \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] |

### `open_case(struct('$md:glossy', L14), M14)`

| ?L14 | ?M14 |
| --- | --- |
| beetle | \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] |

### cases:connected(glossy(beetle), ?N14)

| ?N14 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:reach(\[glossy(beetle)\], "\[\]", ?O14)

| ?O14 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:collect(\[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], "\[\]", "\[\]", ?P14, ?Q14, ?R14)

| ?P14 | ?Q14 | ?R14 |
| --- | --- | --- |
| \[varnished(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | `[[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], ...S14]` | ?S14 |

### cases:known(\[glossy(beetle), never blue(beetle)\], "\[\]")

No.

### cases:atoms(\[glossy(beetle), never blue(beetle)\], "\[\]", ?T14)

| ?T14 |
| --- |
| \[glossy(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle)\], "\[\]", ?U14)

| ?U14 |
| --- |
| \[blue(beetle)\] |

### cases:collect(\[\[varnished(beetle), never glossy(beetle)\]\], "\[\]", \[glossy(beetle), blue(beetle)\], ?V14, ?W14, ?X14)

| ?V14 | ?W14 | ?X14 |
| --- | --- | --- |
| \[varnished(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | `[[struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], ...Y14]` | ?Y14 |

### cases:atoms(\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), blue(beetle)\], ?Z14)

| ?Z14 |
| --- |
| \[varnished(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[glossy(beetle), blue(beetle)\], ?A15)

| ?A15 |
| --- |
| \[glossy(beetle), glossy(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[glossy(beetle), blue(beetle)\], ?B15)

| ?B15 |
| --- |
| \[glossy(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[varnished(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], ?C15, ?D15, ?E15)

| ?C15 | ?D15 | ?E15 |
| --- | --- | --- |
| \[varnished(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | ?F15 | ?F15 |

### cases:reach(\[varnished(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[glossy(beetle)\], ?G15)

| ?G15 |
| --- |
| \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(varnished(beetle), \[glossy(beetle)\])

No.

### cases:collect(\[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\], \[glossy(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], ?H15, ?I15, ?J15)

| ?H15 | ?I15 | ?J15 |
| --- | --- | --- |
| \[varnished(beetle), matte(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | `[[struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))], ...K15]` | ?K15 |

### cases:known(\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\])

Yes.

### cases:collect(\[\[varnished(beetle), never matte(beetle)\]\], \[glossy(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], ?L15, ?M15, ?N15)

| ?L15 | ?M15 | ?N15 |
| --- | --- | --- |
| \[varnished(beetle), matte(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | `[[struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))], ...O15]` | ?O15 |

### cases:known(\[varnished(beetle), never matte(beetle)\], \[glossy(beetle)\])

No.

### cases:member(matte(beetle), \[glossy(beetle)\])

No.

### cases:atoms(\[varnished(beetle), never matte(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], ?P15)

| ?P15 |
| --- |
| \[varnished(beetle), matte(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], ?Q15)

| ?Q15 |
| --- |
| \[matte(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[glossy(beetle), glossy(beetle), blue(beetle)\], ?R15)

| ?R15 |
| --- |
| \[glossy(beetle), glossy(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[glossy(beetle)\], \[varnished(beetle), matte(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], ?S15, ?T15, ?U15)

| ?S15 | ?T15 | ?U15 |
| --- | --- | --- |
| \[varnished(beetle), matte(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | ?V15 | ?V15 |

### cases:reach(\[varnished(beetle), matte(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[varnished(beetle), glossy(beetle)\], ?W15)

| ?W15 |
| --- |
| \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(varnished(beetle), \[varnished(beetle), glossy(beetle)\])

Yes.

### cases:reach(\[matte(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[varnished(beetle), glossy(beetle)\], ?X15)

| ?X15 |
| --- |
| \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(matte(beetle), \[varnished(beetle), glossy(beetle)\])

No.

### cases:collect(\[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\]\], \[varnished(beetle), glossy(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], ?Y15, ?Z15, ?A16)

| ?Y15 | ?Z15 | ?A16 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | `[[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], ...B16]` | ?B16 |

### cases:known(\[matte(beetle), never green(beetle)\], \[varnished(beetle), glossy(beetle)\])

No.

### cases:member(green(beetle), \[varnished(beetle), glossy(beetle)\])

No.

### cases:member(green(beetle), \[glossy(beetle)\])

No.

### cases:atoms(\[matte(beetle), never green(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], ?C16)

| ?C16 |
| --- |
| \[matte(beetle), green(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], ?D16)

| ?D16 |
| --- |
| \[green(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] |

### cases:collect(\[\[varnished(beetle), never matte(beetle)\]\], \[varnished(beetle), glossy(beetle)\], \[matte(beetle), green(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], ?E16, ?F16, ?G16)

| ?E16 | ?F16 | ?G16 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | ?H16 | ?H16 |

### cases:known(\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), glossy(beetle)\])

Yes.

### cases:collect("\[\]", \[varnished(beetle), glossy(beetle)\], \[matte(beetle), green(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], ?I16, ?J16, ?K16)

| ?I16 | ?J16 | ?K16 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | ?L16 | ?L16 |

### cases:reach(\[matte(beetle), green(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[matte(beetle), varnished(beetle), glossy(beetle)\], ?M16)

| ?M16 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(matte(beetle), \[matte(beetle), varnished(beetle), glossy(beetle)\])

Yes.

### cases:reach(\[green(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[matte(beetle), varnished(beetle), glossy(beetle)\], ?N16)

| ?N16 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(green(beetle), \[matte(beetle), varnished(beetle), glossy(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], \[matte(beetle), varnished(beetle), glossy(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], ?O16, ?P16, ?Q16)

| ?O16 | ?P16 | ?Q16 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...R16]` | ?R16 |

### cases:known(\[green(beetle), blue(beetle)\], \[matte(beetle), varnished(beetle), glossy(beetle)\])

No.

### cases:member(blue(beetle), \[matte(beetle), varnished(beetle), glossy(beetle)\])

No.

### cases:member(blue(beetle), \[varnished(beetle), glossy(beetle)\])

No.

### cases:member(blue(beetle), \[glossy(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], ?S16)

| ?S16 |
| --- |
| \[green(beetle), blue(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], ?T16)

| ?T16 |
| --- |
| \[blue(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] |

### cases:collect(\[\[matte(beetle), never green(beetle)\]\], \[matte(beetle), varnished(beetle), glossy(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], ?U16, ?V16, ?W16)

| ?U16 | ?V16 | ?W16 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | ?X16 | ?X16 |

### cases:known(\[matte(beetle), never green(beetle)\], \[matte(beetle), varnished(beetle), glossy(beetle)\])

Yes.

### cases:collect("\[\]", \[matte(beetle), varnished(beetle), glossy(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], ?Y16, ?Z16, ?A17)

| ?Y16 | ?Z16 | ?A17 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), glossy(beetle), glossy(beetle), blue(beetle)\] | ?B17 | ?B17 |

### cases:reach(\[green(beetle), blue(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], ?C17)

| ?C17 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\])

Yes.

### cases:reach(\[blue(beetle), glossy(beetle), glossy(beetle), blue(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], ?D17)

| ?D17 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\])

No.

### cases:collect(\[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], ?E17, ?F17, ?G17)

| ?E17 | ?F17 | ?G17 |
| --- | --- | --- |
| \[glossy(beetle), glossy(beetle), blue(beetle)\] | ?H17 | ?H17 |

### cases:known(\[glossy(beetle), never blue(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\])

Yes.

### cases:member(glossy(beetle), \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\])

Yes.

### cases:member(glossy(beetle), \[matte(beetle), varnished(beetle), glossy(beetle)\])

Yes.

### cases:member(glossy(beetle), \[varnished(beetle), glossy(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), blue(beetle)\]\], \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], ?I17, ?J17, ?K17)

| ?I17 | ?J17 | ?K17 |
| --- | --- | --- |
| \[glossy(beetle), glossy(beetle), blue(beetle)\] | ?L17 | ?L17 |

### cases:known(\[green(beetle), blue(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], \[glossy(beetle), glossy(beetle), blue(beetle)\], ?M17, ?N17, ?O17)

| ?M17 | ?N17 | ?O17 |
| --- | --- | --- |
| \[glossy(beetle), glossy(beetle), blue(beetle)\] | ?P17 | ?P17 |

### cases:reach(\[glossy(beetle), glossy(beetle), blue(beetle)\], \[blue(beetle), green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], ?Q17)

| ?Q17 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[blue(beetle), green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), blue(beetle)\], \[blue(beetle), green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], ?R17)

| ?R17 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle)\], \[blue(beetle), green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], ?S17)

| ?S17 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[blue(beetle), green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\])

Yes.

### cases:reach("\[\]", \[blue(beetle), green(beetle), matte(beetle), varnished(beetle), glossy(beetle)\], ?T17)

| ?T17 |
| --- |
| "\[\]" |

### cases:solve(\[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(?U17))

| ?U17 |
| --- |
| \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle), varnished(beetle)\] |

### cases:next(\[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?V17)

| ?V17 |
| --- |
| cases:unit(never glossy(beetle)) |
| cases:split(never glossy(beetle)) |

### cases:member("\[\]", \[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?W17\], \[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?W17 |
| --- |
| never glossy(beetle) |

### cases:member(\[?X17\], \[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?Y17\], \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?Z17\], \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?A18\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:step(cases:unit(never glossy(beetle)), \[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(?B18))

| ?B18 |
| --- |
| \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle), varnished(beetle)\] |

### cases:branch(\[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never glossy(beetle), glossy(beetle), cases:open(?C18))

| ?C18 |
| --- |
| \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle), varnished(beetle)\] |

### cases:assume(\[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never glossy(beetle), glossy(beetle), ?D18)

| ?D18 |
| --- |
| \[\[never blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never glossy(beetle), glossy(beetle), ?E18)

| ?E18 |
| --- |
| \[\[never blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never glossy(beetle), glossy(beetle), ?F18)

| ?F18 |
| --- |
| \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never glossy(beetle), \[varnished(beetle), never glossy(beetle)\])

Yes.

### cases:assume(\[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never glossy(beetle), glossy(beetle), ?G18)

| ?G18 |
| --- |
| \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never glossy(beetle), \[varnished(beetle), never matte(beetle)\])

No.

### cases:without(\[varnished(beetle), never matte(beetle)\], glossy(beetle), ?H18)

| ?H18 |
| --- |
| \[varnished(beetle), never matte(beetle)\] |

### cases:assume(\[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never glossy(beetle), glossy(beetle), ?I18)

| ?I18 |
| --- |
| \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never glossy(beetle), glossy(beetle), ?J18)

| ?J18 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:solve(\[\[never blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?K18)

| ?K18 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), matte(beetle), varnished(beetle)\]) |

### cases:next(\[\[never blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?L18)

| ?L18 |
| --- |
| cases:unit(never blue(beetle)) |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?M18\], \[\[never blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?M18 |
| --- |
| never blue(beetle) |

### cases:step(cases:unit(never blue(beetle)), \[\[never blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?N18)

| ?N18 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), matte(beetle), varnished(beetle)\]) |

### cases:opposite(never blue(beetle), ?O18)

| ?O18 |
| --- |
| blue(beetle) |

### cases:branch(\[\[never blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?P18)

| ?P18 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), matte(beetle), varnished(beetle)\]) |

### cases:assume(\[\[never blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?Q18)

| ?Q18 |
| --- |
| \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle)\]\] |

### cases:member(never blue(beetle), \[never blue(beetle)\])

Yes.

### cases:member(never blue(beetle), "\[\]")

No.

### cases:assume(\[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?R18)

| ?R18 |
| --- |
| \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle)\]\] |

### cases:member(never blue(beetle), \[varnished(beetle), never matte(beetle)\])

No.

### cases:member(never blue(beetle), \[never matte(beetle)\])

No.

### cases:without(\[varnished(beetle), never matte(beetle)\], blue(beetle), ?S18)

| ?S18 |
| --- |
| \[varnished(beetle), never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], blue(beetle), ?T18)

| ?T18 |
| --- |
| \[never matte(beetle)\] |

### cases:without("\[\]", blue(beetle), ?U18)

| ?U18 |
| --- |
| "\[\]" |

### cases:assume(\[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?V18)

| ?V18 |
| --- |
| \[\[matte(beetle), never green(beetle)\], \[green(beetle)\]\] |

### cases:member(never blue(beetle), \[matte(beetle), never green(beetle)\])

No.

### cases:member(never blue(beetle), \[never green(beetle)\])

No.

### cases:without(\[matte(beetle), never green(beetle)\], blue(beetle), ?W18)

| ?W18 |
| --- |
| \[matte(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], blue(beetle), ?X18)

| ?X18 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?Y18)

| ?Y18 |
| --- |
| \[\[green(beetle)\]\] |

### cases:member(never blue(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never blue(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], blue(beetle), ?Z18)

| ?Z18 |
| --- |
| \[green(beetle)\] |

### cases:without(\[blue(beetle)\], blue(beetle), ?A19)

| ?A19 |
| --- |
| "\[\]" |

### cases:assume("\[\]", never blue(beetle), blue(beetle), ?B19)

| ?B19 |
| --- |
| "\[\]" |

### cases:solve(\[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle)\]\], ?C19)

| ?C19 |
| --- |
| cases:open(\[green(beetle), matte(beetle), varnished(beetle)\]) |

### cases:next(\[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle)\]\], ?D19)

| ?D19 |
| --- |
| cases:unit(green(beetle)) |
| cases:split(varnished(beetle)) |

### cases:member("\[\]", \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle)\]\])

No.

### cases:member("\[\]", \[\[matte(beetle), never green(beetle)\], \[green(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle)\]\])

No.

### cases:member(\[?E19\], \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle)\]\])

| ?E19 |
| --- |
| green(beetle) |

### cases:member(\[?F19\], \[\[matte(beetle), never green(beetle)\], \[green(beetle)\]\])

| ?F19 |
| --- |
| green(beetle) |

### cases:member(\[?G19\], \[\[green(beetle)\]\])

| ?G19 |
| --- |
| green(beetle) |

### cases:step(cases:unit(green(beetle)), \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle)\]\], ?H19)

| ?H19 |
| --- |
| cases:open(\[green(beetle), matte(beetle), varnished(beetle)\]) |

### cases:opposite(green(beetle), ?I19)

| ?I19 |
| --- |
| never green(beetle) |

### cases:branch(\[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle)\]\], green(beetle), never green(beetle), ?J19)

| ?J19 |
| --- |
| cases:open(\[green(beetle), matte(beetle), varnished(beetle)\]) |

### cases:assume(\[\[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle)\]\], green(beetle), never green(beetle), ?K19)

| ?K19 |
| --- |
| \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle)\]\] |

### cases:member(green(beetle), \[varnished(beetle), never matte(beetle)\])

No.

### cases:member(green(beetle), \[never matte(beetle)\])

No.

### cases:without(\[varnished(beetle), never matte(beetle)\], never green(beetle), ?L19)

| ?L19 |
| --- |
| \[varnished(beetle), never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], never green(beetle), ?M19)

| ?M19 |
| --- |
| \[never matte(beetle)\] |

### cases:without("\[\]", never green(beetle), ?N19)

| ?N19 |
| --- |
| "\[\]" |

### cases:assume(\[\[matte(beetle), never green(beetle)\], \[green(beetle)\]\], green(beetle), never green(beetle), ?O19)

| ?O19 |
| --- |
| \[\[matte(beetle)\]\] |

### cases:member(green(beetle), \[matte(beetle), never green(beetle)\])

No.

### cases:member(green(beetle), \[never green(beetle)\])

No.

### cases:without(\[matte(beetle), never green(beetle)\], never green(beetle), ?P19)

| ?P19 |
| --- |
| \[matte(beetle)\] |

### cases:without(\[never green(beetle)\], never green(beetle), ?Q19)

| ?Q19 |
| --- |
| "\[\]" |

### cases:assume(\[\[green(beetle)\]\], green(beetle), never green(beetle), ?R19)

| ?R19 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle)\])

Yes.

### cases:assume("\[\]", green(beetle), never green(beetle), ?S19)

| ?S19 |
| --- |
| "\[\]" |

### cases:solve(\[\[varnished(beetle), never matte(beetle)\], \[matte(beetle)\]\], ?T19)

| ?T19 |
| --- |
| cases:open(\[matte(beetle), varnished(beetle)\]) |

### cases:next(\[\[varnished(beetle), never matte(beetle)\], \[matte(beetle)\]\], ?U19)

| ?U19 |
| --- |
| cases:unit(matte(beetle)) |
| cases:split(varnished(beetle)) |

### cases:member("\[\]", \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle)\]\])

No.

### cases:member("\[\]", \[\[matte(beetle)\]\])

No.

### cases:member(\[?V19\], \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle)\]\])

| ?V19 |
| --- |
| matte(beetle) |

### cases:member(\[?W19\], \[\[matte(beetle)\]\])

| ?W19 |
| --- |
| matte(beetle) |

### cases:step(cases:unit(matte(beetle)), \[\[varnished(beetle), never matte(beetle)\], \[matte(beetle)\]\], ?X19)

| ?X19 |
| --- |
| cases:open(\[matte(beetle), varnished(beetle)\]) |

### cases:opposite(matte(beetle), ?Y19)

| ?Y19 |
| --- |
| never matte(beetle) |

### cases:branch(\[\[varnished(beetle), never matte(beetle)\], \[matte(beetle)\]\], matte(beetle), never matte(beetle), ?Z19)

| ?Z19 |
| --- |
| cases:open(\[matte(beetle), varnished(beetle)\]) |

### cases:assume(\[\[varnished(beetle), never matte(beetle)\], \[matte(beetle)\]\], matte(beetle), never matte(beetle), ?A20)

| ?A20 |
| --- |
| \[\[varnished(beetle)\]\] |

### cases:member(matte(beetle), \[varnished(beetle), never matte(beetle)\])

No.

### cases:member(matte(beetle), \[never matte(beetle)\])

No.

### cases:without(\[varnished(beetle), never matte(beetle)\], never matte(beetle), ?B20)

| ?B20 |
| --- |
| \[varnished(beetle)\] |

### cases:without(\[never matte(beetle)\], never matte(beetle), ?C20)

| ?C20 |
| --- |
| "\[\]" |

### cases:without("\[\]", never matte(beetle), ?D20)

| ?D20 |
| --- |
| "\[\]" |

### cases:assume(\[\[matte(beetle)\]\], matte(beetle), never matte(beetle), ?E20)

| ?E20 |
| --- |
| "\[\]" |

### cases:assume("\[\]", matte(beetle), never matte(beetle), ?F20)

| ?F20 |
| --- |
| "\[\]" |

### cases:member(?G20, \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle), varnished(beetle)\])

| ?G20 |
| --- |
| never glossy(beetle) |
| never blue(beetle) |
| green(beetle) |
| matte(beetle) |
| varnished(beetle) |

### cases:member(?H20, \[never blue(beetle), green(beetle), matte(beetle), varnished(beetle)\])

| ?H20 |
| --- |
| never blue(beetle) |
| green(beetle) |
| matte(beetle) |
| varnished(beetle) |

### cases:member(?I20, \[green(beetle), matte(beetle), varnished(beetle)\])

| ?I20 |
| --- |
| green(beetle) |
| matte(beetle) |
| varnished(beetle) |

### cases:member(?J20, \[matte(beetle), varnished(beetle)\])

| ?J20 |
| --- |
| matte(beetle) |
| varnished(beetle) |

### certain varnished(beetle)

Yes.

### cases:possible(varnished(beetle))

Yes.

### certain matte(beetle)

No.

### cases:possible(matte(beetle))

Yes.

### cases:solve(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:step(cases:unit(never matte(beetle)), \[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:branch(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never matte(beetle), matte(beetle), none)

No.

### certain glossy(beetle)

No.

### cases:possible(glossy(beetle))

Yes.

### cases:solve(\[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:step(cases:unit(never glossy(beetle)), \[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:branch(\[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never glossy(beetle), glossy(beetle), none)

No.

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:connected(green(beetle), ?K20)

| ?K20 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:reach(\[green(beetle)\], "\[\]", ?L20)

| ?L20 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], "\[\]", "\[\]", ?M20, ?N20, ?O20)

| ?M20 | ?N20 | ?O20 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], ...P20]` | ?P20 |

### cases:known(\[green(beetle), blue(beetle)\], "\[\]")

No.

### cases:atoms(\[green(beetle), blue(beetle)\], "\[\]", ?Q20)

| ?Q20 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:atoms(\[blue(beetle)\], "\[\]", ?R20)

| ?R20 |
| --- |
| \[blue(beetle)\] |

### cases:collect(\[\[matte(beetle), never green(beetle)\]\], "\[\]", \[green(beetle), blue(beetle)\], ?S20, ?T20, ?U20)

| ?S20 | ?T20 | ?U20 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], ...V20]` | ?V20 |

### cases:atoms(\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], ?W20)

| ?W20 |
| --- |
| \[matte(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[green(beetle), blue(beetle)\], ?X20)

| ?X20 |
| --- |
| \[green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle)\], ?Y20)

| ?Y20 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[matte(beetle), green(beetle), green(beetle), blue(beetle)\], ?Z20, ?A21, ?B21)

| ?Z20 | ?A21 | ?B21 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), green(beetle), blue(beetle)\] | ?C21 | ?C21 |

### cases:reach(\[matte(beetle), green(beetle), green(beetle), blue(beetle)\], \[green(beetle)\], ?D21)

| ?D21 |
| --- |
| \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:member(matte(beetle), \[green(beetle)\])

No.

### cases:collect(\[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\]\], \[green(beetle)\], \[green(beetle), green(beetle), blue(beetle)\], ?E21, ?F21, ?G21)

| ?E21 | ?F21 | ?G21 |
| --- | --- | --- |
| \[varnished(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))], ...H21]` | ?H21 |

### cases:known(\[matte(beetle), never green(beetle)\], \[green(beetle)\])

Yes.

### cases:collect(\[\[varnished(beetle), never matte(beetle)\]\], \[green(beetle)\], \[green(beetle), green(beetle), blue(beetle)\], ?I21, ?J21, ?K21)

| ?I21 | ?J21 | ?K21 |
| --- | --- | --- |
| \[varnished(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))], ...L21]` | ?L21 |

### cases:known(\[varnished(beetle), never matte(beetle)\], \[green(beetle)\])

No.

### cases:member(varnished(beetle), \[green(beetle)\])

No.

### cases:atoms(\[varnished(beetle), never matte(beetle)\], \[green(beetle), green(beetle), blue(beetle)\], ?M21)

| ?M21 |
| --- |
| \[varnished(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[green(beetle), green(beetle), blue(beetle)\], ?N21)

| ?N21 |
| --- |
| \[matte(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), green(beetle), blue(beetle)\], ?O21)

| ?O21 |
| --- |
| \[green(beetle), green(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[green(beetle)\], \[varnished(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\], ?P21, ?Q21, ?R21)

| ?P21 | ?Q21 | ?R21 |
| --- | --- | --- |
| \[varnished(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\] | ?S21 | ?S21 |

### cases:reach(\[varnished(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\], \[matte(beetle), green(beetle)\], ?T21)

| ?T21 |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:member(varnished(beetle), \[matte(beetle), green(beetle)\])

No.

### cases:collect(\[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\], \[matte(beetle), green(beetle)\], \[matte(beetle), green(beetle), green(beetle), blue(beetle)\], ?U21, ?V21, ?W21)

| ?U21 | ?V21 | ?W21 |
| --- | --- | --- |
| \[varnished(beetle), glossy(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], ...X21]` | ?X21 |

### cases:known(\[varnished(beetle), never glossy(beetle)\], \[matte(beetle), green(beetle)\])

No.

### cases:member(glossy(beetle), \[matte(beetle), green(beetle)\])

No.

### cases:member(glossy(beetle), \[green(beetle)\])

No.

### cases:atoms(\[varnished(beetle), never glossy(beetle)\], \[matte(beetle), green(beetle), green(beetle), blue(beetle)\], ?Y21)

| ?Y21 |
| --- |
| \[varnished(beetle), glossy(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[matte(beetle), green(beetle), green(beetle), blue(beetle)\], ?Z21)

| ?Z21 |
| --- |
| \[glossy(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[matte(beetle), green(beetle), green(beetle), blue(beetle)\], ?A22)

| ?A22 |
| --- |
| \[matte(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:collect(\[\[varnished(beetle), never matte(beetle)\]\], \[matte(beetle), green(beetle)\], \[varnished(beetle), glossy(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\], ?B22, ?C22, ?D22)

| ?B22 | ?C22 | ?D22 |
| --- | --- | --- |
| \[varnished(beetle), glossy(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\] | ?E22 | ?E22 |

### cases:known(\[varnished(beetle), never matte(beetle)\], \[matte(beetle), green(beetle)\])

Yes.

### cases:member(matte(beetle), \[matte(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[matte(beetle), green(beetle)\], \[varnished(beetle), glossy(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\], ?F22, ?G22, ?H22)

| ?F22 | ?G22 | ?H22 |
| --- | --- | --- |
| \[varnished(beetle), glossy(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\] | ?I22 | ?I22 |

### cases:reach(\[varnished(beetle), glossy(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\], \[varnished(beetle), matte(beetle), green(beetle)\], ?J22)

| ?J22 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\]\] |

### cases:member(varnished(beetle), \[varnished(beetle), matte(beetle), green(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\], \[varnished(beetle), matte(beetle), green(beetle)\], ?K22)

| ?K22 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\]\] |

### cases:member(glossy(beetle), \[varnished(beetle), matte(beetle), green(beetle)\])

No.

### cases:collect(\[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], \[varnished(beetle), matte(beetle), green(beetle)\], \[matte(beetle), green(beetle), green(beetle), blue(beetle)\], ?L22, ?M22, ?N22)

| ?L22 | ?M22 | ?N22 |
| --- | --- | --- |
| \[glossy(beetle), blue(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], ...O22]` | ?O22 |

### cases:known(\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), matte(beetle), green(beetle)\])

No.

### cases:member(blue(beetle), \[varnished(beetle), matte(beetle), green(beetle)\])

No.

### cases:member(blue(beetle), \[matte(beetle), green(beetle)\])

No.

### cases:member(blue(beetle), \[green(beetle)\])

No.

### cases:atoms(\[glossy(beetle), never blue(beetle)\], \[matte(beetle), green(beetle), green(beetle), blue(beetle)\], ?P22)

| ?P22 |
| --- |
| \[glossy(beetle), blue(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[matte(beetle), green(beetle), green(beetle), blue(beetle)\], ?Q22)

| ?Q22 |
| --- |
| \[blue(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:collect(\[\[varnished(beetle), never glossy(beetle)\]\], \[varnished(beetle), matte(beetle), green(beetle)\], \[glossy(beetle), blue(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\], ?R22, ?S22, ?T22)

| ?R22 | ?S22 | ?T22 |
| --- | --- | --- |
| \[glossy(beetle), blue(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\] | ?U22 | ?U22 |

### cases:known(\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), matte(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[varnished(beetle), matte(beetle), green(beetle)\], \[glossy(beetle), blue(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\], ?V22, ?W22, ?X22)

| ?V22 | ?W22 | ?X22 |
| --- | --- | --- |
| \[glossy(beetle), blue(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\] | ?Y22 | ?Y22 |

### cases:reach(\[glossy(beetle), blue(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\], ?Z22)

| ?Z22 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\])

Yes.

### cases:reach(\[blue(beetle), matte(beetle), green(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\], ?A23)

| ?A23 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\])

No.

### cases:collect(\[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\], \[matte(beetle), green(beetle), green(beetle), blue(beetle)\], ?B23, ?C23, ?D23)

| ?B23 | ?C23 | ?D23 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), green(beetle), blue(beetle)\] | ?E23 | ?E23 |

### cases:known(\[glossy(beetle), never blue(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), blue(beetle)\]\], \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\], \[matte(beetle), green(beetle), green(beetle), blue(beetle)\], ?F23, ?G23, ?H23)

| ?F23 | ?G23 | ?H23 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), green(beetle), blue(beetle)\] | ?I23 | ?I23 |

### cases:known(\[green(beetle), blue(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[varnished(beetle), matte(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[matte(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\], \[matte(beetle), green(beetle), green(beetle), blue(beetle)\], ?J23, ?K23, ?L23)

| ?J23 | ?K23 | ?L23 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), green(beetle), blue(beetle)\] | ?M23 | ?M23 |

### cases:reach(\[matte(beetle), green(beetle), green(beetle), blue(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\], ?N23)

| ?N23 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\])

Yes.

### cases:member(matte(beetle), \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\])

Yes.

### cases:member(matte(beetle), \[varnished(beetle), matte(beetle), green(beetle)\])

Yes.

### cases:reach(\[green(beetle), green(beetle), blue(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\], ?O23)

| ?O23 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\])

Yes.

### cases:reach(\[green(beetle), blue(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\], ?P23)

| ?P23 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\], ?Q23)

| ?Q23 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\])

Yes.

### cases:reach("\[\]", \[blue(beetle), glossy(beetle), varnished(beetle), matte(beetle), green(beetle)\], ?R23)

| ?R23 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\], none)

No.

### cases:next(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\], ?S23)

| ?S23 |
| --- |
| cases:unit(never green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No.

### cases:member(\[?T23\], \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

| ?T23 |
| --- |
| never green(beetle) |

### cases:member(\[?U23\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?V23\], \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?W23\], \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?X23\], \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No answers.

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\], none)

No.

### cases:branch(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), none)

No.

### cases:assume(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?Y23)

| ?Y23 |
| --- |
| \[\[blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?Z23)

| ?Z23 |
| --- |
| \[\[blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:assume(\[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?A24)

| ?A24 |
| --- |
| \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:member(never green(beetle), \[matte(beetle), never green(beetle)\])

Yes.

### cases:assume(\[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?B24)

| ?B24 |
| --- |
| \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:member(never green(beetle), \[varnished(beetle), never matte(beetle)\])

No.

### cases:member(never green(beetle), \[never matte(beetle)\])

No.

### cases:without(\[varnished(beetle), never matte(beetle)\], green(beetle), ?C24)

| ?C24 |
| --- |
| \[varnished(beetle), never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], green(beetle), ?D24)

| ?D24 |
| --- |
| \[never matte(beetle)\] |

### cases:assume(\[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?E24)

| ?E24 |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:assume(\[\[glossy(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?F24)

| ?F24 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\]\] |

### cases:solve(\[\[blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\], ?G24)

| ?G24 |
| --- |
| cases:open(\[blue(beetle), glossy(beetle), varnished(beetle)\]) |

### cases:next(\[\[blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\], ?H24)

| ?H24 |
| --- |
| cases:unit(blue(beetle)) |
| cases:split(blue(beetle)) |

### cases:member("\[\]", \[\[blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

No.

### cases:member(\[?I24\], \[\[blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

| ?I24 |
| --- |
| blue(beetle) |

### cases:step(cases:unit(blue(beetle)), \[\[blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\], ?J24)

| ?J24 |
| --- |
| cases:open(\[blue(beetle), glossy(beetle), varnished(beetle)\]) |

### cases:branch(\[\[blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?K24)

| ?K24 |
| --- |
| cases:open(\[blue(beetle), glossy(beetle), varnished(beetle)\]) |

### cases:assume(\[\[blue(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?L24)

| ?L24 |
| --- |
| \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\] |

### cases:assume(\[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?M24)

| ?M24 |
| --- |
| \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\] |

### cases:member(blue(beetle), \[varnished(beetle), never matte(beetle)\])

No.

### cases:member(blue(beetle), \[never matte(beetle)\])

No.

### cases:without(\[varnished(beetle), never matte(beetle)\], never blue(beetle), ?N24)

| ?N24 |
| --- |
| \[varnished(beetle), never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], never blue(beetle), ?O24)

| ?O24 |
| --- |
| \[never matte(beetle)\] |

### cases:assume(\[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?P24)

| ?P24 |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\] |

### cases:assume(\[\[glossy(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?Q24)

| ?Q24 |
| --- |
| \[\[glossy(beetle)\]\] |

### cases:solve(\[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], ?R24)

| ?R24 |
| --- |
| cases:open(\[glossy(beetle), varnished(beetle)\]) |

### cases:next(\[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], ?S24)

| ?S24 |
| --- |
| cases:unit(glossy(beetle)) |
| cases:split(varnished(beetle)) |

### cases:member("\[\]", \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\])

No.

### cases:member(\[?T24\], \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\])

| ?T24 |
| --- |
| glossy(beetle) |

### cases:step(cases:unit(glossy(beetle)), \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], ?U24)

| ?U24 |
| --- |
| cases:open(\[glossy(beetle), varnished(beetle)\]) |

### cases:branch(\[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], glossy(beetle), never glossy(beetle), ?V24)

| ?V24 |
| --- |
| cases:open(\[glossy(beetle), varnished(beetle)\]) |

### cases:assume(\[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], glossy(beetle), never glossy(beetle), ?W24)

| ?W24 |
| --- |
| \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle)\]\] |

### cases:member(glossy(beetle), \[varnished(beetle), never matte(beetle)\])

No.

### cases:member(glossy(beetle), \[never matte(beetle)\])

No.

### cases:without(\[varnished(beetle), never matte(beetle)\], never glossy(beetle), ?X24)

| ?X24 |
| --- |
| \[varnished(beetle), never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], never glossy(beetle), ?Y24)

| ?Y24 |
| --- |
| \[never matte(beetle)\] |

### cases:solve(\[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle)\]\], ?Z24)

| ?Z24 |
| --- |
| cases:open(\[varnished(beetle)\]) |

### cases:next(\[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle)\]\], ?A25)

| ?A25 |
| --- |
| cases:unit(varnished(beetle)) |
| cases:split(varnished(beetle)) |

### cases:member("\[\]", \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle)\]\])

No.

### cases:member(\[?B25\], \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle)\]\])

| ?B25 |
| --- |
| varnished(beetle) |

### cases:step(cases:unit(varnished(beetle)), \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle)\]\], ?C25)

| ?C25 |
| --- |
| cases:open(\[varnished(beetle)\]) |

### cases:branch(\[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle)\]\], varnished(beetle), never varnished(beetle), ?D25)

| ?D25 |
| --- |
| cases:open(\[varnished(beetle)\]) |

### cases:assume(\[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle)\]\], varnished(beetle), never varnished(beetle), ?E25)

| ?E25 |
| --- |
| "\[\]" |

### cases:member(varnished(beetle), \[varnished(beetle), never matte(beetle)\])

Yes.

### cases:member(varnished(beetle), \[never matte(beetle)\])

No.

### certain blue(beetle)

No.

### cases:possible(blue(beetle))

Yes.

### cases:connected(blue(beetle), ?F25)

| ?F25 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] |

### cases:reach(\[blue(beetle)\], "\[\]", ?G25)

| ?G25 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] |

### cases:collect(\[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], "\[\]", "\[\]", ?H25, ?I25, ?J25)

| ?H25 | ?I25 | ?J25 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] | `[[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...K25]` | ?K25 |

### cases:collect(\[\[green(beetle), blue(beetle)\]\], "\[\]", \[glossy(beetle), blue(beetle)\], ?L25, ?M25, ?N25)

| ?L25 | ?M25 | ?N25 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...O25]` | ?O25 |

### cases:atoms(\[green(beetle), blue(beetle)\], \[glossy(beetle), blue(beetle)\], ?P25)

| ?P25 |
| --- |
| \[green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[glossy(beetle), blue(beetle)\], ?Q25)

| ?Q25 |
| --- |
| \[blue(beetle), glossy(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?R25, ?S25, ?T25)

| ?R25 | ?S25 | ?T25 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] | ?U25 | ?U25 |

### cases:reach(\[green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], \[blue(beetle)\], ?V25)

| ?V25 |
| --- |
| \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] |

### cases:member(green(beetle), \[blue(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], \[blue(beetle)\], \[blue(beetle), glossy(beetle), blue(beetle)\], ?W25, ?X25, ?Y25)

| ?W25 | ?X25 | ?Y25 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] | `[[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], ...Z25]` | ?Z25 |

### cases:known(\[green(beetle), blue(beetle)\], \[blue(beetle)\])

Yes.

### cases:collect(\[\[matte(beetle), never green(beetle)\]\], \[blue(beetle)\], \[blue(beetle), glossy(beetle), blue(beetle)\], ?A26, ?B26, ?C26)

| ?A26 | ?B26 | ?C26 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] | `[[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], ...D26]` | ?D26 |

### cases:known(\[matte(beetle), never green(beetle)\], \[blue(beetle)\])

No.

### cases:member(matte(beetle), \[blue(beetle)\])

No.

### cases:atoms(\[matte(beetle), never green(beetle)\], \[blue(beetle), glossy(beetle), blue(beetle)\], ?E26)

| ?E26 |
| --- |
| \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[blue(beetle), glossy(beetle), blue(beetle)\], ?F26)

| ?F26 |
| --- |
| \[green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[blue(beetle), glossy(beetle), blue(beetle)\], ?G26)

| ?G26 |
| --- |
| \[blue(beetle), glossy(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[blue(beetle)\], \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?H26, ?I26, ?J26)

| ?H26 | ?I26 | ?J26 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] | ?K26 | ?K26 |

### cases:reach(\[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\], ?L26)

| ?L26 |
| --- |
| \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] |

### cases:member(matte(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:collect(\[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\]\], \[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?M26, ?N26, ?O26)

| ?M26 | ?N26 | ?O26 |
| --- | --- | --- |
| \[varnished(beetle), matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] | `[[struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))], ...P26]` | ?P26 |

### cases:known(\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\])

Yes.

### cases:member(green(beetle), \[green(beetle), blue(beetle)\])

Yes.

### cases:collect(\[\[varnished(beetle), never matte(beetle)\]\], \[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?Q26, ?R26, ?S26)

| ?Q26 | ?R26 | ?S26 |
| --- | --- | --- |
| \[varnished(beetle), matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] | `[[struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))], ...T26]` | ?T26 |

### cases:known(\[varnished(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\])

No.

### cases:member(varnished(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(varnished(beetle), \[blue(beetle)\])

No.

### cases:atoms(\[varnished(beetle), never matte(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?U26)

| ?U26 |
| --- |
| \[varnished(beetle), matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?V26)

| ?V26 |
| --- |
| \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?W26)

| ?W26 |
| --- |
| \[green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[green(beetle), blue(beetle)\], \[varnished(beetle), matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?X26, ?Y26, ?Z26)

| ?X26 | ?Y26 | ?Z26 |
| --- | --- | --- |
| \[varnished(beetle), matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] | ?A27 | ?A27 |

### cases:reach(\[varnished(beetle), matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], \[matte(beetle), green(beetle), blue(beetle)\], ?B27)

| ?B27 |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\]\] |

### cases:member(varnished(beetle), \[matte(beetle), green(beetle), blue(beetle)\])

No.

### cases:collect(\[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\], \[matte(beetle), green(beetle), blue(beetle)\], \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?C27, ?D27, ?E27)

| ?C27 | ?D27 | ?E27 |
| --- | --- | --- |
| \[varnished(beetle), glossy(beetle), matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] | `[[struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], ...F27]` | ?F27 |

### cases:known(\[varnished(beetle), never glossy(beetle)\], \[matte(beetle), green(beetle), blue(beetle)\])

No.

### cases:member(glossy(beetle), \[matte(beetle), green(beetle), blue(beetle)\])

No.

### cases:member(glossy(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(glossy(beetle), \[blue(beetle)\])

No.

### cases:atoms(\[varnished(beetle), never glossy(beetle)\], \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?G27)

| ?G27 |
| --- |
| \[varnished(beetle), glossy(beetle), matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?H27)

| ?H27 |
| --- |
| \[glossy(beetle), matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?I27)

| ?I27 |
| --- |
| \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] |

### cases:collect(\[\[varnished(beetle), never matte(beetle)\]\], \[matte(beetle), green(beetle), blue(beetle)\], \[varnished(beetle), glossy(beetle), matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?J27, ?K27, ?L27)

| ?J27 | ?K27 | ?L27 |
| --- | --- | --- |
| \[varnished(beetle), glossy(beetle), matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] | ?M27 | ?M27 |

### cases:known(\[varnished(beetle), never matte(beetle)\], \[matte(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(matte(beetle), \[matte(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:collect("\[\]", \[matte(beetle), green(beetle), blue(beetle)\], \[varnished(beetle), glossy(beetle), matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?N27, ?O27, ?P27)

| ?N27 | ?O27 | ?P27 |
| --- | --- | --- |
| \[varnished(beetle), glossy(beetle), matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] | ?Q27 | ?Q27 |

### cases:reach(\[varnished(beetle), glossy(beetle), matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], \[varnished(beetle), matte(beetle), green(beetle), blue(beetle)\], ?R27)

| ?R27 |
| --- |
| "\[\]" |

### cases:member(varnished(beetle), \[varnished(beetle), matte(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], \[varnished(beetle), matte(beetle), green(beetle), blue(beetle)\], ?S27)

| ?S27 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[varnished(beetle), matte(beetle), green(beetle), blue(beetle)\])

No.

### cases:collect(\[\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], \[varnished(beetle), matte(beetle), green(beetle), blue(beetle)\], \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?T27, ?U27, ?V27)

| ?T27 | ?U27 | ?V27 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] | ?W27 | ?W27 |

### cases:known(\[glossy(beetle), never blue(beetle)\], \[varnished(beetle), matte(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(blue(beetle), \[varnished(beetle), matte(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(blue(beetle), \[matte(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(blue(beetle), \[green(beetle), blue(beetle)\])

Yes.

### cases:collect(\[\[varnished(beetle), never glossy(beetle)\]\], \[varnished(beetle), matte(beetle), green(beetle), blue(beetle)\], \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?X27, ?Y27, ?Z27)

| ?X27 | ?Y27 | ?Z27 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] | ?A28 | ?A28 |

### cases:known(\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), matte(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:collect("\[\]", \[varnished(beetle), matte(beetle), green(beetle), blue(beetle)\], \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], ?B28, ?C28, ?D28)

| ?B28 | ?C28 | ?D28 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\] | ?E28 | ?E28 |

### cases:reach(\[matte(beetle), green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle), blue(beetle)\], ?F28)

| ?F28 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(matte(beetle), \[varnished(beetle), matte(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:reach(\[green(beetle), blue(beetle), glossy(beetle), blue(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle), blue(beetle)\], ?G28)

| ?G28 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(green(beetle), \[varnished(beetle), matte(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(green(beetle), \[matte(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:reach(\[blue(beetle), glossy(beetle), blue(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle), blue(beetle)\], ?H28)

| ?H28 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), blue(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle), blue(beetle)\], ?I28)

| ?I28 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:reach(\[blue(beetle)\], \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle), blue(beetle)\], ?J28)

| ?J28 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[glossy(beetle), varnished(beetle), matte(beetle), green(beetle), blue(beetle)\], ?K28)

| ?K28 |
| --- |
| "\[\]" |

### cases:solve(\[\[never blue(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], none)

No.

### cases:next(\[\[never blue(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], ?L28)

| ?L28 |
| --- |
| cases:unit(never blue(beetle)) |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[varnished(beetle), never glossy(beetle)\]\])

No.

### cases:member(\[?M28\], \[\[never blue(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\])

| ?M28 |
| --- |
| never blue(beetle) |

### cases:member(\[?N28\], \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\])

No answers.

### cases:member(\[?O28\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\])

No answers.

### cases:member(\[?P28\], \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\])

No answers.

### cases:member(\[?Q28\], \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\])

No answers.

### cases:member(\[?R28\], \[\[varnished(beetle), never glossy(beetle)\]\])

No answers.

### cases:step(cases:unit(never blue(beetle)), \[\[never blue(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], none)

No.

### cases:branch(\[\[never blue(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], never blue(beetle), blue(beetle), none)

No.

### cases:assume(\[\[never blue(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], never blue(beetle), blue(beetle), ?S28)

| ?S28 |
| --- |
| \[\[green(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] |

### cases:assume(\[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], never blue(beetle), blue(beetle), ?T28)

| ?T28 |
| --- |
| \[\[green(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[glossy(beetle), never blue(beetle)\])

Yes.

### cases:assume(\[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], never blue(beetle), blue(beetle), ?U28)

| ?U28 |
| --- |
| \[\[green(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] |

### cases:assume(\[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], never blue(beetle), blue(beetle), ?V28)

| ?V28 |
| --- |
| \[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] |

### cases:assume(\[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], never blue(beetle), blue(beetle), ?W28)

| ?W28 |
| --- |
| \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] |

### cases:assume(\[\[varnished(beetle), never glossy(beetle)\]\], never blue(beetle), blue(beetle), ?X28)

| ?X28 |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[varnished(beetle), never glossy(beetle)\])

No.

### cases:member(never blue(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[varnished(beetle), never glossy(beetle)\], blue(beetle), ?Y28)

| ?Y28 |
| --- |
| \[varnished(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], blue(beetle), ?Z28)

| ?Z28 |
| --- |
| \[never glossy(beetle)\] |

### cases:solve(\[\[green(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], ?A29)

| ?A29 |
| --- |
| cases:open(\[green(beetle), matte(beetle), varnished(beetle)\]) |

### cases:next(\[\[green(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], ?B29)

| ?B29 |
| --- |
| cases:unit(green(beetle)) |
| cases:split(green(beetle)) |

### cases:member("\[\]", \[\[green(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\])

No.

### cases:member(\[?C29\], \[\[green(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\])

| ?C29 |
| --- |
| green(beetle) |

### cases:step(cases:unit(green(beetle)), \[\[green(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], ?D29)

| ?D29 |
| --- |
| cases:open(\[green(beetle), matte(beetle), varnished(beetle)\]) |

### cases:branch(\[\[green(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], green(beetle), never green(beetle), ?E29)

| ?E29 |
| --- |
| cases:open(\[green(beetle), matte(beetle), varnished(beetle)\]) |

### cases:assume(\[\[green(beetle)\], \[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], green(beetle), never green(beetle), ?F29)

| ?F29 |
| --- |
| \[\[matte(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] |

### cases:assume(\[\[matte(beetle), never green(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], green(beetle), never green(beetle), ?G29)

| ?G29 |
| --- |
| \[\[matte(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] |

### cases:assume(\[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], green(beetle), never green(beetle), ?H29)

| ?H29 |
| --- |
| \[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] |

### cases:assume(\[\[varnished(beetle), never glossy(beetle)\]\], green(beetle), never green(beetle), ?I29)

| ?I29 |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\]\] |

### cases:member(green(beetle), \[varnished(beetle), never glossy(beetle)\])

No.

### cases:member(green(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[varnished(beetle), never glossy(beetle)\], never green(beetle), ?J29)

| ?J29 |
| --- |
| \[varnished(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], never green(beetle), ?K29)

| ?K29 |
| --- |
| \[never glossy(beetle)\] |

### cases:solve(\[\[matte(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], ?L29)

| ?L29 |
| --- |
| cases:open(\[matte(beetle), varnished(beetle)\]) |

### cases:next(\[\[matte(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], ?M29)

| ?M29 |
| --- |
| cases:unit(matte(beetle)) |
| cases:split(matte(beetle)) |

### cases:member("\[\]", \[\[matte(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\])

No.

### cases:member(\[?N29\], \[\[matte(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\])

| ?N29 |
| --- |
| matte(beetle) |

### cases:step(cases:unit(matte(beetle)), \[\[matte(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], ?O29)

| ?O29 |
| --- |
| cases:open(\[matte(beetle), varnished(beetle)\]) |

### cases:branch(\[\[matte(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], matte(beetle), never matte(beetle), ?P29)

| ?P29 |
| --- |
| cases:open(\[matte(beetle), varnished(beetle)\]) |

### cases:assume(\[\[matte(beetle)\], \[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], matte(beetle), never matte(beetle), ?Q29)

| ?Q29 |
| --- |
| \[\[varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] |

### cases:assume(\[\[varnished(beetle), never matte(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], matte(beetle), never matte(beetle), ?R29)

| ?R29 |
| --- |
| \[\[varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\]\] |

### cases:assume(\[\[varnished(beetle), never glossy(beetle)\]\], matte(beetle), never matte(beetle), ?S29)

| ?S29 |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\]\] |

### cases:member(matte(beetle), \[varnished(beetle), never glossy(beetle)\])

No.

### cases:member(matte(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[varnished(beetle), never glossy(beetle)\], never matte(beetle), ?T29)

| ?T29 |
| --- |
| \[varnished(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], never matte(beetle), ?U29)

| ?U29 |
| --- |
| \[never glossy(beetle)\] |

### cases:solve(\[\[varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], ?V29)

| ?V29 |
| --- |
| cases:open(\[varnished(beetle)\]) |

### cases:next(\[\[varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], ?W29)

| ?W29 |
| --- |
| cases:unit(varnished(beetle)) |
| cases:split(varnished(beetle)) |

### cases:member("\[\]", \[\[varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\]\])

No.

### cases:member(\[?X29\], \[\[varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\]\])

| ?X29 |
| --- |
| varnished(beetle) |

### cases:step(cases:unit(varnished(beetle)), \[\[varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], ?Y29)

| ?Y29 |
| --- |
| cases:open(\[varnished(beetle)\]) |

### cases:branch(\[\[varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], varnished(beetle), never varnished(beetle), ?Z29)

| ?Z29 |
| --- |
| cases:open(\[varnished(beetle)\]) |

### cases:assume(\[\[varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\]\], varnished(beetle), never varnished(beetle), ?A30)

| ?A30 |
| --- |
| "\[\]" |

### cases:assume(\[\[varnished(beetle), never glossy(beetle)\]\], varnished(beetle), never varnished(beetle), ?B30)

| ?B30 |
| --- |
| "\[\]" |

### cases:member(varnished(beetle), \[varnished(beetle), never glossy(beetle)\])

Yes.

### cases:member(varnished(beetle), \[never glossy(beetle)\])

No.
