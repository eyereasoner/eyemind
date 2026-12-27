# Proof in Logic Markdown

## Answers

### certain green(?car)

| car |
| --- |
| beetle |

### certain nice(?car)

| car |
| --- |
| beetle |

### certain never blue(?car)

| car |
| --- |
| beetle |

### certain never pretty(?car)

| car |
| --- |
| beetle |

## Steps

### question 1(beetle)

Clause 7, line 43:

| ?car |
| --- |
| beetle |

- certain green(beetle)

### certain green(beetle)

Clause 70:

| `A` | `Cs` |
| --- | --- |
| green(beetle) | \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- cases:possible(green(beetle))
- cases:connected(green(beetle), \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

### cases:possible(green(beetle))

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:connected(green(beetle), \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 58:

| `A` | `Cs` |
| --- | --- |
| green(beetle) | \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- cases:reach(\[green(beetle)\], "\[\]", \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[green(beetle)\], "\[\]", \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | "\[\]" | "\[\]" | \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | ?A | \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- not cases:member(green(beetle), "\[\]")
- `findall_sorted(A, struct('cases:clause', struct('$md:green', 'beetle'), A), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], "\[\]", "\[\]", \[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:reach(\[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[green(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[green(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| nice(beetle) | \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | \[green(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | ?B | \[\[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- not cases:member(nice(beetle), \[green(beetle)\])
- `findall_sorted(B, struct('cases:clause', struct('$md:nice', 'beetle'), B), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:reach(\[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[nice(beetle), green(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[nice(beetle), green(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| pretty(beetle) | \[green(beetle), green(beetle), blue(beetle)\] | \[nice(beetle), green(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | ?C | \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- not cases:member(pretty(beetle), \[nice(beetle), green(beetle)\])
- `findall_sorted(C, struct('cases:clause', struct('$md:pretty', 'beetle'), C), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), green(beetle)\], \[green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), nice(beetle), green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), nice(beetle), green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | \[pretty(beetle), nice(beetle), green(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | ?D | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] | \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(beautiful(beetle), \[pretty(beetle), nice(beetle), green(beetle)\])
- `findall_sorted(D, struct('cases:clause', struct('$md:beautiful', 'beetle'), D), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle), green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], "\[\]")
- cases:reach(\[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], "\[\]")

### cases:reach(\[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], "\[\]")

Clause 60:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| beautiful(beetle) | \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\] | "\[\]" |

- cases:member(beautiful(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])
- cases:reach(\[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], "\[\]")

### cases:reach(\[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], "\[\]")

Clause 60:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| beautiful(beetle) | \[blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\] | "\[\]" |

- cases:member(beautiful(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])
- cases:reach(\[blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], "\[\]")

### cases:reach(\[blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], "\[\]")

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\] | "\[\]" | ?E | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(blue(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])
- `findall_sorted(E, struct('cases:clause', struct('$md:blue', 'beetle'), E), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], "\[\]", "\[\]")
- cases:reach(\[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], "\[\]")

### cases:possible(blue(beetle))

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(nice(beetle))

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:possible(pretty(beetle))

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:possible(beautiful(beetle))

Clause 22, line 31:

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

### cases:clause(nice(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(pretty(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(green(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 22, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(blue(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 22, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty(beetle)\])

Clause 23, line 35:

| ?car |
| --- |
| beetle |

- cases:possible(pretty(beetle))

### cases:clause(pretty(beetle), \[beautiful(beetle), never pretty(beetle)\])

Clause 23, line 35:

| ?car |
| --- |
| beetle |

- cases:possible(pretty(beetle))

### never beautiful(beetle)

Clause 25:

| `A1` |
| --- |
| beetle |

- never beautiful(beetle)

### question 2(beetle)

Clause 9, line 44:

| ?car |
| --- |
| beetle |

- certain nice(beetle)

### certain nice(beetle)

Clause 70:

| `A` | `Cs` |
| --- | --- |
| nice(beetle) | \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:possible(nice(beetle))
- cases:connected(nice(beetle), \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], none)

### cases:connected(nice(beetle), \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 58:

| `A` | `Cs` |
| --- | --- |
| nice(beetle) | \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:reach(\[nice(beetle)\], "\[\]", \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[nice(beetle)\], "\[\]", \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| nice(beetle) | "\[\]" | "\[\]" | \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] | ?F | \[\[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[nice(beetle), pretty(beetle), green(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

- not cases:member(nice(beetle), "\[\]")
- `findall_sorted(F, struct('cases:clause', struct('$md:nice', 'beetle'), F), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], "\[\]", "\[\]", \[nice(beetle), pretty(beetle), green(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:reach(\[nice(beetle), pretty(beetle), green(beetle)\], \[nice(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[nice(beetle), pretty(beetle), green(beetle)\], \[nice(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 60:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| nice(beetle) | \[pretty(beetle), green(beetle)\] | \[nice(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:member(nice(beetle), \[nice(beetle)\])
- cases:reach(\[pretty(beetle), green(beetle)\], \[nice(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[pretty(beetle), green(beetle)\], \[nice(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| pretty(beetle) | \[green(beetle)\] | \[nice(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] | ?G | \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[beautiful(beetle), pretty(beetle), green(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

- not cases:member(pretty(beetle), \[nice(beetle)\])
- `findall_sorted(G, struct('cases:clause', struct('$md:pretty', 'beetle'), G), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle)\], \[green(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle)\], \[pretty(beetle), nice(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle)\], \[pretty(beetle), nice(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | \[pretty(beetle), green(beetle)\] | \[pretty(beetle), nice(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] | ?H | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] | \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] | \[\[green(beetle), blue(beetle)\]\] |

- not cases:member(beautiful(beetle), \[pretty(beetle), nice(beetle)\])
- `findall_sorted(H, struct('cases:clause', struct('$md:beautiful', 'beetle'), H), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle)\], \[pretty(beetle), green(beetle)\], \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])
- cases:reach(\[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:reach(\[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 60:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| beautiful(beetle) | \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] | \[beautiful(beetle), pretty(beetle), nice(beetle)\] | \[\[green(beetle), blue(beetle)\]\] |

- cases:member(beautiful(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle)\])
- cases:reach(\[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:reach(\[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 60:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| beautiful(beetle) | \[blue(beetle), pretty(beetle), green(beetle)\] | \[beautiful(beetle), pretty(beetle), nice(beetle)\] | \[\[green(beetle), blue(beetle)\]\] |

- cases:member(beautiful(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle)\])
- cases:reach(\[blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:reach(\[blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[pretty(beetle), green(beetle)\] | \[beautiful(beetle), pretty(beetle), nice(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | ?I | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[green(beetle), blue(beetle), pretty(beetle), green(beetle)\] | "\[\]" |

- not cases:member(blue(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle)\])
- `findall_sorted(I, struct('cases:clause', struct('$md:blue', 'beetle'), I), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[pretty(beetle), green(beetle)\], \[green(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], "\[\]")
- cases:reach(\[green(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], "\[\]")

### cases:reach(\[green(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], "\[\]")

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), pretty(beetle), green(beetle)\] | \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\] | "\[\]" | ?J | \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[blue(beetle), pretty(beetle), green(beetle)\] | "\[\]" |

- not cases:member(green(beetle), \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])
- `findall_sorted(J, struct('cases:clause', struct('$md:green', 'beetle'), J), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], \[blue(beetle), pretty(beetle), green(beetle)\], \[blue(beetle), pretty(beetle), green(beetle)\], "\[\]", "\[\]")
- cases:reach(\[blue(beetle), pretty(beetle), green(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], "\[\]")

### question 3(beetle)

Clause 11, line 45:

| ?car |
| --- |
| beetle |

- certain never blue(beetle)

### certain never blue(beetle)

Clause 71:

| `A` | `Cs` |
| --- | --- |
| blue(beetle) | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

- cases:possible(blue(beetle))
- cases:connected(blue(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])
- cases:solve(\[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], none)

### cases:connected(blue(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

Clause 58:

| `A` | `Cs` |
| --- | --- |
| blue(beetle) | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

- cases:reach(\[blue(beetle)\], "\[\]", \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[blue(beetle)\], "\[\]", \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | "\[\]" | "\[\]" | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] | ?K | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

- not cases:member(blue(beetle), "\[\]")
- `findall_sorted(K, struct('cases:clause', struct('$md:blue', 'beetle'), K), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], "\[\]", "\[\]", \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])
- cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[blue(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[blue(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), beautiful(beetle), blue(beetle)\] | \[blue(beetle)\] | \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] | ?L | \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[nice(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

- not cases:member(green(beetle), \[blue(beetle)\])
- `findall_sorted(L, struct('cases:clause', struct('$md:green', 'beetle'), L), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[blue(beetle)\], \[blue(beetle), beautiful(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])
- cases:reach(\[nice(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[nice(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| nice(beetle) | \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | \[green(beetle), blue(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] | ?M | \[\[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

- not cases:member(nice(beetle), \[green(beetle), blue(beetle)\])
- `findall_sorted(M, struct('cases:clause', struct('$md:nice', 'beetle'), M), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])
- cases:reach(\[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[nice(beetle), green(beetle), blue(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[nice(beetle), green(beetle), blue(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| pretty(beetle) | \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | \[nice(beetle), green(beetle), blue(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] | ?N | \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | \[\[never beautiful(beetle)\]\] |

- not cases:member(pretty(beetle), \[nice(beetle), green(beetle), blue(beetle)\])
- `findall_sorted(N, struct('cases:clause', struct('$md:pretty', 'beetle'), N), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), green(beetle), blue(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[\[never beautiful(beetle)\]\])
- cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], \[\[never beautiful(beetle)\]\])

### cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], \[\[never beautiful(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\] | \[\[never beautiful(beetle)\]\] | ?O | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] | \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(beautiful(beetle), \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])
- `findall_sorted(O, struct('cases:clause', struct('$md:beautiful', 'beetle'), O), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[\[never beautiful(beetle)\]\], "\[\]")
- cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], "\[\]")

### question 4(beetle)

Clause 13, line 46:

| ?car |
| --- |
| beetle |

- certain never pretty(beetle)

### certain never pretty(beetle)

Clause 71:

| `A` | `Cs` |
| --- | --- |
| pretty(beetle) | \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- cases:possible(pretty(beetle))
- cases:connected(pretty(beetle), \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:solve(\[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

### cases:connected(pretty(beetle), \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 58:

| `A` | `Cs` |
| --- | --- |
| pretty(beetle) | \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- cases:reach(\[pretty(beetle)\], "\[\]", \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[pretty(beetle)\], "\[\]", \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| pretty(beetle) | "\[\]" | "\[\]" | \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | ?P | \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] | \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- not cases:member(pretty(beetle), "\[\]")
- `findall_sorted(P, struct('cases:clause', struct('$md:pretty', 'beetle'), P), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], "\[\]", "\[\]", \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:reach(\[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| nice(beetle) | \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] | \[pretty(beetle)\] | \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | ?Q | \[\[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] | \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- not cases:member(nice(beetle), \[pretty(beetle)\])
- `findall_sorted(Q, struct('cases:clause', struct('$md:nice', 'beetle'), Q), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[pretty(beetle)\], \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:reach(\[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[nice(beetle), pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[nice(beetle), pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 60:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| pretty(beetle) | \[green(beetle), beautiful(beetle), pretty(beetle)\] | \[nice(beetle), pretty(beetle)\] | \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- cases:member(pretty(beetle), \[nice(beetle), pretty(beetle)\])
- cases:reach(\[green(beetle), beautiful(beetle), pretty(beetle)\], \[nice(beetle), pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[green(beetle), beautiful(beetle), pretty(beetle)\], \[nice(beetle), pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[beautiful(beetle), pretty(beetle)\] | \[nice(beetle), pretty(beetle)\] | \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | ?R | \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- not cases:member(green(beetle), \[nice(beetle), pretty(beetle)\])
- `findall_sorted(R, struct('cases:clause', struct('$md:green', 'beetle'), R), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), pretty(beetle)\], \[beautiful(beetle), pretty(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[green(beetle), nice(beetle), pretty(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[green(beetle), nice(beetle), pretty(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 60:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), beautiful(beetle), pretty(beetle)\] | \[green(beetle), nice(beetle), pretty(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- cases:member(green(beetle), \[green(beetle), nice(beetle), pretty(beetle)\])
- cases:reach(\[blue(beetle), beautiful(beetle), pretty(beetle)\], \[green(beetle), nice(beetle), pretty(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[blue(beetle), beautiful(beetle), pretty(beetle)\], \[green(beetle), nice(beetle), pretty(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[beautiful(beetle), pretty(beetle)\] | \[green(beetle), nice(beetle), pretty(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | ?S | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | \[\[never beautiful(beetle)\]\] |

- not cases:member(blue(beetle), \[green(beetle), nice(beetle), pretty(beetle)\])
- `findall_sorted(S, struct('cases:clause', struct('$md:blue', 'beetle'), S), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[green(beetle), nice(beetle), pretty(beetle)\], \[beautiful(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[never beautiful(beetle)\]\])
- cases:reach(\[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], \[\[never beautiful(beetle)\]\])

### cases:reach(\[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], \[\[never beautiful(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | \[blue(beetle), beautiful(beetle), pretty(beetle)\] | \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\] | \[\[never beautiful(beetle)\]\] | ?T | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] | \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | "\[\]" |

- not cases:member(beautiful(beetle), \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])
- `findall_sorted(T, struct('cases:clause', struct('$md:beautiful', 'beetle'), T), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[\[never beautiful(beetle)\]\], "\[\]")
- cases:reach(\[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], "\[\]")

## Derived facts

### question 1(?U)

| ?U |
| --- |
| beetle |

### cases:possible(?U)

| ?U |
| --- |
| green(beetle) |
| blue(beetle) |
| nice(beetle) |
| pretty(beetle) |
| beautiful(beetle) |

### cases:clause(?U, ?V)

| ?U | ?V |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| nice(beetle) | \[nice(beetle), pretty(beetle), never green(beetle)\] |
| pretty(beetle) | \[nice(beetle), pretty(beetle), never green(beetle)\] |
| green(beetle) | \[nice(beetle), pretty(beetle), never green(beetle)\] |
| beautiful(beetle) | \[beautiful(beetle), never blue(beetle)\] |
| blue(beetle) | \[beautiful(beetle), never blue(beetle)\] |
| beautiful(beetle) | \[beautiful(beetle), never pretty(beetle)\] |
| pretty(beetle) | \[beautiful(beetle), never pretty(beetle)\] |
| beautiful(beetle) | \[never beautiful(beetle)\] |

### beautiful(?U)

No answers.

### question 2(?U)

| ?U |
| --- |
| beetle |

### question 3(?U)

| ?U |
| --- |
| beetle |

### question 4(?U)

| ?U |
| --- |
| beetle |

## Calls

### question 1(?A)

| ?A |
| --- |
| beetle |

### certain green(?B)

| ?B |
| --- |
| beetle |

### cases:possible(green(?C))

| ?C |
| --- |
| beetle |

### cases:connected(green(beetle), ?D)

| ?D |
| --- |
| \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:reach(\[green(beetle)\], "\[\]", ?E)

| ?E |
| --- |
| \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(green(beetle), "\[\]")

No.

### cases:clause(green(beetle), ?F)

| ?F |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], "\[\]", "\[\]", ?G, ?H, ?I)

| ?G | ?H | ?I |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], ...J]` | ?J |

### cases:known(\[green(beetle), blue(beetle)\], "\[\]")

No.

### cases:member(?K, \[green(beetle), blue(beetle)\])

| ?K |
| --- |
| green(beetle) |
| blue(beetle) |

### cases:member(?L, \[blue(beetle)\])

| ?L |
| --- |
| blue(beetle) |

### cases:member(?M, "\[\]")

No answers.

### cases:atom(green(beetle), ?N)

| ?N |
| --- |
| green(beetle) |

### cases:atom(blue(beetle), ?N)

| ?N |
| --- |
| blue(beetle) |

### cases:member(blue(beetle), "\[\]")

No.

### cases:atoms(\[green(beetle), blue(beetle)\], "\[\]", ?O)

| ?O |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:atoms(\[blue(beetle)\], "\[\]", ?P)

| ?P |
| --- |
| \[blue(beetle)\] |

### cases:atoms("\[\]", "\[\]", ?Q)

| ?Q |
| --- |
| "\[\]" |

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], "\[\]", \[green(beetle), blue(beetle)\], ?R, ?S, ?T)

| ?R | ?S | ?T |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], ...U]` | ?U |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], "\[\]")

No.

### cases:member(?V, \[nice(beetle), pretty(beetle), never green(beetle)\])

| ?V |
| --- |
| nice(beetle) |
| pretty(beetle) |
| never green(beetle) |

### cases:member(?W, \[pretty(beetle), never green(beetle)\])

| ?W |
| --- |
| pretty(beetle) |
| never green(beetle) |

### cases:member(?X, \[never green(beetle)\])

| ?X |
| --- |
| never green(beetle) |

### cases:atom(nice(beetle), ?Y)

| ?Y |
| --- |
| nice(beetle) |

### cases:member(nice(beetle), "\[\]")

No.

### cases:atom(pretty(beetle), ?Y)

| ?Y |
| --- |
| pretty(beetle) |

### cases:member(pretty(beetle), "\[\]")

No.

### cases:atom(never green(beetle), ?Y)

| ?Y |
| --- |
| green(beetle) |

### cases:atoms(\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], ?Z)

| ?Z |
| --- |
| \[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], ?A1)

| ?A1 |
| --- |
| \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[green(beetle), blue(beetle)\], ?B1)

| ?B1 |
| --- |
| \[green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle)\], ?C1)

| ?C1 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?D1, ?E1, ?F1)

| ?D1 | ?E1 | ?F1 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?G1 | ?G1 |

### cases:reach(\[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[green(beetle)\], ?H1)

| ?H1 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(nice(beetle), \[green(beetle)\])

No.

### cases:clause(nice(beetle), ?I1)

| ?I1 |
| --- |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?J1, ?K1, ?L1)

| ?J1 | ?K1 | ?L1 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?M1 | ?M1 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle)\])

Yes.

### cases:member(pretty(beetle), \[green(beetle)\])

No.

### cases:member(green(beetle), \[green(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?N1, ?O1, ?P1)

| ?N1 | ?O1 | ?P1 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?Q1 | ?Q1 |

### cases:reach(\[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[nice(beetle), green(beetle)\], ?R1)

| ?R1 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(pretty(beetle), \[nice(beetle), green(beetle)\])

No.

### cases:clause(pretty(beetle), ?S1)

| ?S1 |
| --- |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), green(beetle)\], \[green(beetle), green(beetle), blue(beetle)\], ?T1, ?U1, ?V1)

| ?T1 | ?U1 | ?V1 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], ...W1]` | ?W1 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), green(beetle)\])

No.

### cases:member(?X1, \[beautiful(beetle), never pretty(beetle)\])

| ?X1 |
| --- |
| beautiful(beetle) |
| never pretty(beetle) |

### cases:member(?Y1, \[never pretty(beetle)\])

| ?Y1 |
| --- |
| never pretty(beetle) |

### cases:atom(beautiful(beetle), ?Z1)

| ?Z1 |
| --- |
| beautiful(beetle) |

### cases:member(beautiful(beetle), \[nice(beetle), green(beetle)\])

No.

### cases:member(beautiful(beetle), \[green(beetle)\])

No.

### cases:member(beautiful(beetle), "\[\]")

No.

### cases:atom(never pretty(beetle), ?Z1)

| ?Z1 |
| --- |
| pretty(beetle) |

### cases:atoms(\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), green(beetle), blue(beetle)\], ?A2)

| ?A2 |
| --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never pretty(beetle)\], \[green(beetle), green(beetle), blue(beetle)\], ?B2)

| ?B2 |
| --- |
| \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), green(beetle), blue(beetle)\], ?C2)

| ?C2 |
| --- |
| \[green(beetle), green(beetle), blue(beetle)\] |

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?D2, ?E2, ?F2)

| ?D2 | ?E2 | ?F2 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?G2 | ?G2 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice(beetle), green(beetle)\])

Yes.
Yes.

### cases:member(nice(beetle), \[nice(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[nice(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[nice(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?H2, ?I2, ?J2)

| ?H2 | ?I2 | ?J2 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?K2 | ?K2 |

### cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), nice(beetle), green(beetle)\], ?L2)

| ?L2 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(beautiful(beetle), \[pretty(beetle), nice(beetle), green(beetle)\])

No.

### cases:clause(beautiful(beetle), ?M2)

| ?M2 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |
| \[beautiful(beetle), never pretty(beetle)\] |
| \[never beautiful(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle), green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?N2, ?O2, ?P2)

| ?N2 | ?O2 | ?P2 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], ...Q2]` | ?Q2 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[pretty(beetle), nice(beetle), green(beetle)\])

No.

### cases:member(?R2, \[beautiful(beetle), never blue(beetle)\])

| ?R2 |
| --- |
| beautiful(beetle) |
| never blue(beetle) |

### cases:member(?S2, \[never blue(beetle)\])

| ?S2 |
| --- |
| never blue(beetle) |

### cases:atom(never blue(beetle), ?T2)

| ?T2 |
| --- |
| blue(beetle) |

### cases:member(blue(beetle), \[pretty(beetle), nice(beetle), green(beetle)\])

No.

### cases:member(blue(beetle), \[nice(beetle), green(beetle)\])

No.

### cases:member(blue(beetle), \[green(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never blue(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?U2)

| ?U2 |
| --- |
| \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?V2)

| ?V2 |
| --- |
| \[blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?W2)

| ?W2 |
| --- |
| \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle), green(beetle)\], \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?X2, ?Y2, ?Z2)

| ?X2 | ?Y2 | ?Z2 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...A3]` | ?A3 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], \[pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:member(pretty(beetle), \[pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle), green(beetle)\], \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?B3, ?C3, ?D3)

| ?B3 | ?C3 | ?D3 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...E3]` | ?E3 |

### cases:known(\[never beautiful(beetle)\], \[pretty(beetle), nice(beetle), green(beetle)\])

No.

### cases:member(?F3, \[never beautiful(beetle)\])

| ?F3 |
| --- |
| never beautiful(beetle) |

### cases:atom(never beautiful(beetle), ?G3)

| ?G3 |
| --- |
| beautiful(beetle) |

### cases:atoms(\[never beautiful(beetle)\], \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?H3)

| ?H3 |
| --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?I3)

| ?I3 |
| --- |
| \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[pretty(beetle), nice(beetle), green(beetle)\], \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?J3, ?K3, ?L3)

| ?J3 | ?K3 | ?L3 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?M3 | ?M3 |

### cases:reach(\[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], ?N3)

| ?N3 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:reach(\[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], ?O3)

| ?O3 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], ?P3)

| ?P3 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

No.

### cases:clause(blue(beetle), ?Q3)

| ?Q3 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?R3, ?S3, ?T3)

| ?R3 | ?S3 | ?T3 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?U3 | ?U3 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), blue(beetle)\]\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?V3, ?W3, ?X3)

| ?V3 | ?W3 | ?X3 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?Y3 | ?Y3 |

### cases:known(\[green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?Z3, ?A4, ?B4)

| ?Z3 | ?A4 | ?B4 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?C4 | ?C4 |

### cases:reach(\[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], ?D4)

| ?D4 |
| --- |
| "\[\]" |

### cases:member(pretty(beetle), \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:member(pretty(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:reach(\[green(beetle), green(beetle), blue(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], ?E4)

| ?E4 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:reach(\[green(beetle), blue(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], ?F4)

| ?F4 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], ?G4)

| ?G4 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:reach("\[\]", \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], ?H4)

| ?H4 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

Yes.

### cases:next(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?I4)

| ?I4 |
| --- |
| cases:unit(never green(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", "\[\]")

No.

### cases:member(\[?J4\], \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?J4 |
| --- |
| never green(beetle) |
| never beautiful(beetle) |

### cases:member(\[?K4\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?K4 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?L4\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?L4 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?M4\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?M4 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?N4\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?N4 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?O4\], \[\[never beautiful(beetle)\]\])

| ?O4 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?P4\], "\[\]")

No answers.

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

Yes.

### cases:opposite(never green(beetle), ?Q4)

| ?Q4 |
| --- |
| green(beetle) |

### cases:branch(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never green(beetle), green(beetle), none)

Yes.

### cases:assume(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never green(beetle), green(beetle), ?R4)

| ?R4 |
| --- |
| \[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never green(beetle), \[never green(beetle)\])

Yes.

### cases:member(never green(beetle), "\[\]")

No.

### cases:assume(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never green(beetle), green(beetle), ?S4)

| ?S4 |
| --- |
| \[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never green(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never green(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], green(beetle), ?T4)

| ?T4 |
| --- |
| \[blue(beetle)\] |

### cases:without(\[blue(beetle)\], green(beetle), ?U4)

| ?U4 |
| --- |
| \[blue(beetle)\] |

### cases:without("\[\]", green(beetle), ?V4)

| ?V4 |
| --- |
| "\[\]" |

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never green(beetle), green(beetle), ?W4)

| ?W4 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never green(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Yes.

### cases:member(never green(beetle), \[pretty(beetle), never green(beetle)\])

Yes.

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never green(beetle), green(beetle), ?X4)

| ?X4 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never green(beetle), \[beautiful(beetle), never pretty(beetle)\])

No.

### cases:member(never green(beetle), \[never pretty(beetle)\])

No.

### cases:without(\[beautiful(beetle), never pretty(beetle)\], green(beetle), ?Y4)

| ?Y4 |
| --- |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:without(\[never pretty(beetle)\], green(beetle), ?Z4)

| ?Z4 |
| --- |
| \[never pretty(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never green(beetle), green(beetle), ?A5)

| ?A5 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never green(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:member(never green(beetle), \[never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], green(beetle), ?B5)

| ?B5 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], green(beetle), ?C5)

| ?C5 |
| --- |
| \[never blue(beetle)\] |

### cases:assume(\[\[never beautiful(beetle)\]\], never green(beetle), green(beetle), ?D5)

| ?D5 |
| --- |
| \[\[never beautiful(beetle)\]\] |

### cases:member(never green(beetle), \[never beautiful(beetle)\])

No.

### cases:without(\[never beautiful(beetle)\], green(beetle), ?E5)

| ?E5 |
| --- |
| \[never beautiful(beetle)\] |

### cases:assume("\[\]", never green(beetle), green(beetle), ?F5)

| ?F5 |
| --- |
| "\[\]" |

### cases:solve(\[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?G5)

| ?G5 |
| --- |
| none |

### cases:next(\[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?H5)

| ?H5 |
| --- |
| cases:unit(blue(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(blue(beetle)) |

### cases:member("\[\]", \[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?I5\], \[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?I5 |
| --- |
| blue(beetle) |
| never beautiful(beetle) |

### cases:step(cases:unit(blue(beetle)), \[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?J5)

| ?J5 |
| --- |
| none |

### cases:opposite(blue(beetle), ?K5)

| ?K5 |
| --- |
| never blue(beetle) |

### cases:branch(\[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], blue(beetle), never blue(beetle), ?L5)

| ?L5 |
| --- |
| none |

### cases:assume(\[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], blue(beetle), never blue(beetle), ?M5)

| ?M5 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(blue(beetle), \[blue(beetle)\])

Yes.

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], blue(beetle), never blue(beetle), ?N5)

| ?N5 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(blue(beetle), \[beautiful(beetle), never pretty(beetle)\])

No.

### cases:member(blue(beetle), \[never pretty(beetle)\])

No.

### cases:without(\[beautiful(beetle), never pretty(beetle)\], never blue(beetle), ?O5)

| ?O5 |
| --- |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:without(\[never pretty(beetle)\], never blue(beetle), ?P5)

| ?P5 |
| --- |
| \[never pretty(beetle)\] |

### cases:without("\[\]", never blue(beetle), ?Q5)

| ?Q5 |
| --- |
| "\[\]" |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], blue(beetle), never blue(beetle), ?R5)

| ?R5 |
| --- |
| \[\[beautiful(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(blue(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:member(blue(beetle), \[never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], never blue(beetle), ?S5)

| ?S5 |
| --- |
| \[beautiful(beetle)\] |

### cases:without(\[never blue(beetle)\], never blue(beetle), ?T5)

| ?T5 |
| --- |
| "\[\]" |

### cases:assume(\[\[never beautiful(beetle)\]\], blue(beetle), never blue(beetle), ?U5)

| ?U5 |
| --- |
| \[\[never beautiful(beetle)\]\] |

### cases:member(blue(beetle), \[never beautiful(beetle)\])

No.

### cases:without(\[never beautiful(beetle)\], never blue(beetle), ?V5)

| ?V5 |
| --- |
| \[never beautiful(beetle)\] |

### cases:assume("\[\]", blue(beetle), never blue(beetle), ?W5)

| ?W5 |
| --- |
| "\[\]" |

### cases:solve(\[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\], ?X5)

| ?X5 |
| --- |
| none |

### cases:next(\[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\], ?Y5)

| ?Y5 |
| --- |
| cases:unit(beautiful(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(beautiful(beetle)) |

### cases:member("\[\]", \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?Z5\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\])

| ?Z5 |
| --- |
| beautiful(beetle) |
| never beautiful(beetle) |

### cases:member(\[?A6\], \[\[beautiful(beetle)\], \[never beautiful(beetle)\]\])

| ?A6 |
| --- |
| beautiful(beetle) |
| never beautiful(beetle) |

### cases:step(cases:unit(beautiful(beetle)), \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\], ?B6)

| ?B6 |
| --- |
| none |

### cases:opposite(beautiful(beetle), ?C6)

| ?C6 |
| --- |
| never beautiful(beetle) |

### cases:branch(\[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?D6)

| ?D6 |
| --- |
| none |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?E6)

| ?E6 |
| --- |
| \["\[\]"\] |

### cases:member(beautiful(beetle), \[beautiful(beetle), never pretty(beetle)\])

Yes.

### cases:member(beautiful(beetle), \[never pretty(beetle)\])

No.

### cases:assume(\[\[beautiful(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?F6)

| ?F6 |
| --- |
| \["\[\]"\] |

### cases:member(beautiful(beetle), \[beautiful(beetle)\])

Yes.

### cases:assume(\[\[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?G6)

| ?G6 |
| --- |
| \["\[\]"\] |

### cases:member(beautiful(beetle), \[never beautiful(beetle)\])

No.

### cases:without(\[never beautiful(beetle)\], never beautiful(beetle), ?H6)

| ?H6 |
| --- |
| "\[\]" |

### cases:without("\[\]", never beautiful(beetle), ?I6)

| ?I6 |
| --- |
| "\[\]" |

### cases:assume("\[\]", beautiful(beetle), never beautiful(beetle), ?J6)

| ?J6 |
| --- |
| "\[\]" |

### cases:solve(\["\[\]"\], ?K6)

| ?K6 |
| --- |
| none |

### cases:next(\["\[\]"\], ?L6)

| ?L6 |
| --- |
| empty |

### cases:member("\[\]", \["\[\]"\])

Yes.

### cases:member(\[?M6\], \["\[\]"\])

No answers.

### cases:step(empty, \["\[\]"\], ?N6)

| ?N6 |
| --- |
| none |

### cases:possible(blue(?O6))

| ?O6 |
| --- |
| beetle |

### cases:possible(pretty(?P6))

| ?P6 |
| --- |
| beetle |

### beautiful(?Q6)

No answers.

### question 2(?R6)

| ?R6 |
| --- |
| beetle |

### certain nice(?S6)

| ?S6 |
| --- |
| beetle |

### cases:possible(nice(?T6))

| ?T6 |
| --- |
| beetle |

### cases:connected(nice(beetle), ?U6)

| ?U6 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:reach(\[nice(beetle)\], "\[\]", ?V6)

| ?V6 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], "\[\]", "\[\]", ?W6, ?X6, ?Y6)

| ?W6 | ?X6 | ?Y6 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle)\] | `[[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], ...Z6]` | ?Z6 |

### cases:atoms(\[nice(beetle), pretty(beetle), never green(beetle)\], "\[\]", ?A7)

| ?A7 |
| --- |
| \[nice(beetle), pretty(beetle), green(beetle)\] |

### cases:atoms(\[pretty(beetle), never green(beetle)\], "\[\]", ?B7)

| ?B7 |
| --- |
| \[pretty(beetle), green(beetle)\] |

### cases:atoms(\[never green(beetle)\], "\[\]", ?C7)

| ?C7 |
| --- |
| \[green(beetle)\] |

### cases:collect("\[\]", "\[\]", \[nice(beetle), pretty(beetle), green(beetle)\], ?D7, ?E7, ?F7)

| ?D7 | ?E7 | ?F7 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle)\] | ?G7 | ?G7 |

### cases:reach(\[nice(beetle), pretty(beetle), green(beetle)\], \[nice(beetle)\], ?H7)

| ?H7 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(nice(beetle), \[nice(beetle)\])

Yes.

### cases:reach(\[pretty(beetle), green(beetle)\], \[nice(beetle)\], ?I7)

| ?I7 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(pretty(beetle), \[nice(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle)\], \[green(beetle)\], ?J7, ?K7, ?L7)

| ?J7 | ?K7 | ?L7 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], ...M7]` | ?M7 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle)\])

No.

### cases:member(beautiful(beetle), \[nice(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never pretty(beetle)\], \[green(beetle)\], ?N7)

| ?N7 |
| --- |
| \[beautiful(beetle), pretty(beetle), green(beetle)\] |

### cases:atoms(\[never pretty(beetle)\], \[green(beetle)\], ?O7)

| ?O7 |
| --- |
| \[pretty(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[green(beetle)\], ?P7)

| ?P7 |
| --- |
| \[green(beetle)\] |

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle)\], ?Q7, ?R7, ?S7)

| ?Q7 | ?R7 | ?S7 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle)\] | ?T7 | ?T7 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice(beetle)\])

Yes.

### cases:member(green(beetle), \[nice(beetle)\])

No.

### cases:collect("\[\]", \[nice(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle)\], ?U7, ?V7, ?W7)

| ?U7 | ?V7 | ?W7 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle)\] | ?X7 | ?X7 |

### cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle)\], \[pretty(beetle), nice(beetle)\], ?Y7)

| ?Y7 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(beautiful(beetle), \[pretty(beetle), nice(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle)\], \[pretty(beetle), green(beetle)\], ?Z7, ?A8, ?B8)

| ?Z7 | ?A8 | ?B8 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], ...C8]` | ?C8 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[pretty(beetle), nice(beetle)\])

No.

### cases:member(blue(beetle), \[pretty(beetle), nice(beetle)\])

No.

### cases:member(blue(beetle), \[nice(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never blue(beetle)\], \[pretty(beetle), green(beetle)\], ?D8)

| ?D8 |
| --- |
| \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[pretty(beetle), green(beetle)\], ?E8)

| ?E8 |
| --- |
| \[blue(beetle), pretty(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[pretty(beetle), green(beetle)\], ?F8)

| ?F8 |
| --- |
| \[pretty(beetle), green(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle)\], \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], ?G8, ?H8, ?I8)

| ?G8 | ?H8 | ?I8 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...J8]` | ?J8 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], \[pretty(beetle), nice(beetle)\])

Yes.

### cases:member(pretty(beetle), \[pretty(beetle), nice(beetle)\])

Yes.

### cases:collect(\[\[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle)\], \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], ?K8, ?L8, ?M8)

| ?K8 | ?L8 | ?M8 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...N8]` | ?N8 |

### cases:known(\[never beautiful(beetle)\], \[pretty(beetle), nice(beetle)\])

No.

### cases:atoms(\[never beautiful(beetle)\], \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], ?O8)

| ?O8 |
| --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], ?P8)

| ?P8 |
| --- |
| \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] |

### cases:collect("\[\]", \[pretty(beetle), nice(beetle)\], \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], ?Q8, ?R8, ?S8)

| ?Q8 | ?R8 | ?S8 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] | ?T8 | ?T8 |

### cases:reach(\[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], ?U8)

| ?U8 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(beautiful(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:reach(\[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], ?V8)

| ?V8 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:reach(\[blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], ?W8)

| ?W8 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(blue(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[pretty(beetle), green(beetle)\], ?X8, ?Y8, ?Z8)

| ?X8 | ?Y8 | ?Z8 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), pretty(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...A9]` | ?A9 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), blue(beetle)\]\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[pretty(beetle), green(beetle)\], ?B9, ?C9, ?D9)

| ?B9 | ?C9 | ?D9 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), pretty(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...E9]` | ?E9 |

### cases:known(\[green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\])

No.

### cases:member(green(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle)\])

No.

### cases:member(green(beetle), \[pretty(beetle), nice(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle)\], ?F9)

| ?F9 |
| --- |
| \[green(beetle), blue(beetle), pretty(beetle), green(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[pretty(beetle), green(beetle)\], ?G9)

| ?G9 |
| --- |
| \[blue(beetle), pretty(beetle), green(beetle)\] |

### cases:collect("\[\]", \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[green(beetle), blue(beetle), pretty(beetle), green(beetle)\], ?H9, ?I9, ?J9)

| ?H9 | ?I9 | ?J9 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), pretty(beetle), green(beetle)\] | ?K9 | ?K9 |

### cases:reach(\[green(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], ?L9)

| ?L9 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], \[blue(beetle), pretty(beetle), green(beetle)\], ?M9, ?N9, ?O9)

| ?M9 | ?N9 | ?O9 |
| --- | --- | --- |
| \[blue(beetle), pretty(beetle), green(beetle)\] | ?P9 | ?P9 |

### cases:known(\[green(beetle), blue(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], \[blue(beetle), pretty(beetle), green(beetle)\], ?Q9, ?R9, ?S9)

| ?Q9 | ?R9 | ?S9 |
| --- | --- | --- |
| \[blue(beetle), pretty(beetle), green(beetle)\] | ?T9 | ?T9 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.
Yes.

### cases:member(nice(beetle), \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:member(nice(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:member(nice(beetle), \[pretty(beetle), nice(beetle)\])

Yes.

### cases:member(pretty(beetle), \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:member(pretty(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:collect("\[\]", \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], \[blue(beetle), pretty(beetle), green(beetle)\], ?U9, ?V9, ?W9)

| ?U9 | ?V9 | ?W9 |
| --- | --- | --- |
| \[blue(beetle), pretty(beetle), green(beetle)\] | ?X9 | ?X9 |

### cases:reach(\[blue(beetle), pretty(beetle), green(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], ?Y9)

| ?Y9 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:reach(\[pretty(beetle), green(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], ?Z9)

| ?Z9 |
| --- |
| "\[\]" |

### cases:member(pretty(beetle), \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:reach(\[green(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], ?A10)

| ?A10 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:reach("\[\]", \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], ?B10)

| ?B10 |
| --- |
| "\[\]" |

### cases:solve(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], none)

Yes.

### cases:next(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], ?C10)

| ?C10 |
| --- |
| cases:unit(never nice(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(never nice(beetle)) |

### cases:member("\[\]", \[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?D10\], \[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?D10 |
| --- |
| never nice(beetle) |
| never beautiful(beetle) |

### cases:member(\[?E10\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?E10 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?F10\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?F10 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?G10\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?G10 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?H10\], \[\[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?H10 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?I10\], \[\[green(beetle), blue(beetle)\]\])

No answers.

### cases:step(cases:unit(never nice(beetle)), \[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], none)

Yes.

### cases:opposite(never nice(beetle), ?J10)

| ?J10 |
| --- |
| nice(beetle) |

### cases:branch(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never nice(beetle), nice(beetle), none)

Yes.

### cases:assume(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never nice(beetle), nice(beetle), ?K10)

| ?K10 |
| --- |
| \[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never nice(beetle), \[never nice(beetle)\])

Yes.

### cases:member(never nice(beetle), "\[\]")

No.

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never nice(beetle), nice(beetle), ?L10)

| ?L10 |
| --- |
| \[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never nice(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

No.

### cases:member(never nice(beetle), \[pretty(beetle), never green(beetle)\])

No.

### cases:member(never nice(beetle), \[never green(beetle)\])

No.

### cases:without(\[nice(beetle), pretty(beetle), never green(beetle)\], nice(beetle), ?M10)

| ?M10 |
| --- |
| \[pretty(beetle), never green(beetle)\] |

### cases:without(\[pretty(beetle), never green(beetle)\], nice(beetle), ?N10)

| ?N10 |
| --- |
| \[pretty(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], nice(beetle), ?O10)

| ?O10 |
| --- |
| \[never green(beetle)\] |

### cases:without("\[\]", nice(beetle), ?P10)

| ?P10 |
| --- |
| "\[\]" |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never nice(beetle), nice(beetle), ?Q10)

| ?Q10 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never nice(beetle), \[beautiful(beetle), never pretty(beetle)\])

No.

### cases:member(never nice(beetle), \[never pretty(beetle)\])

No.

### cases:without(\[beautiful(beetle), never pretty(beetle)\], nice(beetle), ?R10)

| ?R10 |
| --- |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:without(\[never pretty(beetle)\], nice(beetle), ?S10)

| ?S10 |
| --- |
| \[never pretty(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never nice(beetle), nice(beetle), ?T10)

| ?T10 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never nice(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:member(never nice(beetle), \[never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], nice(beetle), ?U10)

| ?U10 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], nice(beetle), ?V10)

| ?V10 |
| --- |
| \[never blue(beetle)\] |

### cases:assume(\[\[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never nice(beetle), nice(beetle), ?W10)

| ?W10 |
| --- |
| \[\[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never nice(beetle), \[never beautiful(beetle)\])

No.

### cases:without(\[never beautiful(beetle)\], nice(beetle), ?X10)

| ?X10 |
| --- |
| \[never beautiful(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never nice(beetle), nice(beetle), ?Y10)

| ?Y10 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(never nice(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never nice(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], nice(beetle), ?Z10)

| ?Z10 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], nice(beetle), ?A11)

| ?A11 |
| --- |
| \[blue(beetle)\] |

### cases:assume("\[\]", never nice(beetle), nice(beetle), ?B11)

| ?B11 |
| --- |
| "\[\]" |

### cases:solve(\[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], ?C11)

| ?C11 |
| --- |
| none |

### cases:next(\[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], ?D11)

| ?D11 |
| --- |
| cases:unit(never beautiful(beetle)) |
| cases:split(pretty(beetle)) |

### cases:member("\[\]", \[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?E11\], \[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?E11 |
| --- |
| never beautiful(beetle) |

### cases:step(cases:unit(never beautiful(beetle)), \[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], ?F11)

| ?F11 |
| --- |
| none |

### cases:opposite(never beautiful(beetle), ?G11)

| ?G11 |
| --- |
| beautiful(beetle) |

### cases:branch(\[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?H11)

| ?H11 |
| --- |
| none |

### cases:assume(\[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?I11)

| ?I11 |
| --- |
| \[\[pretty(beetle), never green(beetle)\], \[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[pretty(beetle), never green(beetle)\])

No.

### cases:member(never beautiful(beetle), \[never green(beetle)\])

No.

### cases:member(never beautiful(beetle), "\[\]")

No.

### cases:without(\[pretty(beetle), never green(beetle)\], beautiful(beetle), ?J11)

| ?J11 |
| --- |
| \[pretty(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], beautiful(beetle), ?K11)

| ?K11 |
| --- |
| \[never green(beetle)\] |

### cases:without("\[\]", beautiful(beetle), ?L11)

| ?L11 |
| --- |
| "\[\]" |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?M11)

| ?M11 |
| --- |
| \[\[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[beautiful(beetle), never pretty(beetle)\])

No.

### cases:member(never beautiful(beetle), \[never pretty(beetle)\])

No.

### cases:without(\[beautiful(beetle), never pretty(beetle)\], beautiful(beetle), ?N11)

| ?N11 |
| --- |
| \[never pretty(beetle)\] |

### cases:without(\[never pretty(beetle)\], beautiful(beetle), ?O11)

| ?O11 |
| --- |
| \[never pretty(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?P11)

| ?P11 |
| --- |
| \[\[never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:member(never beautiful(beetle), \[never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], beautiful(beetle), ?Q11)

| ?Q11 |
| --- |
| \[never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], beautiful(beetle), ?R11)

| ?R11 |
| --- |
| \[never blue(beetle)\] |

### cases:assume(\[\[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?S11)

| ?S11 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[never beautiful(beetle)\])

Yes.

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?T11)

| ?T11 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never beautiful(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], beautiful(beetle), ?U11)

| ?U11 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], beautiful(beetle), ?V11)

| ?V11 |
| --- |
| \[blue(beetle)\] |

### cases:assume("\[\]", never beautiful(beetle), beautiful(beetle), ?W11)

| ?W11 |
| --- |
| "\[\]" |

### cases:solve(\[\[pretty(beetle), never green(beetle)\], \[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?X11)

| ?X11 |
| --- |
| none |

### cases:next(\[\[pretty(beetle), never green(beetle)\], \[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?Y11)

| ?Y11 |
| --- |
| cases:unit(never pretty(beetle)) |
| cases:unit(never blue(beetle)) |
| cases:split(pretty(beetle)) |

### cases:member("\[\]", \[\[pretty(beetle), never green(beetle)\], \[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?Z11\], \[\[pretty(beetle), never green(beetle)\], \[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?Z11 |
| --- |
| never pretty(beetle) |
| never blue(beetle) |

### cases:member(\[?A12\], \[\[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?A12 |
| --- |
| never pretty(beetle) |
| never blue(beetle) |

### cases:member(\[?B12\], \[\[never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?B12 |
| --- |
| never blue(beetle) |

### cases:step(cases:unit(never pretty(beetle)), \[\[pretty(beetle), never green(beetle)\], \[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?C12)

| ?C12 |
| --- |
| none |

### cases:opposite(never pretty(beetle), ?D12)

| ?D12 |
| --- |
| pretty(beetle) |

### cases:branch(\[\[pretty(beetle), never green(beetle)\], \[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never pretty(beetle), pretty(beetle), ?E12)

| ?E12 |
| --- |
| none |

### cases:assume(\[\[pretty(beetle), never green(beetle)\], \[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never pretty(beetle), pretty(beetle), ?F12)

| ?F12 |
| --- |
| \[\[never green(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never pretty(beetle), \[pretty(beetle), never green(beetle)\])

No.

### cases:member(never pretty(beetle), \[never green(beetle)\])

No.

### cases:member(never pretty(beetle), "\[\]")

No.

### cases:without(\[pretty(beetle), never green(beetle)\], pretty(beetle), ?G12)

| ?G12 |
| --- |
| \[never green(beetle)\] |

### cases:without(\[never green(beetle)\], pretty(beetle), ?H12)

| ?H12 |
| --- |
| \[never green(beetle)\] |

### cases:without("\[\]", pretty(beetle), ?I12)

| ?I12 |
| --- |
| "\[\]" |

### cases:assume(\[\[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never pretty(beetle), pretty(beetle), ?J12)

| ?J12 |
| --- |
| \[\[never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never pretty(beetle), \[never pretty(beetle)\])

Yes.

### cases:assume(\[\[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never pretty(beetle), pretty(beetle), ?K12)

| ?K12 |
| --- |
| \[\[never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never pretty(beetle), \[never blue(beetle)\])

No.

### cases:without(\[never blue(beetle)\], pretty(beetle), ?L12)

| ?L12 |
| --- |
| \[never blue(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never pretty(beetle), pretty(beetle), ?M12)

| ?M12 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(never pretty(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never pretty(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], pretty(beetle), ?N12)

| ?N12 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], pretty(beetle), ?O12)

| ?O12 |
| --- |
| \[blue(beetle)\] |

### cases:assume("\[\]", never pretty(beetle), pretty(beetle), ?P12)

| ?P12 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?Q12)

| ?Q12 |
| --- |
| none |

### cases:next(\[\[never green(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?R12)

| ?R12 |
| --- |
| cases:unit(never green(beetle)) |
| cases:unit(never blue(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?S12\], \[\[never green(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?S12 |
| --- |
| never green(beetle) |
| never blue(beetle) |

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?T12)

| ?T12 |
| --- |
| none |

### cases:branch(\[\[never green(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?U12)

| ?U12 |
| --- |
| none |

### cases:assume(\[\[never green(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?V12)

| ?V12 |
| --- |
| \[\[never blue(beetle)\], \[blue(beetle)\]\] |

### cases:assume(\[\[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?W12)

| ?W12 |
| --- |
| \[\[never blue(beetle)\], \[blue(beetle)\]\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?X12)

| ?X12 |
| --- |
| \[\[blue(beetle)\]\] |

### cases:solve(\[\[never blue(beetle)\], \[blue(beetle)\]\], ?Y12)

| ?Y12 |
| --- |
| none |

### cases:next(\[\[never blue(beetle)\], \[blue(beetle)\]\], ?Z12)

| ?Z12 |
| --- |
| cases:unit(never blue(beetle)) |
| cases:unit(blue(beetle)) |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle)\], \[blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[blue(beetle)\]\])

No.

### cases:member(\[?A13\], \[\[never blue(beetle)\], \[blue(beetle)\]\])

| ?A13 |
| --- |
| never blue(beetle) |
| blue(beetle) |

### cases:member(\[?B13\], \[\[blue(beetle)\]\])

| ?B13 |
| --- |
| blue(beetle) |

### cases:step(cases:unit(never blue(beetle)), \[\[never blue(beetle)\], \[blue(beetle)\]\], ?C13)

| ?C13 |
| --- |
| none |

### cases:opposite(never blue(beetle), ?D13)

| ?D13 |
| --- |
| blue(beetle) |

### cases:branch(\[\[never blue(beetle)\], \[blue(beetle)\]\], never blue(beetle), blue(beetle), ?E13)

| ?E13 |
| --- |
| none |

### cases:assume(\[\[never blue(beetle)\], \[blue(beetle)\]\], never blue(beetle), blue(beetle), ?F13)

| ?F13 |
| --- |
| \["\[\]"\] |

### cases:member(never blue(beetle), \[never blue(beetle)\])

Yes.

### cases:member(never blue(beetle), "\[\]")

No.

### cases:assume(\[\[blue(beetle)\]\], never blue(beetle), blue(beetle), ?G13)

| ?G13 |
| --- |
| \["\[\]"\] |

### cases:member(never blue(beetle), \[blue(beetle)\])

No.

### cases:without(\[blue(beetle)\], blue(beetle), ?H13)

| ?H13 |
| --- |
| "\[\]" |

### cases:without("\[\]", blue(beetle), ?I13)

| ?I13 |
| --- |
| "\[\]" |

### cases:assume("\[\]", never blue(beetle), blue(beetle), ?J13)

| ?J13 |
| --- |
| "\[\]" |

### question 3(?K13)

| ?K13 |
| --- |
| beetle |

### certain never blue(?L13)

| ?L13 |
| --- |
| beetle |

### cases:possible(never blue(?M13))

No answers.

### cases:connected(blue(beetle), ?N13)

| ?N13 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:reach(\[blue(beetle)\], "\[\]", ?O13)

| ?O13 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], "\[\]", "\[\]", ?P13, ?Q13, ?R13)

| ?P13 | ?Q13 | ?R13 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...S13]` | ?S13 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], "\[\]")

No.

### cases:atoms(\[beautiful(beetle), never blue(beetle)\], "\[\]", ?T13)

| ?T13 |
| --- |
| \[beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle)\], "\[\]", ?U13)

| ?U13 |
| --- |
| \[blue(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\]\], "\[\]", \[beautiful(beetle), blue(beetle)\], ?V13, ?W13, ?X13)

| ?V13 | ?W13 | ?X13 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...Y13]` | ?Y13 |

### cases:atoms(\[green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle)\], ?Z13)

| ?Z13 |
| --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[beautiful(beetle), blue(beetle)\], ?A14)

| ?A14 |
| --- |
| \[blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[beautiful(beetle), blue(beetle)\], ?B14)

| ?B14 |
| --- |
| \[beautiful(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?C14, ?D14, ?E14)

| ?C14 | ?D14 | ?E14 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?F14 | ?F14 |

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[blue(beetle)\], ?G14)

| ?G14 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(green(beetle), \[blue(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[blue(beetle)\], \[blue(beetle), beautiful(beetle), blue(beetle)\], ?H14, ?I14, ?J14)

| ?H14 | ?I14 | ?J14 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], ...K14]` | ?K14 |

### cases:known(\[green(beetle), blue(beetle)\], \[blue(beetle)\])

Yes.

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[blue(beetle)\], \[blue(beetle), beautiful(beetle), blue(beetle)\], ?L14, ?M14, ?N14)

| ?L14 | ?M14 | ?N14 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], ...O14]` | ?O14 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[blue(beetle)\])

No.

### cases:member(nice(beetle), \[blue(beetle)\])

No.

### cases:member(pretty(beetle), \[blue(beetle)\])

No.

### cases:atoms(\[nice(beetle), pretty(beetle), never green(beetle)\], \[blue(beetle), beautiful(beetle), blue(beetle)\], ?P14)

| ?P14 |
| --- |
| \[nice(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[pretty(beetle), never green(beetle)\], \[blue(beetle), beautiful(beetle), blue(beetle)\], ?Q14)

| ?Q14 |
| --- |
| \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[blue(beetle), beautiful(beetle), blue(beetle)\], ?R14)

| ?R14 |
| --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[blue(beetle), beautiful(beetle), blue(beetle)\], ?S14)

