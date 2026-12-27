# Proof in Logic Markdown

## Answers

### certain nice(?car)

| car |
| --- |
| beetle |

### certain green(?car)

| car |
| --- |
| beetle |

### certain never pretty(?car)

| car |
| --- |
| beetle |

## Steps

### question 1(beetle)

Clause 7, line 46:

| ?car |
| --- |
| beetle |

- certain nice(beetle)

### certain nice(beetle)

Clause 66:

| `A` | `Cs` |
| --- | --- |
| nice(beetle) | \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:possible(nice(beetle))
- cases:connected(nice(beetle), \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], none)

### cases:possible(nice(beetle))

Clause 3, line 26:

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

### cases:connected(nice(beetle), \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 54:

| `A` | `Cs` |
| --- | --- |
| nice(beetle) | \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:reach(\[nice(beetle)\], "\[\]", \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[nice(beetle)\], "\[\]", \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| nice(beetle) | "\[\]" | "\[\]" | \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] | ?A | \[\[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[nice(beetle), pretty(beetle), green(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

- not cases:member(nice(beetle), "\[\]")
- `findall_sorted(A, struct('cases:clause', struct('$md:nice', 'beetle'), A), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], "\[\]", "\[\]", \[nice(beetle), pretty(beetle), green(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:reach(\[nice(beetle), pretty(beetle), green(beetle)\], \[nice(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[nice(beetle), pretty(beetle), green(beetle)\], \[nice(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 56:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| nice(beetle) | \[pretty(beetle), green(beetle)\] | \[nice(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:member(nice(beetle), \[nice(beetle)\])
- cases:reach(\[pretty(beetle), green(beetle)\], \[nice(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[pretty(beetle), green(beetle)\], \[nice(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| pretty(beetle) | \[green(beetle)\] | \[nice(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] | ?B | \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[beautiful(beetle), pretty(beetle), green(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

- not cases:member(pretty(beetle), \[nice(beetle)\])
- `findall_sorted(B, struct('cases:clause', struct('$md:pretty', 'beetle'), B), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle)\], \[green(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle)\], \[pretty(beetle), nice(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle)\], \[pretty(beetle), nice(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | \[pretty(beetle), green(beetle)\] | \[pretty(beetle), nice(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] | ?C | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] | \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] | \[\[green(beetle), blue(beetle)\]\] |

- not cases:member(beautiful(beetle), \[pretty(beetle), nice(beetle)\])
- `findall_sorted(C, struct('cases:clause', struct('$md:beautiful', 'beetle'), C), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle)\], \[pretty(beetle), green(beetle)\], \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])
- cases:reach(\[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:reach(\[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 56:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| beautiful(beetle) | \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] | \[beautiful(beetle), pretty(beetle), nice(beetle)\] | \[\[green(beetle), blue(beetle)\]\] |

- cases:member(beautiful(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle)\])
- cases:reach(\[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:reach(\[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 56:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| beautiful(beetle) | \[blue(beetle), pretty(beetle), green(beetle)\] | \[beautiful(beetle), pretty(beetle), nice(beetle)\] | \[\[green(beetle), blue(beetle)\]\] |

- cases:member(beautiful(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle)\])
- cases:reach(\[blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:reach(\[blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[pretty(beetle), green(beetle)\] | \[beautiful(beetle), pretty(beetle), nice(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | ?D | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[green(beetle), blue(beetle), pretty(beetle), green(beetle)\] | "\[\]" |

- not cases:member(blue(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle)\])
- `findall_sorted(D, struct('cases:clause', struct('$md:blue', 'beetle'), D), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[pretty(beetle), green(beetle)\], \[green(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], "\[\]")
- cases:reach(\[green(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], "\[\]")

### cases:reach(\[green(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], "\[\]")

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), pretty(beetle), green(beetle)\] | \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\] | "\[\]" | ?E | \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[blue(beetle), pretty(beetle), green(beetle)\] | "\[\]" |

- not cases:member(green(beetle), \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])
- `findall_sorted(E, struct('cases:clause', struct('$md:green', 'beetle'), E), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], \[blue(beetle), pretty(beetle), green(beetle)\], \[blue(beetle), pretty(beetle), green(beetle)\], "\[\]", "\[\]")
- cases:reach(\[blue(beetle), pretty(beetle), green(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], "\[\]")

### cases:possible(blue(beetle))

Clause 2, line 22:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(pretty(beetle))

Clause 3, line 26:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:possible(beautiful(beetle))

Clause 18, line 32:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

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

### cases:clause(nice(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Clause 3, line 26:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(pretty(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Clause 3, line 26:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(green(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Clause 3, line 26:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 18, line 32:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(blue(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 18, line 32:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty(beetle)\])

Clause 19, line 36:

| ?car |
| --- |
| beetle |

- cases:possible(pretty(beetle))

### cases:clause(pretty(beetle), \[beautiful(beetle), never pretty(beetle)\])

Clause 19, line 36:

| ?car |
| --- |
| beetle |

- cases:possible(pretty(beetle))

### never beautiful(beetle)

Clause 21:

| `A1` |
| --- |
| beetle |

- never beautiful(beetle)

### never beautiful(beetle)

Clause 6, line 40:

| ?car |
| --- |
| beetle |

- car(beetle)

### question 2(beetle)

Clause 9, line 47:

| ?car |
| --- |
| beetle |

- certain green(beetle)

### certain green(beetle)

Clause 66:

| `A` | `Cs` |
| --- | --- |
| green(beetle) | \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- cases:possible(green(beetle))
- cases:connected(green(beetle), \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

### cases:connected(green(beetle), \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 54:

| `A` | `Cs` |
| --- | --- |
| green(beetle) | \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- cases:reach(\[green(beetle)\], "\[\]", \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[green(beetle)\], "\[\]", \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | "\[\]" | "\[\]" | \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | ?F | \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- not cases:member(green(beetle), "\[\]")
- `findall_sorted(F, struct('cases:clause', struct('$md:green', 'beetle'), F), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], "\[\]", "\[\]", \[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:reach(\[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[green(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[green(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| nice(beetle) | \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | \[green(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | ?G | \[\[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- not cases:member(nice(beetle), \[green(beetle)\])
- `findall_sorted(G, struct('cases:clause', struct('$md:nice', 'beetle'), G), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:reach(\[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[nice(beetle), green(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[nice(beetle), green(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| pretty(beetle) | \[green(beetle), green(beetle), blue(beetle)\] | \[nice(beetle), green(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | ?H | \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- not cases:member(pretty(beetle), \[nice(beetle), green(beetle)\])
- `findall_sorted(H, struct('cases:clause', struct('$md:pretty', 'beetle'), H), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), green(beetle)\], \[green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), nice(beetle), green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), nice(beetle), green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | \[pretty(beetle), nice(beetle), green(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | ?I | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] | \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(beautiful(beetle), \[pretty(beetle), nice(beetle), green(beetle)\])
- `findall_sorted(I, struct('cases:clause', struct('$md:beautiful', 'beetle'), I), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle), green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], "\[\]")
- cases:reach(\[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], "\[\]")

### cases:reach(\[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], "\[\]")

Clause 56:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| beautiful(beetle) | \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\] | "\[\]" |

- cases:member(beautiful(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])
- cases:reach(\[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], "\[\]")

### cases:reach(\[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], "\[\]")

Clause 56:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| beautiful(beetle) | \[blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\] | "\[\]" |

- cases:member(beautiful(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])
- cases:reach(\[blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], "\[\]")

### cases:reach(\[blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], "\[\]")

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\] | "\[\]" | ?J | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(blue(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])
- `findall_sorted(J, struct('cases:clause', struct('$md:blue', 'beetle'), J), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], "\[\]", "\[\]")
- cases:reach(\[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], "\[\]")

### question 3(beetle)

Clause 11, line 48:

| ?car |
| --- |
| beetle |

- certain never pretty(beetle)

### certain never pretty(beetle)

Clause 67:

| `A` | `Cs` |
| --- | --- |
| pretty(beetle) | \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- cases:possible(pretty(beetle))
- cases:connected(pretty(beetle), \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:solve(\[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

### cases:connected(pretty(beetle), \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 54:

| `A` | `Cs` |
| --- | --- |
| pretty(beetle) | \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- cases:reach(\[pretty(beetle)\], "\[\]", \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[pretty(beetle)\], "\[\]", \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| pretty(beetle) | "\[\]" | "\[\]" | \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | ?K | \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] | \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- not cases:member(pretty(beetle), "\[\]")
- `findall_sorted(K, struct('cases:clause', struct('$md:pretty', 'beetle'), K), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], "\[\]", "\[\]", \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:reach(\[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| nice(beetle) | \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] | \[pretty(beetle)\] | \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | ?L | \[\[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] | \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- not cases:member(nice(beetle), \[pretty(beetle)\])
- `findall_sorted(L, struct('cases:clause', struct('$md:nice', 'beetle'), L), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[pretty(beetle)\], \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:reach(\[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[nice(beetle), pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[nice(beetle), pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 56:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| pretty(beetle) | \[green(beetle), beautiful(beetle), pretty(beetle)\] | \[nice(beetle), pretty(beetle)\] | \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- cases:member(pretty(beetle), \[nice(beetle), pretty(beetle)\])
- cases:reach(\[green(beetle), beautiful(beetle), pretty(beetle)\], \[nice(beetle), pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[green(beetle), beautiful(beetle), pretty(beetle)\], \[nice(beetle), pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[beautiful(beetle), pretty(beetle)\] | \[nice(beetle), pretty(beetle)\] | \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | ?M | \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- not cases:member(green(beetle), \[nice(beetle), pretty(beetle)\])
- `findall_sorted(M, struct('cases:clause', struct('$md:green', 'beetle'), M), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), pretty(beetle)\], \[beautiful(beetle), pretty(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[green(beetle), nice(beetle), pretty(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[green(beetle), nice(beetle), pretty(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 56:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), beautiful(beetle), pretty(beetle)\] | \[green(beetle), nice(beetle), pretty(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- cases:member(green(beetle), \[green(beetle), nice(beetle), pretty(beetle)\])
- cases:reach(\[blue(beetle), beautiful(beetle), pretty(beetle)\], \[green(beetle), nice(beetle), pretty(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:reach(\[blue(beetle), beautiful(beetle), pretty(beetle)\], \[green(beetle), nice(beetle), pretty(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[beautiful(beetle), pretty(beetle)\] | \[green(beetle), nice(beetle), pretty(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | ?N | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | \[\[never beautiful(beetle)\]\] |

- not cases:member(blue(beetle), \[green(beetle), nice(beetle), pretty(beetle)\])
- `findall_sorted(N, struct('cases:clause', struct('$md:blue', 'beetle'), N), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[green(beetle), nice(beetle), pretty(beetle)\], \[beautiful(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[never beautiful(beetle)\]\])
- cases:reach(\[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], \[\[never beautiful(beetle)\]\])

### cases:reach(\[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], \[\[never beautiful(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | \[blue(beetle), beautiful(beetle), pretty(beetle)\] | \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\] | \[\[never beautiful(beetle)\]\] | ?O | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] | \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | "\[\]" |

- not cases:member(beautiful(beetle), \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])
- `findall_sorted(O, struct('cases:clause', struct('$md:beautiful', 'beetle'), O), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[\[never beautiful(beetle)\]\], "\[\]")
- cases:reach(\[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], "\[\]")

## Derived facts

### question 1(?P)

| ?P |
| --- |
| beetle |

### cases:possible(?P)

| ?P |
| --- |
| green(beetle) |
| blue(beetle) |
| nice(beetle) |
| pretty(beetle) |
| beautiful(beetle) |

### cases:clause(?P, ?Q)

| ?P | ?Q |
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

### beautiful(?P)

No answers.

### never ?P

| ?P |
| --- |
| beautiful(beetle) |

### question 2(?P)

| ?P |
| --- |
| beetle |

### question 3(?P)

| ?P |
| --- |
| beetle |

## Calls

### question 1(?A)

| ?A |
| --- |
| beetle |

### certain nice(?B)

| ?B |
| --- |
| beetle |

### cases:possible(nice(?C))

| ?C |
| --- |
| beetle |

### cases:connected(nice(beetle), ?D)

| ?D |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:reach(\[nice(beetle)\], "\[\]", ?E)

| ?E |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(nice(beetle), "\[\]")

No.

### cases:clause(nice(beetle), ?F)

| ?F |
| --- |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], "\[\]", "\[\]", ?G, ?H, ?I)

| ?G | ?H | ?I |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle)\] | `[[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], ...J]` | ?J |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], "\[\]")

No.

### cases:member(?K, \[nice(beetle), pretty(beetle), never green(beetle)\])

| ?K |
| --- |
| nice(beetle) |
| pretty(beetle) |
| never green(beetle) |

### cases:member(?L, \[pretty(beetle), never green(beetle)\])

| ?L |
| --- |
| pretty(beetle) |
| never green(beetle) |

### cases:member(?M, \[never green(beetle)\])

| ?M |
| --- |
| never green(beetle) |

### cases:member(?N, "\[\]")

No answers.

### cases:atom(nice(beetle), ?O)

| ?O |
| --- |
| nice(beetle) |

### cases:atom(pretty(beetle), ?O)

| ?O |
| --- |
| pretty(beetle) |

### cases:member(pretty(beetle), "\[\]")

No.

### cases:atom(never green(beetle), ?O)

| ?O |
| --- |
| green(beetle) |

### cases:member(green(beetle), "\[\]")

No.

### cases:atoms(\[nice(beetle), pretty(beetle), never green(beetle)\], "\[\]", ?P)

| ?P |
| --- |
| \[nice(beetle), pretty(beetle), green(beetle)\] |

### cases:atoms(\[pretty(beetle), never green(beetle)\], "\[\]", ?Q)

| ?Q |
| --- |
| \[pretty(beetle), green(beetle)\] |

### cases:atoms(\[never green(beetle)\], "\[\]", ?R)

| ?R |
| --- |
| \[green(beetle)\] |

### cases:atoms("\[\]", "\[\]", ?S)

| ?S |
| --- |
| "\[\]" |

### cases:collect("\[\]", "\[\]", \[nice(beetle), pretty(beetle), green(beetle)\], ?T, ?U, ?V)

| ?T | ?U | ?V |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle)\] | ?W | ?W |

### cases:reach(\[nice(beetle), pretty(beetle), green(beetle)\], \[nice(beetle)\], ?X)

| ?X |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(nice(beetle), \[nice(beetle)\])

Yes.

### cases:reach(\[pretty(beetle), green(beetle)\], \[nice(beetle)\], ?Y)

| ?Y |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(pretty(beetle), \[nice(beetle)\])

No.

### cases:clause(pretty(beetle), ?Z)

| ?Z |
| --- |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle)\], \[green(beetle)\], ?A1, ?B1, ?C1)

| ?A1 | ?B1 | ?C1 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], ...D1]` | ?D1 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle)\])

No.

### cases:member(?E1, \[beautiful(beetle), never pretty(beetle)\])

| ?E1 |
| --- |
| beautiful(beetle) |
| never pretty(beetle) |

### cases:member(?F1, \[never pretty(beetle)\])

| ?F1 |
| --- |
| never pretty(beetle) |

### cases:atom(beautiful(beetle), ?G1)

| ?G1 |
| --- |
| beautiful(beetle) |

### cases:member(beautiful(beetle), \[nice(beetle)\])

No.

### cases:member(beautiful(beetle), "\[\]")

No.

### cases:atom(never pretty(beetle), ?G1)

| ?G1 |
| --- |
| pretty(beetle) |

### cases:atoms(\[beautiful(beetle), never pretty(beetle)\], \[green(beetle)\], ?H1)

| ?H1 |
| --- |
| \[beautiful(beetle), pretty(beetle), green(beetle)\] |

### cases:atoms(\[never pretty(beetle)\], \[green(beetle)\], ?I1)

| ?I1 |
| --- |
| \[pretty(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[green(beetle)\], ?J1)

| ?J1 |
| --- |
| \[green(beetle)\] |

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle)\], ?K1, ?L1, ?M1)

| ?K1 | ?L1 | ?M1 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle)\] | ?N1 | ?N1 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice(beetle)\])

Yes.

### cases:member(green(beetle), \[nice(beetle)\])

No.

### cases:collect("\[\]", \[nice(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle)\], ?O1, ?P1, ?Q1)

| ?O1 | ?P1 | ?Q1 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle)\] | ?R1 | ?R1 |

### cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle)\], \[pretty(beetle), nice(beetle)\], ?S1)

| ?S1 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(beautiful(beetle), \[pretty(beetle), nice(beetle)\])

No.

### cases:clause(beautiful(beetle), ?T1)

| ?T1 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |
| \[beautiful(beetle), never pretty(beetle)\] |
| \[never beautiful(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle)\], \[pretty(beetle), green(beetle)\], ?U1, ?V1, ?W1)

| ?U1 | ?V1 | ?W1 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], ...X1]` | ?X1 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[pretty(beetle), nice(beetle)\])

No.

### cases:member(?Y1, \[beautiful(beetle), never blue(beetle)\])

| ?Y1 |
| --- |
| beautiful(beetle) |
| never blue(beetle) |

### cases:member(?Z1, \[never blue(beetle)\])

| ?Z1 |
| --- |
| never blue(beetle) |

### cases:atom(never blue(beetle), ?A2)

| ?A2 |
| --- |
| blue(beetle) |

### cases:member(blue(beetle), \[pretty(beetle), nice(beetle)\])

No.

### cases:member(blue(beetle), \[nice(beetle)\])

No.

### cases:member(blue(beetle), "\[\]")

No.

### cases:atoms(\[beautiful(beetle), never blue(beetle)\], \[pretty(beetle), green(beetle)\], ?B2)

| ?B2 |
| --- |
| \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[pretty(beetle), green(beetle)\], ?C2)

| ?C2 |
| --- |
| \[blue(beetle), pretty(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[pretty(beetle), green(beetle)\], ?D2)

| ?D2 |
| --- |
| \[pretty(beetle), green(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle)\], \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], ?E2, ?F2, ?G2)

| ?E2 | ?F2 | ?G2 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...H2]` | ?H2 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], \[pretty(beetle), nice(beetle)\])

Yes.

### cases:member(pretty(beetle), \[pretty(beetle), nice(beetle)\])

Yes.

### cases:collect(\[\[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle)\], \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], ?I2, ?J2, ?K2)

| ?I2 | ?J2 | ?K2 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...L2]` | ?L2 |

### cases:known(\[never beautiful(beetle)\], \[pretty(beetle), nice(beetle)\])

No.

### cases:member(?M2, \[never beautiful(beetle)\])

| ?M2 |
| --- |
| never beautiful(beetle) |

### cases:atom(never beautiful(beetle), ?N2)

| ?N2 |
| --- |
| beautiful(beetle) |

### cases:atoms(\[never beautiful(beetle)\], \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], ?O2)

| ?O2 |
| --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], ?P2)

| ?P2 |
| --- |
| \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] |

### cases:collect("\[\]", \[pretty(beetle), nice(beetle)\], \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], ?Q2, ?R2, ?S2)

| ?Q2 | ?R2 | ?S2 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\] | ?T2 | ?T2 |

### cases:reach(\[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], ?U2)

| ?U2 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(beautiful(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:reach(\[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], ?V2)

| ?V2 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:reach(\[blue(beetle), pretty(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], ?W2)

| ?W2 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(blue(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle)\])

No.

### cases:clause(blue(beetle), ?X2)

| ?X2 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[pretty(beetle), green(beetle)\], ?Y2, ?Z2, ?A3)

| ?Y2 | ?Z2 | ?A3 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), pretty(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...B3]` | ?B3 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), blue(beetle)\]\], \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[pretty(beetle), green(beetle)\], ?C3, ?D3, ?E3)

| ?C3 | ?D3 | ?E3 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), pretty(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...F3]` | ?F3 |

### cases:known(\[green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle)\])

No.

### cases:member(?G3, \[green(beetle), blue(beetle)\])

| ?G3 |
| --- |
| green(beetle) |
| blue(beetle) |

### cases:member(?H3, \[blue(beetle)\])

| ?H3 |
| --- |
| blue(beetle) |

### cases:atom(green(beetle), ?I3)

| ?I3 |
| --- |
| green(beetle) |

### cases:member(green(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle)\])

No.

### cases:member(green(beetle), \[pretty(beetle), nice(beetle)\])

No.

### cases:atom(blue(beetle), ?I3)

| ?I3 |
| --- |
| blue(beetle) |

### cases:atoms(\[green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle)\], ?J3)

| ?J3 |
| --- |
| \[green(beetle), blue(beetle), pretty(beetle), green(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[pretty(beetle), green(beetle)\], ?K3)

| ?K3 |
| --- |
| \[blue(beetle), pretty(beetle), green(beetle)\] |

### cases:collect("\[\]", \[beautiful(beetle), pretty(beetle), nice(beetle)\], \[green(beetle), blue(beetle), pretty(beetle), green(beetle)\], ?L3, ?M3, ?N3)

| ?L3 | ?M3 | ?N3 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), pretty(beetle), green(beetle)\] | ?O3 | ?O3 |

### cases:reach(\[green(beetle), blue(beetle), pretty(beetle), green(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], ?P3)

| ?P3 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])

No.

### cases:clause(green(beetle), ?Q3)

| ?Q3 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], \[blue(beetle), pretty(beetle), green(beetle)\], ?R3, ?S3, ?T3)

| ?R3 | ?S3 | ?T3 |
| --- | --- | --- |
| \[blue(beetle), pretty(beetle), green(beetle)\] | ?U3 | ?U3 |

### cases:known(\[green(beetle), blue(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], \[blue(beetle), pretty(beetle), green(beetle)\], ?V3, ?W3, ?X3)

| ?V3 | ?W3 | ?X3 |
| --- | --- | --- |
| \[blue(beetle), pretty(beetle), green(beetle)\] | ?Y3 | ?Y3 |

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

### cases:collect("\[\]", \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], \[blue(beetle), pretty(beetle), green(beetle)\], ?Z3, ?A4, ?B4)

| ?Z3 | ?A4 | ?B4 |
| --- | --- | --- |
| \[blue(beetle), pretty(beetle), green(beetle)\] | ?C4 | ?C4 |

### cases:reach(\[blue(beetle), pretty(beetle), green(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], ?D4)

| ?D4 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:reach(\[pretty(beetle), green(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], ?E4)

| ?E4 |
| --- |
| "\[\]" |

### cases:member(pretty(beetle), \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:reach(\[green(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], ?F4)

| ?F4 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\])

Yes.

### cases:reach("\[\]", \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle)\], ?G4)

| ?G4 |
| --- |
| "\[\]" |

### cases:solve(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], none)

Yes.

### cases:next(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], ?H4)

| ?H4 |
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

### cases:member("\[\]", "\[\]")

No.

### cases:member(\[?I4\], \[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?I4 |
| --- |
| never nice(beetle) |
| never beautiful(beetle) |

### cases:member(\[?J4\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?J4 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?K4\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?K4 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?L4\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?L4 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?M4\], \[\[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?M4 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?N4\], \[\[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?O4\], "\[\]")

No answers.

### cases:step(cases:unit(never nice(beetle)), \[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], none)

Yes.

### cases:opposite(never nice(beetle), ?P4)

| ?P4 |
| --- |
| nice(beetle) |

### cases:branch(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never nice(beetle), nice(beetle), none)

Yes.

### cases:assume(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never nice(beetle), nice(beetle), ?Q4)

| ?Q4 |
| --- |
| \[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never nice(beetle), \[never nice(beetle)\])

Yes.

### cases:member(never nice(beetle), "\[\]")

No.

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never nice(beetle), nice(beetle), ?R4)

| ?R4 |
| --- |
| \[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never nice(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

No.

### cases:member(never nice(beetle), \[pretty(beetle), never green(beetle)\])

No.

### cases:member(never nice(beetle), \[never green(beetle)\])

No.

### cases:without(\[nice(beetle), pretty(beetle), never green(beetle)\], nice(beetle), ?S4)

| ?S4 |
| --- |
| \[pretty(beetle), never green(beetle)\] |

### cases:without(\[pretty(beetle), never green(beetle)\], nice(beetle), ?T4)

| ?T4 |
| --- |
| \[pretty(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], nice(beetle), ?U4)

| ?U4 |
| --- |
| \[never green(beetle)\] |

### cases:without("\[\]", nice(beetle), ?V4)

| ?V4 |
| --- |
| "\[\]" |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never nice(beetle), nice(beetle), ?W4)

| ?W4 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never nice(beetle), \[beautiful(beetle), never pretty(beetle)\])

No.

### cases:member(never nice(beetle), \[never pretty(beetle)\])

No.

### cases:without(\[beautiful(beetle), never pretty(beetle)\], nice(beetle), ?X4)

| ?X4 |
| --- |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:without(\[never pretty(beetle)\], nice(beetle), ?Y4)

| ?Y4 |
| --- |
| \[never pretty(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never nice(beetle), nice(beetle), ?Z4)

| ?Z4 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never nice(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:member(never nice(beetle), \[never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], nice(beetle), ?A5)

| ?A5 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], nice(beetle), ?B5)

| ?B5 |
| --- |
| \[never blue(beetle)\] |

### cases:assume(\[\[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never nice(beetle), nice(beetle), ?C5)

| ?C5 |
| --- |
| \[\[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never nice(beetle), \[never beautiful(beetle)\])

No.

### cases:without(\[never beautiful(beetle)\], nice(beetle), ?D5)

| ?D5 |
| --- |
| \[never beautiful(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never nice(beetle), nice(beetle), ?E5)

| ?E5 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(never nice(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never nice(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], nice(beetle), ?F5)

| ?F5 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], nice(beetle), ?G5)

| ?G5 |
| --- |
| \[blue(beetle)\] |

### cases:assume("\[\]", never nice(beetle), nice(beetle), ?H5)

| ?H5 |
| --- |
| "\[\]" |

### cases:solve(\[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], ?I5)

| ?I5 |
| --- |
| none |

### cases:next(\[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], ?J5)

| ?J5 |
| --- |
| cases:unit(never beautiful(beetle)) |
| cases:split(pretty(beetle)) |

### cases:member("\[\]", \[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?K5\], \[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?K5 |
| --- |
| never beautiful(beetle) |

### cases:step(cases:unit(never beautiful(beetle)), \[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], ?L5)

| ?L5 |
| --- |
| none |

### cases:opposite(never beautiful(beetle), ?M5)

| ?M5 |
| --- |
| beautiful(beetle) |

### cases:branch(\[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?N5)

| ?N5 |
| --- |
| none |

### cases:assume(\[\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?O5)

| ?O5 |
| --- |
| \[\[pretty(beetle), never green(beetle)\], \[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[pretty(beetle), never green(beetle)\])

No.

### cases:member(never beautiful(beetle), \[never green(beetle)\])

No.

### cases:member(never beautiful(beetle), "\[\]")

No.

### cases:without(\[pretty(beetle), never green(beetle)\], beautiful(beetle), ?P5)

| ?P5 |
| --- |
| \[pretty(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], beautiful(beetle), ?Q5)

| ?Q5 |
| --- |
| \[never green(beetle)\] |

### cases:without("\[\]", beautiful(beetle), ?R5)

| ?R5 |
| --- |
| "\[\]" |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?S5)

| ?S5 |
| --- |
| \[\[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[beautiful(beetle), never pretty(beetle)\])

No.

### cases:member(never beautiful(beetle), \[never pretty(beetle)\])

No.

### cases:without(\[beautiful(beetle), never pretty(beetle)\], beautiful(beetle), ?T5)

| ?T5 |
| --- |
| \[never pretty(beetle)\] |

### cases:without(\[never pretty(beetle)\], beautiful(beetle), ?U5)

| ?U5 |
| --- |
| \[never pretty(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?V5)

| ?V5 |
| --- |
| \[\[never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:member(never beautiful(beetle), \[never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], beautiful(beetle), ?W5)

| ?W5 |
| --- |
| \[never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], beautiful(beetle), ?X5)

| ?X5 |
| --- |
| \[never blue(beetle)\] |

### cases:assume(\[\[never beautiful(beetle)\], \[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?Y5)

| ?Y5 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[never beautiful(beetle)\])

Yes.

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?Z5)

| ?Z5 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never beautiful(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], beautiful(beetle), ?A6)

| ?A6 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], beautiful(beetle), ?B6)

| ?B6 |
| --- |
| \[blue(beetle)\] |

### cases:assume("\[\]", never beautiful(beetle), beautiful(beetle), ?C6)

| ?C6 |
| --- |
| "\[\]" |

### cases:solve(\[\[pretty(beetle), never green(beetle)\], \[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?D6)

| ?D6 |
| --- |
| none |

### cases:next(\[\[pretty(beetle), never green(beetle)\], \[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?E6)

| ?E6 |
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

### cases:member(\[?F6\], \[\[pretty(beetle), never green(beetle)\], \[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?F6 |
| --- |
| never pretty(beetle) |
| never blue(beetle) |

### cases:member(\[?G6\], \[\[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?G6 |
| --- |
| never pretty(beetle) |
| never blue(beetle) |

### cases:member(\[?H6\], \[\[never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?H6 |
| --- |
| never blue(beetle) |

### cases:step(cases:unit(never pretty(beetle)), \[\[pretty(beetle), never green(beetle)\], \[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?I6)

| ?I6 |
| --- |
| none |

### cases:opposite(never pretty(beetle), ?J6)

| ?J6 |
| --- |
| pretty(beetle) |

### cases:branch(\[\[pretty(beetle), never green(beetle)\], \[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never pretty(beetle), pretty(beetle), ?K6)

| ?K6 |
| --- |
| none |

### cases:assume(\[\[pretty(beetle), never green(beetle)\], \[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never pretty(beetle), pretty(beetle), ?L6)

| ?L6 |
| --- |
| \[\[never green(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never pretty(beetle), \[pretty(beetle), never green(beetle)\])

No.

### cases:member(never pretty(beetle), \[never green(beetle)\])

No.

### cases:member(never pretty(beetle), "\[\]")

No.

### cases:without(\[pretty(beetle), never green(beetle)\], pretty(beetle), ?M6)

| ?M6 |
| --- |
| \[never green(beetle)\] |

### cases:without(\[never green(beetle)\], pretty(beetle), ?N6)

| ?N6 |
| --- |
| \[never green(beetle)\] |

### cases:without("\[\]", pretty(beetle), ?O6)

| ?O6 |
| --- |
| "\[\]" |

### cases:assume(\[\[never pretty(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never pretty(beetle), pretty(beetle), ?P6)

| ?P6 |
| --- |
| \[\[never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never pretty(beetle), \[never pretty(beetle)\])

Yes.

### cases:assume(\[\[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never pretty(beetle), pretty(beetle), ?Q6)

| ?Q6 |
| --- |
| \[\[never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never pretty(beetle), \[never blue(beetle)\])

No.

### cases:without(\[never blue(beetle)\], pretty(beetle), ?R6)

| ?R6 |
| --- |
| \[never blue(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never pretty(beetle), pretty(beetle), ?S6)

| ?S6 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(never pretty(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never pretty(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], pretty(beetle), ?T6)

| ?T6 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], pretty(beetle), ?U6)

| ?U6 |
| --- |
| \[blue(beetle)\] |

### cases:assume("\[\]", never pretty(beetle), pretty(beetle), ?V6)

| ?V6 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?W6)

| ?W6 |
| --- |
| none |

### cases:next(\[\[never green(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?X6)

| ?X6 |
| --- |
| cases:unit(never green(beetle)) |
| cases:unit(never blue(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?Y6\], \[\[never green(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?Y6 |
| --- |
| never green(beetle) |
| never blue(beetle) |

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], ?Z6)

| ?Z6 |
| --- |
| none |

### cases:opposite(never green(beetle), ?A7)

| ?A7 |
| --- |
| green(beetle) |

### cases:branch(\[\[never green(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?B7)

| ?B7 |
| --- |
| none |

### cases:assume(\[\[never green(beetle)\], \[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?C7)

| ?C7 |
| --- |
| \[\[never blue(beetle)\], \[blue(beetle)\]\] |

### cases:member(never green(beetle), \[never green(beetle)\])

Yes.

### cases:member(never green(beetle), "\[\]")

No.

### cases:assume(\[\[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?D7)

| ?D7 |
| --- |
| \[\[never blue(beetle)\], \[blue(beetle)\]\] |

### cases:member(never green(beetle), \[never blue(beetle)\])

No.

### cases:without(\[never blue(beetle)\], green(beetle), ?E7)

| ?E7 |
| --- |
| \[never blue(beetle)\] |

### cases:without("\[\]", green(beetle), ?F7)

| ?F7 |
| --- |
| "\[\]" |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never green(beetle), green(beetle), ?G7)

| ?G7 |
| --- |
| \[\[blue(beetle)\]\] |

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

### cases:assume("\[\]", never green(beetle), green(beetle), ?J7)

| ?J7 |
| --- |
| "\[\]" |

### cases:solve(\[\[never blue(beetle)\], \[blue(beetle)\]\], ?K7)

| ?K7 |
| --- |
| none |

### cases:next(\[\[never blue(beetle)\], \[blue(beetle)\]\], ?L7)

| ?L7 |
| --- |
| cases:unit(never blue(beetle)) |
| cases:unit(blue(beetle)) |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle)\], \[blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[blue(beetle)\]\])

No.

### cases:member(\[?M7\], \[\[never blue(beetle)\], \[blue(beetle)\]\])

| ?M7 |
| --- |
| never blue(beetle) |
| blue(beetle) |

### cases:member(\[?N7\], \[\[blue(beetle)\]\])

| ?N7 |
| --- |
| blue(beetle) |

### cases:step(cases:unit(never blue(beetle)), \[\[never blue(beetle)\], \[blue(beetle)\]\], ?O7)

| ?O7 |
| --- |
| none |

### cases:opposite(never blue(beetle), ?P7)

| ?P7 |
| --- |
| blue(beetle) |

### cases:branch(\[\[never blue(beetle)\], \[blue(beetle)\]\], never blue(beetle), blue(beetle), ?Q7)

| ?Q7 |
| --- |
| none |

### cases:assume(\[\[never blue(beetle)\], \[blue(beetle)\]\], never blue(beetle), blue(beetle), ?R7)

| ?R7 |
| --- |
| \["\[\]"\] |

### cases:member(never blue(beetle), \[never blue(beetle)\])

Yes.

### cases:member(never blue(beetle), "\[\]")

No.

### cases:assume(\[\[blue(beetle)\]\], never blue(beetle), blue(beetle), ?S7)

| ?S7 |
| --- |
| \["\[\]"\] |

### cases:member(never blue(beetle), \[blue(beetle)\])

No.

### cases:without(\[blue(beetle)\], blue(beetle), ?T7)

| ?T7 |
| --- |
| "\[\]" |

### cases:without("\[\]", blue(beetle), ?U7)

| ?U7 |
| --- |
| "\[\]" |

### cases:assume("\[\]", never blue(beetle), blue(beetle), ?V7)

| ?V7 |
| --- |
| "\[\]" |

### cases:solve(\["\[\]"\], ?W7)

| ?W7 |
| --- |
| none |

### cases:next(\["\[\]"\], ?X7)

| ?X7 |
| --- |
| empty |

### cases:member("\[\]", \["\[\]"\])

Yes.

### cases:member(\[?Y7\], \["\[\]"\])

No answers.

### cases:step(empty, \["\[\]"\], ?Z7)

| ?Z7 |
| --- |
| none |

### cases:possible(green(?A8))

| ?A8 |
| --- |
| beetle |

### cases:possible(blue(?B8))

| ?B8 |
| --- |
| beetle |

### cases:possible(pretty(?C8))

| ?C8 |
| --- |
| beetle |

### beautiful(?D8)

No answers.

### never beautiful(?E8)

| ?E8 |
| --- |
| beetle |

### never blue(?F8)

No answers.

### never green(?G8)

No answers.

### never nice(?H8)

No answers.

### never pretty(?I8)

No answers.

### question 2(?J8)

| ?J8 |
| --- |
| beetle |

### certain green(?K8)

| ?K8 |
| --- |
| beetle |

### cases:connected(green(beetle), ?L8)

| ?L8 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:reach(\[green(beetle)\], "\[\]", ?M8)

| ?M8 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], "\[\]", "\[\]", ?N8, ?O8, ?P8)

| ?N8 | ?O8 | ?P8 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], ...Q8]` | ?Q8 |

