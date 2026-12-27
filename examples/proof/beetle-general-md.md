# Proof in Logic Markdown

## Answers

### certain beautiful(?car)

| car |
| --- |
| beetle |

### certain visible(?car)

| car |
| --- |
| beetle |

### open nice(?car)

| car | open case |
| --- | --- |
| beetle | beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle) |

## Steps

### question 1(beetle)

Clause 8, line 49:

| ?car |
| --- |
| beetle |

- certain beautiful(beetle)

### certain beautiful(beetle)

Clause 70:

| `A` | `Cs` |
| --- | --- |
| beautiful(beetle) | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

- cases:possible(beautiful(beetle))
- cases:connected(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])
- cases:solve(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], none)

### cases:possible(beautiful(beetle))

Clause 20, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(nice(beetle))

### cases:possible(nice(beetle))

Clause 19, line 27:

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

### cases:connected(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

Clause 58:

| `A` | `Cs` |
| --- | --- |
| beautiful(beetle) | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

- cases:reach(\[beautiful(beetle)\], "\[\]", \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

### cases:reach(\[beautiful(beetle)\], "\[\]", \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | "\[\]" | "\[\]" | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] | ?A | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] | \[beautiful(beetle), nice(beetle), beautiful(beetle), blue(beetle)\] | \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

- not cases:member(beautiful(beetle), "\[\]")
- `findall_sorted(A, struct('cases:clause', struct('$md:beautiful', 'beetle'), A), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], "\[\]", "\[\]", \[beautiful(beetle), nice(beetle), beautiful(beetle), blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])
- cases:reach(\[beautiful(beetle), nice(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle)\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

### cases:reach(\[beautiful(beetle), nice(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle)\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

Clause 60:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| beautiful(beetle) | \[nice(beetle), beautiful(beetle), blue(beetle)\] | \[beautiful(beetle)\] | \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

- cases:member(beautiful(beetle), \[beautiful(beetle)\])
- cases:reach(\[nice(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle)\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

### cases:reach(\[nice(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle)\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| nice(beetle) | \[beautiful(beetle), blue(beetle)\] | \[beautiful(beetle)\] | \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] | ?B | \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\]\] | \[nice(beetle), green(beetle), beautiful(beetle), blue(beetle)\] | \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

- not cases:member(nice(beetle), \[beautiful(beetle)\])
- `findall_sorted(B, struct('cases:clause', struct('$md:nice', 'beetle'), B), [[struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\]\], \[beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], \[nice(beetle), green(beetle), beautiful(beetle), blue(beetle)\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])
- cases:reach(\[nice(beetle), green(beetle), beautiful(beetle), blue(beetle)\], \[nice(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

### cases:reach(\[nice(beetle), green(beetle), beautiful(beetle), blue(beetle)\], \[nice(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

Clause 60:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| nice(beetle) | \[green(beetle), beautiful(beetle), blue(beetle)\] | \[nice(beetle), beautiful(beetle)\] | \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

- cases:member(nice(beetle), \[nice(beetle), beautiful(beetle)\])
- cases:reach(\[green(beetle), beautiful(beetle), blue(beetle)\], \[nice(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

### cases:reach(\[green(beetle), beautiful(beetle), blue(beetle)\], \[nice(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[beautiful(beetle), blue(beetle)\] | \[nice(beetle), beautiful(beetle)\] | \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] | ?C | \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\]\] | \[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | \[\[visible(beetle), never blue(beetle)\]\] |

- not cases:member(green(beetle), \[nice(beetle), beautiful(beetle)\])
- `findall_sorted(C, struct('cases:clause', struct('$md:green', 'beetle'), C), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\]\], \[nice(beetle), beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], \[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[\[visible(beetle), never blue(beetle)\]\])
- cases:reach(\[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), nice(beetle), beautiful(beetle)\], \[\[visible(beetle), never blue(beetle)\]\])

### cases:reach(\[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), nice(beetle), beautiful(beetle)\], \[\[visible(beetle), never blue(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| visible(beetle) | \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | \[green(beetle), nice(beetle), beautiful(beetle)\] | \[\[visible(beetle), never blue(beetle)\]\] | ?D | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\] | \[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(visible(beetle), \[green(beetle), nice(beetle), beautiful(beetle)\])
- `findall_sorted(D, struct('cases:clause', struct('$md:visible', 'beetle'), D), [[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\], \[green(beetle), nice(beetle), beautiful(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[\[visible(beetle), never blue(beetle)\]\], "\[\]")
- cases:reach(\[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], "\[\]")

### cases:reach(\[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], "\[\]")

Clause 60:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| visible(beetle) | \[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\] | "\[\]" |

- cases:member(visible(beetle), \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\])
- cases:reach(\[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], "\[\]")

### cases:reach(\[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], "\[\]")

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\] | "\[\]" | ?E | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\] | \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(blue(beetle), \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\])
- `findall_sorted(E, struct('cases:clause', struct('$md:blue', 'beetle'), E), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], "\[\]", "\[\]")
- cases:reach(\[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], "\[\]")

### cases:possible(blue(beetle))

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(visible(beetle))

Clause 22, line 39:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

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

### cases:clause(nice(beetle), \[nice(beetle), never green(beetle)\])

Clause 19, line 27:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(green(beetle), \[nice(beetle), never green(beetle)\])

Clause 19, line 27:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never nice(beetle)\])

Clause 20, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(nice(beetle))

### cases:clause(nice(beetle), \[beautiful(beetle), never nice(beetle)\])

Clause 20, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(nice(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 21, line 35:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(blue(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 21, line 35:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(visible(beetle), \[visible(beetle), never green(beetle)\])

Clause 22, line 39:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(green(beetle), \[visible(beetle), never green(beetle)\])

Clause 22, line 39:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(visible(beetle), \[visible(beetle), never blue(beetle)\])

Clause 23, line 43:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(blue(beetle), \[visible(beetle), never blue(beetle)\])

Clause 23, line 43:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### question 2(beetle)

Clause 10, line 50:

| ?car |
| --- |
| beetle |

- certain visible(beetle)

### certain visible(beetle)

Clause 70:

| `A` | `Cs` |
| --- | --- |
| visible(beetle) | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

- cases:possible(visible(beetle))
- cases:connected(visible(beetle), \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])
- cases:solve(\[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], none)

### cases:connected(visible(beetle), \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

Clause 58:

| `A` | `Cs` |
| --- | --- |
| visible(beetle) | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

- cases:reach(\[visible(beetle)\], "\[\]", \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

### cases:reach(\[visible(beetle)\], "\[\]", \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| visible(beetle) | "\[\]" | "\[\]" | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] | ?F | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\] | \[visible(beetle), green(beetle), visible(beetle), blue(beetle)\] | \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

- not cases:member(visible(beetle), "\[\]")
- `findall_sorted(F, struct('cases:clause', struct('$md:visible', 'beetle'), F), [[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\], "\[\]", "\[\]", \[visible(beetle), green(beetle), visible(beetle), blue(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])
- cases:reach(\[visible(beetle), green(beetle), visible(beetle), blue(beetle)\], \[visible(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

### cases:reach(\[visible(beetle), green(beetle), visible(beetle), blue(beetle)\], \[visible(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

Clause 60:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| visible(beetle) | \[green(beetle), visible(beetle), blue(beetle)\] | \[visible(beetle)\] | \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

- cases:member(visible(beetle), \[visible(beetle)\])
- cases:reach(\[green(beetle), visible(beetle), blue(beetle)\], \[visible(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

### cases:reach(\[green(beetle), visible(beetle), blue(beetle)\], \[visible(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[visible(beetle), blue(beetle)\] | \[visible(beetle)\] | \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] | ?G | \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\]\] | \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | \[\[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

- not cases:member(green(beetle), \[visible(beetle)\])
- `findall_sorted(G, struct('cases:clause', struct('$md:green', 'beetle'), G), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\]\], \[visible(beetle)\], \[visible(beetle), blue(beetle)\], \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], \[\[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])
- cases:reach(\[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[green(beetle), visible(beetle)\], \[\[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

### cases:reach(\[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[green(beetle), visible(beetle)\], \[\[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| nice(beetle) | \[green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | \[green(beetle), visible(beetle)\] | \[\[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] | ?H | \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\]\] | \[beautiful(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\]\] |

- not cases:member(nice(beetle), \[green(beetle), visible(beetle)\])
- `findall_sorted(H, struct('cases:clause', struct('$md:nice', 'beetle'), H), [[struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\]\], \[green(beetle), visible(beetle)\], \[green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[\[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\]\])
- cases:reach(\[beautiful(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[nice(beetle), green(beetle), visible(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\])

### cases:reach(\[beautiful(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[nice(beetle), green(beetle), visible(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | \[nice(beetle), green(beetle), visible(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\]\] | ?I | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] | \[beautiful(beetle), blue(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(beautiful(beetle), \[nice(beetle), green(beetle), visible(beetle)\])
- `findall_sorted(I, struct('cases:clause', struct('$md:beautiful', 'beetle'), I), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], \[nice(beetle), green(beetle), visible(beetle)\], \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], "\[\]")
- cases:reach(\[beautiful(beetle), blue(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], "\[\]")

### cases:reach(\[beautiful(beetle), blue(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], "\[\]")

Clause 60:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| beautiful(beetle) | \[blue(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\] | "\[\]" |

- cases:member(beautiful(beetle), \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\])
- cases:reach(\[blue(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], "\[\]")

### cases:reach(\[blue(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], "\[\]")

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\] | "\[\]" | ?J | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\] | \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | "\[\]" |

- not cases:member(blue(beetle), \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\])
- `findall_sorted(J, struct('cases:clause', struct('$md:blue', 'beetle'), J), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], "\[\]", "\[\]")
- cases:reach(\[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[blue(beetle), beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], "\[\]")

### question 3(beetle, \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

Clause 12, line 51:

| ?car | `V1` |
| --- | --- |
| beetle | \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] |

- open nice(beetle)

### open nice(beetle)

Clause 72:

| `A` | `Case` | `Cs` | `Ls` | `L` |
| --- | --- | --- | --- | --- |
| nice(beetle) | \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] | \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] | \[never nice(beetle), never green(beetle), blue(beetle), visible(beetle), beautiful(beetle)\] | ?K |

- cases:possible(nice(beetle))
- cases:connected(nice(beetle), \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])
- cases:solve(\[\[never nice(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], cases:open(\[never nice(beetle), never green(beetle), blue(beetle), visible(beetle), beautiful(beetle)\]))
- `findall_sorted(K, struct('cases:member', K, [never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:visible', 'beetle'), struct('$md:beautiful', 'beetle')]), [struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))])`

### cases:connected(nice(beetle), \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

Clause 58:

| `A` | `Cs` |
| --- | --- |
| nice(beetle) | \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

- cases:reach(\[nice(beetle)\], "\[\]", \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

### cases:reach(\[nice(beetle)\], "\[\]", \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| nice(beetle) | "\[\]" | "\[\]" | \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] | ?L | \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\]\] | \[nice(beetle), green(beetle), beautiful(beetle), nice(beetle)\] | \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

- not cases:member(nice(beetle), "\[\]")
- `findall_sorted(L, struct('cases:clause', struct('$md:nice', 'beetle'), L), [[struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\]\], "\[\]", "\[\]", \[nice(beetle), green(beetle), beautiful(beetle), nice(beetle)\], \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])
- cases:reach(\[nice(beetle), green(beetle), beautiful(beetle), nice(beetle)\], \[nice(beetle)\], \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

### cases:reach(\[nice(beetle), green(beetle), beautiful(beetle), nice(beetle)\], \[nice(beetle)\], \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

Clause 60:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| nice(beetle) | \[green(beetle), beautiful(beetle), nice(beetle)\] | \[nice(beetle)\] | \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

- cases:member(nice(beetle), \[nice(beetle)\])
- cases:reach(\[green(beetle), beautiful(beetle), nice(beetle)\], \[nice(beetle)\], \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

### cases:reach(\[green(beetle), beautiful(beetle), nice(beetle)\], \[nice(beetle)\], \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[beautiful(beetle), nice(beetle)\] | \[nice(beetle)\] | \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] | ?M | \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\]\] | \[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

- not cases:member(green(beetle), \[nice(beetle)\])
- `findall_sorted(M, struct('cases:clause', struct('$md:green', 'beetle'), M), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\]\], \[nice(beetle)\], \[beautiful(beetle), nice(beetle)\], \[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])
- cases:reach(\[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[green(beetle), nice(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

### cases:reach(\[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[green(beetle), nice(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| visible(beetle) | \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | \[green(beetle), nice(beetle)\] | \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] | ?N | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\] | \[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\]\] |

- not cases:member(visible(beetle), \[green(beetle), nice(beetle)\])
- `findall_sorted(N, struct('cases:clause', struct('$md:visible', 'beetle'), N), [[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- cases:collect(\[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\], \[green(beetle), nice(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\]\])
- cases:reach(\[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[visible(beetle), green(beetle), nice(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\])

### cases:reach(\[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[visible(beetle), green(beetle), nice(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\])

Clause 60:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| visible(beetle) | \[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | \[visible(beetle), green(beetle), nice(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\]\] |

- cases:member(visible(beetle), \[visible(beetle), green(beetle), nice(beetle)\])
- cases:reach(\[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[visible(beetle), green(beetle), nice(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\])

### cases:reach(\[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[visible(beetle), green(beetle), nice(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\])

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | \[visible(beetle), green(beetle), nice(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\]\] | ?O | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\] | \[beautiful(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | "\[\]" |

- not cases:member(blue(beetle), \[visible(beetle), green(beetle), nice(beetle)\])
- `findall_sorted(O, struct('cases:clause', struct('$md:blue', 'beetle'), O), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[visible(beetle), green(beetle), nice(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], "\[\]")
- cases:reach(\[beautiful(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[blue(beetle), visible(beetle), green(beetle), nice(beetle)\], "\[\]")

### cases:reach(\[beautiful(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[blue(beetle), visible(beetle), green(beetle), nice(beetle)\], "\[\]")

Clause 61:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | \[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | \[blue(beetle), visible(beetle), green(beetle), nice(beetle)\] | "\[\]" | ?P | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] | \[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | "\[\]" |

- not cases:member(beautiful(beetle), \[blue(beetle), visible(beetle), green(beetle), nice(beetle)\])
- `findall_sorted(P, struct('cases:clause', struct('$md:beautiful', 'beetle'), P), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]])`
- cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], \[blue(beetle), visible(beetle), green(beetle), nice(beetle)\], \[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], "\[\]", "\[\]")
- cases:reach(\[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle), nice(beetle)\], "\[\]")

## Derived facts

### question 1(?Q)

| ?Q |
| --- |
| beetle |

### cases:possible(?Q)

| ?Q |
| --- |
| green(beetle) |
| blue(beetle) |
| nice(beetle) |
| beautiful(beetle) |
| visible(beetle) |

### cases:clause(?Q, ?R)

| ?Q | ?R |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| nice(beetle) | \[nice(beetle), never green(beetle)\] |
| green(beetle) | \[nice(beetle), never green(beetle)\] |
| beautiful(beetle) | \[beautiful(beetle), never nice(beetle)\] |
| nice(beetle) | \[beautiful(beetle), never nice(beetle)\] |
| beautiful(beetle) | \[beautiful(beetle), never blue(beetle)\] |
| blue(beetle) | \[beautiful(beetle), never blue(beetle)\] |
| visible(beetle) | \[visible(beetle), never green(beetle)\] |
| green(beetle) | \[visible(beetle), never green(beetle)\] |
| visible(beetle) | \[visible(beetle), never blue(beetle)\] |
| blue(beetle) | \[visible(beetle), never blue(beetle)\] |

### beautiful(?Q)

No answers.

### nice(?Q)

No answers.

### visible(?Q)

No answers.

### question 2(?Q)

| ?Q |
| --- |
| beetle |

### question 3(?Q, ?R)

| ?Q | ?R |
| --- | --- |
| beetle | \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] |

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
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:reach(\[beautiful(beetle)\], "\[\]", ?E)

| ?E |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:member(beautiful(beetle), "\[\]")

No.

### cases:clause(beautiful(beetle), ?F)

| ?F |
| --- |
| \[beautiful(beetle), never nice(beetle)\] |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], "\[\]", "\[\]", ?G, ?H, ?I)

| ?G | ?H | ?I |
| --- | --- | --- |
| \[beautiful(beetle), nice(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))], ...J]` | ?J |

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

### cases:collect(\[\[beautiful(beetle), never nice(beetle)\]\], "\[\]", \[beautiful(beetle), blue(beetle)\], ?R, ?S, ?T)

| ?R | ?S | ?T |
| --- | --- | --- |
| \[beautiful(beetle), nice(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))], ...U]` | ?U |

### cases:known(\[beautiful(beetle), never nice(beetle)\], "\[\]")

No.

### cases:member(?V, \[beautiful(beetle), never nice(beetle)\])

| ?V |
| --- |
| beautiful(beetle) |
| never nice(beetle) |

### cases:member(?W, \[never nice(beetle)\])

| ?W |
| --- |
| never nice(beetle) |

### cases:atom(never nice(beetle), ?X)

| ?X |
| --- |
| nice(beetle) |

### cases:member(nice(beetle), "\[\]")

No.

### cases:atoms(\[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), blue(beetle)\], ?Y)

| ?Y |
| --- |
| \[beautiful(beetle), nice(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never nice(beetle)\], \[beautiful(beetle), blue(beetle)\], ?Z)

| ?Z |
| --- |
| \[nice(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[beautiful(beetle), blue(beetle)\], ?A1)

| ?A1 |
| --- |
| \[beautiful(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[beautiful(beetle), nice(beetle), beautiful(beetle), blue(beetle)\], ?B1, ?C1, ?D1)

| ?B1 | ?C1 | ?D1 |
| --- | --- | --- |
| \[beautiful(beetle), nice(beetle), beautiful(beetle), blue(beetle)\] | ?E1 | ?E1 |

### cases:reach(\[beautiful(beetle), nice(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle)\], ?F1)

| ?F1 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:member(beautiful(beetle), \[beautiful(beetle)\])

Yes.

### cases:reach(\[nice(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle)\], ?G1)

| ?G1 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:member(nice(beetle), \[beautiful(beetle)\])

No.

### cases:clause(nice(beetle), ?H1)

| ?H1 |
| --- |
| \[nice(beetle), never green(beetle)\] |
| \[beautiful(beetle), never nice(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\]\], \[beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], ?I1, ?J1, ?K1)

| ?I1 | ?J1 | ?K1 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))], ...L1]` | ?L1 |

### cases:known(\[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle)\])

Yes.

### cases:collect(\[\[nice(beetle), never green(beetle)\]\], \[beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], ?M1, ?N1, ?O1)

| ?M1 | ?N1 | ?O1 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))], ...P1]` | ?P1 |

### cases:known(\[nice(beetle), never green(beetle)\], \[beautiful(beetle)\])

No.

### cases:member(?Q1, \[nice(beetle), never green(beetle)\])

| ?Q1 |
| --- |
| nice(beetle) |
| never green(beetle) |

### cases:member(?R1, \[never green(beetle)\])

| ?R1 |
| --- |
| never green(beetle) |

### cases:atom(nice(beetle), ?S1)

| ?S1 |
| --- |
| nice(beetle) |

### cases:atom(never green(beetle), ?S1)

| ?S1 |
| --- |
| green(beetle) |

### cases:member(green(beetle), \[beautiful(beetle)\])

No.

### cases:member(green(beetle), "\[\]")

No.

### cases:atoms(\[nice(beetle), never green(beetle)\], \[beautiful(beetle), blue(beetle)\], ?T1)

| ?T1 |
| --- |
| \[nice(beetle), green(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[beautiful(beetle), blue(beetle)\], ?U1)

| ?U1 |
| --- |
| \[green(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[beautiful(beetle)\], \[nice(beetle), green(beetle), beautiful(beetle), blue(beetle)\], ?V1, ?W1, ?X1)

| ?V1 | ?W1 | ?X1 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), beautiful(beetle), blue(beetle)\] | ?Y1 | ?Y1 |

### cases:reach(\[nice(beetle), green(beetle), beautiful(beetle), blue(beetle)\], \[nice(beetle), beautiful(beetle)\], ?Z1)

| ?Z1 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:member(nice(beetle), \[nice(beetle), beautiful(beetle)\])

Yes.

### cases:reach(\[green(beetle), beautiful(beetle), blue(beetle)\], \[nice(beetle), beautiful(beetle)\], ?A2)

| ?A2 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:member(green(beetle), \[nice(beetle), beautiful(beetle)\])

No.

### cases:clause(green(beetle), ?B2)

| ?B2 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[nice(beetle), never green(beetle)\] |
| \[visible(beetle), never green(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\]\], \[nice(beetle), beautiful(beetle)\], \[beautiful(beetle), blue(beetle)\], ?C2, ?D2, ?E2)

| ?C2 | ?D2 | ?E2 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))], ...F2]` | ?F2 |

### cases:known(\[green(beetle), blue(beetle)\], \[nice(beetle), beautiful(beetle)\])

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

### cases:member(blue(beetle), \[nice(beetle), beautiful(beetle)\])

No.

### cases:member(blue(beetle), \[beautiful(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle)\], ?J2)

| ?J2 |
| --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[beautiful(beetle), blue(beetle)\], ?K2)

| ?K2 |
| --- |
| \[blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect(\[\[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\]\], \[nice(beetle), beautiful(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?L2, ?M2, ?N2)

| ?L2 | ?M2 | ?N2 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))], ...O2]` | ?O2 |

### cases:known(\[nice(beetle), never green(beetle)\], \[nice(beetle), beautiful(beetle)\])

Yes.

### cases:collect(\[\[visible(beetle), never green(beetle)\]\], \[nice(beetle), beautiful(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?P2, ?Q2, ?R2)

| ?P2 | ?Q2 | ?R2 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))], ...S2]` | ?S2 |

### cases:known(\[visible(beetle), never green(beetle)\], \[nice(beetle), beautiful(beetle)\])

No.

### cases:member(?T2, \[visible(beetle), never green(beetle)\])

| ?T2 |
| --- |
| visible(beetle) |
| never green(beetle) |

### cases:atom(visible(beetle), ?U2)

| ?U2 |
| --- |
| visible(beetle) |

### cases:member(visible(beetle), \[nice(beetle), beautiful(beetle)\])

No.

### cases:member(visible(beetle), \[beautiful(beetle)\])

No.

### cases:member(visible(beetle), "\[\]")

No.

### cases:atoms(\[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?V2)

| ?V2 |
| --- |
| \[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?W2)

| ?W2 |
| --- |
| \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?X2)

| ?X2 |
| --- |
| \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[nice(beetle), beautiful(beetle)\], \[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?Y2, ?Z2, ?A3)

| ?Y2 | ?Z2 | ?A3 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?B3 | ?B3 |

### cases:reach(\[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), nice(beetle), beautiful(beetle)\], ?C3)

| ?C3 |
| --- |
| \[\[visible(beetle), never blue(beetle)\]\] |

### cases:member(visible(beetle), \[green(beetle), nice(beetle), beautiful(beetle)\])

No.

### cases:clause(visible(beetle), ?D3)

| ?D3 |
| --- |
| \[visible(beetle), never green(beetle)\] |
| \[visible(beetle), never blue(beetle)\] |

### cases:collect(\[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\], \[green(beetle), nice(beetle), beautiful(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?E3, ?F3, ?G3)

| ?E3 | ?F3 | ?G3 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], ...H3]` | ?H3 |

### cases:known(\[visible(beetle), never blue(beetle)\], \[green(beetle), nice(beetle), beautiful(beetle)\])

No.

### cases:member(?I3, \[visible(beetle), never blue(beetle)\])

| ?I3 |
| --- |
| visible(beetle) |
| never blue(beetle) |

### cases:member(blue(beetle), \[green(beetle), nice(beetle), beautiful(beetle)\])

No.

### cases:atoms(\[visible(beetle), never blue(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?J3)

| ?J3 |
| --- |
| \[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?K3)

| ?K3 |
| --- |
| \[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?L3)

| ?L3 |
| --- |
| \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect(\[\[visible(beetle), never green(beetle)\]\], \[green(beetle), nice(beetle), beautiful(beetle)\], \[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?M3, ?N3, ?O3)

| ?M3 | ?N3 | ?O3 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?P3 | ?P3 |

### cases:known(\[visible(beetle), never green(beetle)\], \[green(beetle), nice(beetle), beautiful(beetle)\])

Yes.

### cases:member(green(beetle), \[green(beetle), nice(beetle), beautiful(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), nice(beetle), beautiful(beetle)\], \[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?Q3, ?R3, ?S3)

| ?Q3 | ?R3 | ?S3 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?T3 | ?T3 |

### cases:reach(\[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], ?U3)

| ?U3 |
| --- |
| "\[\]" |

### cases:member(visible(beetle), \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\])

Yes.

### cases:reach(\[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], ?V3)

| ?V3 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\])

No.

### cases:clause(blue(beetle), ?W3)

| ?W3 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[beautiful(beetle), never blue(beetle)\] |
| \[visible(beetle), never blue(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?X3, ?Y3, ?Z3)

| ?X3 | ?Y3 | ?Z3 |
| --- | --- | --- |
| \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?A4 | ?A4 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\])

Yes.

### cases:member(beautiful(beetle), \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\])

Yes.

### cases:member(beautiful(beetle), \[green(beetle), nice(beetle), beautiful(beetle)\])

Yes.

### cases:member(beautiful(beetle), \[nice(beetle), beautiful(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?B4, ?C4, ?D4)

| ?B4 | ?C4 | ?D4 |
| --- | --- | --- |
| \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?E4 | ?E4 |

### cases:known(\[green(beetle), blue(beetle)\], \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\])

Yes.

### cases:member(green(beetle), \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\])

Yes.

### cases:collect(\[\[visible(beetle), never blue(beetle)\]\], \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?F4, ?G4, ?H4)

| ?F4 | ?G4 | ?H4 |
| --- | --- | --- |
| \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?I4 | ?I4 |

### cases:known(\[visible(beetle), never blue(beetle)\], \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\])

Yes.

### cases:collect("\[\]", \[visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?J4, ?K4, ?L4)

| ?J4 | ?K4 | ?L4 |
| --- | --- | --- |
| \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?M4 | ?M4 |

### cases:reach(\[green(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], ?N4)

| ?N4 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[blue(beetle), visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\])