| ?S14 |
| --- |
| \[blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[blue(beetle)\], \[nice(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?T14, ?U14, ?V14)

| ?T14 | ?U14 | ?V14 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?W14 | ?W14 |

### cases:reach(\[nice(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\], ?X14)

| ?X14 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(nice(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?Y14, ?Z14, ?A15)

| ?Y14 | ?Z14 | ?A15 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?B15 | ?B15 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\])

Yes.

### cases:member(pretty(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(green(beetle), \[green(beetle), blue(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?C15, ?D15, ?E15)

| ?C15 | ?D15 | ?E15 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?F15 | ?F15 |

### cases:reach(\[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[nice(beetle), green(beetle), blue(beetle)\], ?G15)

| ?G15 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(pretty(beetle), \[nice(beetle), green(beetle), blue(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), green(beetle), blue(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?H15, ?I15, ?J15)

| ?H15 | ?I15 | ?J15 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], ...K15]` | ?K15 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), green(beetle), blue(beetle)\])

No.

### cases:member(beautiful(beetle), \[nice(beetle), green(beetle), blue(beetle)\])

No.

### cases:member(beautiful(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(beautiful(beetle), \[blue(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?L15)

| ?L15 |
| --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never pretty(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?M15)

| ?M15 |
| --- |
| \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?N15)

| ?N15 |
| --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?O15, ?P15, ?Q15)

| ?O15 | ?P15 | ?Q15 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?R15 | ?R15 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice(beetle), green(beetle), blue(beetle)\])

Yes.
Yes.

### cases:member(nice(beetle), \[nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(green(beetle), \[nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:collect("\[\]", \[nice(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?S15, ?T15, ?U15)

| ?S15 | ?T15 | ?U15 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?V15 | ?V15 |

### cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], ?W15)

| ?W15 |
| --- |
| \[\[never beautiful(beetle)\]\] |

### cases:member(beautiful(beetle), \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?X15, ?Y15, ?Z15)

| ?X15 | ?Y15 | ?Z15 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...A16]` | ?A16 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(blue(beetle), \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(blue(beetle), \[nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(blue(beetle), \[green(beetle), blue(beetle)\])

Yes.

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?B16, ?C16, ?D16)

| ?B16 | ?C16 | ?D16 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...E16]` | ?E16 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(pretty(beetle), \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:collect(\[\[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?F16, ?G16, ?H16)

| ?F16 | ?G16 | ?H16 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...I16]` | ?I16 |

### cases:known(\[never beautiful(beetle)\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

No.

### cases:atoms(\[never beautiful(beetle)\], \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?J16)

| ?J16 |
| --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?K16)

| ?K16 |
| --- |
| \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?L16, ?M16, ?N16)