### cases:known(\[green(beetle), blue(beetle)\], "\[\]")

No.

### cases:atoms(\[green(beetle), blue(beetle)\], "\[\]", ?R8)

| ?R8 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:atoms(\[blue(beetle)\], "\[\]", ?S8)

| ?S8 |
| --- |
| \[blue(beetle)\] |

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], "\[\]", \[green(beetle), blue(beetle)\], ?T8, ?U8, ?V8)

| ?T8 | ?U8 | ?V8 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], ...W8]` | ?W8 |

### cases:atoms(\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], ?X8)

| ?X8 |
| --- |
| \[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], ?Y8)

| ?Y8 |
| --- |
| \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[green(beetle), blue(beetle)\], ?Z8)

| ?Z8 |
| --- |
| \[green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle)\], ?A9)

| ?A9 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?B9, ?C9, ?D9)

| ?B9 | ?C9 | ?D9 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?E9 | ?E9 |

### cases:reach(\[nice(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[green(beetle)\], ?F9)

| ?F9 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(nice(beetle), \[green(beetle)\])

No.

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?G9, ?H9, ?I9)

| ?G9 | ?H9 | ?I9 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?J9 | ?J9 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle)\])

Yes.

### cases:member(pretty(beetle), \[green(beetle)\])

No.

### cases:member(green(beetle), \[green(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?K9, ?L9, ?M9)

| ?K9 | ?L9 | ?M9 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?N9 | ?N9 |

### cases:reach(\[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[nice(beetle), green(beetle)\], ?O9)

| ?O9 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(pretty(beetle), \[nice(beetle), green(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), green(beetle)\], \[green(beetle), green(beetle), blue(beetle)\], ?P9, ?Q9, ?R9)

| ?P9 | ?Q9 | ?R9 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], ...S9]` | ?S9 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), green(beetle)\])