Yes.

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], ?O4)

| ?O4 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle), beautiful(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], ?P4)

| ?P4 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[blue(beetle), visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\])

Yes.

### cases:reach(\[beautiful(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], ?Q4)

| ?Q4 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[blue(beetle), visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\])

Yes.

### cases:reach(\[blue(beetle)\], \[blue(beetle), visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], ?R4)

| ?R4 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[blue(beetle), visible(beetle), green(beetle), nice(beetle), beautiful(beetle)\], ?S4)

| ?S4 |
| --- |
| "\[\]" |

### cases:solve(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], none)

Yes.

### cases:next(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], ?T4)

| ?T4 |
| --- |
| cases:unit(never beautiful(beetle)) |
| cases:split(never beautiful(beetle)) |

### cases:member("\[\]", \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", "\[\]")

No.

### cases:member(\[?U4\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

| ?U4 |
| --- |
| never beautiful(beetle) |

### cases:member(\[?V4\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?W4\], \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?X4\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?Y4\], \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?Z4\], \[\[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?A5\], \[\[visible(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?B5\], "\[\]")

No answers.

### cases:step(cases:unit(never beautiful(beetle)), \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], none)

Yes.

### cases:opposite(never beautiful(beetle), ?C5)

| ?C5 |
| --- |
| beautiful(beetle) |