| ?L16 | ?M16 | ?N16 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?O16 | ?O16 |

### cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], ?P16)

| ?P16 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:reach(\[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], ?Q16)

| ?Q16 |
| --- |
| "\[\]" |

### cases:member(pretty(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], ?R16)

| ?R16 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(green(beetle), \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:reach(\[blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], ?S16)

| ?S16 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:reach(\[beautiful(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], ?T16)

| ?T16 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], ?U16)

| ?U16 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], ?V16)

| ?V16 |
| --- |
| "\[\]" |

### cases:solve(\[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], none)

Yes.

### cases:next(\[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?W16)

| ?W16 |
| --- |
| cases:unit(blue(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(blue(beetle)) |

### cases:member("\[\]", \[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?X16\], \[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

| ?X16 |
| --- |
| blue(beetle) |
| never beautiful(beetle) |

### cases:member(\[?Y16\], \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

| ?Y16 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?Z16\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

| ?Z16 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?A17\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

| ?A17 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?B17\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

| ?B17 |
| --- |
| never beautiful(beetle) |

### cases:step(cases:unit(blue(beetle)), \[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], none)

Yes.

### cases:branch(\[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], blue(beetle), never blue(beetle), none)

Yes.

### cases:assume(\[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], blue(beetle), never blue(beetle), ?C17)

| ?C17 |
| --- |
| \[\[beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], blue(beetle), never blue(beetle), ?D17)

| ?D17 |
| --- |
| \[\[beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], blue(beetle), never blue(beetle), ?E17)

| ?E17 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], blue(beetle), never blue(beetle), ?F17)