No.

### cases:member(beautiful(beetle), \[nice(beetle), green(beetle)\])

No.

### cases:member(beautiful(beetle), \[green(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), green(beetle), blue(beetle)\], ?T9)

| ?T9 |
| --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never pretty(beetle)\], \[green(beetle), green(beetle), blue(beetle)\], ?U9)

| ?U9 |
| --- |
| \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), green(beetle), blue(beetle)\], ?V9)

| ?V9 |
| --- |
| \[green(beetle), green(beetle), blue(beetle)\] |

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?W9, ?X9, ?Y9)

| ?W9 | ?X9 | ?Y9 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?Z9 | ?Z9 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice(beetle), green(beetle)\])

Yes.
Yes.

### cases:member(nice(beetle), \[nice(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[nice(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[nice(beetle), green(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?A10, ?B10, ?C10)

| ?A10 | ?B10 | ?C10 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?D10 | ?D10 |

### cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), nice(beetle), green(beetle)\], ?E10)

| ?E10 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(beautiful(beetle), \[pretty(beetle), nice(beetle), green(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle), green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?F10, ?G10, ?H10)

| ?F10 | ?G10 | ?H10 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], ...I10]` | ?I10 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[pretty(beetle), nice(beetle), green(beetle)\])

No.

### cases:member(blue(beetle), \[pretty(beetle), nice(beetle), green(beetle)\])

No.

### cases:member(blue(beetle), \[nice(beetle), green(beetle)\])

No.

### cases:member(blue(beetle), \[green(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never blue(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?J10)

| ?J10 |
| --- |
| \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?K10)

| ?K10 |
| --- |
| \[blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?L10)

| ?L10 |
| --- |
| \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle), green(beetle)\], \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?M10, ?N10, ?O10)

| ?M10 | ?N10 | ?O10 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...P10]` | ?P10 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], \[pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:member(pretty(beetle), \[pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle), green(beetle)\], \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?Q10, ?R10, ?S10)