### cases:branch(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), none)

Yes.

### cases:assume(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?D5)

| ?D5 |
| --- |
| \[\[never blue(beetle)\], \[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[never beautiful(beetle)\])

Yes.

### cases:member(never beautiful(beetle), "\[\]")

No.

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?E5)

| ?E5 |
| --- |
| \[\[never blue(beetle)\], \[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:member(never beautiful(beetle), \[never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], beautiful(beetle), ?F5)

| ?F5 |
| --- |
| \[never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], beautiful(beetle), ?G5)

| ?G5 |
| --- |
| \[never blue(beetle)\] |

### cases:without("\[\]", beautiful(beetle), ?H5)

| ?H5 |
| --- |
| "\[\]" |

### cases:assume(\[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?I5)

| ?I5 |
| --- |
| \[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[beautiful(beetle), never nice(beetle)\])

No.

### cases:member(never beautiful(beetle), \[never nice(beetle)\])

No.

### cases:without(\[beautiful(beetle), never nice(beetle)\], beautiful(beetle), ?J5)

| ?J5 |
| --- |
| \[never nice(beetle)\] |

### cases:without(\[never nice(beetle)\], beautiful(beetle), ?K5)

| ?K5 |
| --- |
| \[never nice(beetle)\] |

### cases:assume(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?L5)

| ?L5 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[nice(beetle), never green(beetle)\])

No.

### cases:member(never beautiful(beetle), \[never green(beetle)\])

No.

### cases:without(\[nice(beetle), never green(beetle)\], beautiful(beetle), ?M5)

| ?M5 |
| --- |
| \[nice(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], beautiful(beetle), ?N5)

| ?N5 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?O5)

| ?O5 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never beautiful(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], beautiful(beetle), ?P5)

| ?P5 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], beautiful(beetle), ?Q5)

| ?Q5 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?R5)

| ?R5 |
| --- |
| \[\[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[visible(beetle), never green(beetle)\])

No.

### cases:without(\[visible(beetle), never green(beetle)\], beautiful(beetle), ?S5)

| ?S5 |
| --- |
| \[visible(beetle), never green(beetle)\] |

### cases:assume(\[\[visible(beetle), never blue(beetle)\]\], never beautiful(beetle), beautiful(beetle), ?T5)

| ?T5 |
| --- |
| \[\[visible(beetle), never blue(beetle)\]\] |

### cases:member(never beautiful(beetle), \[visible(beetle), never blue(beetle)\])

No.

### cases:without(\[visible(beetle), never blue(beetle)\], beautiful(beetle), ?U5)

| ?U5 |
| --- |
| \[visible(beetle), never blue(beetle)\] |

### cases:assume("\[\]", never beautiful(beetle), beautiful(beetle), ?V5)

| ?V5 |
| --- |
| "\[\]" |

### cases:solve(\[\[never blue(beetle)\], \[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], ?W5)

| ?W5 |
| --- |
| none |

### cases:next(\[\[never blue(beetle)\], \[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], ?X5)

| ?X5 |
| --- |
| cases:unit(never blue(beetle)) |
| cases:unit(never nice(beetle)) |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle)\], \[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

No.

### cases:member(\[?Y5\], \[\[never blue(beetle)\], \[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

| ?Y5 |
| --- |
| never blue(beetle) |
| never nice(beetle) |

### cases:member(\[?Z5\], \[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\])

| ?Z5 |
| --- |
| never nice(beetle) |

### cases:step(cases:unit(never blue(beetle)), \[\[never blue(beetle)\], \[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], ?A6)

| ?A6 |
| --- |
| none |

### cases:opposite(never blue(beetle), ?B6)

| ?B6 |
| --- |
| blue(beetle) |

### cases:branch(\[\[never blue(beetle)\], \[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], never blue(beetle), blue(beetle), ?C6)

| ?C6 |
| --- |
| none |

### cases:assume(\[\[never blue(beetle)\], \[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], never blue(beetle), blue(beetle), ?D6)

| ?D6 |
| --- |
| \[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\] |

### cases:member(never blue(beetle), \[never blue(beetle)\])

Yes.

### cases:member(never blue(beetle), "\[\]")

No.

### cases:assume(\[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], never blue(beetle), blue(beetle), ?E6)

| ?E6 |
| --- |
| \[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\] |

### cases:member(never blue(beetle), \[never nice(beetle)\])

No.

### cases:without(\[never nice(beetle)\], blue(beetle), ?F6)

| ?F6 |
| --- |
| \[never nice(beetle)\] |

### cases:without("\[\]", blue(beetle), ?G6)

| ?G6 |
| --- |
| "\[\]" |

### cases:assume(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], never blue(beetle), blue(beetle), ?H6)

| ?H6 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\] |

### cases:member(never blue(beetle), \[nice(beetle), never green(beetle)\])

No.

### cases:member(never blue(beetle), \[never green(beetle)\])

No.

### cases:without(\[nice(beetle), never green(beetle)\], blue(beetle), ?I6)

| ?I6 |
| --- |
| \[nice(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], blue(beetle), ?J6)

| ?J6 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], never blue(beetle), blue(beetle), ?K6)

| ?K6 |
| --- |
| \[\[green(beetle)\], \[visible(beetle), never green(beetle)\]\] |

### cases:member(never blue(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never blue(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], blue(beetle), ?L6)

| ?L6 |
| --- |
| \[green(beetle)\] |

### cases:without(\[blue(beetle)\], blue(beetle), ?M6)

| ?M6 |
| --- |
| "\[\]" |

### cases:assume(\[\[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\]\], never blue(beetle), blue(beetle), ?N6)

| ?N6 |
| --- |
| \[\[visible(beetle), never green(beetle)\]\] |

### cases:member(never blue(beetle), \[visible(beetle), never green(beetle)\])

No.

### cases:without(\[visible(beetle), never green(beetle)\], blue(beetle), ?O6)

| ?O6 |
| --- |
| \[visible(beetle), never green(beetle)\] |

### cases:assume(\[\[visible(beetle), never blue(beetle)\]\], never blue(beetle), blue(beetle), ?P6)

| ?P6 |
| --- |
| "\[\]" |

### cases:member(never blue(beetle), \[visible(beetle), never blue(beetle)\])

Yes.

### cases:assume("\[\]", never blue(beetle), blue(beetle), ?Q6)

| ?Q6 |
| --- |
| "\[\]" |

### cases:solve(\[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\], ?R6)

| ?R6 |
| --- |
| none |

### cases:next(\[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\], ?S6)

| ?S6 |
| --- |
| cases:unit(never nice(beetle)) |
| cases:unit(green(beetle)) |
| cases:split(never nice(beetle)) |

### cases:member("\[\]", \[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\])

No.

### cases:member("\[\]", \[\[nice(beetle), never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle)\], \[visible(beetle), never green(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never green(beetle)\]\])

No.

### cases:member(\[?T6\], \[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\])

| ?T6 |
| --- |
| never nice(beetle) |
| green(beetle) |

### cases:member(\[?U6\], \[\[nice(beetle), never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\])

| ?U6 |
| --- |
| green(beetle) |

### cases:member(\[?V6\], \[\[green(beetle)\], \[visible(beetle), never green(beetle)\]\])

| ?V6 |
| --- |
| green(beetle) |

### cases:member(\[?W6\], \[\[visible(beetle), never green(beetle)\]\])

No answers.

### cases:step(cases:unit(never nice(beetle)), \[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\], ?X6)

| ?X6 |
| --- |
| none |

### cases:opposite(never nice(beetle), ?Y6)

| ?Y6 |
| --- |
| nice(beetle) |

### cases:branch(\[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\], never nice(beetle), nice(beetle), ?Z6)

| ?Z6 |
| --- |
| none |

### cases:assume(\[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\], never nice(beetle), nice(beetle), ?A7)

| ?A7 |
| --- |
| \[\[never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\] |

### cases:member(never nice(beetle), \[never nice(beetle)\])

Yes.

### cases:member(never nice(beetle), "\[\]")

No.

### cases:assume(\[\[nice(beetle), never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\], never nice(beetle), nice(beetle), ?B7)

| ?B7 |
| --- |
| \[\[never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\] |

### cases:member(never nice(beetle), \[nice(beetle), never green(beetle)\])

No.

### cases:member(never nice(beetle), \[never green(beetle)\])

No.

### cases:without(\[nice(beetle), never green(beetle)\], nice(beetle), ?C7)

| ?C7 |
| --- |
| \[never green(beetle)\] |

### cases:without(\[never green(beetle)\], nice(beetle), ?D7)

| ?D7 |
| --- |
| \[never green(beetle)\] |

### cases:without("\[\]", nice(beetle), ?E7)

| ?E7 |
| --- |
| "\[\]" |

### cases:assume(\[\[green(beetle)\], \[visible(beetle), never green(beetle)\]\], never nice(beetle), nice(beetle), ?F7)

| ?F7 |
| --- |
| \[\[green(beetle)\], \[visible(beetle), never green(beetle)\]\] |

### cases:member(never nice(beetle), \[green(beetle)\])

No.

### cases:without(\[green(beetle)\], nice(beetle), ?G7)

| ?G7 |
| --- |
| \[green(beetle)\] |

### cases:assume(\[\[visible(beetle), never green(beetle)\]\], never nice(beetle), nice(beetle), ?H7)

| ?H7 |
| --- |
| \[\[visible(beetle), never green(beetle)\]\] |

### cases:member(never nice(beetle), \[visible(beetle), never green(beetle)\])

No.

### cases:without(\[visible(beetle), never green(beetle)\], nice(beetle), ?I7)

| ?I7 |
| --- |
| \[visible(beetle), never green(beetle)\] |

### cases:assume("\[\]", never nice(beetle), nice(beetle), ?J7)

| ?J7 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\], ?K7)

| ?K7 |
| --- |
| none |

### cases:next(\[\[never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\], ?L7)

| ?L7 |
| --- |
| cases:unit(never green(beetle)) |
| cases:unit(green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\])

No.

### cases:member(\[?M7\], \[\[never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\])

| ?M7 |
| --- |
| never green(beetle) |
| green(beetle) |

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\], ?N7)

| ?N7 |
| --- |
| none |

### cases:opposite(never green(beetle), ?O7)

| ?O7 |
| --- |
| green(beetle) |

### cases:branch(\[\[never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\], never green(beetle), green(beetle), ?P7)

| ?P7 |
| --- |
| none |

### cases:assume(\[\[never green(beetle)\], \[green(beetle)\], \[visible(beetle), never green(beetle)\]\], never green(beetle), green(beetle), ?Q7)

| ?Q7 |
| --- |
| \["\[\]"\] |

### cases:member(never green(beetle), \[never green(beetle)\])

Yes.

### cases:member(never green(beetle), "\[\]")

No.

### cases:assume(\[\[green(beetle)\], \[visible(beetle), never green(beetle)\]\], never green(beetle), green(beetle), ?R7)

| ?R7 |
| --- |
| \["\[\]"\] |

### cases:member(never green(beetle), \[green(beetle)\])

No.

### cases:without(\[green(beetle)\], green(beetle), ?S7)

| ?S7 |
| --- |
| "\[\]" |

### cases:without("\[\]", green(beetle), ?T7)

| ?T7 |
| --- |
| "\[\]" |

### cases:assume(\[\[visible(beetle), never green(beetle)\]\], never green(beetle), green(beetle), ?U7)

| ?U7 |
| --- |
| "\[\]" |

### cases:member(never green(beetle), \[visible(beetle), never green(beetle)\])

Yes.

### cases:assume("\[\]", never green(beetle), green(beetle), ?V7)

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

### cases:possible(nice(?B8))

| ?B8 |
| --- |
| beetle |

### cases:possible(blue(?C8))

| ?C8 |
| --- |
| beetle |

### beautiful(?D8)

No answers.

### nice(?E8)

No answers.

### visible(?F8)

No answers.

### question 2(?G8)

| ?G8 |
| --- |
| beetle |

### certain visible(?H8)

| ?H8 |
| --- |
| beetle |

### cases:possible(visible(?I8))

| ?I8 |
| --- |
| beetle |

### cases:connected(visible(beetle), ?J8)

| ?J8 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:reach(\[visible(beetle)\], "\[\]", ?K8)

| ?K8 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:collect(\[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\], "\[\]", "\[\]", ?L8, ?M8, ?N8)

| ?L8 | ?M8 | ?N8 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), visible(beetle), blue(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))], ...O8]` | ?O8 |

### cases:known(\[visible(beetle), never blue(beetle)\], "\[\]")

No.

### cases:atoms(\[visible(beetle), never blue(beetle)\], "\[\]", ?P8)

| ?P8 |
| --- |
| \[visible(beetle), blue(beetle)\] |

### cases:collect(\[\[visible(beetle), never green(beetle)\]\], "\[\]", \[visible(beetle), blue(beetle)\], ?Q8, ?R8, ?S8)

| ?Q8 | ?R8 | ?S8 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), visible(beetle), blue(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))], ...T8]` | ?T8 |

### cases:known(\[visible(beetle), never green(beetle)\], "\[\]")

No.

### cases:atoms(\[visible(beetle), never green(beetle)\], \[visible(beetle), blue(beetle)\], ?U8)