| ?F17 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(blue(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

No.

### cases:member(blue(beetle), \[pretty(beetle), never green(beetle)\])

No.

### cases:member(blue(beetle), \[never green(beetle)\])

No.

### cases:without(\[nice(beetle), pretty(beetle), never green(beetle)\], never blue(beetle), ?G17)

| ?G17 |
| --- |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |

### cases:without(\[pretty(beetle), never green(beetle)\], never blue(beetle), ?H17)

| ?H17 |
| --- |
| \[pretty(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], never blue(beetle), ?I17)

| ?I17 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], blue(beetle), never blue(beetle), ?J17)

| ?J17 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:solve(\[\[beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?K17)

| ?K17 |
| --- |
| none |

### cases:next(\[\[beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?L17)

| ?L17 |
| --- |
| cases:unit(beautiful(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(beautiful(beetle)) |

### cases:member("\[\]", \[\[beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?M17\], \[\[beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

| ?M17 |
| --- |
| beautiful(beetle) |
| never beautiful(beetle) |

### cases:step(cases:unit(beautiful(beetle)), \[\[beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?N17)

| ?N17 |
| --- |
| none |

### cases:branch(\[\[beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?O17)

| ?O17 |
| --- |
| none |

### cases:assume(\[\[beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?P17)

| ?P17 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], "\[\]"\] |

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?Q17)

| ?Q17 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], "\[\]"\] |