| ?Q10 | ?R10 | ?S10 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...T10]` | ?T10 |

### cases:known(\[never beautiful(beetle)\], \[pretty(beetle), nice(beetle), green(beetle)\])

No.

### cases:atoms(\[never beautiful(beetle)\], \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?U10)

| ?U10 |
| --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?V10)

| ?V10 |
| --- |
| \[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[pretty(beetle), nice(beetle), green(beetle)\], \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?W10, ?X10, ?Y10)

| ?W10 | ?X10 | ?Y10 |
| --- | --- | --- |
| \[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?Z10 | ?Z10 |

### cases:reach(\[beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], ?A11)

| ?A11 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:reach(\[beautiful(beetle), blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], ?B11)

| ?B11 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle), pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], ?C11)

| ?C11 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?D11, ?E11, ?F11)

| ?D11 | ?E11 | ?F11 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?G11 | ?G11 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), blue(beetle)\]\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?H11, ?I11, ?J11)

| ?H11 | ?I11 | ?J11 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?K11 | ?K11 |

### cases:known(\[green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], ?L11, ?M11, ?N11)

| ?L11 | ?M11 | ?N11 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), green(beetle), blue(beetle)\] | ?O11 | ?O11 |

### cases:reach(\[pretty(beetle), green(beetle), green(beetle), blue(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], ?P11)

| ?P11 |
| --- |
| "\[\]" |

### cases:member(pretty(beetle), \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:member(pretty(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:reach(\[green(beetle), green(beetle), blue(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], ?Q11)

| ?Q11 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:reach(\[green(beetle), blue(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], ?R11)

| ?R11 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], ?S11)

| ?S11 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\])

Yes.

### cases:reach("\[\]", \[blue(beetle), beautiful(beetle), pretty(beetle), nice(beetle), green(beetle)\], ?T11)

| ?T11 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

Yes.

### cases:next(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?U11)

| ?U11 |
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

### cases:member(\[?V11\], \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?V11 |
| --- |
| never green(beetle) |
| never beautiful(beetle) |

### cases:member(\[?W11\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?W11 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?X11\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?X11 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?Y11\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?Y11 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?Z11\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?Z11 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?A12\], \[\[never beautiful(beetle)\]\])

| ?A12 |
| --- |
| never beautiful(beetle) |

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

Yes.

### cases:branch(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never green(beetle), green(beetle), none)

Yes.

### cases:assume(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never green(beetle), green(beetle), ?B12)

| ?B12 |
| --- |
| \[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never green(beetle), green(beetle), ?C12)

| ?C12 |
| --- |
| \[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never green(beetle), green(beetle), ?D12)

| ?D12 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never green(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Yes.

### cases:member(never green(beetle), \[pretty(beetle), never green(beetle)\])

Yes.

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never green(beetle), green(beetle), ?E12)

| ?E12 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never green(beetle), \[beautiful(beetle), never pretty(beetle)\])

No.

### cases:member(never green(beetle), \[never pretty(beetle)\])

No.

### cases:without(\[beautiful(beetle), never pretty(beetle)\], green(beetle), ?F12)

| ?F12 |
| --- |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:without(\[never pretty(beetle)\], green(beetle), ?G12)

| ?G12 |
| --- |
| \[never pretty(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never green(beetle), green(beetle), ?H12)

| ?H12 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never green(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], green(beetle), ?I12)

| ?I12 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:assume(\[\[never beautiful(beetle)\]\], never green(beetle), green(beetle), ?J12)

| ?J12 |
| --- |
| \[\[never beautiful(beetle)\]\] |

### cases:member(never green(beetle), \[never beautiful(beetle)\])

No.

### cases:without(\[never beautiful(beetle)\], green(beetle), ?K12)

| ?K12 |
| --- |
| \[never beautiful(beetle)\] |

### cases:solve(\[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?L12)

| ?L12 |
| --- |
| none |

### cases:next(\[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?M12)

| ?M12 |
| --- |
| cases:unit(blue(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(blue(beetle)) |

### cases:member("\[\]", \[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?N12\], \[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?N12 |
| --- |
| blue(beetle) |
| never beautiful(beetle) |

### cases:step(cases:unit(blue(beetle)), \[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?O12)

| ?O12 |
| --- |
| none |

### cases:opposite(blue(beetle), ?P12)

| ?P12 |
| --- |
| never blue(beetle) |

### cases:branch(\[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], blue(beetle), never blue(beetle), ?Q12)

| ?Q12 |
| --- |
| none |

### cases:assume(\[\[blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], blue(beetle), never blue(beetle), ?R12)

| ?R12 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(blue(beetle), \[blue(beetle)\])

Yes.

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], blue(beetle), never blue(beetle), ?S12)

| ?S12 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(blue(beetle), \[beautiful(beetle), never pretty(beetle)\])

No.

### cases:member(blue(beetle), \[never pretty(beetle)\])

No.

### cases:without(\[beautiful(beetle), never pretty(beetle)\], never blue(beetle), ?T12)

| ?T12 |
| --- |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:without(\[never pretty(beetle)\], never blue(beetle), ?U12)

| ?U12 |
| --- |
| \[never pretty(beetle)\] |

### cases:without("\[\]", never blue(beetle), ?V12)

| ?V12 |
| --- |
| "\[\]" |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], blue(beetle), never blue(beetle), ?W12)

| ?W12 |
| --- |
| \[\[beautiful(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(blue(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:member(blue(beetle), \[never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], never blue(beetle), ?X12)

| ?X12 |
| --- |
| \[beautiful(beetle)\] |

### cases:without(\[never blue(beetle)\], never blue(beetle), ?Y12)

| ?Y12 |
| --- |
| "\[\]" |

### cases:assume(\[\[never beautiful(beetle)\]\], blue(beetle), never blue(beetle), ?Z12)

| ?Z12 |
| --- |
| \[\[never beautiful(beetle)\]\] |

### cases:member(blue(beetle), \[never beautiful(beetle)\])

No.

### cases:without(\[never beautiful(beetle)\], never blue(beetle), ?A13)

| ?A13 |
| --- |
| \[never beautiful(beetle)\] |

### cases:assume("\[\]", blue(beetle), never blue(beetle), ?B13)

| ?B13 |
| --- |
| "\[\]" |

### cases:solve(\[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\], ?C13)

| ?C13 |
| --- |
| none |

### cases:next(\[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\], ?D13)

| ?D13 |
| --- |
| cases:unit(beautiful(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(beautiful(beetle)) |

### cases:member("\[\]", \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?E13\], \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\])

| ?E13 |
| --- |
| beautiful(beetle) |
| never beautiful(beetle) |

### cases:member(\[?F13\], \[\[beautiful(beetle)\], \[never beautiful(beetle)\]\])

| ?F13 |
| --- |
| beautiful(beetle) |
| never beautiful(beetle) |

### cases:step(cases:unit(beautiful(beetle)), \[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\], ?G13)

| ?G13 |
| --- |
| none |

### cases:opposite(beautiful(beetle), ?H13)

| ?H13 |
| --- |
| never beautiful(beetle) |

### cases:branch(\[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?I13)

| ?I13 |
| --- |
| none |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[beautiful(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?J13)

| ?J13 |
| --- |
| \["\[\]"\] |

### cases:member(beautiful(beetle), \[beautiful(beetle), never pretty(beetle)\])

Yes.

### cases:member(beautiful(beetle), \[never pretty(beetle)\])

No.

### cases:assume(\[\[beautiful(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?K13)

| ?K13 |
| --- |
| \["\[\]"\] |

### cases:member(beautiful(beetle), \[beautiful(beetle)\])

Yes.

### cases:assume(\[\[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?L13)

| ?L13 |
| --- |
| \["\[\]"\] |

### cases:member(beautiful(beetle), \[never beautiful(beetle)\])

No.

### cases:without(\[never beautiful(beetle)\], never beautiful(beetle), ?M13)

| ?M13 |
| --- |
| "\[\]" |

### cases:without("\[\]", never beautiful(beetle), ?N13)

| ?N13 |
| --- |
| "\[\]" |

### cases:assume("\[\]", beautiful(beetle), never beautiful(beetle), ?O13)

| ?O13 |
| --- |
| "\[\]" |

### question 3(?P13)

| ?P13 |
| --- |
| beetle |

### certain never pretty(?Q13)

| ?Q13 |
| --- |
| beetle |

### cases:possible(never pretty(?R13))

No answers.

### cases:connected(pretty(beetle), ?S13)

| ?S13 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:reach(\[pretty(beetle)\], "\[\]", ?T13)

| ?T13 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], "\[\]", "\[\]", ?U13, ?V13, ?W13)

| ?U13 | ?V13 | ?W13 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], ...X13]` | ?X13 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], "\[\]")