| ?U8 |
| --- |
| \[visible(beetle), green(beetle), visible(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[visible(beetle), blue(beetle)\], ?V8)

| ?V8 |
| --- |
| \[green(beetle), visible(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[visible(beetle), blue(beetle)\], ?W8)

| ?W8 |
| --- |
| \[visible(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[visible(beetle), green(beetle), visible(beetle), blue(beetle)\], ?X8, ?Y8, ?Z8)

| ?X8 | ?Y8 | ?Z8 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), visible(beetle), blue(beetle)\] | ?A9 | ?A9 |

### cases:reach(\[visible(beetle), green(beetle), visible(beetle), blue(beetle)\], \[visible(beetle)\], ?B9)

| ?B9 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(visible(beetle), \[visible(beetle)\])

Yes.

### cases:reach(\[green(beetle), visible(beetle), blue(beetle)\], \[visible(beetle)\], ?C9)

| ?C9 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(green(beetle), \[visible(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\]\], \[visible(beetle)\], \[visible(beetle), blue(beetle)\], ?D9, ?E9, ?F9)

| ?D9 | ?E9 | ?F9 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))], ...G9]` | ?G9 |

### cases:known(\[green(beetle), blue(beetle)\], \[visible(beetle)\])

No.

### cases:member(blue(beetle), \[visible(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[visible(beetle), blue(beetle)\], ?H9)

| ?H9 |
| --- |
| \[green(beetle), blue(beetle), visible(beetle), blue(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[visible(beetle), blue(beetle)\], ?I9)

| ?I9 |
| --- |
| \[blue(beetle), visible(beetle), blue(beetle)\] |

### cases:collect(\[\[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\]\], \[visible(beetle)\], \[green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?J9, ?K9, ?L9)

| ?J9 | ?K9 | ?L9 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | `[[struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))], ...M9]` | ?M9 |

### cases:known(\[nice(beetle), never green(beetle)\], \[visible(beetle)\])

No.

### cases:member(nice(beetle), \[visible(beetle)\])

No.

### cases:atoms(\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?N9)

| ?N9 |
| --- |
| \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?O9)

| ?O9 |
| --- |
| \[green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?P9)

| ?P9 |
| --- |
| \[green(beetle), blue(beetle), visible(beetle), blue(beetle)\] |

### cases:collect(\[\[visible(beetle), never green(beetle)\]\], \[visible(beetle)\], \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?Q9, ?R9, ?S9)

| ?Q9 | ?R9 | ?S9 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | ?T9 | ?T9 |

### cases:known(\[visible(beetle), never green(beetle)\], \[visible(beetle)\])

Yes.

### cases:collect("\[\]", \[visible(beetle)\], \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?U9, ?V9, ?W9)

| ?U9 | ?V9 | ?W9 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | ?X9 | ?X9 |

### cases:reach(\[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[green(beetle), visible(beetle)\], ?Y9)

| ?Y9 |
| --- |
| \[\[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(nice(beetle), \[green(beetle), visible(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\]\], \[green(beetle), visible(beetle)\], \[green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?Z9, ?A10, ?B10)

| ?Z9 | ?A10 | ?B10 |
| --- | --- | --- |
| \[beautiful(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))], ...C10]` | ?C10 |

### cases:known(\[beautiful(beetle), never nice(beetle)\], \[green(beetle), visible(beetle)\])

No.

### cases:member(beautiful(beetle), \[green(beetle), visible(beetle)\])

No.

### cases:member(beautiful(beetle), \[visible(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never nice(beetle)\], \[green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?D10)

| ?D10 |
| --- |
| \[beautiful(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] |

### cases:atoms(\[never nice(beetle)\], \[green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?E10)

| ?E10 |
| --- |
| \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?F10)

| ?F10 |
| --- |
| \[green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] |

### cases:collect(\[\[nice(beetle), never green(beetle)\]\], \[green(beetle), visible(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?G10, ?H10, ?I10)

| ?G10 | ?H10 | ?I10 |
| --- | --- | --- |
| \[beautiful(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | ?J10 | ?J10 |

### cases:known(\[nice(beetle), never green(beetle)\], \[green(beetle), visible(beetle)\])

Yes.

### cases:member(green(beetle), \[green(beetle), visible(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), visible(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?K10, ?L10, ?M10)

| ?K10 | ?L10 | ?M10 |
| --- | --- | --- |
| \[beautiful(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | ?N10 | ?N10 |

### cases:reach(\[beautiful(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[nice(beetle), green(beetle), visible(beetle)\], ?O10)

| ?O10 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(beautiful(beetle), \[nice(beetle), green(beetle), visible(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], \[nice(beetle), green(beetle), visible(beetle)\], \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?P10, ?Q10, ?R10)

| ?P10 | ?Q10 | ?R10 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], ...S10]` | ?S10 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[nice(beetle), green(beetle), visible(beetle)\])

No.

### cases:member(blue(beetle), \[nice(beetle), green(beetle), visible(beetle)\])

No.

### cases:member(blue(beetle), \[green(beetle), visible(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never blue(beetle)\], \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?T10)

| ?T10 |
| --- |
| \[beautiful(beetle), blue(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?U10)

| ?U10 |
| --- |
| \[blue(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?V10)

| ?V10 |
| --- |
| \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] |

### cases:collect(\[\[beautiful(beetle), never nice(beetle)\]\], \[nice(beetle), green(beetle), visible(beetle)\], \[beautiful(beetle), blue(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?W10, ?X10, ?Y10)

| ?W10 | ?X10 | ?Y10 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | ?Z10 | ?Z10 |

### cases:known(\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), green(beetle), visible(beetle)\])

Yes.

### cases:member(nice(beetle), \[nice(beetle), green(beetle), visible(beetle)\])

Yes.

### cases:collect("\[\]", \[nice(beetle), green(beetle), visible(beetle)\], \[beautiful(beetle), blue(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?A11, ?B11, ?C11)

| ?A11 | ?B11 | ?C11 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | ?D11 | ?D11 |

### cases:reach(\[beautiful(beetle), blue(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], ?E11)

| ?E11 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\])

Yes.

### cases:reach(\[blue(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], ?F11)

| ?F11 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?G11, ?H11, ?I11)

| ?G11 | ?H11 | ?I11 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | ?J11 | ?J11 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?K11, ?L11, ?M11)

| ?K11 | ?L11 | ?M11 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | ?N11 | ?N11 |

### cases:known(\[green(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\])

Yes.

### cases:member(green(beetle), \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\])

Yes.

### cases:member(green(beetle), \[nice(beetle), green(beetle), visible(beetle)\])

Yes.

### cases:collect(\[\[visible(beetle), never blue(beetle)\]\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?O11, ?P11, ?Q11)

| ?O11 | ?P11 | ?Q11 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | ?R11 | ?R11 |

### cases:known(\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\])

Yes.

### cases:member(visible(beetle), \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\])

Yes.

### cases:member(visible(beetle), \[nice(beetle), green(beetle), visible(beetle)\])

Yes.

### cases:member(visible(beetle), \[green(beetle), visible(beetle)\])

Yes.

### cases:collect("\[\]", \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], ?S11, ?T11, ?U11)

| ?S11 | ?T11 | ?U11 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\] | ?V11 | ?V11 |

### cases:reach(\[nice(beetle), green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[blue(beetle), beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], ?W11)

| ?W11 |
| --- |
| "\[\]" |

### cases:member(nice(beetle), \[blue(beetle), beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\])

Yes.

### cases:member(nice(beetle), \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\])

Yes.

### cases:reach(\[green(beetle), green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[blue(beetle), beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], ?X11)

| ?X11 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[blue(beetle), beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\])

Yes.

### cases:reach(\[green(beetle), blue(beetle), visible(beetle), blue(beetle)\], \[blue(beetle), beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], ?Y11)

| ?Y11 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle), visible(beetle), blue(beetle)\], \[blue(beetle), beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], ?Z11)

| ?Z11 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[blue(beetle), beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\])

Yes.

### cases:reach(\[visible(beetle), blue(beetle)\], \[blue(beetle), beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], ?A12)

| ?A12 |
| --- |
| "\[\]" |

### cases:member(visible(beetle), \[blue(beetle), beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\])

Yes.

### cases:reach(\[blue(beetle)\], \[blue(beetle), beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], ?B12)

| ?B12 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[blue(beetle), beautiful(beetle), nice(beetle), green(beetle), visible(beetle)\], ?C12)

| ?C12 |
| --- |
| "\[\]" |

### cases:solve(\[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], none)

Yes.

### cases:next(\[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], ?D12)

| ?D12 |
| --- |
| cases:unit(never visible(beetle)) |
| cases:split(never visible(beetle)) |

### cases:member("\[\]", \[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member(\[?E12\], \[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

| ?E12 |
| --- |
| never visible(beetle) |

### cases:member(\[?F12\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?G12\], \[\[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?H12\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?I12\], \[\[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?J12\], \[\[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?K12\], \[\[beautiful(beetle), never blue(beetle)\]\])

No answers.

### cases:step(cases:unit(never visible(beetle)), \[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], none)

Yes.

### cases:opposite(never visible(beetle), ?L12)

| ?L12 |
| --- |
| visible(beetle) |

### cases:branch(\[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never visible(beetle), visible(beetle), none)

Yes.

### cases:assume(\[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never visible(beetle), visible(beetle), ?M12)

| ?M12 |
| --- |
| \[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never visible(beetle), \[never visible(beetle)\])

Yes.

### cases:member(never visible(beetle), "\[\]")

No.

### cases:assume(\[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never visible(beetle), visible(beetle), ?N12)

| ?N12 |
| --- |
| \[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never visible(beetle), \[visible(beetle), never blue(beetle)\])

No.

### cases:member(never visible(beetle), \[never blue(beetle)\])

No.

### cases:without(\[visible(beetle), never blue(beetle)\], visible(beetle), ?O12)

| ?O12 |
| --- |
| \[never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], visible(beetle), ?P12)

| ?P12 |
| --- |
| \[never blue(beetle)\] |

### cases:without("\[\]", visible(beetle), ?Q12)

| ?Q12 |
| --- |
| "\[\]" |

### cases:assume(\[\[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never visible(beetle), visible(beetle), ?R12)

| ?R12 |
| --- |
| \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never visible(beetle), \[visible(beetle), never green(beetle)\])

No.

### cases:member(never visible(beetle), \[never green(beetle)\])

No.

### cases:without(\[visible(beetle), never green(beetle)\], visible(beetle), ?S12)

| ?S12 |
| --- |
| \[never green(beetle)\] |

### cases:without(\[never green(beetle)\], visible(beetle), ?T12)

| ?T12 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never visible(beetle), visible(beetle), ?U12)

| ?U12 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never visible(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never visible(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], visible(beetle), ?V12)

| ?V12 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], visible(beetle), ?W12)

| ?W12 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never visible(beetle), visible(beetle), ?X12)

| ?X12 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never visible(beetle), \[nice(beetle), never green(beetle)\])

No.

### cases:without(\[nice(beetle), never green(beetle)\], visible(beetle), ?Y12)

| ?Y12 |
| --- |
| \[nice(beetle), never green(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never visible(beetle), visible(beetle), ?Z12)

| ?Z12 |
| --- |
| \[\[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never visible(beetle), \[beautiful(beetle), never nice(beetle)\])

No.

### cases:member(never visible(beetle), \[never nice(beetle)\])

No.

### cases:without(\[beautiful(beetle), never nice(beetle)\], visible(beetle), ?A13)

| ?A13 |
| --- |
| \[beautiful(beetle), never nice(beetle)\] |

### cases:without(\[never nice(beetle)\], visible(beetle), ?B13)

| ?B13 |
| --- |
| \[never nice(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\]\], never visible(beetle), visible(beetle), ?C13)

| ?C13 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never visible(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], visible(beetle), ?D13)

| ?D13 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:assume("\[\]", never visible(beetle), visible(beetle), ?E13)

| ?E13 |
| --- |
| "\[\]" |

### cases:solve(\[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], ?F13)

| ?F13 |
| --- |
| none |

### cases:next(\[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], ?G13)

| ?G13 |
| --- |
| cases:unit(never blue(beetle)) |
| cases:unit(never green(beetle)) |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member(\[?H13\], \[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

| ?H13 |
| --- |
| never blue(beetle) |
| never green(beetle) |

### cases:member(\[?I13\], \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

| ?I13 |
| --- |
| never green(beetle) |

### cases:step(cases:unit(never blue(beetle)), \[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], ?J13)

| ?J13 |
| --- |
| none |

### cases:branch(\[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never blue(beetle), blue(beetle), ?K13)

| ?K13 |
| --- |
| none |

### cases:assume(\[\[never blue(beetle)\], \[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never blue(beetle), blue(beetle), ?L13)

| ?L13 |
| --- |
| \[\[never green(beetle)\], \[green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never blue(beetle), blue(beetle), ?M13)

| ?M13 |
| --- |
| \[\[never green(beetle)\], \[green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never blue(beetle), blue(beetle), ?N13)

| ?N13 |
| --- |
| \[\[green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never blue(beetle), blue(beetle), ?O13)

| ?O13 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never blue(beetle), blue(beetle), ?P13)

| ?P13 |
| --- |
| \[\[beautiful(beetle), never nice(beetle)\]\] |

### cases:member(never blue(beetle), \[beautiful(beetle), never nice(beetle)\])

No.

### cases:without(\[beautiful(beetle), never nice(beetle)\], blue(beetle), ?Q13)

| ?Q13 |
| --- |
| \[beautiful(beetle), never nice(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\]\], never blue(beetle), blue(beetle), ?R13)

| ?R13 |
| --- |
| "\[\]" |

### cases:member(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

Yes.

### cases:solve(\[\[never green(beetle)\], \[green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?S13)

| ?S13 |
| --- |
| none |

### cases:next(\[\[never green(beetle)\], \[green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?T13)

| ?T13 |
| --- |
| cases:unit(never green(beetle)) |
| cases:unit(green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member("\[\]", \[\[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member(\[?U13\], \[\[never green(beetle)\], \[green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

| ?U13 |
| --- |
| never green(beetle) |
| green(beetle) |

### cases:member(\[?V13\], \[\[green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

| ?V13 |
| --- |
| green(beetle) |

### cases:member(\[?W13\], \[\[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No answers.

### cases:member(\[?X13\], \[\[beautiful(beetle), never nice(beetle)\]\])

No answers.

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?Y13)

| ?Y13 |
| --- |
| none |

### cases:branch(\[\[never green(beetle)\], \[green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never green(beetle), green(beetle), ?Z13)

| ?Z13 |
| --- |
| none |

### cases:assume(\[\[never green(beetle)\], \[green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never green(beetle), green(beetle), ?A14)

| ?A14 |
| --- |
| \["\[\]", \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never green(beetle), green(beetle), ?B14)

| ?B14 |
| --- |
| \["\[\]", \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never green(beetle), green(beetle), ?C14)

| ?C14 |
| --- |
| \[\[beautiful(beetle), never nice(beetle)\]\] |

### cases:member(never green(beetle), \[nice(beetle), never green(beetle)\])

Yes.

### cases:assume(\[\[beautiful(beetle), never nice(beetle)\]\], never green(beetle), green(beetle), ?D14)

| ?D14 |
| --- |
| \[\[beautiful(beetle), never nice(beetle)\]\] |

### cases:member(never green(beetle), \[beautiful(beetle), never nice(beetle)\])

No.

### cases:member(never green(beetle), \[never nice(beetle)\])

No.

### cases:without(\[beautiful(beetle), never nice(beetle)\], green(beetle), ?E14)

| ?E14 |
| --- |
| \[beautiful(beetle), never nice(beetle)\] |

### cases:without(\[never nice(beetle)\], green(beetle), ?F14)

| ?F14 |
| --- |
| \[never nice(beetle)\] |

### cases:solve(\["\[\]", \[beautiful(beetle), never nice(beetle)\]\], ?G14)

| ?G14 |
| --- |
| none |

### cases:next(\["\[\]", \[beautiful(beetle), never nice(beetle)\]\], ?H14)

| ?H14 |
| --- |
| empty |

### cases:member("\[\]", \["\[\]", \[beautiful(beetle), never nice(beetle)\]\])

Yes.

### cases:member(\[?I14\], \["\[\]", \[beautiful(beetle), never nice(beetle)\]\])

No answers.

### cases:step(empty, \["\[\]", \[beautiful(beetle), never nice(beetle)\]\], ?J14)

| ?J14 |
| --- |
| none |

### question 3(?K14, ?L14)

| ?K14 | ?L14 |
| --- | --- |
| beetle | \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] |

### `open_case(struct('$md:nice', M14), N14)`

| ?M14 | ?N14 |
| --- | --- |
| beetle | \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] |

### cases:connected(nice(beetle), ?O14)

| ?O14 |
| --- |
| \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:reach(\[nice(beetle)\], "\[\]", ?P14)

| ?P14 |
| --- |
| \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:collect(\[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\]\], "\[\]", "\[\]", ?Q14, ?R14, ?S14)

| ?Q14 | ?R14 | ?S14 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), beautiful(beetle), nice(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))], ...T14]` | ?T14 |

### cases:atoms(\[beautiful(beetle), never nice(beetle)\], "\[\]", ?U14)

| ?U14 |
| --- |
| \[beautiful(beetle), nice(beetle)\] |

### cases:atoms(\[never nice(beetle)\], "\[\]", ?V14)

| ?V14 |
| --- |
| \[nice(beetle)\] |

### cases:collect(\[\[nice(beetle), never green(beetle)\]\], "\[\]", \[beautiful(beetle), nice(beetle)\], ?W14, ?X14, ?Y14)

| ?W14 | ?X14 | ?Y14 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), beautiful(beetle), nice(beetle)\] | `[[struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))], ...Z14]` | ?Z14 |

### cases:known(\[nice(beetle), never green(beetle)\], "\[\]")

No.

### cases:atoms(\[nice(beetle), never green(beetle)\], \[beautiful(beetle), nice(beetle)\], ?A15)

| ?A15 |
| --- |
| \[nice(beetle), green(beetle), beautiful(beetle), nice(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[beautiful(beetle), nice(beetle)\], ?B15)

| ?B15 |
| --- |
| \[green(beetle), beautiful(beetle), nice(beetle)\] |

### cases:atoms("\[\]", \[beautiful(beetle), nice(beetle)\], ?C15)

| ?C15 |
| --- |
| \[beautiful(beetle), nice(beetle)\] |

### cases:collect("\[\]", "\[\]", \[nice(beetle), green(beetle), beautiful(beetle), nice(beetle)\], ?D15, ?E15, ?F15)

| ?D15 | ?E15 | ?F15 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), beautiful(beetle), nice(beetle)\] | ?G15 | ?G15 |