### cases:member(beautiful(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

No.

### cases:member(beautiful(beetle), \[pretty(beetle), never green(beetle)\])

No.

### cases:member(beautiful(beetle), \[never green(beetle)\])

No.

### cases:without(\[nice(beetle), pretty(beetle), never green(beetle)\], never beautiful(beetle), ?R17)

| ?R17 |
| --- |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |

### cases:without(\[pretty(beetle), never green(beetle)\], never beautiful(beetle), ?S17)

| ?S17 |
| --- |
| \[pretty(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], never beautiful(beetle), ?T17)

| ?T17 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?U17)

| ?U17 |
| --- |
| \["\[\]"\] |

### cases:solve(\[\[nice(beetle), pretty(beetle), never green(beetle)\], "\[\]"\], ?V17)

| ?V17 |
| --- |
| none |

### cases:next(\[\[nice(beetle), pretty(beetle), never green(beetle)\], "\[\]"\], ?W17)

| ?W17 |
| --- |
| empty |
| cases:split(nice(beetle)) |

### cases:member("\[\]", \[\[nice(beetle), pretty(beetle), never green(beetle)\], "\[\]"\])

Yes.

### cases:member(\[?X17\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], "\[\]"\])

No answers.

### cases:step(empty, \[\[nice(beetle), pretty(beetle), never green(beetle)\], "\[\]"\], ?Y17)

| ?Y17 |
| --- |
| none |

### question 4(?Z17)

| ?Z17 |
| --- |
| beetle |

### certain never pretty(?A18)

| ?A18 |
| --- |
| beetle |

### cases:possible(never pretty(?B18))

No answers.

### cases:connected(pretty(beetle), ?C18)

| ?C18 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:reach(\[pretty(beetle)\], "\[\]", ?D18)

| ?D18 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], "\[\]", "\[\]", ?E18, ?F18, ?G18)

| ?E18 | ?F18 | ?G18 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], ...H18]` | ?H18 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], "\[\]")

No.

### cases:atoms(\[beautiful(beetle), never pretty(beetle)\], "\[\]", ?I18)

| ?I18 |
| --- |
| \[beautiful(beetle), pretty(beetle)\] |

### cases:atoms(\[never pretty(beetle)\], "\[\]", ?J18)

| ?J18 |
| --- |
| \[pretty(beetle)\] |

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], "\[\]", \[beautiful(beetle), pretty(beetle)\], ?K18, ?L18, ?M18)

| ?K18 | ?L18 | ?M18 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] | `[[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], ...N18]` | ?N18 |

### cases:atoms(\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?O18)

| ?O18 |
| --- |
| \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:atoms(\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?P18)

| ?P18 |
| --- |
| \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?Q18)

| ?Q18 |
| --- |
| \[green(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:atoms("\[\]", \[beautiful(beetle), pretty(beetle)\], ?R18)

| ?R18 |
| --- |
| \[beautiful(beetle), pretty(beetle)\] |

### cases:collect("\[\]", "\[\]", \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], ?S18, ?T18, ?U18)

| ?S18 | ?T18 | ?U18 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] | ?V18 | ?V18 |

### cases:reach(\[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[pretty(beetle)\], ?W18)

| ?W18 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(nice(beetle), \[pretty(beetle)\])

No.

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[pretty(beetle)\], \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], ?X18, ?Y18, ?Z18)

| ?X18 | ?Y18 | ?Z18 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] | ?A19 | ?A19 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[pretty(beetle)\])

Yes.

### cases:member(pretty(beetle), \[pretty(beetle)\])

Yes.

### cases:member(green(beetle), \[pretty(beetle)\])

No.

### cases:collect("\[\]", \[pretty(beetle)\], \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], ?B19, ?C19, ?D19)

| ?B19 | ?C19 | ?D19 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] | ?E19 | ?E19 |

### cases:reach(\[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[nice(beetle), pretty(beetle)\], ?F19)

| ?F19 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(pretty(beetle), \[nice(beetle), pretty(beetle)\])

Yes.

### cases:reach(\[green(beetle), beautiful(beetle), pretty(beetle)\], \[nice(beetle), pretty(beetle)\], ?G19)

| ?G19 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(green(beetle), \[nice(beetle), pretty(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), pretty(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?H19, ?I19, ?J19)

| ?H19 | ?I19 | ?J19 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...K19]` | ?K19 |

### cases:known(\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle)\])

No.