No.

### cases:atoms(\[beautiful(beetle), never pretty(beetle)\], "\[\]", ?Y13)

| ?Y13 |
| --- |
| \[beautiful(beetle), pretty(beetle)\] |

### cases:atoms(\[never pretty(beetle)\], "\[\]", ?Z13)

| ?Z13 |
| --- |
| \[pretty(beetle)\] |

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], "\[\]", \[beautiful(beetle), pretty(beetle)\], ?A14, ?B14, ?C14)

| ?A14 | ?B14 | ?C14 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] | `[[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], ...D14]` | ?D14 |

### cases:atoms(\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?E14)

| ?E14 |
| --- |
| \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:atoms(\[pretty(beetle), never green(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?F14)

| ?F14 |
| --- |
| \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?G14)

| ?G14 |
| --- |
| \[green(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:atoms("\[\]", \[beautiful(beetle), pretty(beetle)\], ?H14)

| ?H14 |
| --- |
| \[beautiful(beetle), pretty(beetle)\] |

### cases:collect("\[\]", "\[\]", \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], ?I14, ?J14, ?K14)

| ?I14 | ?J14 | ?K14 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] | ?L14 | ?L14 |

### cases:reach(\[nice(beetle), pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[pretty(beetle)\], ?M14)

| ?M14 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(nice(beetle), \[pretty(beetle)\])

No.

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[pretty(beetle)\], \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], ?N14, ?O14, ?P14)

| ?N14 | ?O14 | ?P14 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] | ?Q14 | ?Q14 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[pretty(beetle)\])

Yes.

### cases:member(pretty(beetle), \[pretty(beetle)\])

Yes.

### cases:member(green(beetle), \[pretty(beetle)\])

No.

### cases:collect("\[\]", \[pretty(beetle)\], \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], ?R14, ?S14, ?T14)

| ?R14 | ?S14 | ?T14 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\] | ?U14 | ?U14 |

### cases:reach(\[pretty(beetle), green(beetle), beautiful(beetle), pretty(beetle)\], \[nice(beetle), pretty(beetle)\], ?V14)

| ?V14 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(pretty(beetle), \[nice(beetle), pretty(beetle)\])

Yes.

### cases:reach(\[green(beetle), beautiful(beetle), pretty(beetle)\], \[nice(beetle), pretty(beetle)\], ?W14)

| ?W14 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(green(beetle), \[nice(beetle), pretty(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), pretty(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?X14, ?Y14, ?Z14)

| ?X14 | ?Y14 | ?Z14 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...A15]` | ?A15 |

### cases:known(\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle)\])

No.

### cases:member(blue(beetle), \[nice(beetle), pretty(beetle)\])

No.

### cases:member(blue(beetle), \[pretty(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?B15)

| ?B15 |
| --- |
| \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?C15)

| ?C15 |
| --- |
| \[blue(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), pretty(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], ?D15, ?E15, ?F15)

| ?D15 | ?E15 | ?F15 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | ?G15 | ?G15 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice(beetle), pretty(beetle)\])

Yes.
Yes.

### cases:member(nice(beetle), \[nice(beetle), pretty(beetle)\])

Yes.

### cases:collect("\[\]", \[nice(beetle), pretty(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], ?H15, ?I15, ?J15)

| ?H15 | ?I15 | ?J15 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | ?K15 | ?K15 |

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[green(beetle), nice(beetle), pretty(beetle)\], ?L15)

| ?L15 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(green(beetle), \[green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:reach(\[blue(beetle), beautiful(beetle), pretty(beetle)\], \[green(beetle), nice(beetle), pretty(beetle)\], ?M15)

| ?M15 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(blue(beetle), \[green(beetle), nice(beetle), pretty(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], \[green(beetle), nice(beetle), pretty(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?N15, ?O15, ?P15)

| ?N15 | ?O15 | ?P15 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], ...Q15]` | ?Q15 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[green(beetle), nice(beetle), pretty(beetle)\])