### cases:reach(\[nice(beetle), green(beetle), beautiful(beetle), nice(beetle)\], \[nice(beetle)\], ?H15)

| ?H15 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(nice(beetle), \[nice(beetle)\])

Yes.

### cases:reach(\[green(beetle), beautiful(beetle), nice(beetle)\], \[nice(beetle)\], ?I15)

| ?I15 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(green(beetle), \[nice(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\]\], \[nice(beetle)\], \[beautiful(beetle), nice(beetle)\], ?J15, ?K15, ?L15)

| ?J15 | ?K15 | ?L15 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))], ...M15]` | ?M15 |

### cases:known(\[green(beetle), blue(beetle)\], \[nice(beetle)\])

No.

### cases:member(blue(beetle), \[nice(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle)\], ?N15)

| ?N15 |
| --- |
| \[green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[beautiful(beetle), nice(beetle)\], ?O15)

| ?O15 |
| --- |
| \[blue(beetle), beautiful(beetle), nice(beetle)\] |

### cases:collect(\[\[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\]\], \[nice(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?P15, ?Q15, ?R15)

| ?P15 | ?Q15 | ?R15 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))], ...S15]` | ?S15 |

### cases:known(\[nice(beetle), never green(beetle)\], \[nice(beetle)\])

Yes.

### cases:collect(\[\[visible(beetle), never green(beetle)\]\], \[nice(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?T15, ?U15, ?V15)

| ?T15 | ?U15 | ?V15 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))], ...W15]` | ?W15 |

### cases:known(\[visible(beetle), never green(beetle)\], \[nice(beetle)\])

No.

### cases:member(visible(beetle), \[nice(beetle)\])

No.

### cases:atoms(\[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?X15)

| ?X15 |
| --- |
| \[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?Y15)

| ?Y15 |
| --- |
| \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?Z15)

| ?Z15 |
| --- |
| \[green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] |

### cases:collect("\[\]", \[nice(beetle)\], \[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?A16, ?B16, ?C16)

| ?A16 | ?B16 | ?C16 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | ?D16 | ?D16 |

### cases:reach(\[visible(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[green(beetle), nice(beetle)\], ?E16)

| ?E16 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(visible(beetle), \[green(beetle), nice(beetle)\])

No.

### cases:collect(\[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\], \[green(beetle), nice(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?F16, ?G16, ?H16)

| ?F16 | ?G16 | ?H16 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], ...I16]` | ?I16 |

### cases:known(\[visible(beetle), never blue(beetle)\], \[green(beetle), nice(beetle)\])

No.

### cases:member(blue(beetle), \[green(beetle), nice(beetle)\])

No.

### cases:atoms(\[visible(beetle), never blue(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?J16)

| ?J16 |
| --- |
| \[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?K16)

| ?K16 |
| --- |
| \[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?L16)

| ?L16 |
| --- |
| \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] |

### cases:collect(\[\[visible(beetle), never green(beetle)\]\], \[green(beetle), nice(beetle)\], \[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?M16, ?N16, ?O16)

| ?M16 | ?N16 | ?O16 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | ?P16 | ?P16 |

### cases:known(\[visible(beetle), never green(beetle)\], \[green(beetle), nice(beetle)\])

Yes.

### cases:member(green(beetle), \[green(beetle), nice(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), nice(beetle)\], \[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?Q16, ?R16, ?S16)

| ?Q16 | ?R16 | ?S16 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | ?T16 | ?T16 |

### cases:reach(\[visible(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[visible(beetle), green(beetle), nice(beetle)\], ?U16)

| ?U16 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(visible(beetle), \[visible(beetle), green(beetle), nice(beetle)\])

Yes.

### cases:reach(\[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[visible(beetle), green(beetle), nice(beetle)\], ?V16)