### cases:member(blue(beetle), \[nice(beetle), pretty(beetle)\])

No.

### cases:member(blue(beetle), \[pretty(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?L19)

| ?L19 |
| --- |
| \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?M19)

| ?M19 |
| --- |
| \[blue(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), pretty(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], ?N19, ?O19, ?P19)

| ?N19 | ?O19 | ?P19 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | ?Q19 | ?Q19 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice(beetle), pretty(beetle)\])

Yes.
Yes.

### cases:member(nice(beetle), \[nice(beetle), pretty(beetle)\])

Yes.

### cases:collect("\[\]", \[nice(beetle), pretty(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], ?R19, ?S19, ?T19)

| ?R19 | ?S19 | ?T19 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | ?U19 | ?U19 |

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[green(beetle), nice(beetle), pretty(beetle)\], ?V19)

| ?V19 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(green(beetle), \[green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:reach(\[blue(beetle), beautiful(beetle), pretty(beetle)\], \[green(beetle), nice(beetle), pretty(beetle)\], ?W19)

| ?W19 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(blue(beetle), \[green(beetle), nice(beetle), pretty(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[green(beetle), nice(beetle), pretty(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?X19, ?Y19, ?Z19)

| ?X19 | ?Y19 | ?Z19 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], ...A20]` | ?A20 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[green(beetle), nice(beetle), pretty(beetle)\])

No.

### cases:member(beautiful(beetle), \[green(beetle), nice(beetle), pretty(beetle)\])

No.

### cases:member(beautiful(beetle), \[nice(beetle), pretty(beetle)\])

No.

### cases:member(beautiful(beetle), \[pretty(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?B20)

| ?B20 |
| --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?C20)

| ?C20 |
| --- |
| \[blue(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\]\], \[green(beetle), nice(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], ?D20, ?E20, ?F20)

| ?D20 | ?E20 | ?F20 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | ?G20 | ?G20 |

### cases:known(\[green(beetle), blue(beetle)\], \[green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), nice(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], ?H20, ?I20, ?J20)

| ?H20 | ?I20 | ?J20 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | ?K20 | ?K20 |

### cases:reach(\[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], ?L20)

| ?L20 |
| --- |
| \[\[never beautiful(beetle)\]\] |

### cases:member(beautiful(beetle), \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle)\], ?M20, ?N20, ?O20)

| ?M20 | ?N20 | ?O20 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...P20]` | ?P20 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle)\], ?Q20, ?R20, ?S20)

| ?Q20 | ?R20 | ?S20 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...T20]` | ?T20 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:member(pretty(beetle), \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:member(pretty(beetle), \[green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:collect(\[\[never beautiful(beetle)\]\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle)\], ?U20, ?V20, ?W20)

| ?U20 | ?V20 | ?W20 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...X20]` | ?X20 |

### cases:known(\[never beautiful(beetle)\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

No.

### cases:atoms(\[never beautiful(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle)\], ?Y20)

| ?Y20 |
| --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:atoms("\[\]", \[blue(beetle), beautiful(beetle), pretty(beetle)\], ?Z20)

| ?Z20 |
| --- |
| \[blue(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:collect("\[\]", \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], ?A21, ?B21, ?C21)

| ?A21 | ?B21 | ?C21 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | ?D21 | ?D21 |

### cases:reach(\[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], ?E21)

| ?E21 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:reach(\[blue(beetle), beautiful(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], ?F21)

| ?F21 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:reach(\[beautiful(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], ?G21)

| ?G21 |
| --- |
| "\[\]" |

### cases:reach(\[pretty(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], ?H21)

| ?H21 |
| --- |
| "\[\]" |

### cases:member(pretty(beetle), \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:reach("\[\]", \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], ?I21)

| ?I21 |
| --- |
| "\[\]" |

### cases:solve(\[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

Yes.

### cases:next(\[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?J21)

| ?J21 |
| --- |
| cases:unit(pretty(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(pretty(beetle)) |

### cases:member("\[\]", \[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?K21\], \[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?K21 |
| --- |
| pretty(beetle) |
| never beautiful(beetle) |

### cases:member(\[?L21\], \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?L21 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?M21\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?M21 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?N21\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?N21 |
| --- |
| never beautiful(beetle) |

### cases:step(cases:unit(pretty(beetle)), \[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

Yes.

### cases:opposite(pretty(beetle), ?O21)

| ?O21 |
| --- |
| never pretty(beetle) |

### cases:branch(\[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], pretty(beetle), never pretty(beetle), none)

Yes.

### cases:assume(\[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], pretty(beetle), never pretty(beetle), ?P21)

| ?P21 |
| --- |
| \[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], pretty(beetle), never pretty(beetle), ?Q21)

| ?Q21 |
| --- |
| \[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(pretty(beetle), \[beautiful(beetle), never pretty(beetle)\])

No.

### cases:member(pretty(beetle), \[never pretty(beetle)\])

No.

### cases:without(\[beautiful(beetle), never pretty(beetle)\], never pretty(beetle), ?R21)

| ?R21 |
| --- |
| \[beautiful(beetle)\] |

### cases:without(\[never pretty(beetle)\], never pretty(beetle), ?S21)

| ?S21 |
| --- |
| "\[\]" |

### cases:without("\[\]", never pretty(beetle), ?T21)

| ?T21 |
| --- |
| "\[\]" |

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], pretty(beetle), never pretty(beetle), ?U21)

| ?U21 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(pretty(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Yes.

### cases:member(pretty(beetle), \[pretty(beetle), never green(beetle)\])

Yes.

### cases:member(pretty(beetle), \[never green(beetle)\])

No.

### cases:assume(\[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], pretty(beetle), never pretty(beetle), ?V21)

| ?V21 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:without(\[green(beetle), blue(beetle)\], never pretty(beetle), ?W21)

| ?W21 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], never pretty(beetle), ?X21)

| ?X21 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], pretty(beetle), never pretty(beetle), ?Y21)

| ?Y21 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(pretty(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:member(pretty(beetle), \[never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], never pretty(beetle), ?Z21)

| ?Z21 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], never pretty(beetle), ?A22)

| ?A22 |
| --- |
| \[never blue(beetle)\] |

### cases:assume(\[\[never beautiful(beetle)\]\], pretty(beetle), never pretty(beetle), ?B22)

| ?B22 |
| --- |
| \[\[never beautiful(beetle)\]\] |

### cases:member(pretty(beetle), \[never beautiful(beetle)\])

No.

### cases:without(\[never beautiful(beetle)\], never pretty(beetle), ?C22)

| ?C22 |
| --- |
| \[never beautiful(beetle)\] |

### cases:assume("\[\]", pretty(beetle), never pretty(beetle), ?D22)

| ?D22 |
| --- |
| "\[\]" |

### cases:solve(\[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?E22)

| ?E22 |
| --- |
| none |

### cases:next(\[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?F22)

| ?F22 |
| --- |
| cases:unit(beautiful(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(beautiful(beetle)) |

### cases:member("\[\]", \[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?G22\], \[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?G22 |
| --- |
| beautiful(beetle) |
| never beautiful(beetle) |

### cases:step(cases:unit(beautiful(beetle)), \[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?H22)

| ?H22 |
| --- |
| none |

### cases:branch(\[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?I22)

| ?I22 |
| --- |
| none |

### cases:assume(\[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?J22)

| ?J22 |
| --- |
| \[\[green(beetle), blue(beetle)\], "\[\]"\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?K22)

| ?K22 |
| --- |
| \[\[green(beetle), blue(beetle)\], "\[\]"\] |

### cases:without(\[green(beetle), blue(beetle)\], never beautiful(beetle), ?L22)

| ?L22 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], never beautiful(beetle), ?M22)

| ?M22 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?N22)

| ?N22 |
| --- |
| \["\[\]"\] |

### cases:member(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

Yes.

### cases:member(beautiful(beetle), \[never blue(beetle)\])

No.

### cases:solve(\[\[green(beetle), blue(beetle)\], "\[\]"\], ?O22)

| ?O22 |
| --- |
| none |

### cases:next(\[\[green(beetle), blue(beetle)\], "\[\]"\], ?P22)

| ?P22 |
| --- |
| empty |
| cases:split(green(beetle)) |

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], "\[\]"\])

Yes.

### cases:member(\[?Q22\], \[\[green(beetle), blue(beetle)\], "\[\]"\])

No answers.

### cases:step(empty, \[\[green(beetle), blue(beetle)\], "\[\]"\], ?R22)

| ?R22 |
| --- |
| none |

### certain green(beetle)

Yes.

### cases:possible(green(beetle))

Yes.

### certain nice(beetle)

Yes.

### cases:possible(nice(beetle))

Yes.

### certain never blue(beetle)

Yes.

### cases:possible(never blue(beetle))

No.

### cases:possible(blue(beetle))

Yes.

### certain never pretty(beetle)

Yes.

### cases:possible(never pretty(beetle))

No.

### cases:possible(pretty(beetle))

Yes.

### certain beautiful(beetle)

No.

### cases:possible(beautiful(beetle))

Yes.

### cases:connected(beautiful(beetle), ?S22)

| ?S22 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:reach(\[beautiful(beetle)\], "\[\]", ?T22)

| ?T22 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], "\[\]", "\[\]", ?U22, ?V22, ?W22)

| ?U22 | ?V22 | ?W22 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), pretty(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], ...X22]` | ?X22 |

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], "\[\]", \[beautiful(beetle), blue(beetle)\], ?Y22, ?Z22, ?A23)

| ?Y22 | ?Z22 | ?A23 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), pretty(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], ...B23]` | ?B23 |

### cases:atoms(\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), blue(beetle)\], ?C23)

| ?C23 |
| --- |
| \[beautiful(beetle), pretty(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never pretty(beetle)\], \[beautiful(beetle), blue(beetle)\], ?D23)

| ?D23 |
| --- |
| \[pretty(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect(\[\[never beautiful(beetle)\]\], "\[\]", \[beautiful(beetle), pretty(beetle), beautiful(beetle), blue(beetle)\], ?E23, ?F23, ?G23)

| ?E23 | ?F23 | ?G23 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), pretty(beetle), beautiful(beetle), blue(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...H23]` | ?H23 |

### cases:known(\[never beautiful(beetle)\], "\[\]")

No.

### cases:atoms(\[never beautiful(beetle)\], \[beautiful(beetle), pretty(beetle), beautiful(beetle), blue(beetle)\], ?I23)

| ?I23 |
| --- |
| \[beautiful(beetle), beautiful(beetle), pretty(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[beautiful(beetle), pretty(beetle), beautiful(beetle), blue(beetle)\], ?J23)

| ?J23 |
| --- |
| \[beautiful(beetle), pretty(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[beautiful(beetle), beautiful(beetle), pretty(beetle), beautiful(beetle), blue(beetle)\], ?K23, ?L23, ?M23)

| ?K23 | ?L23 | ?M23 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), pretty(beetle), beautiful(beetle), blue(beetle)\] | ?N23 | ?N23 |

### cases:reach(\[beautiful(beetle), beautiful(beetle), pretty(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle)\], ?O23)

| ?O23 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:reach(\[beautiful(beetle), pretty(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle)\], ?P23)

| ?P23 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:reach(\[pretty(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle)\], ?Q23)

| ?Q23 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(pretty(beetle), \[beautiful(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], ?R23, ?S23, ?T23)

| ?R23 | ?S23 | ?T23 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], ...U23]` | ?U23 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\])

Yes.

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], ?V23, ?W23, ?X23)

| ?V23 | ?W23 | ?X23 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], ...Y23]` | ?Y23 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle)\])

No.

### cases:member(nice(beetle), \[beautiful(beetle)\])

No.

### cases:member(green(beetle), \[beautiful(beetle)\])

No.

### cases:atoms(\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), blue(beetle)\], ?Z23)

| ?Z23 |
| --- |
| \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), blue(beetle)\], ?A24)

| ?A24 |
| --- |
| \[pretty(beetle), green(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[beautiful(beetle), blue(beetle)\], ?B24)

| ?B24 |
| --- |
| \[green(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[beautiful(beetle)\], \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), blue(beetle)\], ?C24, ?D24, ?E24)

| ?C24 | ?D24 | ?E24 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), blue(beetle)\] | ?F24 | ?F24 |

### cases:reach(\[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), blue(beetle)\], \[pretty(beetle), beautiful(beetle)\], ?G24)

| ?G24 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(nice(beetle), \[pretty(beetle), beautiful(beetle)\])

No.

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[pretty(beetle), beautiful(beetle)\], \[pretty(beetle), green(beetle), beautiful(beetle), blue(beetle)\], ?H24, ?I24, ?J24)

| ?H24 | ?I24 | ?J24 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), beautiful(beetle), blue(beetle)\] | ?K24 | ?K24 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[pretty(beetle), beautiful(beetle)\])

Yes.

### cases:member(pretty(beetle), \[pretty(beetle), beautiful(beetle)\])

Yes.

### cases:member(green(beetle), \[pretty(beetle), beautiful(beetle)\])

No.

### cases:collect("\[\]", \[pretty(beetle), beautiful(beetle)\], \[pretty(beetle), green(beetle), beautiful(beetle), blue(beetle)\], ?L24, ?M24, ?N24)

| ?L24 | ?M24 | ?N24 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), beautiful(beetle), blue(beetle)\] | ?O24 | ?O24 |

### cases:reach(\[pretty(beetle), green(beetle), beautiful(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), beautiful(beetle)\], ?P24)

| ?P24 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(pretty(beetle), \[nice(beetle), pretty(beetle), beautiful(beetle)\])

Yes.

### cases:reach(\[green(beetle), beautiful(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), beautiful(beetle)\], ?Q24)

| ?Q24 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(green(beetle), \[nice(beetle), pretty(beetle), beautiful(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), pretty(beetle), beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], ?R24, ?S24, ?T24)

| ?R24 | ?S24 | ?T24 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...U24]` | ?U24 |