No.

### cases:member(beautiful(beetle), \[green(beetle), nice(beetle), pretty(beetle)\])

No.

### cases:member(beautiful(beetle), \[nice(beetle), pretty(beetle)\])

No.

### cases:member(beautiful(beetle), \[pretty(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?R15)

| ?R15 |
| --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[beautiful(beetle), pretty(beetle)\], ?S15)

| ?S15 |
| --- |
| \[blue(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\]\], \[green(beetle), nice(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], ?T15, ?U15, ?V15)

| ?T15 | ?U15 | ?V15 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | ?W15 | ?W15 |

### cases:known(\[green(beetle), blue(beetle)\], \[green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), nice(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], ?X15, ?Y15, ?Z15)

| ?X15 | ?Y15 | ?Z15 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | ?A16 | ?A16 |

### cases:reach(\[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], ?B16)

| ?B16 |
| --- |
| \[\[never beautiful(beetle)\]\] |

### cases:member(beautiful(beetle), \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle)\], ?C16, ?D16, ?E16)

| ?C16 | ?D16 | ?E16 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...F16]` | ?F16 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle)\], ?G16, ?H16, ?I16)

| ?G16 | ?H16 | ?I16 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...J16]` | ?J16 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:member(pretty(beetle), \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:member(pretty(beetle), \[green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:collect(\[\[never beautiful(beetle)\]\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle)\], ?K16, ?L16, ?M16)

| ?K16 | ?L16 | ?M16 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...N16]` | ?N16 |

### cases:known(\[never beautiful(beetle)\], \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

No.

### cases:atoms(\[never beautiful(beetle)\], \[blue(beetle), beautiful(beetle), pretty(beetle)\], ?O16)

| ?O16 |
| --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:atoms("\[\]", \[blue(beetle), beautiful(beetle), pretty(beetle)\], ?P16)

| ?P16 |
| --- |
| \[blue(beetle), beautiful(beetle), pretty(beetle)\] |

### cases:collect("\[\]", \[blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], ?Q16, ?R16, ?S16)

| ?Q16 | ?R16 | ?S16 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\] | ?T16 | ?T16 |

### cases:reach(\[beautiful(beetle), blue(beetle), beautiful(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], ?U16)

| ?U16 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:reach(\[blue(beetle), beautiful(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], ?V16)

| ?V16 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:reach(\[beautiful(beetle), pretty(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], ?W16)

| ?W16 |
| --- |
| "\[\]" |

### cases:reach(\[pretty(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], ?X16)

| ?X16 |
| --- |
| "\[\]" |

### cases:member(pretty(beetle), \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\])

Yes.

### cases:reach("\[\]", \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), pretty(beetle)\], ?Y16)

| ?Y16 |
| --- |
| "\[\]" |

### cases:solve(\[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

Yes.

### cases:next(\[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?Z16)

| ?Z16 |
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

### cases:member(\[?A17\], \[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?A17 |
| --- |
| pretty(beetle) |
| never beautiful(beetle) |

### cases:member(\[?B17\], \[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?B17 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?C17\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?C17 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?D17\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?D17 |
| --- |
| never beautiful(beetle) |

### cases:step(cases:unit(pretty(beetle)), \[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

Yes.

### cases:opposite(pretty(beetle), ?E17)

| ?E17 |
| --- |
| never pretty(beetle) |

### cases:branch(\[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], pretty(beetle), never pretty(beetle), none)

Yes.

### cases:assume(\[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], pretty(beetle), never pretty(beetle), ?F17)

| ?F17 |
| --- |
| \[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], pretty(beetle), never pretty(beetle), ?G17)

| ?G17 |
| --- |
| \[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(pretty(beetle), \[beautiful(beetle), never pretty(beetle)\])

No.

### cases:member(pretty(beetle), \[never pretty(beetle)\])

No.

### cases:without(\[beautiful(beetle), never pretty(beetle)\], never pretty(beetle), ?H17)

| ?H17 |
| --- |
| \[beautiful(beetle)\] |

### cases:without(\[never pretty(beetle)\], never pretty(beetle), ?I17)

| ?I17 |
| --- |
| "\[\]" |

### cases:without("\[\]", never pretty(beetle), ?J17)

| ?J17 |
| --- |
| "\[\]" |

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], pretty(beetle), never pretty(beetle), ?K17)

| ?K17 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(pretty(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Yes.

### cases:member(pretty(beetle), \[pretty(beetle), never green(beetle)\])

Yes.

### cases:member(pretty(beetle), \[never green(beetle)\])

No.

### cases:assume(\[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], pretty(beetle), never pretty(beetle), ?L17)

| ?L17 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(pretty(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(pretty(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], never pretty(beetle), ?M17)

| ?M17 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], never pretty(beetle), ?N17)

| ?N17 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], pretty(beetle), never pretty(beetle), ?O17)

| ?O17 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(pretty(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:member(pretty(beetle), \[never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], never pretty(beetle), ?P17)

| ?P17 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], never pretty(beetle), ?Q17)

| ?Q17 |
| --- |
| \[never blue(beetle)\] |

### cases:assume(\[\[never beautiful(beetle)\]\], pretty(beetle), never pretty(beetle), ?R17)

| ?R17 |
| --- |
| \[\[never beautiful(beetle)\]\] |

### cases:member(pretty(beetle), \[never beautiful(beetle)\])

No.

### cases:without(\[never beautiful(beetle)\], never pretty(beetle), ?S17)

| ?S17 |
| --- |
| \[never beautiful(beetle)\] |

### cases:assume("\[\]", pretty(beetle), never pretty(beetle), ?T17)

| ?T17 |
| --- |
| "\[\]" |

### cases:solve(\[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?U17)

| ?U17 |
| --- |
| none |

### cases:next(\[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?V17)

| ?V17 |
| --- |
| cases:unit(beautiful(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(beautiful(beetle)) |

### cases:member("\[\]", \[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?W17\], \[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?W17 |
| --- |
| beautiful(beetle) |
| never beautiful(beetle) |

### cases:step(cases:unit(beautiful(beetle)), \[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?X17)

| ?X17 |
| --- |
| none |

### cases:branch(\[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?Y17)

| ?Y17 |
| --- |
| none |

### cases:assume(\[\[beautiful(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?Z17)

| ?Z17 |
| --- |
| \[\[green(beetle), blue(beetle)\], "\[\]"\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?A18)

| ?A18 |
| --- |
| \[\[green(beetle), blue(beetle)\], "\[\]"\] |

### cases:member(beautiful(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(beautiful(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], never beautiful(beetle), ?B18)

| ?B18 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], never beautiful(beetle), ?C18)

| ?C18 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?D18)

| ?D18 |
| --- |
| \["\[\]"\] |

### cases:member(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

Yes.

### cases:member(beautiful(beetle), \[never blue(beetle)\])

No.

### cases:solve(\[\[green(beetle), blue(beetle)\], "\[\]"\], ?E18)

| ?E18 |
| --- |
| none |

### cases:next(\[\[green(beetle), blue(beetle)\], "\[\]"\], ?F18)

| ?F18 |
| --- |
| empty |
| cases:split(green(beetle)) |

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], "\[\]"\])

Yes.

### cases:member(\[?G18\], \[\[green(beetle), blue(beetle)\], "\[\]"\])

No answers.

### cases:step(empty, \[\[green(beetle), blue(beetle)\], "\[\]"\], ?H18)

| ?H18 |
| --- |
| none |

### certain nice(beetle)

Yes.

### cases:possible(nice(beetle))

Yes.

### certain green(beetle)

Yes.

### cases:possible(green(beetle))

Yes.

### certain never pretty(beetle)

Yes.

### cases:possible(never pretty(beetle))

No.

### cases:possible(pretty(beetle))

Yes.

### certain blue(beetle)

No.

### cases:possible(blue(beetle))

Yes.

### cases:connected(blue(beetle), ?I18)

| ?I18 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:reach(\[blue(beetle)\], "\[\]", ?J18)

| ?J18 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], "\[\]", "\[\]", ?K18, ?L18, ?M18)

| ?K18 | ?L18 | ?M18 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...N18]` | ?N18 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], "\[\]")

No.

### cases:atoms(\[beautiful(beetle), never blue(beetle)\], "\[\]", ?O18)

| ?O18 |
| --- |
| \[beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle)\], "\[\]", ?P18)

| ?P18 |
| --- |
| \[blue(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\]\], "\[\]", \[beautiful(beetle), blue(beetle)\], ?Q18, ?R18, ?S18)

| ?Q18 | ?R18 | ?S18 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...T18]` | ?T18 |

### cases:atoms(\[green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle)\], ?U18)

| ?U18 |
| --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[beautiful(beetle), blue(beetle)\], ?V18)

| ?V18 |
| --- |
| \[blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[beautiful(beetle), blue(beetle)\], ?W18)

| ?W18 |
| --- |
| \[beautiful(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?X18, ?Y18, ?Z18)

| ?X18 | ?Y18 | ?Z18 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?A19 | ?A19 |

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[blue(beetle)\], ?B19)

| ?B19 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(green(beetle), \[blue(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[blue(beetle)\], \[blue(beetle), beautiful(beetle), blue(beetle)\], ?C19, ?D19, ?E19)

| ?C19 | ?D19 | ?E19 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], ...F19]` | ?F19 |

### cases:known(\[green(beetle), blue(beetle)\], \[blue(beetle)\])

Yes.

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[blue(beetle)\], \[blue(beetle), beautiful(beetle), blue(beetle)\], ?G19, ?H19, ?I19)