| ?V16 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(blue(beetle), \[visible(beetle), green(beetle), nice(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[visible(beetle), green(beetle), nice(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?W16, ?X16, ?Y16)

| ?W16 | ?X16 | ?Y16 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], ...Z16]` | ?Z16 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[visible(beetle), green(beetle), nice(beetle)\])

No.

### cases:member(beautiful(beetle), \[visible(beetle), green(beetle), nice(beetle)\])

No.

### cases:member(beautiful(beetle), \[green(beetle), nice(beetle)\])

No.

### cases:member(beautiful(beetle), \[nice(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never blue(beetle)\], \[green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?A17)

| ?A17 |
| --- |
| \[beautiful(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[visible(beetle), green(beetle), nice(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?B17, ?C17, ?D17)

| ?B17 | ?C17 | ?D17 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | ?E17 | ?E17 |

### cases:known(\[green(beetle), blue(beetle)\], \[visible(beetle), green(beetle), nice(beetle)\])

Yes.

### cases:member(green(beetle), \[visible(beetle), green(beetle), nice(beetle)\])

Yes.

### cases:collect(\[\[visible(beetle), never blue(beetle)\]\], \[visible(beetle), green(beetle), nice(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?F17, ?G17, ?H17)

| ?F17 | ?G17 | ?H17 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | ?I17 | ?I17 |

### cases:known(\[visible(beetle), never blue(beetle)\], \[visible(beetle), green(beetle), nice(beetle)\])

Yes.

### cases:collect("\[\]", \[visible(beetle), green(beetle), nice(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?J17, ?K17, ?L17)

| ?J17 | ?K17 | ?L17 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | ?M17 | ?M17 |

### cases:reach(\[beautiful(beetle), blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[blue(beetle), visible(beetle), green(beetle), nice(beetle)\], ?N17)

| ?N17 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[blue(beetle), visible(beetle), green(beetle), nice(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], \[blue(beetle), visible(beetle), green(beetle), nice(beetle)\], \[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?O17, ?P17, ?Q17)

| ?O17 | ?P17 | ?Q17 |
| --- | --- | --- |
| \[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | ?R17 | ?R17 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[blue(beetle), visible(beetle), green(beetle), nice(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), visible(beetle), green(beetle), nice(beetle)\])

Yes.

### cases:collect(\[\[beautiful(beetle), never nice(beetle)\]\], \[blue(beetle), visible(beetle), green(beetle), nice(beetle)\], \[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?S17, ?T17, ?U17)

| ?S17 | ?T17 | ?U17 |
| --- | --- | --- |
| \[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | ?V17 | ?V17 |

### cases:known(\[beautiful(beetle), never nice(beetle)\], \[blue(beetle), visible(beetle), green(beetle), nice(beetle)\])

Yes.

### cases:member(nice(beetle), \[blue(beetle), visible(beetle), green(beetle), nice(beetle)\])

Yes.

### cases:member(nice(beetle), \[visible(beetle), green(beetle), nice(beetle)\])

Yes.

### cases:member(nice(beetle), \[green(beetle), nice(beetle)\])

Yes.

### cases:collect("\[\]", \[blue(beetle), visible(beetle), green(beetle), nice(beetle)\], \[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], ?W17, ?X17, ?Y17)

| ?W17 | ?X17 | ?Y17 |
| --- | --- | --- |
| \[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\] | ?Z17 | ?Z17 |

### cases:reach(\[blue(beetle), green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle), nice(beetle)\], ?A18)

| ?A18 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle), nice(beetle)\])

Yes.

### cases:reach(\[green(beetle), green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle), nice(beetle)\], ?B18)

| ?B18 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle), nice(beetle)\])

Yes.

### cases:member(green(beetle), \[blue(beetle), visible(beetle), green(beetle), nice(beetle)\])

Yes.

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), nice(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle), nice(beetle)\], ?C18)

| ?C18 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle), beautiful(beetle), nice(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle), nice(beetle)\], ?D18)

| ?D18 |
| --- |
| "\[\]" |

### cases:reach(\[beautiful(beetle), nice(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle), nice(beetle)\], ?E18)

| ?E18 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle), nice(beetle)\])

Yes.

### cases:reach(\[nice(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle), nice(beetle)\], ?F18)

| ?F18 |
| --- |
| "\[\]" |

### cases:member(nice(beetle), \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle), nice(beetle)\])

Yes.

### cases:reach("\[\]", \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle), nice(beetle)\], ?G18)

| ?G18 |
| --- |
| "\[\]" |

### cases:solve(\[\[never nice(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], cases:open(?H18))

| ?H18 |
| --- |
| \[never nice(beetle), never green(beetle), blue(beetle), visible(beetle), beautiful(beetle)\] |

### cases:next(\[\[never nice(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], ?I18)

| ?I18 |
| --- |
| cases:unit(never nice(beetle)) |
| cases:split(never nice(beetle)) |

### cases:member("\[\]", \[\[never nice(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member(\[?J18\], \[\[never nice(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

| ?J18 |
| --- |
| never nice(beetle) |

### cases:member(\[?K18\], \[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?L18\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?M18\], \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?N18\], \[\[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No answers.

### cases:member(\[?O18\], \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No answers.

### cases:step(cases:unit(never nice(beetle)), \[\[never nice(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], cases:open(?P18))

| ?P18 |
| --- |
| \[never nice(beetle), never green(beetle), blue(beetle), visible(beetle), beautiful(beetle)\] |

### cases:branch(\[\[never nice(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never nice(beetle), nice(beetle), cases:open(?Q18))

| ?Q18 |
| --- |
| \[never nice(beetle), never green(beetle), blue(beetle), visible(beetle), beautiful(beetle)\] |

### cases:assume(\[\[never nice(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never nice(beetle), nice(beetle), ?R18)

| ?R18 |
| --- |
| \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never nice(beetle), nice(beetle), ?S18)

| ?S18 |
| --- |
| \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never nice(beetle), \[beautiful(beetle), never nice(beetle)\])

Yes.

### cases:assume(\[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never nice(beetle), nice(beetle), ?T18)

| ?T18 |
| --- |
| \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never nice(beetle), nice(beetle), ?U18)

| ?U18 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never nice(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never nice(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], nice(beetle), ?V18)

| ?V18 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], nice(beetle), ?W18)

| ?W18 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never nice(beetle), nice(beetle), ?X18)

| ?X18 |
| --- |
| \[\[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:assume(\[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never nice(beetle), nice(beetle), ?Y18)

| ?Y18 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never nice(beetle), \[visible(beetle), never blue(beetle)\])

No.

### cases:member(never nice(beetle), \[never blue(beetle)\])

No.

### cases:without(\[visible(beetle), never blue(beetle)\], nice(beetle), ?Z18)

| ?Z18 |
| --- |
| \[visible(beetle), never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], nice(beetle), ?A19)

| ?A19 |
| --- |
| \[never blue(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\]\], never nice(beetle), nice(beetle), ?B19)

| ?B19 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never nice(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], nice(beetle), ?C19)

| ?C19 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], ?D19)

| ?D19 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), visible(beetle), beautiful(beetle)\]) |

### cases:next(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], ?E19)

| ?E19 |
| --- |
| cases:unit(never green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member(\[?F19\], \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

| ?F19 |
| --- |
| never green(beetle) |

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], ?G19)

| ?G19 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), visible(beetle), beautiful(beetle)\]) |

### cases:branch(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?H19)

| ?H19 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), visible(beetle), beautiful(beetle)\]) |

### cases:assume(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?I19)

| ?I19 |
| --- |
| \[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?J19)

| ?J19 |
| --- |
| \[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never green(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never green(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], green(beetle), ?K19)

| ?K19 |
| --- |
| \[blue(beetle)\] |

### cases:without(\[blue(beetle)\], green(beetle), ?L19)

| ?L19 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?M19)

| ?M19 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:assume(\[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?N19)

| ?N19 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never green(beetle), \[visible(beetle), never blue(beetle)\])

No.

### cases:member(never green(beetle), \[never blue(beetle)\])

No.

### cases:without(\[visible(beetle), never blue(beetle)\], green(beetle), ?O19)

| ?O19 |
| --- |
| \[visible(beetle), never blue(beetle)\] |

### cases:without(\[never blue(beetle)\], green(beetle), ?P19)

| ?P19 |
| --- |
| \[never blue(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\]\], never green(beetle), green(beetle), ?Q19)

| ?Q19 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\]\] |

### cases:member(never green(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], green(beetle), ?R19)

| ?R19 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:solve(\[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], ?S19)

| ?S19 |
| --- |
| cases:open(\[blue(beetle), visible(beetle), beautiful(beetle)\]) |

### cases:next(\[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], ?T19)

| ?T19 |
| --- |
| cases:unit(blue(beetle)) |
| cases:split(blue(beetle)) |

### cases:member("\[\]", \[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

No.

### cases:member(\[?U19\], \[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\])

| ?U19 |
| --- |
| blue(beetle) |

### cases:step(cases:unit(blue(beetle)), \[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], ?V19)

| ?V19 |
| --- |
| cases:open(\[blue(beetle), visible(beetle), beautiful(beetle)\]) |

### cases:opposite(blue(beetle), ?W19)

| ?W19 |
| --- |
| never blue(beetle) |

### cases:branch(\[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?X19)

| ?X19 |
| --- |
| cases:open(\[blue(beetle), visible(beetle), beautiful(beetle)\]) |

### cases:assume(\[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?Y19)

| ?Y19 |
| --- |
| \[\[visible(beetle)\], \[beautiful(beetle)\]\] |

### cases:member(blue(beetle), \[blue(beetle)\])

Yes.

### cases:assume(\[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?Z19)

| ?Z19 |
| --- |
| \[\[visible(beetle)\], \[beautiful(beetle)\]\] |

### cases:member(blue(beetle), \[visible(beetle), never blue(beetle)\])

No.

### cases:member(blue(beetle), \[never blue(beetle)\])

No.

### cases:without(\[visible(beetle), never blue(beetle)\], never blue(beetle), ?A20)

| ?A20 |
| --- |
| \[visible(beetle)\] |

### cases:without(\[never blue(beetle)\], never blue(beetle), ?B20)

| ?B20 |
| --- |
| "\[\]" |

### cases:without("\[\]", never blue(beetle), ?C20)

| ?C20 |
| --- |
| "\[\]" |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\]\], blue(beetle), never blue(beetle), ?D20)

| ?D20 |
| --- |
| \[\[beautiful(beetle)\]\] |

### cases:member(blue(beetle), \[beautiful(beetle), never blue(beetle)\])

No.

### cases:without(\[beautiful(beetle), never blue(beetle)\], never blue(beetle), ?E20)

| ?E20 |
| --- |
| \[beautiful(beetle)\] |

### cases:assume("\[\]", blue(beetle), never blue(beetle), ?F20)

| ?F20 |
| --- |
| "\[\]" |

### cases:solve(\[\[visible(beetle)\], \[beautiful(beetle)\]\], ?G20)

| ?G20 |
| --- |
| cases:open(\[visible(beetle), beautiful(beetle)\]) |

### cases:next(\[\[visible(beetle)\], \[beautiful(beetle)\]\], ?H20)

| ?H20 |
| --- |
| cases:unit(visible(beetle)) |
| cases:unit(beautiful(beetle)) |
| cases:split(visible(beetle)) |

### cases:member("\[\]", \[\[visible(beetle)\], \[beautiful(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle)\]\])

No.

### cases:member(\[?I20\], \[\[visible(beetle)\], \[beautiful(beetle)\]\])

| ?I20 |
| --- |
| visible(beetle) |
| beautiful(beetle) |

### cases:member(\[?J20\], \[\[beautiful(beetle)\]\])

| ?J20 |
| --- |
| beautiful(beetle) |

### cases:step(cases:unit(visible(beetle)), \[\[visible(beetle)\], \[beautiful(beetle)\]\], ?K20)

| ?K20 |
| --- |
| cases:open(\[visible(beetle), beautiful(beetle)\]) |

### cases:opposite(visible(beetle), ?L20)

| ?L20 |
| --- |
| never visible(beetle) |

### cases:branch(\[\[visible(beetle)\], \[beautiful(beetle)\]\], visible(beetle), never visible(beetle), ?M20)

| ?M20 |
| --- |
| cases:open(\[visible(beetle), beautiful(beetle)\]) |

### cases:assume(\[\[visible(beetle)\], \[beautiful(beetle)\]\], visible(beetle), never visible(beetle), ?N20)

| ?N20 |
| --- |
| \[\[beautiful(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle)\]\], visible(beetle), never visible(beetle), ?O20)

| ?O20 |
| --- |
| \[\[beautiful(beetle)\]\] |

### cases:without(\[beautiful(beetle)\], never visible(beetle), ?P20)

| ?P20 |
| --- |
| \[beautiful(beetle)\] |

### cases:without("\[\]", never visible(beetle), ?Q20)

| ?Q20 |
| --- |
| "\[\]" |

### cases:assume("\[\]", visible(beetle), never visible(beetle), ?R20)

| ?R20 |
| --- |
| "\[\]" |

### cases:solve(\[\[beautiful(beetle)\]\], ?S20)

| ?S20 |
| --- |
| cases:open(\[beautiful(beetle)\]) |

### cases:next(\[\[beautiful(beetle)\]\], ?T20)

| ?T20 |
| --- |
| cases:unit(beautiful(beetle)) |
| cases:split(beautiful(beetle)) |

### cases:step(cases:unit(beautiful(beetle)), \[\[beautiful(beetle)\]\], ?U20)

| ?U20 |
| --- |
| cases:open(\[beautiful(beetle)\]) |

### cases:opposite(beautiful(beetle), ?V20)

| ?V20 |
| --- |
| never beautiful(beetle) |

### cases:branch(\[\[beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?W20)

| ?W20 |
| --- |
| cases:open(\[beautiful(beetle)\]) |

### cases:assume(\[\[beautiful(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?X20)

| ?X20 |
| --- |
| "\[\]" |

### cases:assume("\[\]", beautiful(beetle), never beautiful(beetle), ?Y20)

| ?Y20 |
| --- |
| "\[\]" |

### cases:solve("\[\]", ?Z20)

| ?Z20 |
| --- |
| cases:open("\[\]") |

### cases:member(?A21, \[never nice(beetle), never green(beetle), blue(beetle), visible(beetle), beautiful(beetle)\])

| ?A21 |
| --- |
| never nice(beetle) |
| never green(beetle) |
| blue(beetle) |
| visible(beetle) |
| beautiful(beetle) |

### cases:member(?B21, \[never green(beetle), blue(beetle), visible(beetle), beautiful(beetle)\])

| ?B21 |
| --- |
| never green(beetle) |
| blue(beetle) |
| visible(beetle) |
| beautiful(beetle) |

### cases:member(?C21, \[blue(beetle), visible(beetle), beautiful(beetle)\])

| ?C21 |
| --- |
| blue(beetle) |
| visible(beetle) |
| beautiful(beetle) |

### cases:member(?D21, \[visible(beetle), beautiful(beetle)\])

| ?D21 |
| --- |
| visible(beetle) |
| beautiful(beetle) |

### cases:member(?E21, \[beautiful(beetle)\])

| ?E21 |
| --- |
| beautiful(beetle) |

### certain beautiful(beetle)

Yes.

### cases:possible(beautiful(beetle))

Yes.

### certain visible(beetle)

Yes.

### cases:possible(visible(beetle))

Yes.

### certain nice(beetle)

No.

### cases:possible(nice(beetle))

Yes.

### cases:solve(\[\[never nice(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], none)

No.

### cases:step(cases:unit(never nice(beetle)), \[\[never nice(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], none)

No.

### cases:branch(\[\[never nice(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\]\], never nice(beetle), nice(beetle), none)

No.

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:connected(green(beetle), ?F21)

| ?F21 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:reach(\[green(beetle)\], "\[\]", ?G21)

| ?G21 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\]\], "\[\]", "\[\]", ?H21, ?I21, ?J21)

| ?H21 | ?I21 | ?J21 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))], ...K21]` | ?K21 |

### cases:known(\[green(beetle), blue(beetle)\], "\[\]")

No.

### cases:atoms(\[green(beetle), blue(beetle)\], "\[\]", ?L21)

| ?L21 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:atoms(\[blue(beetle)\], "\[\]", ?M21)

| ?M21 |
| --- |
| \[blue(beetle)\] |

### cases:collect(\[\[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\]\], "\[\]", \[green(beetle), blue(beetle)\], ?N21, ?O21, ?P21)

| ?N21 | ?O21 | ?P21 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))], ...Q21]` | ?Q21 |

### cases:atoms(\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], ?R21)

| ?R21 |
| --- |
| \[nice(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[green(beetle), blue(beetle)\], ?S21)

| ?S21 |
| --- |
| \[green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle)\], ?T21)

| ?T21 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:collect(\[\[visible(beetle), never green(beetle)\]\], "\[\]", \[nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?U21, ?V21, ?W21)

| ?U21 | ?V21 | ?W21 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))], ...X21]` | ?X21 |

### cases:atoms(\[visible(beetle), never green(beetle)\], \[nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?Y21)

| ?Y21 |
| --- |
| \[visible(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?Z21)

| ?Z21 |
| --- |
| \[green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?A22)

| ?A22 |
| --- |
| \[nice(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[visible(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?B22, ?C22, ?D22)

| ?B22 | ?C22 | ?D22 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | ?E22 | ?E22 |

### cases:reach(\[visible(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], \[green(beetle)\], ?F22)

| ?F22 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:member(visible(beetle), \[green(beetle)\])

No.

### cases:collect(\[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\], \[green(beetle)\], \[green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?G22, ?H22, ?I22)

| ?G22 | ?H22 | ?I22 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], ...J22]` | ?J22 |

### cases:known(\[visible(beetle), never blue(beetle)\], \[green(beetle)\])

No.

### cases:member(blue(beetle), \[green(beetle)\])

No.

### cases:atoms(\[visible(beetle), never blue(beetle)\], \[green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?K22)

| ?K22 |
| --- |
| \[visible(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?L22)

| ?L22 |
| --- |
| \[blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?M22)

| ?M22 |
| --- |
| \[green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:collect(\[\[visible(beetle), never green(beetle)\]\], \[green(beetle)\], \[visible(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?N22, ?O22, ?P22)

| ?N22 | ?O22 | ?P22 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | ?Q22 | ?Q22 |

### cases:known(\[visible(beetle), never green(beetle)\], \[green(beetle)\])

Yes.

### cases:member(green(beetle), \[green(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle)\], \[visible(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?R22, ?S22, ?T22)

| ?R22 | ?S22 | ?T22 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | ?U22 | ?U22 |

### cases:reach(\[visible(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], \[visible(beetle), green(beetle)\], ?V22)

| ?V22 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:member(visible(beetle), \[visible(beetle), green(beetle)\])

Yes.

### cases:reach(\[blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], \[visible(beetle), green(beetle)\], ?W22)

| ?W22 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:member(blue(beetle), \[visible(beetle), green(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[visible(beetle), green(beetle)\], \[green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?X22, ?Y22, ?Z22)

| ?X22 | ?Y22 | ?Z22 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], ...A23]` | ?A23 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[visible(beetle), green(beetle)\])

No.

### cases:member(beautiful(beetle), \[visible(beetle), green(beetle)\])

No.

### cases:member(beautiful(beetle), \[green(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never blue(beetle)\], \[green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?B23)

| ?B23 |
| --- |
| \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], \[visible(beetle), green(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?C23, ?D23, ?E23)

| ?C23 | ?D23 | ?E23 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | ?F23 | ?F23 |

### cases:known(\[green(beetle), blue(beetle)\], \[visible(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[visible(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[visible(beetle), never blue(beetle)\]\], \[visible(beetle), green(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?G23, ?H23, ?I23)

| ?G23 | ?H23 | ?I23 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | ?J23 | ?J23 |

### cases:known(\[visible(beetle), never blue(beetle)\], \[visible(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[visible(beetle), green(beetle)\], \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?K23, ?L23, ?M23)

| ?K23 | ?L23 | ?M23 |
| --- | --- | --- |
| \[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | ?N23 | ?N23 |

### cases:reach(\[beautiful(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), green(beetle)\], ?O23)

| ?O23 |
| --- |
| \[\[beautiful(beetle), never nice(beetle)\]\] |

### cases:member(beautiful(beetle), \[blue(beetle), visible(beetle), green(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], \[blue(beetle), visible(beetle), green(beetle)\], \[blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?P23, ?Q23, ?R23)

| ?P23 | ?Q23 | ?R23 |
| --- | --- | --- |
| \[beautiful(beetle), nice(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))], ...S23]` | ?S23 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[blue(beetle), visible(beetle), green(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), visible(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[beautiful(beetle), never nice(beetle)\]\], \[blue(beetle), visible(beetle), green(beetle)\], \[blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?T23, ?U23, ?V23)

| ?T23 | ?U23 | ?V23 |
| --- | --- | --- |
| \[beautiful(beetle), nice(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))], ...W23]` | ?W23 |