### cases:known(\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), beautiful(beetle)\])

No.

### cases:member(blue(beetle), \[nice(beetle), pretty(beetle), beautiful(beetle)\])

No.

### cases:member(blue(beetle), \[pretty(beetle), beautiful(beetle)\])

No.

### cases:member(blue(beetle), \[beautiful(beetle)\])

No.

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), pretty(beetle), beautiful(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?V24, ?W24, ?X24)

| ?V24 | ?W24 | ?X24 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?Y24 | ?Y24 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice(beetle), pretty(beetle), beautiful(beetle)\])

Yes.
Yes.

### cases:member(nice(beetle), \[nice(beetle), pretty(beetle), beautiful(beetle)\])

Yes.

### cases:collect("\[\]", \[nice(beetle), pretty(beetle), beautiful(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?Z24, ?A25, ?B25)

| ?Z24 | ?A25 | ?B25 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?C25 | ?C25 |

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), nice(beetle), pretty(beetle), beautiful(beetle)\], ?D25)

| ?D25 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), nice(beetle), pretty(beetle), beautiful(beetle)\])

Yes.

### cases:reach(\[blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), nice(beetle), pretty(beetle), beautiful(beetle)\], ?E25)

| ?E25 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[green(beetle), nice(beetle), pretty(beetle), beautiful(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[green(beetle), nice(beetle), pretty(beetle), beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], ?F25, ?G25, ?H25)

| ?F25 | ?G25 | ?H25 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle)\] | ?I25 | ?I25 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[green(beetle), nice(beetle), pretty(beetle), beautiful(beetle)\])

Yes.

### cases:member(beautiful(beetle), \[green(beetle), nice(beetle), pretty(beetle), beautiful(beetle)\])

Yes.

### cases:member(beautiful(beetle), \[nice(beetle), pretty(beetle), beautiful(beetle)\])

Yes.

### cases:member(beautiful(beetle), \[pretty(beetle), beautiful(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), blue(beetle)\]\], \[green(beetle), nice(beetle), pretty(beetle), beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], ?J25, ?K25, ?L25)

| ?J25 | ?K25 | ?L25 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle)\] | ?M25 | ?M25 |

### cases:known(\[green(beetle), blue(beetle)\], \[green(beetle), nice(beetle), pretty(beetle), beautiful(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), nice(beetle), pretty(beetle), beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], ?N25, ?O25, ?P25)

| ?N25 | ?O25 | ?P25 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle)\] | ?Q25 | ?Q25 |

### cases:reach(\[beautiful(beetle), blue(beetle)\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle), beautiful(beetle)\], ?R25)

| ?R25 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[blue(beetle), green(beetle), nice(beetle), pretty(beetle), beautiful(beetle)\])

Yes.

### cases:reach(\[blue(beetle)\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle), beautiful(beetle)\], ?S25)

| ?S25 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[blue(beetle), green(beetle), nice(beetle), pretty(beetle), beautiful(beetle)\])

Yes.

### cases:reach("\[\]", \[blue(beetle), green(beetle), nice(beetle), pretty(beetle), beautiful(beetle)\], ?T25)

| ?T25 |
| --- |
| "\[\]" |

### cases:solve(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:next(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?U25)

| ?U25 |
| --- |
| cases:unit(never beautiful(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(never beautiful(beetle)) |

### cases:member("\[\]", \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?V25\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?V25 |
| --- |
| never beautiful(beetle) |
| never beautiful(beetle) |

### cases:member(\[?W25\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?W25 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?X25\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?X25 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?Y25\], \[\[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?Y25 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?Z25\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:step(cases:unit(never beautiful(beetle)), \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:branch(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), none)

No.

### cases:assume(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?A26)

| ?A26 |
| --- |
| \[\[never blue(beetle)\], \[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?B26)

| ?B26 |
| --- |
| \[\[never blue(beetle)\], \[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?C26)

| ?C26 |
| --- |
| \[\[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[never beautiful(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?D26)

| ?D26 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?E26)

| ?E26 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

No.

### cases:without(\[nice(beetle), pretty(beetle), never green(beetle)\], beautiful(beetle), ?F26)

| ?F26 |
| --- |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |

### cases:solve(\[\[never blue(beetle)\], \[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?G26)

| ?G26 |
| --- |
| cases:open(\[never blue(beetle), never pretty(beetle), green(beetle), nice(beetle)\]) |

### cases:next(\[\[never blue(beetle)\], \[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?H26)

| ?H26 |
| --- |
| cases:unit(never blue(beetle)) |
| cases:unit(never pretty(beetle)) |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle)\], \[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?I26\], \[\[never blue(beetle)\], \[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?I26 |
| --- |
| never blue(beetle) |
| never pretty(beetle) |

### cases:member(\[?J26\], \[\[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?J26 |
| --- |
| never pretty(beetle) |

### cases:step(cases:unit(never blue(beetle)), \[\[never blue(beetle)\], \[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?K26)

| ?K26 |
| --- |
| cases:open(\[never blue(beetle), never pretty(beetle), green(beetle), nice(beetle)\]) |

### cases:branch(\[\[never blue(beetle)\], \[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?L26)

| ?L26 |
| --- |
| cases:open(\[never blue(beetle), never pretty(beetle), green(beetle), nice(beetle)\]) |

### cases:assume(\[\[never blue(beetle)\], \[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?M26)

| ?M26 |
| --- |
| \[\[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle)\]\] |

### cases:assume(\[\[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?N26)

| ?N26 |
| --- |
| \[\[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle)\]\] |

### cases:member(never blue(beetle), \[never pretty(beetle)\])

No.

### cases:without(\[never pretty(beetle)\], blue(beetle), ?O26)

| ?O26 |
| --- |
| \[never pretty(beetle)\] |

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?P26)

| ?P26 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle)\]\] |

### cases:member(never blue(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

No.

### cases:member(never blue(beetle), \[pretty(beetle), never green(beetle)\])

No.

### cases:member(never blue(beetle), \[never green(beetle)\])

No.

### cases:without(\[nice(beetle), pretty(beetle), never green(beetle)\], blue(beetle), ?Q26)

| ?Q26 |
| --- |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |

### cases:without(\[pretty(beetle), never green(beetle)\], blue(beetle), ?R26)

| ?R26 |
| --- |
| \[pretty(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], blue(beetle), ?S26)

| ?S26 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never blue(beetle), blue(beetle), ?T26)

| ?T26 |
| --- |
| \[\[green(beetle)\]\] |

### cases:member(never blue(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], blue(beetle), ?U26)

| ?U26 |
| --- |
| \[green(beetle)\] |

### cases:solve(\[\[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle)\]\], ?V26)

| ?V26 |
| --- |
| cases:open(\[never pretty(beetle), green(beetle), nice(beetle)\]) |

### cases:next(\[\[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle)\]\], ?W26)

| ?W26 |
| --- |
| cases:unit(never pretty(beetle)) |
| cases:unit(green(beetle)) |
| cases:split(never pretty(beetle)) |

### cases:member("\[\]", \[\[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle)\]\])

No.

### cases:member("\[\]", \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle)\]\])

No.

### cases:member(\[?X26\], \[\[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle)\]\])

| ?X26 |
| --- |
| never pretty(beetle) |
| green(beetle) |

### cases:member(\[?Y26\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle)\]\])

| ?Y26 |
| --- |
| green(beetle) |

### cases:member(\[?Z26\], \[\[green(beetle)\]\])

| ?Z26 |
| --- |
| green(beetle) |

### cases:step(cases:unit(never pretty(beetle)), \[\[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle)\]\], ?A27)

| ?A27 |
| --- |
| cases:open(\[never pretty(beetle), green(beetle), nice(beetle)\]) |

### cases:branch(\[\[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle)\]\], never pretty(beetle), pretty(beetle), ?B27)

| ?B27 |
| --- |
| cases:open(\[never pretty(beetle), green(beetle), nice(beetle)\]) |

### cases:assume(\[\[never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle)\]\], never pretty(beetle), pretty(beetle), ?C27)

| ?C27 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\] |

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle)\]\], never pretty(beetle), pretty(beetle), ?D27)

| ?D27 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\] |

### cases:member(never pretty(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

No.

### cases:without(\[nice(beetle), pretty(beetle), never green(beetle)\], pretty(beetle), ?E27)

| ?E27 |
| --- |
| \[nice(beetle), never green(beetle)\] |

### cases:assume(\[\[green(beetle)\]\], never pretty(beetle), pretty(beetle), ?F27)

| ?F27 |
| --- |
| \[\[green(beetle)\]\] |

### cases:member(never pretty(beetle), \[green(beetle)\])

No.

### cases:without(\[green(beetle)\], pretty(beetle), ?G27)

| ?G27 |
| --- |
| \[green(beetle)\] |

### cases:solve(\[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\], ?H27)

| ?H27 |
| --- |
| cases:open(\[green(beetle), nice(beetle)\]) |

### cases:next(\[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\], ?I27)

| ?I27 |
| --- |
| cases:unit(green(beetle)) |
| cases:split(nice(beetle)) |

### cases:member("\[\]", \[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\])

No.

### cases:member(\[?J27\], \[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\])

| ?J27 |
| --- |
| green(beetle) |

### cases:step(cases:unit(green(beetle)), \[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\], ?K27)

| ?K27 |
| --- |
| cases:open(\[green(beetle), nice(beetle)\]) |

### cases:opposite(green(beetle), ?L27)

| ?L27 |
| --- |
| never green(beetle) |

### cases:branch(\[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\], green(beetle), never green(beetle), ?M27)

| ?M27 |
| --- |
| cases:open(\[green(beetle), nice(beetle)\]) |

### cases:assume(\[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\], green(beetle), never green(beetle), ?N27)

| ?N27 |
| --- |
| \[\[nice(beetle)\]\] |

### cases:member(green(beetle), \[nice(beetle), never green(beetle)\])

No.

### cases:member(green(beetle), \[never green(beetle)\])

No.

### cases:without(\[nice(beetle), never green(beetle)\], never green(beetle), ?O27)

| ?O27 |
| --- |
| \[nice(beetle)\] |

### cases:without(\[never green(beetle)\], never green(beetle), ?P27)

| ?P27 |
| --- |
| "\[\]" |

### cases:without("\[\]", never green(beetle), ?Q27)

| ?Q27 |
| --- |
| "\[\]" |

### cases:assume(\[\[green(beetle)\]\], green(beetle), never green(beetle), ?R27)

| ?R27 |
| --- |
| "\[\]" |

### cases:assume("\[\]", green(beetle), never green(beetle), ?S27)

| ?S27 |
| --- |
| "\[\]" |

### cases:solve(\[\[nice(beetle)\]\], ?T27)

| ?T27 |
| --- |
| cases:open(\[nice(beetle)\]) |

### cases:next(\[\[nice(beetle)\]\], ?U27)

| ?U27 |
| --- |
| cases:unit(nice(beetle)) |
| cases:split(nice(beetle)) |

### cases:member("\[\]", \[\[nice(beetle)\]\])

No.

### cases:member(\[?V27\], \[\[nice(beetle)\]\])

| ?V27 |
| --- |
| nice(beetle) |

### cases:step(cases:unit(nice(beetle)), \[\[nice(beetle)\]\], ?W27)

| ?W27 |
| --- |
| cases:open(\[nice(beetle)\]) |

### cases:opposite(nice(beetle), ?X27)

| ?X27 |
| --- |
| never nice(beetle) |

### cases:branch(\[\[nice(beetle)\]\], nice(beetle), never nice(beetle), ?Y27)

| ?Y27 |
| --- |
| cases:open(\[nice(beetle)\]) |

### cases:assume(\[\[nice(beetle)\]\], nice(beetle), never nice(beetle), ?Z27)