| ?G19 | ?H19 | ?I19 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], ...J19]` | ?J19 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[blue(beetle)\])

No.

### cases:member(nice(beetle), \[blue(beetle)\])

No.

### cases:atoms(\[nice(beetle), pretty(beetle), never green(beetle)\], \[blue(beetle), beautiful(beetle), blue(beetle)\], ?K19)

| ?K19 |
| --- |
| \[nice(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[pretty(beetle), never green(beetle)\], \[blue(beetle), beautiful(beetle), blue(beetle)\], ?L19)

| ?L19 |
| --- |
| \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[blue(beetle), beautiful(beetle), blue(beetle)\], ?M19)

| ?M19 |
| --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[blue(beetle), beautiful(beetle), blue(beetle)\], ?N19)

| ?N19 |
| --- |
| \[blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[blue(beetle)\], \[nice(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?O19, ?P19, ?Q19)

| ?O19 | ?P19 | ?Q19 |
| --- | --- | --- |
| \[nice(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?R19 | ?R19 |

### cases:reach(\[nice(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\], ?S19)

| ?S19 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(nice(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?T19, ?U19, ?V19)

| ?T19 | ?U19 | ?V19 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?W19 | ?W19 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\])

Yes.

### cases:member(green(beetle), \[green(beetle), blue(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?X19, ?Y19, ?Z19)

| ?X19 | ?Y19 | ?Z19 |
| --- | --- | --- |
| \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?A20 | ?A20 |

### cases:reach(\[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[nice(beetle), green(beetle), blue(beetle)\], ?B20)

| ?B20 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(pretty(beetle), \[nice(beetle), green(beetle), blue(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), green(beetle), blue(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?C20, ?D20, ?E20)

| ?C20 | ?D20 | ?E20 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], ...F20]` | ?F20 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), green(beetle), blue(beetle)\])

No.

### cases:member(beautiful(beetle), \[nice(beetle), green(beetle), blue(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?G20)

| ?G20 |
| --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never pretty(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?H20)

| ?H20 |
| --- |
| \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?I20)