### cases:known(\[beautiful(beetle), never nice(beetle)\], \[blue(beetle), visible(beetle), green(beetle)\])

No.

### cases:member(nice(beetle), \[blue(beetle), visible(beetle), green(beetle)\])

No.

### cases:member(nice(beetle), \[visible(beetle), green(beetle)\])

No.

### cases:member(nice(beetle), \[green(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never nice(beetle)\], \[blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?X23)

| ?X23 |
| --- |
| \[beautiful(beetle), nice(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never nice(beetle)\], \[blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?Y23)

| ?Y23 |
| --- |
| \[nice(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?Z23)

| ?Z23 |
| --- |
| \[blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[blue(beetle), visible(beetle), green(beetle)\], \[beautiful(beetle), nice(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?A24, ?B24, ?C24)

| ?A24 | ?B24 | ?C24 |
| --- | --- | --- |
| \[beautiful(beetle), nice(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | ?D24 | ?D24 |

### cases:reach(\[beautiful(beetle), nice(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\], ?E24)

| ?E24 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\])

Yes.

### cases:reach(\[nice(beetle), blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\], ?F24)

| ?F24 |
| --- |
| "\[\]" |

### cases:member(nice(beetle), \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\]\], \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\], \[blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?G24, ?H24, ?I24)

| ?G24 | ?H24 | ?I24 |
| --- | --- | --- |
| \[blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | ?J24 | ?J24 |

### cases:known(\[beautiful(beetle), never nice(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[nice(beetle), never green(beetle)\]\], \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\], \[blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?K24, ?L24, ?M24)

| ?K24 | ?L24 | ?M24 |
| --- | --- | --- |
| \[blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | ?N24 | ?N24 |

### cases:known(\[nice(beetle), never green(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[blue(beetle), visible(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\], \[blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], ?O24, ?P24, ?Q24)

| ?O24 | ?P24 | ?Q24 |
| --- | --- | --- |
| \[blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\] | ?R24 | ?R24 |

### cases:reach(\[blue(beetle), green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], \[nice(beetle), beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\], ?S24)

| ?S24 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[nice(beetle), beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\])

Yes.

### cases:member(blue(beetle), \[beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\])

Yes.

### cases:reach(\[green(beetle), nice(beetle), green(beetle), green(beetle), blue(beetle)\], \[nice(beetle), beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\], ?T24)

| ?T24 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[nice(beetle), beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\])

Yes.

### cases:reach(\[nice(beetle), green(beetle), green(beetle), blue(beetle)\], \[nice(beetle), beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\], ?U24)

| ?U24 |
| --- |
| "\[\]" |

### cases:member(nice(beetle), \[nice(beetle), beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\])

Yes.

### cases:reach(\[green(beetle), green(beetle), blue(beetle)\], \[nice(beetle), beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\], ?V24)

| ?V24 |
| --- |
| "\[\]" |

### cases:reach(\[green(beetle), blue(beetle)\], \[nice(beetle), beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\], ?W24)

| ?W24 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle)\], \[nice(beetle), beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\], ?X24)

| ?X24 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[nice(beetle), beautiful(beetle), blue(beetle), visible(beetle), green(beetle)\], ?Y24)

| ?Y24 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], none)

No.

### cases:next(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?Z24)

| ?Z24 |
| --- |
| cases:unit(never green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member("\[\]", \[\[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member(\[?A25\], \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

| ?A25 |
| --- |
| never green(beetle) |

### cases:member(\[?B25\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No answers.

### cases:member(\[?C25\], \[\[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No answers.

### cases:member(\[?D25\], \[\[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No answers.

### cases:member(\[?E25\], \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No answers.

### cases:member(\[?F25\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No answers.

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], none)

No.

### cases:branch(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never green(beetle), green(beetle), none)

No.

### cases:assume(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never green(beetle), green(beetle), ?G25)

| ?G25 |
| --- |
| \[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never green(beetle), green(beetle), ?H25)

| ?H25 |
| --- |
| \[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never green(beetle), green(beetle), ?I25)

| ?I25 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[visible(beetle), never green(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never green(beetle), green(beetle), ?J25)

| ?J25 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never green(beetle), green(beetle), ?K25)

| ?K25 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never green(beetle), green(beetle), ?L25)

| ?L25 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:solve(\[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?M25)

| ?M25 |
| --- |
| cases:open(\[blue(beetle), visible(beetle), beautiful(beetle)\]) |

### cases:next(\[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?N25)

| ?N25 |
| --- |
| cases:unit(blue(beetle)) |
| cases:split(blue(beetle)) |

### cases:member("\[\]", \[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member(\[?O25\], \[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

| ?O25 |
| --- |
| blue(beetle) |

### cases:step(cases:unit(blue(beetle)), \[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?P25)

| ?P25 |
| --- |
| cases:open(\[blue(beetle), visible(beetle), beautiful(beetle)\]) |

### cases:branch(\[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], blue(beetle), never blue(beetle), ?Q25)

| ?Q25 |
| --- |
| cases:open(\[blue(beetle), visible(beetle), beautiful(beetle)\]) |

### cases:assume(\[\[blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], blue(beetle), never blue(beetle), ?R25)

| ?R25 |
| --- |
| \[\[visible(beetle)\], \[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[visible(beetle), never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], blue(beetle), never blue(beetle), ?S25)

| ?S25 |
| --- |
| \[\[visible(beetle)\], \[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], blue(beetle), never blue(beetle), ?T25)

| ?T25 |
| --- |
| \[\[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never nice(beetle)\]\], blue(beetle), never blue(beetle), ?U25)

| ?U25 |
| --- |
| \[\[beautiful(beetle), never nice(beetle)\]\] |

### cases:member(blue(beetle), \[beautiful(beetle), never nice(beetle)\])

No.

### cases:member(blue(beetle), \[never nice(beetle)\])

No.

### cases:without(\[beautiful(beetle), never nice(beetle)\], never blue(beetle), ?V25)

| ?V25 |
| --- |
| \[beautiful(beetle), never nice(beetle)\] |

### cases:without(\[never nice(beetle)\], never blue(beetle), ?W25)

| ?W25 |
| --- |
| \[never nice(beetle)\] |

### cases:solve(\[\[visible(beetle)\], \[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?X25)

| ?X25 |
| --- |
| cases:open(\[visible(beetle), beautiful(beetle)\]) |

### cases:next(\[\[visible(beetle)\], \[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?Y25)

| ?Y25 |
| --- |
| cases:unit(visible(beetle)) |
| cases:unit(beautiful(beetle)) |
| cases:split(visible(beetle)) |

### cases:member("\[\]", \[\[visible(beetle)\], \[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member(\[?Z25\], \[\[visible(beetle)\], \[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

| ?Z25 |
| --- |
| visible(beetle) |
| beautiful(beetle) |

### cases:member(\[?A26\], \[\[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

| ?A26 |
| --- |
| beautiful(beetle) |

### cases:step(cases:unit(visible(beetle)), \[\[visible(beetle)\], \[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?B26)

| ?B26 |
| --- |
| cases:open(\[visible(beetle), beautiful(beetle)\]) |

### cases:branch(\[\[visible(beetle)\], \[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], visible(beetle), never visible(beetle), ?C26)

| ?C26 |
| --- |
| cases:open(\[visible(beetle), beautiful(beetle)\]) |

### cases:assume(\[\[visible(beetle)\], \[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], visible(beetle), never visible(beetle), ?D26)

| ?D26 |
| --- |
| \[\[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], visible(beetle), never visible(beetle), ?E26)

| ?E26 |
| --- |
| \[\[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never nice(beetle)\]\], visible(beetle), never visible(beetle), ?F26)

| ?F26 |
| --- |
| \[\[beautiful(beetle), never nice(beetle)\]\] |

### cases:member(visible(beetle), \[beautiful(beetle), never nice(beetle)\])

No.

### cases:member(visible(beetle), \[never nice(beetle)\])

No.

### cases:without(\[beautiful(beetle), never nice(beetle)\], never visible(beetle), ?G26)

| ?G26 |
| --- |
| \[beautiful(beetle), never nice(beetle)\] |

### cases:without(\[never nice(beetle)\], never visible(beetle), ?H26)

| ?H26 |
| --- |
| \[never nice(beetle)\] |

### cases:solve(\[\[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?I26)

| ?I26 |
| --- |
| cases:open(\[beautiful(beetle)\]) |

### cases:next(\[\[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?J26)

| ?J26 |
| --- |
| cases:unit(beautiful(beetle)) |
| cases:split(beautiful(beetle)) |

### cases:step(cases:unit(beautiful(beetle)), \[\[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?K26)

| ?K26 |
| --- |
| cases:open(\[beautiful(beetle)\]) |

### cases:branch(\[\[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?L26)

| ?L26 |
| --- |
| cases:open(\[beautiful(beetle)\]) |

### cases:assume(\[\[beautiful(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?M26)

| ?M26 |
| --- |
| "\[\]" |

### cases:assume(\[\[beautiful(beetle), never nice(beetle)\]\], beautiful(beetle), never beautiful(beetle), ?N26)

| ?N26 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[beautiful(beetle), never nice(beetle)\])

Yes.

### cases:member(beautiful(beetle), \[never nice(beetle)\])

No.

### certain blue(beetle)

No.

### cases:possible(blue(beetle))

Yes.

### cases:connected(blue(beetle), ?O26)

| ?O26 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:reach(\[blue(beetle)\], "\[\]", ?P26)

| ?P26 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], "\[\]", "\[\]", ?Q26, ?R26, ?S26)

| ?Q26 | ?R26 | ?S26 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], ...T26]` | ?T26 |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\]\], "\[\]", \[beautiful(beetle), blue(beetle)\], ?U26, ?V26, ?W26)

| ?U26 | ?V26 | ?W26 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], ...X26]` | ?X26 |

### cases:collect(\[\[visible(beetle), never blue(beetle)\]\], "\[\]", \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?Y26, ?Z26, ?A27)

| ?Y26 | ?Z26 | ?A27 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], ...B27]` | ?B27 |

### cases:atoms(\[visible(beetle), never blue(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?C27)

| ?C27 |
| --- |
| \[visible(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle)\], \[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?D27)

| ?D27 |
| --- |
| \[blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[visible(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?E27, ?F27, ?G27)

| ?E27 | ?F27 | ?G27 |
| --- | --- | --- |
| \[visible(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?H27 | ?H27 |

### cases:reach(\[visible(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[blue(beetle)\], ?I27)

| ?I27 |
| --- |
| \[\[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:member(visible(beetle), \[blue(beetle)\])

No.

### cases:collect(\[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\], \[blue(beetle)\], \[blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?J27, ?K27, ?L27)

| ?J27 | ?K27 | ?L27 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))], ...M27]` | ?M27 |

### cases:known(\[visible(beetle), never blue(beetle)\], \[blue(beetle)\])

Yes.

### cases:collect(\[\[visible(beetle), never green(beetle)\]\], \[blue(beetle)\], \[blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?N27, ?O27, ?P27)

| ?N27 | ?O27 | ?P27 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))], ...Q27]` | ?Q27 |

### cases:known(\[visible(beetle), never green(beetle)\], \[blue(beetle)\])

No.

### cases:member(green(beetle), \[blue(beetle)\])

No.

### cases:atoms(\[visible(beetle), never green(beetle)\], \[blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?R27)

| ?R27 |
| --- |
| \[visible(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?S27)

| ?S27 |
| --- |
| \[green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?T27)

| ?T27 |
| --- |
| \[blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect("\[\]", \[blue(beetle)\], \[visible(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?U27, ?V27, ?W27)

| ?U27 | ?V27 | ?W27 |
| --- | --- | --- |
| \[visible(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?X27 | ?X27 |

### cases:reach(\[visible(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[visible(beetle), blue(beetle)\], ?Y27)

| ?Y27 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:member(visible(beetle), \[visible(beetle), blue(beetle)\])

Yes.

### cases:reach(\[green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[visible(beetle), blue(beetle)\], ?Z27)

| ?Z27 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:member(green(beetle), \[visible(beetle), blue(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\]\], \[visible(beetle), blue(beetle)\], \[blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?A28, ?B28, ?C28)

| ?A28 | ?B28 | ?C28 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))], ...D28]` | ?D28 |

### cases:known(\[green(beetle), blue(beetle)\], \[visible(beetle), blue(beetle)\])

Yes.

### cases:member(blue(beetle), \[visible(beetle), blue(beetle)\])

Yes.

### cases:collect(\[\[nice(beetle), never green(beetle)\], \[visible(beetle), never green(beetle)\]\], \[visible(beetle), blue(beetle)\], \[blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?E28, ?F28, ?G28)