| ?Z27 |
| --- |
| "\[\]" |

### cases:assume("\[\]", nice(beetle), never nice(beetle), ?A28)

| ?A28 |
| --- |
| "\[\]" |

### cases:solve("\[\]", ?B28)

| ?B28 |
| --- |
| cases:open("\[\]") |

### certain pretty(beetle)

No.

### cases:solve(\[\[never pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

No.

### cases:next(\[\[never pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?C28)

| ?C28 |
| --- |
| cases:unit(never pretty(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(never pretty(beetle)) |

### cases:member("\[\]", \[\[never pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?D28\], \[\[never pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?D28 |
| --- |
| never pretty(beetle) |
| never beautiful(beetle) |

### cases:step(cases:unit(never pretty(beetle)), \[\[never pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

No.

### cases:branch(\[\[never pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never pretty(beetle), pretty(beetle), none)

No.

### cases:assume(\[\[never pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never pretty(beetle), pretty(beetle), ?E28)

| ?E28 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never pretty(beetle), pretty(beetle), ?F28)

| ?F28 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never pretty(beetle), \[beautiful(beetle), never pretty(beetle)\])

Yes.

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never pretty(beetle), pretty(beetle), ?G28)

| ?G28 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never pretty(beetle), pretty(beetle), ?H28)

| ?H28 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never pretty(beetle), pretty(beetle), ?I28)

| ?I28 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never pretty(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], pretty(beetle), ?J28)

| ?J28 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:assume(\[\[never beautiful(beetle)\]\], never pretty(beetle), pretty(beetle), ?K28)

| ?K28 |
| --- |
| \[\[never beautiful(beetle)\]\] |

### cases:member(never pretty(beetle), \[never beautiful(beetle)\])

No.

### cases:without(\[never beautiful(beetle)\], pretty(beetle), ?L28)

| ?L28 |
| --- |
| \[never beautiful(beetle)\] |

### cases:solve(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?M28)

| ?M28 |
| --- |
| cases:open(\[never beautiful(beetle), never blue(beetle), green(beetle), nice(beetle)\]) |

### cases:next(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?N28)

| ?N28 |
| --- |
| cases:unit(never beautiful(beetle)) |
| cases:split(nice(beetle)) |

### cases:member("\[\]", \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?O28\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?O28 |
| --- |
| never beautiful(beetle) |

### cases:step(cases:unit(never beautiful(beetle)), \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?P28)

| ?P28 |
| --- |
| cases:open(\[never beautiful(beetle), never blue(beetle), green(beetle), nice(beetle)\]) |

### cases:branch(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?Q28)

| ?Q28 |
| --- |
| cases:open(\[never beautiful(beetle), never blue(beetle), green(beetle), nice(beetle)\]) |

### cases:assume(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?R28)

| ?R28 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[nice(beetle), never green(beetle)\])

No.

### cases:without(\[nice(beetle), never green(beetle)\], beautiful(beetle), ?S28)

| ?S28 |
| --- |
| \[nice(beetle), never green(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?T28)

| ?T28 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[never blue(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?U28)

| ?U28 |
| --- |
| \[\[never blue(beetle)\]\] |

### cases:assume(\[\[never beautiful(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?V28)

| ?V28 |
| --- |
| "\[\]" |

### cases:solve(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], ?W28)

| ?W28 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), nice(beetle)\]) |

### cases:next(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], ?X28)

| ?X28 |
| --- |
| cases:unit(never blue(beetle)) |
| cases:split(nice(beetle)) |

### cases:member("\[\]", \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[never blue(beetle)\]\])

No.

### cases:member(\[?Y28\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\])

| ?Y28 |
| --- |
| never blue(beetle) |

### cases:member(\[?Z28\], \[\[green(beetle), blue(beetle)\], \[never blue(beetle)\]\])

| ?Z28 |
| --- |
| never blue(beetle) |

### cases:member(\[?A29\], \[\[never blue(beetle)\]\])

| ?A29 |
| --- |
| never blue(beetle) |

### cases:step(cases:unit(never blue(beetle)), \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], ?B29)

| ?B29 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), nice(beetle)\]) |

### cases:branch(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], never blue(beetle), blue(beetle), ?C29)

| ?C29 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), nice(beetle)\]) |

### cases:assume(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], never blue(beetle), blue(beetle), ?D29)

| ?D29 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\] |

### cases:member(never blue(beetle), \[nice(beetle), never green(beetle)\])

No.

### cases:without(\[nice(beetle), never green(beetle)\], blue(beetle), ?E29)

| ?E29 |
| --- |
| \[nice(beetle), never green(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], never blue(beetle), blue(beetle), ?F29)

| ?F29 |
| --- |
| \[\[green(beetle)\]\] |

### cases:assume(\[\[never blue(beetle)\]\], never blue(beetle), blue(beetle), ?G29)

| ?G29 |
| --- |
| "\[\]" |

### certain blue(beetle)

No.

### cases:solve(\[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], none)

No.

### cases:next(\[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?H29)

| ?H29 |
| --- |
| cases:unit(never blue(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?I29\], \[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

| ?I29 |
| --- |
| never blue(beetle) |
| never beautiful(beetle) |

### cases:step(cases:unit(never blue(beetle)), \[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], none)

No.

### cases:branch(\[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never blue(beetle), blue(beetle), none)

No.

### cases:assume(\[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never blue(beetle), blue(beetle), ?J29)

| ?J29 |
| --- |
| \[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never blue(beetle), blue(beetle), ?K29)

| ?K29 |
| --- |
| \[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

Yes.

### cases:assume(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never blue(beetle), blue(beetle), ?L29)

| ?L29 |
| --- |
| \[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never blue(beetle), blue(beetle), ?M29)

| ?M29 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never blue(beetle), blue(beetle), ?N29)

| ?N29 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never blue(beetle), \[beautiful(beetle), never pretty(beetle)\])

No.

### cases:without(\[beautiful(beetle), never pretty(beetle)\], blue(beetle), ?O29)

| ?O29 |
| --- |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:assume(\[\[never beautiful(beetle)\]\], never blue(beetle), blue(beetle), ?P29)

| ?P29 |
| --- |
| \[\[never beautiful(beetle)\]\] |

### cases:member(never blue(beetle), \[never beautiful(beetle)\])

No.

### cases:without(\[never beautiful(beetle)\], blue(beetle), ?Q29)

| ?Q29 |
| --- |
| \[never beautiful(beetle)\] |

### cases:solve(\[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?R29)

| ?R29 |
| --- |
| cases:open(\[green(beetle), never beautiful(beetle), never pretty(beetle), nice(beetle)\]) |

### cases:next(\[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?S29)

| ?S29 |
| --- |
| cases:unit(green(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(green(beetle)) |

### cases:member("\[\]", \[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?T29\], \[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

| ?T29 |
| --- |
| green(beetle) |
| never beautiful(beetle) |

### cases:step(cases:unit(green(beetle)), \[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?U29)

| ?U29 |
| --- |
| cases:open(\[green(beetle), never beautiful(beetle), never pretty(beetle), nice(beetle)\]) |

### cases:branch(\[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], green(beetle), never green(beetle), ?V29)

| ?V29 |
| --- |
| cases:open(\[green(beetle), never beautiful(beetle), never pretty(beetle), nice(beetle)\]) |

### cases:assume(\[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], green(beetle), never green(beetle), ?W29)

| ?W29 |
| --- |
| \[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], green(beetle), never green(beetle), ?X29)

| ?X29 |
| --- |
| \[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(green(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

No.

### cases:member(green(beetle), \[pretty(beetle), never green(beetle)\])

No.

### cases:without(\[nice(beetle), pretty(beetle), never green(beetle)\], never green(beetle), ?Y29)

| ?Y29 |
| --- |
| \[nice(beetle), pretty(beetle)\] |

### cases:without(\[pretty(beetle), never green(beetle)\], never green(beetle), ?Z29)

| ?Z29 |
| --- |
| \[pretty(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], green(beetle), never green(beetle), ?A30)

| ?A30 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(green(beetle), \[beautiful(beetle), never pretty(beetle)\])

No.

### cases:member(green(beetle), \[never pretty(beetle)\])

No.

### cases:without(\[beautiful(beetle), never pretty(beetle)\], never green(beetle), ?B30)

| ?B30 |
| --- |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:without(\[never pretty(beetle)\], never green(beetle), ?C30)

| ?C30 |
| --- |
| \[never pretty(beetle)\] |

### cases:assume(\[\[never beautiful(beetle)\]\], green(beetle), never green(beetle), ?D30)

| ?D30 |
| --- |
| \[\[never beautiful(beetle)\]\] |

### cases:member(green(beetle), \[never beautiful(beetle)\])

No.

### cases:without(\[never beautiful(beetle)\], never green(beetle), ?E30)

| ?E30 |
| --- |
| \[never beautiful(beetle)\] |

### cases:solve(\[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?F30)

| ?F30 |
| --- |
| cases:open(\[never beautiful(beetle), never pretty(beetle), nice(beetle)\]) |

### cases:next(\[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?G30)

| ?G30 |
| --- |
| cases:unit(never beautiful(beetle)) |
| cases:split(nice(beetle)) |

### cases:member("\[\]", \[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?H30\], \[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

| ?H30 |
| --- |
| never beautiful(beetle) |

### cases:step(cases:unit(never beautiful(beetle)), \[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?I30)

| ?I30 |
| --- |
| cases:open(\[never beautiful(beetle), never pretty(beetle), nice(beetle)\]) |

### cases:branch(\[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?J30)

| ?J30 |
| --- |
| cases:open(\[never beautiful(beetle), never pretty(beetle), nice(beetle)\]) |

### cases:assume(\[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?K30)

| ?K30 |
| --- |
| \[\[nice(beetle), pretty(beetle)\], \[never pretty(beetle)\]\] |

### cases:member(never beautiful(beetle), \[nice(beetle), pretty(beetle)\])

No.

### cases:member(never beautiful(beetle), \[pretty(beetle)\])

No.

### cases:without(\[nice(beetle), pretty(beetle)\], beautiful(beetle), ?L30)

| ?L30 |
| --- |
| \[nice(beetle), pretty(beetle)\] |

### cases:without(\[pretty(beetle)\], beautiful(beetle), ?M30)

| ?M30 |
| --- |
| \[pretty(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?N30)

| ?N30 |
| --- |
| \[\[never pretty(beetle)\]\] |

### cases:solve(\[\[nice(beetle), pretty(beetle)\], \[never pretty(beetle)\]\], ?O30)

| ?O30 |
| --- |
| cases:open(\[never pretty(beetle), nice(beetle)\]) |

### cases:next(\[\[nice(beetle), pretty(beetle)\], \[never pretty(beetle)\]\], ?P30)

| ?P30 |
| --- |
| cases:unit(never pretty(beetle)) |
| cases:split(nice(beetle)) |

### cases:member("\[\]", \[\[nice(beetle), pretty(beetle)\], \[never pretty(beetle)\]\])

No.

### cases:member("\[\]", \[\[never pretty(beetle)\]\])

No.

### cases:member(\[?Q30\], \[\[nice(beetle), pretty(beetle)\], \[never pretty(beetle)\]\])

| ?Q30 |
| --- |
| never pretty(beetle) |

### cases:member(\[?R30\], \[\[never pretty(beetle)\]\])

| ?R30 |
| --- |
| never pretty(beetle) |

### cases:step(cases:unit(never pretty(beetle)), \[\[nice(beetle), pretty(beetle)\], \[never pretty(beetle)\]\], ?S30)

| ?S30 |
| --- |
| cases:open(\[never pretty(beetle), nice(beetle)\]) |

### cases:branch(\[\[nice(beetle), pretty(beetle)\], \[never pretty(beetle)\]\], never pretty(beetle), pretty(beetle), ?T30)

| ?T30 |
| --- |
| cases:open(\[never pretty(beetle), nice(beetle)\]) |

### cases:assume(\[\[nice(beetle), pretty(beetle)\], \[never pretty(beetle)\]\], never pretty(beetle), pretty(beetle), ?U30)

| ?U30 |
| --- |
| \[\[nice(beetle)\]\] |

### cases:member(never pretty(beetle), \[nice(beetle), pretty(beetle)\])

No.

### cases:member(never pretty(beetle), \[pretty(beetle)\])

No.

### cases:without(\[nice(beetle), pretty(beetle)\], pretty(beetle), ?V30)

| ?V30 |
| --- |
| \[nice(beetle)\] |

### cases:without(\[pretty(beetle)\], pretty(beetle), ?W30)

| ?W30 |
| --- |
| "\[\]" |

### cases:assume(\[\[never pretty(beetle)\]\], never pretty(beetle), pretty(beetle), ?X30)

| ?X30 |
| --- |
| "\[\]" |