| ?I20 |
| --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect(\[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[nice(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?J20, ?K20, ?L20)

| ?J20 | ?K20 | ?L20 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?M20 | ?M20 |

### cases:known(\[nice(beetle), pretty(beetle), never green(beetle)\], \[nice(beetle), green(beetle), blue(beetle)\])

Yes.
Yes.

### cases:member(nice(beetle), \[nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(green(beetle), \[nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:collect("\[\]", \[nice(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?N20, ?O20, ?P20)

| ?N20 | ?O20 | ?P20 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?Q20 | ?Q20 |

### cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], ?R20)

| ?R20 |
| --- |
| \[\[never beautiful(beetle)\]\] |

### cases:member(beautiful(beetle), \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?S20, ?T20, ?U20)

| ?S20 | ?T20 | ?U20 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...V20]` | ?V20 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(blue(beetle), \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(blue(beetle), \[nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(blue(beetle), \[green(beetle), blue(beetle)\])

Yes.

### cases:collect(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?W20, ?X20, ?Y20)

| ?W20 | ?X20 | ?Y20 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...Z20]` | ?Z20 |

### cases:known(\[beautiful(beetle), never pretty(beetle)\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(pretty(beetle), \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:collect(\[\[never beautiful(beetle)\]\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?A21, ?B21, ?C21)

| ?A21 | ?B21 | ?C21 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[never(struct('$md:beautiful', 'beetle'))], ...D21]` | ?D21 |

### cases:known(\[never beautiful(beetle)\], \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

No.

### cases:atoms(\[never beautiful(beetle)\], \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?E21)

| ?E21 |
| --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?F21)

| ?F21 |
| --- |
| \[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?G21, ?H21, ?I21)

| ?G21 | ?H21 | ?I21 |
| --- | --- | --- |
| \[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?J21 | ?J21 |

### cases:reach(\[beautiful(beetle), pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], ?K21)

| ?K21 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:reach(\[pretty(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], ?L21)

| ?L21 |
| --- |
| "\[\]" |

### cases:member(pretty(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], ?M21)

| ?M21 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:member(green(beetle), \[pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:reach(\[blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], ?N21)

| ?N21 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\])

Yes.

### cases:reach(\[beautiful(beetle), blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], ?O21)

| ?O21 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle)\], \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], ?P21)

| ?P21 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[beautiful(beetle), pretty(beetle), nice(beetle), green(beetle), blue(beetle)\], ?Q21)

| ?Q21 |
| --- |
| "\[\]" |

### cases:solve(\[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], none)

No.

### cases:next(\[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?R21)

| ?R21 |
| --- |
| cases:unit(never blue(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?S21\], \[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

| ?S21 |
| --- |
| never blue(beetle) |
| never beautiful(beetle) |

### cases:member(\[?T21\], \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

| ?T21 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?U21\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

| ?U21 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?V21\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

| ?V21 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?W21\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

| ?W21 |
| --- |
| never beautiful(beetle) |

### cases:step(cases:unit(never blue(beetle)), \[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], none)

No.

### cases:branch(\[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never blue(beetle), blue(beetle), none)

No.

### cases:assume(\[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never blue(beetle), blue(beetle), ?X21)

| ?X21 |
| --- |
| \[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never blue(beetle), blue(beetle), ?Y21)

| ?Y21 |
| --- |
| \[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

Yes.

### cases:assume(\[\[green(beetle), blue(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never blue(beetle), blue(beetle), ?Z21)

| ?Z21 |
| --- |
| \[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never blue(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], blue(beetle), ?A22)

| ?A22 |
| --- |
| \[green(beetle)\] |

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never blue(beetle), blue(beetle), ?B22)

| ?B22 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never blue(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

No.

### cases:member(never blue(beetle), \[pretty(beetle), never green(beetle)\])

No.

### cases:member(never blue(beetle), \[never green(beetle)\])

No.

### cases:without(\[nice(beetle), pretty(beetle), never green(beetle)\], blue(beetle), ?C22)

| ?C22 |
| --- |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |

### cases:without(\[pretty(beetle), never green(beetle)\], blue(beetle), ?D22)

| ?D22 |
| --- |
| \[pretty(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], blue(beetle), ?E22)

| ?E22 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never blue(beetle), blue(beetle), ?F22)

| ?F22 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never blue(beetle), \[beautiful(beetle), never pretty(beetle)\])

No.

### cases:member(never blue(beetle), \[never pretty(beetle)\])

No.

### cases:without(\[beautiful(beetle), never pretty(beetle)\], blue(beetle), ?G22)

| ?G22 |
| --- |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:without(\[never pretty(beetle)\], blue(beetle), ?H22)

| ?H22 |
| --- |
| \[never pretty(beetle)\] |

### cases:assume(\[\[never beautiful(beetle)\]\], never blue(beetle), blue(beetle), ?I22)

| ?I22 |
| --- |
| \[\[never beautiful(beetle)\]\] |

### cases:member(never blue(beetle), \[never beautiful(beetle)\])

No.

### cases:without(\[never beautiful(beetle)\], blue(beetle), ?J22)

| ?J22 |
| --- |
| \[never beautiful(beetle)\] |

### cases:solve(\[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?K22)

| ?K22 |
| --- |
| cases:open(\[green(beetle), never beautiful(beetle), never pretty(beetle), nice(beetle)\]) |

### cases:next(\[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?L22)

| ?L22 |
| --- |
| cases:unit(green(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(green(beetle)) |

### cases:member("\[\]", \[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?M22\], \[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

| ?M22 |
| --- |
| green(beetle) |
| never beautiful(beetle) |

### cases:step(cases:unit(green(beetle)), \[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?N22)

| ?N22 |
| --- |
| cases:open(\[green(beetle), never beautiful(beetle), never pretty(beetle), nice(beetle)\]) |

### cases:opposite(green(beetle), ?O22)

| ?O22 |
| --- |
| never green(beetle) |

### cases:branch(\[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], green(beetle), never green(beetle), ?P22)

| ?P22 |
| --- |
| cases:open(\[green(beetle), never beautiful(beetle), never pretty(beetle), nice(beetle)\]) |

### cases:assume(\[\[green(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], green(beetle), never green(beetle), ?Q22)

| ?Q22 |
| --- |
| \[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], green(beetle), never green(beetle), ?R22)

| ?R22 |
| --- |
| \[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(green(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

No.

### cases:member(green(beetle), \[pretty(beetle), never green(beetle)\])

No.

### cases:member(green(beetle), \[never green(beetle)\])

No.

### cases:without(\[nice(beetle), pretty(beetle), never green(beetle)\], never green(beetle), ?S22)

| ?S22 |
| --- |
| \[nice(beetle), pretty(beetle)\] |

### cases:without(\[pretty(beetle), never green(beetle)\], never green(beetle), ?T22)

| ?T22 |
| --- |
| \[pretty(beetle)\] |

### cases:without(\[never green(beetle)\], never green(beetle), ?U22)

| ?U22 |
| --- |
| "\[\]" |

### cases:without("\[\]", never green(beetle), ?V22)

| ?V22 |
| --- |
| "\[\]" |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], green(beetle), never green(beetle), ?W22)

| ?W22 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(green(beetle), \[beautiful(beetle), never pretty(beetle)\])

No.

### cases:member(green(beetle), \[never pretty(beetle)\])

No.

### cases:without(\[beautiful(beetle), never pretty(beetle)\], never green(beetle), ?X22)

| ?X22 |
| --- |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:without(\[never pretty(beetle)\], never green(beetle), ?Y22)

| ?Y22 |
| --- |
| \[never pretty(beetle)\] |

### cases:assume(\[\[never beautiful(beetle)\]\], green(beetle), never green(beetle), ?Z22)

| ?Z22 |
| --- |
| \[\[never beautiful(beetle)\]\] |

### cases:member(green(beetle), \[never beautiful(beetle)\])

No.

### cases:without(\[never beautiful(beetle)\], never green(beetle), ?A23)

| ?A23 |
| --- |
| \[never beautiful(beetle)\] |

### cases:assume("\[\]", green(beetle), never green(beetle), ?B23)

| ?B23 |
| --- |
| "\[\]" |

### cases:solve(\[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?C23)

| ?C23 |
| --- |
| cases:open(\[never beautiful(beetle), never pretty(beetle), nice(beetle)\]) |

### cases:next(\[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?D23)

| ?D23 |
| --- |
| cases:unit(never beautiful(beetle)) |
| cases:split(nice(beetle)) |

### cases:member("\[\]", \[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?E23\], \[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\])

| ?E23 |
| --- |
| never beautiful(beetle) |

### cases:step(cases:unit(never beautiful(beetle)), \[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], ?F23)

| ?F23 |
| --- |
| cases:open(\[never beautiful(beetle), never pretty(beetle), nice(beetle)\]) |

### cases:branch(\[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?G23)

| ?G23 |
| --- |
| cases:open(\[never beautiful(beetle), never pretty(beetle), nice(beetle)\]) |

### cases:assume(\[\[nice(beetle), pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?H23)

| ?H23 |
| --- |
| \[\[nice(beetle), pretty(beetle)\], \[never pretty(beetle)\]\] |

### cases:member(never beautiful(beetle), \[nice(beetle), pretty(beetle)\])

No.

### cases:member(never beautiful(beetle), \[pretty(beetle)\])

No.

### cases:without(\[nice(beetle), pretty(beetle)\], beautiful(beetle), ?I23)

| ?I23 |
| --- |
| \[nice(beetle), pretty(beetle)\] |

### cases:without(\[pretty(beetle)\], beautiful(beetle), ?J23)

| ?J23 |
| --- |
| \[pretty(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?K23)

| ?K23 |
| --- |
| \[\[never pretty(beetle)\]\] |

### cases:assume(\[\[never beautiful(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?L23)

| ?L23 |
| --- |
| "\[\]" |

### cases:solve(\[\[nice(beetle), pretty(beetle)\], \[never pretty(beetle)\]\], ?M23)

| ?M23 |
| --- |
| cases:open(\[never pretty(beetle), nice(beetle)\]) |

### cases:next(\[\[nice(beetle), pretty(beetle)\], \[never pretty(beetle)\]\], ?N23)

| ?N23 |
| --- |
| cases:unit(never pretty(beetle)) |
| cases:split(nice(beetle)) |

### cases:member("\[\]", \[\[nice(beetle), pretty(beetle)\], \[never pretty(beetle)\]\])

No.

### cases:member("\[\]", \[\[never pretty(beetle)\]\])

No.

### cases:member(\[?O23\], \[\[nice(beetle), pretty(beetle)\], \[never pretty(beetle)\]\])

| ?O23 |
| --- |
| never pretty(beetle) |

### cases:member(\[?P23\], \[\[never pretty(beetle)\]\])

| ?P23 |
| --- |
| never pretty(beetle) |

### cases:step(cases:unit(never pretty(beetle)), \[\[nice(beetle), pretty(beetle)\], \[never pretty(beetle)\]\], ?Q23)

| ?Q23 |
| --- |
| cases:open(\[never pretty(beetle), nice(beetle)\]) |

### cases:branch(\[\[nice(beetle), pretty(beetle)\], \[never pretty(beetle)\]\], never pretty(beetle), pretty(beetle), ?R23)

| ?R23 |
| --- |
| cases:open(\[never pretty(beetle), nice(beetle)\]) |

### cases:assume(\[\[nice(beetle), pretty(beetle)\], \[never pretty(beetle)\]\], never pretty(beetle), pretty(beetle), ?S23)

| ?S23 |
| --- |
| \[\[nice(beetle)\]\] |

### cases:member(never pretty(beetle), \[nice(beetle), pretty(beetle)\])

No.

### cases:member(never pretty(beetle), \[pretty(beetle)\])

No.

### cases:without(\[nice(beetle), pretty(beetle)\], pretty(beetle), ?T23)

| ?T23 |
| --- |
| \[nice(beetle)\] |

### cases:without(\[pretty(beetle)\], pretty(beetle), ?U23)

| ?U23 |
| --- |
| "\[\]" |

### cases:assume(\[\[never pretty(beetle)\]\], never pretty(beetle), pretty(beetle), ?V23)

| ?V23 |
| --- |
| "\[\]" |

### cases:solve(\[\[nice(beetle)\]\], ?W23)

| ?W23 |
| --- |
| cases:open(\[nice(beetle)\]) |

### cases:next(\[\[nice(beetle)\]\], ?X23)

| ?X23 |
| --- |
| cases:unit(nice(beetle)) |
| cases:split(nice(beetle)) |

### cases:member("\[\]", \[\[nice(beetle)\]\])

No.

### cases:member(\[?Y23\], \[\[nice(beetle)\]\])

| ?Y23 |
| --- |
| nice(beetle) |

### cases:step(cases:unit(nice(beetle)), \[\[nice(beetle)\]\], ?Z23)

| ?Z23 |
| --- |
| cases:open(\[nice(beetle)\]) |

### cases:opposite(nice(beetle), ?A24)

| ?A24 |
| --- |
| never nice(beetle) |

### cases:branch(\[\[nice(beetle)\]\], nice(beetle), never nice(beetle), ?B24)

| ?B24 |
| --- |
| cases:open(\[nice(beetle)\]) |

### cases:assume(\[\[nice(beetle)\]\], nice(beetle), never nice(beetle), ?C24)

| ?C24 |
| --- |
| "\[\]" |

### cases:assume("\[\]", nice(beetle), never nice(beetle), ?D24)

| ?D24 |
| --- |
| "\[\]" |

### cases:solve("\[\]", ?E24)

| ?E24 |
| --- |
| cases:open("\[\]") |

### certain pretty(beetle)

No.

### cases:solve(\[\[never pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

No.

### cases:next(\[\[never pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?F24)

| ?F24 |
| --- |
| cases:unit(never pretty(beetle)) |
| cases:unit(never beautiful(beetle)) |
| cases:split(never pretty(beetle)) |

### cases:member("\[\]", \[\[never pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?G24\], \[\[never pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?G24 |
| --- |
| never pretty(beetle) |
| never beautiful(beetle) |

### cases:step(cases:unit(never pretty(beetle)), \[\[never pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

No.

### cases:branch(\[\[never pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never pretty(beetle), pretty(beetle), none)

No.

### cases:assume(\[\[never pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never pretty(beetle), pretty(beetle), ?H24)

| ?H24 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never pretty(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never pretty(beetle), pretty(beetle), ?I24)

| ?I24 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never pretty(beetle), \[beautiful(beetle), never pretty(beetle)\])

Yes.

### cases:assume(\[\[nice(beetle), pretty(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never pretty(beetle), pretty(beetle), ?J24)

| ?J24 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never pretty(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

No.

### cases:without(\[nice(beetle), pretty(beetle), never green(beetle)\], pretty(beetle), ?K24)

| ?K24 |
| --- |
| \[nice(beetle), never green(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never pretty(beetle), pretty(beetle), ?L24)

| ?L24 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never pretty(beetle), pretty(beetle), ?M24)

| ?M24 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:member(never pretty(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], pretty(beetle), ?N24)

| ?N24 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:assume(\[\[never beautiful(beetle)\]\], never pretty(beetle), pretty(beetle), ?O24)

| ?O24 |
| --- |
| \[\[never beautiful(beetle)\]\] |

### cases:member(never pretty(beetle), \[never beautiful(beetle)\])

No.

### cases:without(\[never beautiful(beetle)\], pretty(beetle), ?P24)

| ?P24 |
| --- |
| \[never beautiful(beetle)\] |

### cases:solve(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?Q24)

| ?Q24 |
| --- |
| cases:open(\[never beautiful(beetle), never blue(beetle), green(beetle), nice(beetle)\]) |

### cases:next(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?R24)

| ?R24 |
| --- |
| cases:unit(never beautiful(beetle)) |
| cases:split(nice(beetle)) |

### cases:member("\[\]", \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

No.

### cases:member(\[?S24\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

| ?S24 |
| --- |
| never beautiful(beetle) |

### cases:step(cases:unit(never beautiful(beetle)), \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?T24)

| ?T24 |
| --- |
| cases:open(\[never beautiful(beetle), never blue(beetle), green(beetle), nice(beetle)\]) |

### cases:branch(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?U24)

| ?U24 |
| --- |
| cases:open(\[never beautiful(beetle), never blue(beetle), green(beetle), nice(beetle)\]) |

### cases:assume(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?V24)

| ?V24 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[nice(beetle), never green(beetle)\])

No.

### cases:without(\[nice(beetle), never green(beetle)\], beautiful(beetle), ?W24)

| ?W24 |
| --- |
| \[nice(beetle), never green(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?X24)

| ?X24 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[never blue(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?Y24)

| ?Y24 |
| --- |
| \[\[never blue(beetle)\]\] |

### cases:solve(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], ?Z24)

| ?Z24 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), nice(beetle)\]) |

### cases:next(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], ?A25)

| ?A25 |
| --- |
| cases:unit(never blue(beetle)) |
| cases:split(nice(beetle)) |

### cases:member("\[\]", \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[never blue(beetle)\]\])

No.

### cases:member(\[?B25\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\])

| ?B25 |
| --- |
| never blue(beetle) |

### cases:member(\[?C25\], \[\[green(beetle), blue(beetle)\], \[never blue(beetle)\]\])

| ?C25 |
| --- |
| never blue(beetle) |

### cases:member(\[?D25\], \[\[never blue(beetle)\]\])

| ?D25 |
| --- |
| never blue(beetle) |

### cases:step(cases:unit(never blue(beetle)), \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], ?E25)

| ?E25 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), nice(beetle)\]) |

### cases:branch(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], never blue(beetle), blue(beetle), ?F25)

| ?F25 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), nice(beetle)\]) |

### cases:assume(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], never blue(beetle), blue(beetle), ?G25)

| ?G25 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\] |

### cases:member(never blue(beetle), \[nice(beetle), never green(beetle)\])

No.

### cases:without(\[nice(beetle), never green(beetle)\], blue(beetle), ?H25)

| ?H25 |
| --- |
| \[nice(beetle), never green(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[never blue(beetle)\]\], never blue(beetle), blue(beetle), ?I25)

| ?I25 |
| --- |
| \[\[green(beetle)\]\] |

### cases:assume(\[\[never blue(beetle)\]\], never blue(beetle), blue(beetle), ?J25)

| ?J25 |
| --- |
| "\[\]" |

### cases:solve(\[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\], ?K25)

| ?K25 |
| --- |
| cases:open(\[green(beetle), nice(beetle)\]) |

### cases:next(\[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\], ?L25)

| ?L25 |
| --- |
| cases:unit(green(beetle)) |
| cases:split(nice(beetle)) |

### cases:member("\[\]", \[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle)\]\])

No.

### cases:member(\[?M25\], \[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\])

| ?M25 |
| --- |
| green(beetle) |

### cases:member(\[?N25\], \[\[green(beetle)\]\])

| ?N25 |
| --- |
| green(beetle) |

### cases:step(cases:unit(green(beetle)), \[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\], ?O25)

| ?O25 |
| --- |
| cases:open(\[green(beetle), nice(beetle)\]) |

### cases:branch(\[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\], green(beetle), never green(beetle), ?P25)

| ?P25 |
| --- |
| cases:open(\[green(beetle), nice(beetle)\]) |

### cases:assume(\[\[nice(beetle), never green(beetle)\], \[green(beetle)\]\], green(beetle), never green(beetle), ?Q25)

| ?Q25 |
| --- |
| \[\[nice(beetle)\]\] |

### cases:member(green(beetle), \[nice(beetle), never green(beetle)\])

No.

### cases:without(\[nice(beetle), never green(beetle)\], never green(beetle), ?R25)

| ?R25 |
| --- |
| \[nice(beetle)\] |

### cases:assume(\[\[green(beetle)\]\], green(beetle), never green(beetle), ?S25)

| ?S25 |
| --- |
| "\[\]" |