| ?E28 | ?F28 | ?G28 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))], ...H28]` | ?H28 |

### cases:known(\[nice(beetle), never green(beetle)\], \[visible(beetle), blue(beetle)\])

No.

### cases:member(nice(beetle), \[visible(beetle), blue(beetle)\])

No.

### cases:member(nice(beetle), \[blue(beetle)\])

No.

### cases:atoms(\[nice(beetle), never green(beetle)\], \[blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?I28)

| ?I28 |
| --- |
| \[nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect(\[\[visible(beetle), never green(beetle)\]\], \[visible(beetle), blue(beetle)\], \[nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?J28, ?K28, ?L28)

| ?J28 | ?K28 | ?L28 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?M28 | ?M28 |

### cases:known(\[visible(beetle), never green(beetle)\], \[visible(beetle), blue(beetle)\])

Yes.

### cases:collect("\[\]", \[visible(beetle), blue(beetle)\], \[nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?N28, ?O28, ?P28)

| ?N28 | ?O28 | ?P28 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?Q28 | ?Q28 |

### cases:reach(\[nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[green(beetle), visible(beetle), blue(beetle)\], ?R28)

| ?R28 |
| --- |
| \[\[beautiful(beetle), never nice(beetle)\]\] |

### cases:member(nice(beetle), \[green(beetle), visible(beetle), blue(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), never green(beetle)\]\], \[green(beetle), visible(beetle), blue(beetle)\], \[green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?S28, ?T28, ?U28)

| ?S28 | ?T28 | ?U28 |
| --- | --- | --- |
| \[beautiful(beetle), nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | `[[struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))], ...V28]` | ?V28 |

### cases:known(\[beautiful(beetle), never nice(beetle)\], \[green(beetle), visible(beetle), blue(beetle)\])

No.

### cases:member(beautiful(beetle), \[green(beetle), visible(beetle), blue(beetle)\])

No.

### cases:member(beautiful(beetle), \[visible(beetle), blue(beetle)\])

No.

### cases:member(beautiful(beetle), \[blue(beetle)\])

No.

### cases:atoms(\[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?W28)

| ?W28 |
| --- |
| \[beautiful(beetle), nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms(\[never nice(beetle)\], \[green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?X28)

| ?X28 |
| --- |
| \[nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?Y28)

| ?Y28 |
| --- |
| \[green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] |

### cases:collect(\[\[nice(beetle), never green(beetle)\]\], \[green(beetle), visible(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?Z28, ?A29, ?B29)

| ?Z28 | ?A29 | ?B29 |
| --- | --- | --- |
| \[beautiful(beetle), nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?C29 | ?C29 |

### cases:known(\[nice(beetle), never green(beetle)\], \[green(beetle), visible(beetle), blue(beetle)\])

Yes.

### cases:member(green(beetle), \[green(beetle), visible(beetle), blue(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), visible(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?D29, ?E29, ?F29)

| ?D29 | ?E29 | ?F29 |
| --- | --- | --- |
| \[beautiful(beetle), nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?G29 | ?G29 |

### cases:reach(\[beautiful(beetle), nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[nice(beetle), green(beetle), visible(beetle), blue(beetle)\], ?H29)

| ?H29 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[nice(beetle), green(beetle), visible(beetle), blue(beetle)\])

No.

### cases:collect(\[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], \[nice(beetle), green(beetle), visible(beetle), blue(beetle)\], \[nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?I29, ?J29, ?K29)

| ?I29 | ?J29 | ?K29 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?L29 | ?L29 |

### cases:known(\[beautiful(beetle), never blue(beetle)\], \[nice(beetle), green(beetle), visible(beetle), blue(beetle)\])

Yes.

### cases:member(blue(beetle), \[nice(beetle), green(beetle), visible(beetle), blue(beetle)\])

Yes.

### cases:member(blue(beetle), \[green(beetle), visible(beetle), blue(beetle)\])

Yes.

### cases:collect(\[\[beautiful(beetle), never nice(beetle)\]\], \[nice(beetle), green(beetle), visible(beetle), blue(beetle)\], \[nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?M29, ?N29, ?O29)

| ?M29 | ?N29 | ?O29 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?P29 | ?P29 |

### cases:known(\[beautiful(beetle), never nice(beetle)\], \[nice(beetle), green(beetle), visible(beetle), blue(beetle)\])

Yes.

### cases:member(nice(beetle), \[nice(beetle), green(beetle), visible(beetle), blue(beetle)\])

Yes.

### cases:collect("\[\]", \[nice(beetle), green(beetle), visible(beetle), blue(beetle)\], \[nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], ?Q29, ?R29, ?S29)

| ?Q29 | ?R29 | ?S29 |
| --- | --- | --- |
| \[nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\] | ?T29 | ?T29 |

### cases:reach(\[nice(beetle), green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle), blue(beetle)\], ?U29)

| ?U29 |
| --- |
| "\[\]" |

### cases:member(nice(beetle), \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle), blue(beetle)\])

Yes.

### cases:reach(\[green(beetle), blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle), blue(beetle)\], ?V29)

| ?V29 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle), blue(beetle)\])

Yes.

### cases:member(green(beetle), \[nice(beetle), green(beetle), visible(beetle), blue(beetle)\])

Yes.

### cases:reach(\[blue(beetle), green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle), blue(beetle)\], ?W29)

| ?W29 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle), blue(beetle)\])

Yes.

### cases:reach(\[green(beetle), blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle), blue(beetle)\], ?X29)

| ?X29 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle), beautiful(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle), blue(beetle)\], ?Y29)

| ?Y29 |
| --- |
| "\[\]" |

### cases:reach(\[beautiful(beetle), blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle), blue(beetle)\], ?Z29)

| ?Z29 |
| --- |
| "\[\]" |

### cases:member(beautiful(beetle), \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle), blue(beetle)\])

Yes.

### cases:reach(\[blue(beetle)\], \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle), blue(beetle)\], ?A30)

| ?A30 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[beautiful(beetle), nice(beetle), green(beetle), visible(beetle), blue(beetle)\], ?B30)

| ?B30 |
| --- |
| "\[\]" |

### cases:solve(\[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], none)

No.

### cases:next(\[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?C30)

| ?C30 |
| --- |
| cases:unit(never blue(beetle)) |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member("\[\]", \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member("\[\]", \[\[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member(\[?D30\], \[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

| ?D30 |
| --- |
| never blue(beetle) |

### cases:member(\[?E30\], \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No answers.

### cases:member(\[?F30\], \[\[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No answers.

### cases:member(\[?G30\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No answers.

### cases:member(\[?H30\], \[\[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No answers.

### cases:step(cases:unit(never blue(beetle)), \[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], none)

No.

### cases:branch(\[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never blue(beetle), blue(beetle), none)

No.

### cases:assume(\[\[never blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never blue(beetle), blue(beetle), ?I30)

| ?I30 |
| --- |
| \[\[green(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never blue(beetle), blue(beetle), ?J30)

| ?J30 |
| --- |
| \[\[green(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never blue(beetle), blue(beetle), ?K30)

| ?K30 |
| --- |
| \[\[green(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never blue(beetle), blue(beetle), ?L30)

| ?L30 |
| --- |
| \[\[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never blue(beetle), blue(beetle), ?M30)

| ?M30 |
| --- |
| \[\[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], never blue(beetle), blue(beetle), ?N30)

| ?N30 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never nice(beetle)\]\], never blue(beetle), blue(beetle), ?O30)

| ?O30 |
| --- |
| \[\[beautiful(beetle), never nice(beetle)\]\] |

### cases:solve(\[\[green(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?P30)

| ?P30 |
| --- |
| cases:open(\[green(beetle), visible(beetle), nice(beetle), beautiful(beetle)\]) |

### cases:next(\[\[green(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?Q30)

| ?Q30 |
| --- |
| cases:unit(green(beetle)) |
| cases:split(green(beetle)) |

### cases:member("\[\]", \[\[green(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member(\[?R30\], \[\[green(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

| ?R30 |
| --- |
| green(beetle) |

### cases:step(cases:unit(green(beetle)), \[\[green(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?S30)

| ?S30 |
| --- |
| cases:open(\[green(beetle), visible(beetle), nice(beetle), beautiful(beetle)\]) |

### cases:opposite(green(beetle), ?T30)

| ?T30 |
| --- |
| never green(beetle) |

### cases:branch(\[\[green(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], green(beetle), never green(beetle), ?U30)

| ?U30 |
| --- |
| cases:open(\[green(beetle), visible(beetle), nice(beetle), beautiful(beetle)\]) |

### cases:assume(\[\[green(beetle)\], \[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], green(beetle), never green(beetle), ?V30)

| ?V30 |
| --- |
| \[\[visible(beetle)\], \[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[visible(beetle), never green(beetle)\], \[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], green(beetle), never green(beetle), ?W30)

| ?W30 |
| --- |
| \[\[visible(beetle)\], \[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:member(green(beetle), \[visible(beetle), never green(beetle)\])

No.

### cases:member(green(beetle), \[never green(beetle)\])

No.

### cases:without(\[visible(beetle), never green(beetle)\], never green(beetle), ?X30)

| ?X30 |
| --- |
| \[visible(beetle)\] |

### cases:without(\[never green(beetle)\], never green(beetle), ?Y30)

| ?Y30 |
| --- |
| "\[\]" |

### cases:without("\[\]", never green(beetle), ?Z30)

| ?Z30 |
| --- |
| "\[\]" |

### cases:assume(\[\[nice(beetle), never green(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], green(beetle), never green(beetle), ?A31)

| ?A31 |
| --- |
| \[\[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:member(green(beetle), \[nice(beetle), never green(beetle)\])

No.

### cases:without(\[nice(beetle), never green(beetle)\], never green(beetle), ?B31)

| ?B31 |
| --- |
| \[nice(beetle)\] |

### cases:assume(\[\[beautiful(beetle), never nice(beetle)\]\], green(beetle), never green(beetle), ?C31)

| ?C31 |
| --- |
| \[\[beautiful(beetle), never nice(beetle)\]\] |

### cases:member(green(beetle), \[beautiful(beetle), never nice(beetle)\])

No.

### cases:member(green(beetle), \[never nice(beetle)\])

No.

### cases:without(\[beautiful(beetle), never nice(beetle)\], never green(beetle), ?D31)

| ?D31 |
| --- |
| \[beautiful(beetle), never nice(beetle)\] |

### cases:without(\[never nice(beetle)\], never green(beetle), ?E31)

| ?E31 |
| --- |
| \[never nice(beetle)\] |

### cases:assume("\[\]", green(beetle), never green(beetle), ?F31)

| ?F31 |
| --- |
| "\[\]" |

### cases:solve(\[\[visible(beetle)\], \[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?G31)

| ?G31 |
| --- |
| cases:open(\[visible(beetle), nice(beetle), beautiful(beetle)\]) |

### cases:next(\[\[visible(beetle)\], \[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?H31)

| ?H31 |
| --- |
| cases:unit(visible(beetle)) |
| cases:unit(nice(beetle)) |
| cases:split(visible(beetle)) |

### cases:member("\[\]", \[\[visible(beetle)\], \[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member("\[\]", \[\[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

No.

### cases:member(\[?I31\], \[\[visible(beetle)\], \[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

| ?I31 |
| --- |
| visible(beetle) |
| nice(beetle) |

### cases:member(\[?J31\], \[\[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\])

| ?J31 |
| --- |
| nice(beetle) |

### cases:step(cases:unit(visible(beetle)), \[\[visible(beetle)\], \[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?K31)

| ?K31 |
| --- |
| cases:open(\[visible(beetle), nice(beetle), beautiful(beetle)\]) |

### cases:branch(\[\[visible(beetle)\], \[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], visible(beetle), never visible(beetle), ?L31)

| ?L31 |
| --- |
| cases:open(\[visible(beetle), nice(beetle), beautiful(beetle)\]) |

### cases:assume(\[\[visible(beetle)\], \[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], visible(beetle), never visible(beetle), ?M31)

| ?M31 |
| --- |
| \[\[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:assume(\[\[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], visible(beetle), never visible(beetle), ?N31)

| ?N31 |
| --- |
| \[\[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] |

### cases:without(\[nice(beetle)\], never visible(beetle), ?O31)

| ?O31 |
| --- |
| \[nice(beetle)\] |

### cases:solve(\[\[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?P31)

| ?P31 |
| --- |
| cases:open(\[nice(beetle), beautiful(beetle)\]) |

### cases:next(\[\[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?Q31)

| ?Q31 |
| --- |
| cases:unit(nice(beetle)) |
| cases:split(nice(beetle)) |

### cases:step(cases:unit(nice(beetle)), \[\[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?R31)

| ?R31 |
| --- |
| cases:open(\[nice(beetle), beautiful(beetle)\]) |

### cases:opposite(nice(beetle), ?S31)

| ?S31 |
| --- |
| never nice(beetle) |

### cases:branch(\[\[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], nice(beetle), never nice(beetle), ?T31)

| ?T31 |
| --- |
| cases:open(\[nice(beetle), beautiful(beetle)\]) |

### cases:assume(\[\[nice(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], nice(beetle), never nice(beetle), ?U31)

| ?U31 |
| --- |
| \[\[beautiful(beetle)\]\] |

### cases:assume(\[\[beautiful(beetle), never nice(beetle)\]\], nice(beetle), never nice(beetle), ?V31)

| ?V31 |
| --- |
| \[\[beautiful(beetle)\]\] |

### cases:member(nice(beetle), \[beautiful(beetle), never nice(beetle)\])

No.

### cases:member(nice(beetle), \[never nice(beetle)\])

No.

### cases:without(\[beautiful(beetle), never nice(beetle)\], never nice(beetle), ?W31)

| ?W31 |
| --- |
| \[beautiful(beetle)\] |

### cases:without(\[never nice(beetle)\], never nice(beetle), ?X31)

| ?X31 |
| --- |
| "\[\]" |

### cases:without("\[\]", never nice(beetle), ?Y31)

| ?Y31 |
| --- |
| "\[\]" |

### cases:assume("\[\]", nice(beetle), never nice(beetle), ?Z31)

| ?Z31 |
| --- |
| "\[\]" |
