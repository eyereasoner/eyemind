# Proof in Logic Markdown

## Answers

### certain accounted\_for(?car)

| car |
| --- |
| beetle |

### open green(?car)

| car | open case |
| --- | --- |
| beetle | accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle) |

### open inspect(?car)

| car | open case |
| --- | --- |
| beetle | accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle) |

## Steps

### question 1(beetle)

Clause 7, line 48:

| ?car |
| --- |
| beetle |

- certain accounted\_for(beetle)

### certain accounted\_for(beetle)

Clause 66:

| `A` | `Cs` |
| --- | --- |
| accounted\_for(beetle) | \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

- cases:possible(accounted\_for(beetle))
- cases:connected(accounted\_for(beetle), \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])
- cases:solve(\[\[never accounted\_for(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], none)

### cases:possible(accounted\_for(beetle))

Clause 18, line 38:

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

### cases:connected(accounted\_for(beetle), \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 54:

| `A` | `Cs` |
| --- | --- |
| accounted\_for(beetle) | \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

- cases:reach(\[accounted\_for(beetle)\], "\[\]", \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:reach(\[accounted\_for(beetle)\], "\[\]", \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| accounted\_for(beetle) | "\[\]" | "\[\]" | \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | ?A | \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] | \[accounted\_for(beetle), inspect(beetle), accounted\_for(beetle), green(beetle)\] | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

- not cases:member(accounted\_for(beetle), "\[\]")
- `findall_sorted(A, struct('cases:clause', struct('$md:accounted_for', 'beetle'), A), [[struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]])`
- cases:collect(\[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], "\[\]", "\[\]", \[accounted\_for(beetle), inspect(beetle), accounted\_for(beetle), green(beetle)\], \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])
- cases:reach(\[accounted\_for(beetle), inspect(beetle), accounted\_for(beetle), green(beetle)\], \[accounted\_for(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:reach(\[accounted\_for(beetle), inspect(beetle), accounted\_for(beetle), green(beetle)\], \[accounted\_for(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 56:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| accounted\_for(beetle) | \[inspect(beetle), accounted\_for(beetle), green(beetle)\] | \[accounted\_for(beetle)\] | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

- cases:member(accounted\_for(beetle), \[accounted\_for(beetle)\])
- cases:reach(\[inspect(beetle), accounted\_for(beetle), green(beetle)\], \[accounted\_for(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:reach(\[inspect(beetle), accounted\_for(beetle), green(beetle)\], \[accounted\_for(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| inspect(beetle) | \[accounted\_for(beetle), green(beetle)\] | \[accounted\_for(beetle)\] | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | ?B | \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | \[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

- not cases:member(inspect(beetle), \[accounted\_for(beetle)\])
- `findall_sorted(B, struct('cases:clause', struct('$md:inspect', 'beetle'), B), [[struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- cases:collect(\[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[accounted\_for(beetle)\], \[accounted\_for(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])
- cases:reach(\[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[inspect(beetle), accounted\_for(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:reach(\[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[inspect(beetle), accounted\_for(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 56:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| inspect(beetle) | \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | \[inspect(beetle), accounted\_for(beetle)\] | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

- cases:member(inspect(beetle), \[inspect(beetle), accounted\_for(beetle)\])
- cases:reach(\[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[inspect(beetle), accounted\_for(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:reach(\[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[inspect(beetle), accounted\_for(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[striped(beetle), accounted\_for(beetle), green(beetle)\] | \[inspect(beetle), accounted\_for(beetle)\] | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | ?C | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | \[\[green(beetle), striped(beetle)\]\] |

- not cases:member(blue(beetle), \[inspect(beetle), accounted\_for(beetle)\])
- `findall_sorted(C, struct('cases:clause', struct('$md:blue', 'beetle'), C), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[inspect(beetle), accounted\_for(beetle)\], \[striped(beetle), accounted\_for(beetle), green(beetle)\], \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[\[green(beetle), striped(beetle)\]\])
- cases:reach(\[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[blue(beetle), inspect(beetle), accounted\_for(beetle)\], \[\[green(beetle), striped(beetle)\]\])

### cases:reach(\[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[blue(beetle), inspect(beetle), accounted\_for(beetle)\], \[\[green(beetle), striped(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | \[blue(beetle), inspect(beetle), accounted\_for(beetle)\] | \[\[green(beetle), striped(beetle)\]\] | ?D | \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | \[green(beetle), striped(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | "\[\]" |

- not cases:member(green(beetle), \[blue(beetle), inspect(beetle), accounted\_for(beetle)\])
- `findall_sorted(D, struct('cases:clause', struct('$md:green', 'beetle'), D), [[struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- cases:collect(\[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[blue(beetle), inspect(beetle), accounted\_for(beetle)\], \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[green(beetle), striped(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[\[green(beetle), striped(beetle)\]\], "\[\]")
- cases:reach(\[green(beetle), striped(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\], "\[\]")

### cases:reach(\[green(beetle), striped(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\], "\[\]")

Clause 56:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| green(beetle) | \[striped(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\] | "\[\]" |

- cases:member(green(beetle), \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\])
- cases:reach(\[striped(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\], "\[\]")

### cases:reach(\[striped(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\], "\[\]")

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| striped(beetle) | \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\] | "\[\]" | ?E | \[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | "\[\]" |

- not cases:member(striped(beetle), \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\])
- `findall_sorted(E, struct('cases:clause', struct('$md:striped', 'beetle'), E), [[struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- cases:collect(\[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\], \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], "\[\]", "\[\]")
- cases:reach(\[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[striped(beetle), green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\], "\[\]")

### cases:possible(blue(beetle))

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(striped(beetle))

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(inspect(beetle))

Clause 17, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(striped(beetle))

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

### cases:clause(green(beetle), \[green(beetle), striped(beetle)\])

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(striped(beetle), \[green(beetle), striped(beetle)\])

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

Clause 17, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(striped(beetle))

### cases:clause(blue(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

Clause 17, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(striped(beetle))

### cases:clause(striped(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

Clause 17, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(striped(beetle))

### cases:clause(accounted\_for(beetle), \[accounted\_for(beetle), never green(beetle)\])

Clause 18, line 38:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(green(beetle), \[accounted\_for(beetle), never green(beetle)\])

Clause 18, line 38:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(accounted\_for(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

Clause 19, line 42:

| ?car |
| --- |
| beetle |

- cases:possible(inspect(beetle))

### cases:clause(inspect(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

Clause 19, line 42:

| ?car |
| --- |
| beetle |

- cases:possible(inspect(beetle))

### question 2(beetle, \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

Clause 9, line 49:

| ?car | `V1` |
| --- | --- |
| beetle | \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] |

- open green(beetle)

### open green(beetle)

Clause 68:

| `A` | `Case` | `Cs` | `Ls` | `L` |
| --- | --- | --- | --- | --- |
| green(beetle) | \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] | \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] | \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle), accounted\_for(beetle)\] | ?F |

- cases:possible(green(beetle))
- cases:connected(green(beetle), \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])
- cases:solve(\[\[never green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], cases:open(\[never green(beetle), blue(beetle), striped(beetle), inspect(beetle), accounted\_for(beetle)\]))
- `findall_sorted(F, struct('cases:member', F, [never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle'), struct('$md:accounted_for', 'beetle')]), [struct('$md:accounted_for', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:inspect', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:green', 'beetle'))])`

### cases:connected(green(beetle), \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

Clause 54:

| `A` | `Cs` |
| --- | --- |
| green(beetle) | \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

- cases:reach(\[green(beetle)\], "\[\]", \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

### cases:reach(\[green(beetle)\], "\[\]", \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | "\[\]" | "\[\]" | \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] | ?G | \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | \[green(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

- not cases:member(green(beetle), "\[\]")
- `findall_sorted(G, struct('cases:clause', struct('$md:green', 'beetle'), G), [[struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- cases:collect(\[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], "\[\]", "\[\]", \[green(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])
- cases:reach(\[green(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[green(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

### cases:reach(\[green(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[green(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

Clause 56:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| green(beetle) | \[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | \[green(beetle)\] | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

- cases:member(green(beetle), \[green(beetle)\])
- cases:reach(\[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[green(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

### cases:reach(\[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[green(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| striped(beetle) | \[green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | \[green(beetle)\] | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] | ?H | \[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | \[\[accounted\_for(beetle), never inspect(beetle)\]\] |

- not cases:member(striped(beetle), \[green(beetle)\])
- `findall_sorted(H, struct('cases:clause', struct('$md:striped', 'beetle'), H), [[struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- cases:collect(\[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[green(beetle)\], \[green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], \[\[accounted\_for(beetle), never inspect(beetle)\]\])
- cases:reach(\[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[striped(beetle), green(beetle)\], \[\[accounted\_for(beetle), never inspect(beetle)\]\])

### cases:reach(\[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[striped(beetle), green(beetle)\], \[\[accounted\_for(beetle), never inspect(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| inspect(beetle) | \[blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | \[striped(beetle), green(beetle)\] | \[\[accounted\_for(beetle), never inspect(beetle)\]\] | ?I | \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | \[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | "\[\]" |

- not cases:member(inspect(beetle), \[striped(beetle), green(beetle)\])
- `findall_sorted(I, struct('cases:clause', struct('$md:inspect', 'beetle'), I), [[struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- cases:collect(\[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[striped(beetle), green(beetle)\], \[blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[\[accounted\_for(beetle), never inspect(beetle)\]\], "\[\]")
- cases:reach(\[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[inspect(beetle), striped(beetle), green(beetle)\], "\[\]")

### cases:reach(\[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[inspect(beetle), striped(beetle), green(beetle)\], "\[\]")

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| accounted\_for(beetle) | \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | \[inspect(beetle), striped(beetle), green(beetle)\] | "\[\]" | ?J | \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] | \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | "\[\]" |

- not cases:member(accounted\_for(beetle), \[inspect(beetle), striped(beetle), green(beetle)\])
- `findall_sorted(J, struct('cases:clause', struct('$md:accounted_for', 'beetle'), J), [[struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]])`
- cases:collect(\[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], \[inspect(beetle), striped(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], "\[\]", "\[\]")
- cases:reach(\[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], "\[\]")

### cases:reach(\[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], "\[\]")

Clause 56:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| inspect(beetle) | \[blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\] | "\[\]" |

- cases:member(inspect(beetle), \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\])
- cases:reach(\[blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], "\[\]")

### cases:reach(\[blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], "\[\]")

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\] | "\[\]" | ?K | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | \[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | "\[\]" |

- not cases:member(blue(beetle), \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\])
- `findall_sorted(K, struct('cases:clause', struct('$md:blue', 'beetle'), K), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], \[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], "\[\]", "\[\]")
- cases:reach(\[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[blue(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], "\[\]")

### question 3(beetle, \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

Clause 11, line 50:

| ?car | `V1` |
| --- | --- |
| beetle | \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] |

- open inspect(beetle)

### open inspect(beetle)

Clause 68:

| `A` | `Case` | `Cs` | `Ls` | `L` |
| --- | --- | --- | --- | --- |
| inspect(beetle) | \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] | \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] | \[never inspect(beetle), never blue(beetle), green(beetle), accounted\_for(beetle)\] | ?L |

- cases:possible(inspect(beetle))
- cases:connected(inspect(beetle), \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])
- cases:solve(\[\[never inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], cases:open(\[never inspect(beetle), never blue(beetle), green(beetle), accounted\_for(beetle)\]))
- `findall_sorted(L, struct('cases:member', L, [never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:accounted_for', 'beetle')]), [struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:inspect', 'beetle'))])`

### cases:connected(inspect(beetle), \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 54:

| `A` | `Cs` |
| --- | --- |
| inspect(beetle) | \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

- cases:reach(\[inspect(beetle)\], "\[\]", \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:reach(\[inspect(beetle)\], "\[\]", \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| inspect(beetle) | "\[\]" | "\[\]" | \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] | ?M | \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | \[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | \[\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

- not cases:member(inspect(beetle), "\[\]")
- `findall_sorted(M, struct('cases:clause', struct('$md:inspect', 'beetle'), M), [[struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- cases:collect(\[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], "\[\]", "\[\]", \[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])
- cases:reach(\[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:reach(\[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 56:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| inspect(beetle) | \[blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | \[inspect(beetle)\] | \[\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

- cases:member(inspect(beetle), \[inspect(beetle)\])
- cases:reach(\[blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:reach(\[blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[striped(beetle), accounted\_for(beetle), inspect(beetle)\] | \[inspect(beetle)\] | \[\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] | ?N | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

- not cases:member(blue(beetle), \[inspect(beetle)\])
- `findall_sorted(N, struct('cases:clause', struct('$md:blue', 'beetle'), N), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[inspect(beetle)\], \[striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])
- cases:reach(\[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[blue(beetle), inspect(beetle)\], \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:reach(\[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[blue(beetle), inspect(beetle)\], \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | \[blue(beetle), inspect(beetle)\] | \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] | ?O | \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | \[green(beetle), striped(beetle), accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | "\[\]" |

- not cases:member(green(beetle), \[blue(beetle), inspect(beetle)\])
- `findall_sorted(O, struct('cases:clause', struct('$md:green', 'beetle'), O), [[struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- cases:collect(\[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[blue(beetle), inspect(beetle)\], \[blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[green(beetle), striped(beetle), accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], "\[\]")
- cases:reach(\[green(beetle), striped(beetle), accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[green(beetle), blue(beetle), inspect(beetle)\], "\[\]")

### cases:reach(\[green(beetle), striped(beetle), accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[green(beetle), blue(beetle), inspect(beetle)\], "\[\]")

Clause 56:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| green(beetle) | \[striped(beetle), accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | \[green(beetle), blue(beetle), inspect(beetle)\] | "\[\]" |

- cases:member(green(beetle), \[green(beetle), blue(beetle), inspect(beetle)\])
- cases:reach(\[striped(beetle), accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[green(beetle), blue(beetle), inspect(beetle)\], "\[\]")

### cases:reach(\[striped(beetle), accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[green(beetle), blue(beetle), inspect(beetle)\], "\[\]")

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| striped(beetle) | \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | \[green(beetle), blue(beetle), inspect(beetle)\] | "\[\]" | ?P | \[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | "\[\]" |

- not cases:member(striped(beetle), \[green(beetle), blue(beetle), inspect(beetle)\])
- `findall_sorted(P, struct('cases:clause', struct('$md:striped', 'beetle'), P), [[struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- cases:collect(\[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[green(beetle), blue(beetle), inspect(beetle)\], \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], "\[\]", "\[\]")
- cases:reach(\[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[striped(beetle), green(beetle), blue(beetle), inspect(beetle)\], "\[\]")

### cases:reach(\[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[striped(beetle), green(beetle), blue(beetle), inspect(beetle)\], "\[\]")

Clause 57:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| accounted\_for(beetle) | \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | \[striped(beetle), green(beetle), blue(beetle), inspect(beetle)\] | "\[\]" | ?Q | \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] | \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | "\[\]" |

- not cases:member(accounted\_for(beetle), \[striped(beetle), green(beetle), blue(beetle), inspect(beetle)\])
- `findall_sorted(Q, struct('cases:clause', struct('$md:accounted_for', 'beetle'), Q), [[struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]])`
- cases:collect(\[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], \[striped(beetle), green(beetle), blue(beetle), inspect(beetle)\], \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], "\[\]", "\[\]")
- cases:reach(\[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[accounted\_for(beetle), striped(beetle), green(beetle), blue(beetle), inspect(beetle)\], "\[\]")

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
| striped(beetle) |
| inspect(beetle) |
| accounted\_for(beetle) |

### cases:clause(?R, ?S)

| ?R | ?S |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| green(beetle) | \[green(beetle), striped(beetle)\] |
| striped(beetle) | \[green(beetle), striped(beetle)\] |
| inspect(beetle) | \[inspect(beetle), never blue(beetle), never striped(beetle)\] |
| blue(beetle) | \[inspect(beetle), never blue(beetle), never striped(beetle)\] |
| striped(beetle) | \[inspect(beetle), never blue(beetle), never striped(beetle)\] |
| accounted\_for(beetle) | \[accounted\_for(beetle), never green(beetle)\] |
| green(beetle) | \[accounted\_for(beetle), never green(beetle)\] |
| accounted\_for(beetle) | \[accounted\_for(beetle), never inspect(beetle)\] |
| inspect(beetle) | \[accounted\_for(beetle), never inspect(beetle)\] |

### accounted\_for(?R)

No answers.

### inspect(?R)

No answers.

### question 2(?R, ?S)

| ?R | ?S |
| --- | --- |
| beetle | \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] |

### question 3(?R, ?S)

| ?R | ?S |
| --- | --- |
| beetle | \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] |

## Calls

### question 1(?A)

| ?A |
| --- |
| beetle |

### certain accounted\_for(?B)

| ?B |
| --- |
| beetle |

### cases:possible(accounted\_for(?C))

| ?C |
| --- |
| beetle |

### cases:connected(accounted\_for(beetle), ?D)

| ?D |
| --- |
| \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:reach(\[accounted\_for(beetle)\], "\[\]", ?E)

| ?E |
| --- |
| \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(accounted\_for(beetle), "\[\]")

No.

### cases:clause(accounted\_for(beetle), ?F)

| ?F |
| --- |
| \[accounted\_for(beetle), never green(beetle)\] |
| \[accounted\_for(beetle), never inspect(beetle)\] |

### cases:collect(\[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], "\[\]", "\[\]", ?G, ?H, ?I)

| ?G | ?H | ?I |
| --- | --- | --- |
| \[accounted\_for(beetle), inspect(beetle), accounted\_for(beetle), green(beetle)\] | `[[struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))], ...J]` | ?J |

### cases:known(\[accounted\_for(beetle), never green(beetle)\], "\[\]")

No.

### cases:member(?K, \[accounted\_for(beetle), never green(beetle)\])

| ?K |
| --- |
| accounted\_for(beetle) |
| never green(beetle) |

### cases:member(?L, \[never green(beetle)\])

| ?L |
| --- |
| never green(beetle) |

### cases:member(?M, "\[\]")

No answers.

### cases:atom(accounted\_for(beetle), ?N)

| ?N |
| --- |
| accounted\_for(beetle) |

### cases:atom(never green(beetle), ?N)

| ?N |
| --- |
| green(beetle) |

### cases:member(green(beetle), "\[\]")

No.

### cases:atoms(\[accounted\_for(beetle), never green(beetle)\], "\[\]", ?O)

| ?O |
| --- |
| \[accounted\_for(beetle), green(beetle)\] |

### cases:atoms(\[never green(beetle)\], "\[\]", ?P)

| ?P |
| --- |
| \[green(beetle)\] |

### cases:atoms("\[\]", "\[\]", ?Q)

| ?Q |
| --- |
| "\[\]" |

### cases:collect(\[\[accounted\_for(beetle), never inspect(beetle)\]\], "\[\]", \[accounted\_for(beetle), green(beetle)\], ?R, ?S, ?T)

| ?R | ?S | ?T |
| --- | --- | --- |
| \[accounted\_for(beetle), inspect(beetle), accounted\_for(beetle), green(beetle)\] | `[[struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))], ...U]` | ?U |

### cases:known(\[accounted\_for(beetle), never inspect(beetle)\], "\[\]")

No.

### cases:member(?V, \[accounted\_for(beetle), never inspect(beetle)\])

| ?V |
| --- |
| accounted\_for(beetle) |
| never inspect(beetle) |

### cases:member(?W, \[never inspect(beetle)\])

| ?W |
| --- |
| never inspect(beetle) |

### cases:atom(never inspect(beetle), ?X)

| ?X |
| --- |
| inspect(beetle) |

### cases:member(inspect(beetle), "\[\]")

No.

### cases:atoms(\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), green(beetle)\], ?Y)

| ?Y |
| --- |
| \[accounted\_for(beetle), inspect(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:atoms(\[never inspect(beetle)\], \[accounted\_for(beetle), green(beetle)\], ?Z)

| ?Z |
| --- |
| \[inspect(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[accounted\_for(beetle), green(beetle)\], ?A1)

| ?A1 |
| --- |
| \[accounted\_for(beetle), green(beetle)\] |

### cases:collect("\[\]", "\[\]", \[accounted\_for(beetle), inspect(beetle), accounted\_for(beetle), green(beetle)\], ?B1, ?C1, ?D1)

| ?B1 | ?C1 | ?D1 |
| --- | --- | --- |
| \[accounted\_for(beetle), inspect(beetle), accounted\_for(beetle), green(beetle)\] | ?E1 | ?E1 |

### cases:reach(\[accounted\_for(beetle), inspect(beetle), accounted\_for(beetle), green(beetle)\], \[accounted\_for(beetle)\], ?F1)

| ?F1 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(accounted\_for(beetle), \[accounted\_for(beetle)\])

Yes.

### cases:reach(\[inspect(beetle), accounted\_for(beetle), green(beetle)\], \[accounted\_for(beetle)\], ?G1)

| ?G1 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(inspect(beetle), \[accounted\_for(beetle)\])

No.

### cases:clause(inspect(beetle), ?H1)

| ?H1 |
| --- |
| \[inspect(beetle), never blue(beetle), never striped(beetle)\] |
| \[accounted\_for(beetle), never inspect(beetle)\] |

### cases:collect(\[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[accounted\_for(beetle)\], \[accounted\_for(beetle), green(beetle)\], ?I1, ?J1, ?K1)

| ?I1 | ?J1 | ?K1 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], ...L1]` | ?L1 |

### cases:known(\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[accounted\_for(beetle)\], \[accounted\_for(beetle), green(beetle)\], ?M1, ?N1, ?O1)

| ?M1 | ?N1 | ?O1 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], ...P1]` | ?P1 |

### cases:known(\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle)\])

No.

### cases:member(?Q1, \[inspect(beetle), never blue(beetle), never striped(beetle)\])

| ?Q1 |
| --- |
| inspect(beetle) |
| never blue(beetle) |
| never striped(beetle) |

### cases:member(?R1, \[never blue(beetle), never striped(beetle)\])

| ?R1 |
| --- |
| never blue(beetle) |
| never striped(beetle) |

### cases:member(?S1, \[never striped(beetle)\])

| ?S1 |
| --- |
| never striped(beetle) |

### cases:atom(inspect(beetle), ?T1)

| ?T1 |
| --- |
| inspect(beetle) |

### cases:atom(never blue(beetle), ?T1)

| ?T1 |
| --- |
| blue(beetle) |

### cases:member(blue(beetle), \[accounted\_for(beetle)\])

No.

### cases:member(blue(beetle), "\[\]")

No.

### cases:atom(never striped(beetle), ?T1)

| ?T1 |
| --- |
| striped(beetle) |

### cases:member(striped(beetle), \[accounted\_for(beetle)\])

No.

### cases:member(striped(beetle), "\[\]")

No.

### cases:atoms(\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), green(beetle)\], ?U1)

| ?U1 |
| --- |
| \[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:atoms(\[never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), green(beetle)\], ?V1)

| ?V1 |
| --- |
| \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:atoms(\[never striped(beetle)\], \[accounted\_for(beetle), green(beetle)\], ?W1)

| ?W1 |
| --- |
| \[striped(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:collect("\[\]", \[accounted\_for(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], ?X1, ?Y1, ?Z1)

| ?X1 | ?Y1 | ?Z1 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | ?A2 | ?A2 |

### cases:reach(\[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[inspect(beetle), accounted\_for(beetle)\], ?B2)

| ?B2 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(inspect(beetle), \[inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:reach(\[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[inspect(beetle), accounted\_for(beetle)\], ?C2)

| ?C2 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(blue(beetle), \[inspect(beetle), accounted\_for(beetle)\])

No.

### cases:clause(blue(beetle), ?D2)

| ?D2 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[inspect(beetle), never blue(beetle), never striped(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[inspect(beetle), accounted\_for(beetle)\], \[striped(beetle), accounted\_for(beetle), green(beetle)\], ?E2, ?F2, ?G2)

| ?E2 | ?F2 | ?G2 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...H2]` | ?H2 |

### cases:known(\[green(beetle), blue(beetle)\], \[inspect(beetle), accounted\_for(beetle)\])

No.

### cases:member(?I2, \[green(beetle), blue(beetle)\])

| ?I2 |
| --- |
| green(beetle) |
| blue(beetle) |

### cases:member(?J2, \[blue(beetle)\])

| ?J2 |
| --- |
| blue(beetle) |

### cases:atom(green(beetle), ?K2)

| ?K2 |
| --- |
| green(beetle) |

### cases:member(green(beetle), \[inspect(beetle), accounted\_for(beetle)\])

No.

### cases:member(green(beetle), \[accounted\_for(beetle)\])

No.

### cases:atom(blue(beetle), ?K2)

| ?K2 |
| --- |
| blue(beetle) |

### cases:atoms(\[green(beetle), blue(beetle)\], \[striped(beetle), accounted\_for(beetle), green(beetle)\], ?L2)

| ?L2 |
| --- |
| \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[striped(beetle), accounted\_for(beetle), green(beetle)\], ?M2)

| ?M2 |
| --- |
| \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[striped(beetle), accounted\_for(beetle), green(beetle)\], ?N2)

| ?N2 |
| --- |
| \[striped(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[inspect(beetle), accounted\_for(beetle)\], \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], ?O2, ?P2, ?Q2)

| ?O2 | ?P2 | ?Q2 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | ?R2 | ?R2 |

### cases:known(\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:member(striped(beetle), \[inspect(beetle), accounted\_for(beetle)\])

No.

### cases:collect("\[\]", \[inspect(beetle), accounted\_for(beetle)\], \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], ?S2, ?T2, ?U2)

| ?S2 | ?T2 | ?U2 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | ?V2 | ?V2 |

### cases:reach(\[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[blue(beetle), inspect(beetle), accounted\_for(beetle)\], ?W2)

| ?W2 |
| --- |
| \[\[green(beetle), striped(beetle)\]\] |

### cases:member(green(beetle), \[blue(beetle), inspect(beetle), accounted\_for(beetle)\])

No.

### cases:clause(green(beetle), ?X2)

| ?X2 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[green(beetle), striped(beetle)\] |
| \[accounted\_for(beetle), never green(beetle)\] |

### cases:collect(\[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[blue(beetle), inspect(beetle), accounted\_for(beetle)\], \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], ?Y2, ?Z2, ?A3)

| ?Y2 | ?Z2 | ?A3 |
| --- | --- | --- |
| \[green(beetle), striped(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], ...B3]` | ?B3 |

### cases:known(\[accounted\_for(beetle), never green(beetle)\], \[blue(beetle), inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:member(accounted\_for(beetle), \[blue(beetle), inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:member(accounted\_for(beetle), \[inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[blue(beetle), inspect(beetle), accounted\_for(beetle)\], \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], ?C3, ?D3, ?E3)

| ?C3 | ?D3 | ?E3 |
| --- | --- | --- |
| \[green(beetle), striped(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], ...F3]` | ?F3 |

### cases:known(\[green(beetle), blue(beetle)\], \[blue(beetle), inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), striped(beetle)\]\], \[blue(beetle), inspect(beetle), accounted\_for(beetle)\], \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], ?G3, ?H3, ?I3)

| ?G3 | ?H3 | ?I3 |
| --- | --- | --- |
| \[green(beetle), striped(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], ...J3]` | ?J3 |

### cases:known(\[green(beetle), striped(beetle)\], \[blue(beetle), inspect(beetle), accounted\_for(beetle)\])

No.

### cases:member(?K3, \[green(beetle), striped(beetle)\])

| ?K3 |
| --- |
| green(beetle) |
| striped(beetle) |

### cases:member(?L3, \[striped(beetle)\])

| ?L3 |
| --- |
| striped(beetle) |

### cases:atom(striped(beetle), ?M3)

| ?M3 |
| --- |
| striped(beetle) |

### cases:member(striped(beetle), \[blue(beetle), inspect(beetle), accounted\_for(beetle)\])

No.

### cases:atoms(\[green(beetle), striped(beetle)\], \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], ?N3)

| ?N3 |
| --- |
| \[green(beetle), striped(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:atoms(\[striped(beetle)\], \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], ?O3)

| ?O3 |
| --- |
| \[striped(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], ?P3)

| ?P3 |
| --- |
| \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:collect("\[\]", \[blue(beetle), inspect(beetle), accounted\_for(beetle)\], \[green(beetle), striped(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], ?Q3, ?R3, ?S3)

| ?Q3 | ?R3 | ?S3 |
| --- | --- | --- |
| \[green(beetle), striped(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | ?T3 | ?T3 |

### cases:reach(\[green(beetle), striped(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\], ?U3)

| ?U3 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:reach(\[striped(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\], ?V3)

| ?V3 |
| --- |
| "\[\]" |

### cases:member(striped(beetle), \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\])

No.

### cases:clause(striped(beetle), ?W3)

| ?W3 |
| --- |
| \[green(beetle), striped(beetle)\] |
| \[inspect(beetle), never blue(beetle), never striped(beetle)\] |

### cases:collect(\[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\], \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], ?X3, ?Y3, ?Z3)

| ?X3 | ?Y3 | ?Z3 |
| --- | --- | --- |
| \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | ?A4 | ?A4 |

### cases:known(\[green(beetle), striped(beetle)\], \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\], \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], ?B4, ?C4, ?D4)

| ?B4 | ?C4 | ?D4 |
| --- | --- | --- |
| \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | ?E4 | ?E4 |

### cases:known(\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:member(inspect(beetle), \[blue(beetle), inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:member(blue(beetle), \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\], \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], ?F4, ?G4, ?H4)

| ?F4 | ?G4 | ?H4 |
| --- | --- | --- |
| \[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\] | ?I4 | ?I4 |

### cases:reach(\[blue(beetle), striped(beetle), accounted\_for(beetle), green(beetle)\], \[striped(beetle), green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\], ?J4)

| ?J4 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[striped(beetle), green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:reach(\[striped(beetle), accounted\_for(beetle), green(beetle)\], \[striped(beetle), green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\], ?K4)

| ?K4 |
| --- |
| "\[\]" |

### cases:member(striped(beetle), \[striped(beetle), green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:reach(\[accounted\_for(beetle), green(beetle)\], \[striped(beetle), green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\], ?L4)

| ?L4 |
| --- |
| "\[\]" |

### cases:member(accounted\_for(beetle), \[striped(beetle), green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:member(accounted\_for(beetle), \[green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:reach(\[green(beetle)\], \[striped(beetle), green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\], ?M4)

| ?M4 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[striped(beetle), green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\])

Yes.

### cases:reach("\[\]", \[striped(beetle), green(beetle), blue(beetle), inspect(beetle), accounted\_for(beetle)\], ?N4)

| ?N4 |
| --- |
| "\[\]" |

### cases:solve(\[\[never accounted\_for(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], none)

Yes.

### cases:next(\[\[never accounted\_for(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], ?O4)

| ?O4 |
| --- |
| cases:unit(never accounted\_for(beetle)) |
| cases:split(never accounted\_for(beetle)) |

### cases:member("\[\]", \[\[never accounted\_for(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

No.

### cases:member("\[\]", \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

No.

### cases:member("\[\]", \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), striped(beetle)\]\])

No.

### cases:member("\[\]", "\[\]")

No.

### cases:member(\[?P4\], \[\[never accounted\_for(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

| ?P4 |
| --- |
| never accounted\_for(beetle) |

### cases:member(\[?Q4\], \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

No answers.

### cases:member(\[?R4\], \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

No answers.

### cases:member(\[?S4\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

No answers.

### cases:member(\[?T4\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

No answers.

### cases:member(\[?U4\], \[\[green(beetle), striped(beetle)\]\])

No answers.

### cases:member(\[?V4\], "\[\]")

No answers.

### cases:step(cases:unit(never accounted\_for(beetle)), \[\[never accounted\_for(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], none)

Yes.

### cases:opposite(never accounted\_for(beetle), ?W4)

| ?W4 |
| --- |
| accounted\_for(beetle) |

### cases:branch(\[\[never accounted\_for(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], never accounted\_for(beetle), accounted\_for(beetle), none)

Yes.

### cases:assume(\[\[never accounted\_for(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], never accounted\_for(beetle), accounted\_for(beetle), ?X4)

| ?X4 |
| --- |
| \[\[never green(beetle)\], \[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(never accounted\_for(beetle), \[never accounted\_for(beetle)\])

Yes.

### cases:member(never accounted\_for(beetle), "\[\]")

No.

### cases:assume(\[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], never accounted\_for(beetle), accounted\_for(beetle), ?Y4)

| ?Y4 |
| --- |
| \[\[never green(beetle)\], \[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(never accounted\_for(beetle), \[accounted\_for(beetle), never green(beetle)\])

No.

### cases:member(never accounted\_for(beetle), \[never green(beetle)\])

No.

### cases:without(\[accounted\_for(beetle), never green(beetle)\], accounted\_for(beetle), ?Z4)

| ?Z4 |
| --- |
| \[never green(beetle)\] |

### cases:without(\[never green(beetle)\], accounted\_for(beetle), ?A5)

| ?A5 |
| --- |
| \[never green(beetle)\] |

### cases:without("\[\]", accounted\_for(beetle), ?B5)

| ?B5 |
| --- |
| "\[\]" |

### cases:assume(\[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], never accounted\_for(beetle), accounted\_for(beetle), ?C5)

| ?C5 |
| --- |
| \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(never accounted\_for(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

No.

### cases:member(never accounted\_for(beetle), \[never inspect(beetle)\])

No.

### cases:without(\[accounted\_for(beetle), never inspect(beetle)\], accounted\_for(beetle), ?D5)

| ?D5 |
| --- |
| \[never inspect(beetle)\] |

### cases:without(\[never inspect(beetle)\], accounted\_for(beetle), ?E5)

| ?E5 |
| --- |
| \[never inspect(beetle)\] |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], never accounted\_for(beetle), accounted\_for(beetle), ?F5)

| ?F5 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(never accounted\_for(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

No.

### cases:member(never accounted\_for(beetle), \[never blue(beetle), never striped(beetle)\])

No.

### cases:member(never accounted\_for(beetle), \[never striped(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never striped(beetle)\], accounted\_for(beetle), ?G5)

| ?G5 |
| --- |
| \[inspect(beetle), never blue(beetle), never striped(beetle)\] |

### cases:without(\[never blue(beetle), never striped(beetle)\], accounted\_for(beetle), ?H5)

| ?H5 |
| --- |
| \[never blue(beetle), never striped(beetle)\] |

### cases:without(\[never striped(beetle)\], accounted\_for(beetle), ?I5)

| ?I5 |
| --- |
| \[never striped(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], never accounted\_for(beetle), accounted\_for(beetle), ?J5)

| ?J5 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(never accounted\_for(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never accounted\_for(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], accounted\_for(beetle), ?K5)

| ?K5 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], accounted\_for(beetle), ?L5)

| ?L5 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[green(beetle), striped(beetle)\]\], never accounted\_for(beetle), accounted\_for(beetle), ?M5)

| ?M5 |
| --- |
| \[\[green(beetle), striped(beetle)\]\] |

### cases:member(never accounted\_for(beetle), \[green(beetle), striped(beetle)\])

No.

### cases:member(never accounted\_for(beetle), \[striped(beetle)\])

No.

### cases:without(\[green(beetle), striped(beetle)\], accounted\_for(beetle), ?N5)

| ?N5 |
| --- |
| \[green(beetle), striped(beetle)\] |

### cases:without(\[striped(beetle)\], accounted\_for(beetle), ?O5)

| ?O5 |
| --- |
| \[striped(beetle)\] |

### cases:assume("\[\]", never accounted\_for(beetle), accounted\_for(beetle), ?P5)

| ?P5 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], ?Q5)

| ?Q5 |
| --- |
| none |

### cases:next(\[\[never green(beetle)\], \[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], ?R5)

| ?R5 |
| --- |
| cases:unit(never green(beetle)) |
| cases:unit(never inspect(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

No.

### cases:member("\[\]", \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

No.

### cases:member(\[?S5\], \[\[never green(beetle)\], \[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

| ?S5 |
| --- |
| never green(beetle) |
| never inspect(beetle) |

### cases:member(\[?T5\], \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

| ?T5 |
| --- |
| never inspect(beetle) |

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], ?U5)

| ?U5 |
| --- |
| none |

### cases:opposite(never green(beetle), ?V5)

| ?V5 |
| --- |
| green(beetle) |

### cases:branch(\[\[never green(beetle)\], \[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], never green(beetle), green(beetle), ?W5)

| ?W5 |
| --- |
| none |

### cases:assume(\[\[never green(beetle)\], \[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], never green(beetle), green(beetle), ?X5)

| ?X5 |
| --- |
| \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\] |

### cases:member(never green(beetle), \[never green(beetle)\])

Yes.

### cases:member(never green(beetle), "\[\]")

No.

### cases:assume(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], never green(beetle), green(beetle), ?Y5)

| ?Y5 |
| --- |
| \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\] |

### cases:member(never green(beetle), \[never inspect(beetle)\])

No.

### cases:without(\[never inspect(beetle)\], green(beetle), ?Z5)

| ?Z5 |
| --- |
| \[never inspect(beetle)\] |

### cases:without("\[\]", green(beetle), ?A6)

| ?A6 |
| --- |
| "\[\]" |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], never green(beetle), green(beetle), ?B6)

| ?B6 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\] |

### cases:member(never green(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

No.

### cases:member(never green(beetle), \[never blue(beetle), never striped(beetle)\])

No.

### cases:member(never green(beetle), \[never striped(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never striped(beetle)\], green(beetle), ?C6)

| ?C6 |
| --- |
| \[inspect(beetle), never blue(beetle), never striped(beetle)\] |

### cases:without(\[never blue(beetle), never striped(beetle)\], green(beetle), ?D6)

| ?D6 |
| --- |
| \[never blue(beetle), never striped(beetle)\] |

### cases:without(\[never striped(beetle)\], green(beetle), ?E6)

| ?E6 |
| --- |
| \[never striped(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], never green(beetle), green(beetle), ?F6)

| ?F6 |
| --- |
| \[\[blue(beetle)\], \[striped(beetle)\]\] |

### cases:member(never green(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never green(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], green(beetle), ?G6)

| ?G6 |
| --- |
| \[blue(beetle)\] |

### cases:without(\[blue(beetle)\], green(beetle), ?H6)

| ?H6 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[green(beetle), striped(beetle)\]\], never green(beetle), green(beetle), ?I6)

| ?I6 |
| --- |
| \[\[striped(beetle)\]\] |

### cases:member(never green(beetle), \[green(beetle), striped(beetle)\])

No.

### cases:member(never green(beetle), \[striped(beetle)\])

No.

### cases:without(\[green(beetle), striped(beetle)\], green(beetle), ?J6)

| ?J6 |
| --- |
| \[striped(beetle)\] |

### cases:without(\[striped(beetle)\], green(beetle), ?K6)

| ?K6 |
| --- |
| \[striped(beetle)\] |

### cases:assume("\[\]", never green(beetle), green(beetle), ?L6)

| ?L6 |
| --- |
| "\[\]" |

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\], ?M6)

| ?M6 |
| --- |
| none |

### cases:next(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\], ?N6)

| ?N6 |
| --- |
| cases:unit(never inspect(beetle)) |
| cases:unit(blue(beetle)) |
| cases:unit(striped(beetle)) |
| cases:split(never inspect(beetle)) |

### cases:member("\[\]", \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\])

No.

### cases:member("\[\]", \[\[blue(beetle)\], \[striped(beetle)\]\])

No.

### cases:member("\[\]", \[\[striped(beetle)\]\])

No.

### cases:member(\[?O6\], \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\])

| ?O6 |
| --- |
| never inspect(beetle) |
| blue(beetle) |
| striped(beetle) |

### cases:member(\[?P6\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\])

| ?P6 |
| --- |
| blue(beetle) |
| striped(beetle) |

### cases:member(\[?Q6\], \[\[blue(beetle)\], \[striped(beetle)\]\])

| ?Q6 |
| --- |
| blue(beetle) |
| striped(beetle) |

### cases:member(\[?R6\], \[\[striped(beetle)\]\])

| ?R6 |
| --- |
| striped(beetle) |

### cases:step(cases:unit(never inspect(beetle)), \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\], ?S6)

| ?S6 |
| --- |
| none |

### cases:opposite(never inspect(beetle), ?T6)

| ?T6 |
| --- |
| inspect(beetle) |

### cases:branch(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\], never inspect(beetle), inspect(beetle), ?U6)

| ?U6 |
| --- |
| none |

### cases:assume(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\], never inspect(beetle), inspect(beetle), ?V6)

| ?V6 |
| --- |
| \[\[never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\] |

### cases:member(never inspect(beetle), \[never inspect(beetle)\])

Yes.

### cases:member(never inspect(beetle), "\[\]")

No.

### cases:assume(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\], never inspect(beetle), inspect(beetle), ?W6)

| ?W6 |
| --- |
| \[\[never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\] |

### cases:member(never inspect(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

No.

### cases:member(never inspect(beetle), \[never blue(beetle), never striped(beetle)\])

No.

### cases:member(never inspect(beetle), \[never striped(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never striped(beetle)\], inspect(beetle), ?X6)

| ?X6 |
| --- |
| \[never blue(beetle), never striped(beetle)\] |

### cases:without(\[never blue(beetle), never striped(beetle)\], inspect(beetle), ?Y6)

| ?Y6 |
| --- |
| \[never blue(beetle), never striped(beetle)\] |

### cases:without(\[never striped(beetle)\], inspect(beetle), ?Z6)

| ?Z6 |
| --- |
| \[never striped(beetle)\] |

### cases:without("\[\]", inspect(beetle), ?A7)

| ?A7 |
| --- |
| "\[\]" |

### cases:assume(\[\[blue(beetle)\], \[striped(beetle)\]\], never inspect(beetle), inspect(beetle), ?B7)

| ?B7 |
| --- |
| \[\[blue(beetle)\], \[striped(beetle)\]\] |

### cases:member(never inspect(beetle), \[blue(beetle)\])

No.

### cases:without(\[blue(beetle)\], inspect(beetle), ?C7)

| ?C7 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[striped(beetle)\]\], never inspect(beetle), inspect(beetle), ?D7)

| ?D7 |
| --- |
| \[\[striped(beetle)\]\] |

### cases:member(never inspect(beetle), \[striped(beetle)\])

No.

### cases:without(\[striped(beetle)\], inspect(beetle), ?E7)

| ?E7 |
| --- |
| \[striped(beetle)\] |

### cases:assume("\[\]", never inspect(beetle), inspect(beetle), ?F7)

| ?F7 |
| --- |
| "\[\]" |

### cases:solve(\[\[never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\], ?G7)

| ?G7 |
| --- |
| none |

### cases:next(\[\[never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\], ?H7)

| ?H7 |
| --- |
| cases:unit(blue(beetle)) |
| cases:unit(striped(beetle)) |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\])

No.

### cases:member(\[?I7\], \[\[never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\])

| ?I7 |
| --- |
| blue(beetle) |
| striped(beetle) |

### cases:step(cases:unit(blue(beetle)), \[\[never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\], ?J7)

| ?J7 |
| --- |
| none |

### cases:opposite(blue(beetle), ?K7)

| ?K7 |
| --- |
| never blue(beetle) |

### cases:branch(\[\[never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\], blue(beetle), never blue(beetle), ?L7)

| ?L7 |
| --- |
| none |

### cases:assume(\[\[never blue(beetle), never striped(beetle)\], \[blue(beetle)\], \[striped(beetle)\]\], blue(beetle), never blue(beetle), ?M7)

| ?M7 |
| --- |
| \[\[never striped(beetle)\], \[striped(beetle)\]\] |

### cases:member(blue(beetle), \[never blue(beetle), never striped(beetle)\])

No.

### cases:member(blue(beetle), \[never striped(beetle)\])

No.

### cases:without(\[never blue(beetle), never striped(beetle)\], never blue(beetle), ?N7)

| ?N7 |
| --- |
| \[never striped(beetle)\] |

### cases:without(\[never striped(beetle)\], never blue(beetle), ?O7)

| ?O7 |
| --- |
| \[never striped(beetle)\] |

### cases:without("\[\]", never blue(beetle), ?P7)

| ?P7 |
| --- |
| "\[\]" |

### cases:assume(\[\[blue(beetle)\], \[striped(beetle)\]\], blue(beetle), never blue(beetle), ?Q7)

| ?Q7 |
| --- |
| \[\[striped(beetle)\]\] |

### cases:member(blue(beetle), \[blue(beetle)\])

Yes.

### cases:assume(\[\[striped(beetle)\]\], blue(beetle), never blue(beetle), ?R7)

| ?R7 |
| --- |
| \[\[striped(beetle)\]\] |

### cases:member(blue(beetle), \[striped(beetle)\])

No.

### cases:without(\[striped(beetle)\], never blue(beetle), ?S7)

| ?S7 |
| --- |
| \[striped(beetle)\] |

### cases:assume("\[\]", blue(beetle), never blue(beetle), ?T7)

| ?T7 |
| --- |
| "\[\]" |

### cases:solve(\[\[never striped(beetle)\], \[striped(beetle)\]\], ?U7)

| ?U7 |
| --- |
| none |

### cases:next(\[\[never striped(beetle)\], \[striped(beetle)\]\], ?V7)

| ?V7 |
| --- |
| cases:unit(never striped(beetle)) |
| cases:unit(striped(beetle)) |
| cases:split(never striped(beetle)) |

### cases:member("\[\]", \[\[never striped(beetle)\], \[striped(beetle)\]\])

No.

### cases:member(\[?W7\], \[\[never striped(beetle)\], \[striped(beetle)\]\])

| ?W7 |
| --- |
| never striped(beetle) |
| striped(beetle) |

### cases:step(cases:unit(never striped(beetle)), \[\[never striped(beetle)\], \[striped(beetle)\]\], ?X7)

| ?X7 |
| --- |
| none |

### cases:opposite(never striped(beetle), ?Y7)

| ?Y7 |
| --- |
| striped(beetle) |

### cases:branch(\[\[never striped(beetle)\], \[striped(beetle)\]\], never striped(beetle), striped(beetle), ?Z7)

| ?Z7 |
| --- |
| none |

### cases:assume(\[\[never striped(beetle)\], \[striped(beetle)\]\], never striped(beetle), striped(beetle), ?A8)

| ?A8 |
| --- |
| \["\[\]"\] |

### cases:member(never striped(beetle), \[never striped(beetle)\])

Yes.

### cases:member(never striped(beetle), "\[\]")

No.

### cases:assume(\[\[striped(beetle)\]\], never striped(beetle), striped(beetle), ?B8)

| ?B8 |
| --- |
| \["\[\]"\] |

### cases:member(never striped(beetle), \[striped(beetle)\])

No.

### cases:without(\[striped(beetle)\], striped(beetle), ?C8)

| ?C8 |
| --- |
| "\[\]" |

### cases:without("\[\]", striped(beetle), ?D8)

| ?D8 |
| --- |
| "\[\]" |

### cases:assume("\[\]", never striped(beetle), striped(beetle), ?E8)

| ?E8 |
| --- |
| "\[\]" |

### cases:solve(\["\[\]"\], ?F8)

| ?F8 |
| --- |
| none |

### cases:next(\["\[\]"\], ?G8)

| ?G8 |
| --- |
| empty |

### cases:member("\[\]", \["\[\]"\])

Yes.

### cases:member(\[?H8\], \["\[\]"\])

No answers.

### cases:step(empty, \["\[\]"\], ?I8)

| ?I8 |
| --- |
| none |

### cases:possible(blue(?J8))

| ?J8 |
| --- |
| beetle |

### cases:possible(striped(beetle))

Yes.

### cases:possible(green(?K8))

| ?K8 |
| --- |
| beetle |

### cases:possible(inspect(?L8))

| ?L8 |
| --- |
| beetle |

### accounted\_for(?M8)

No answers.

### inspect(?N8)

No answers.

### question 2(?O8, ?P8)

| ?O8 | ?P8 |
| --- | --- |
| beetle | \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] |

### `open_case(struct('$md:green', Q8), R8)`

| ?Q8 | ?R8 |
| --- | --- |
| beetle | \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] |

### cases:connected(green(beetle), ?S8)

| ?S8 |
| --- |
| \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:reach(\[green(beetle)\], "\[\]", ?T8)

| ?T8 |
| --- |
| \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:collect(\[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], "\[\]", "\[\]", ?U8, ?V8, ?W8)

| ?U8 | ?V8 | ?W8 |
| --- | --- | --- |
| \[green(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | `[[struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], ...X8]` | ?X8 |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], "\[\]", \[accounted\_for(beetle), green(beetle)\], ?Y8, ?Z8, ?A9)

| ?Y8 | ?Z8 | ?A9 |
| --- | --- | --- |
| \[green(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], ...B9]` | ?B9 |

### cases:known(\[green(beetle), blue(beetle)\], "\[\]")

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), green(beetle)\], ?C9)

| ?C9 |
| --- |
| \[green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[accounted\_for(beetle), green(beetle)\], ?D9)

| ?D9 |
| --- |
| \[blue(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:collect(\[\[green(beetle), striped(beetle)\]\], "\[\]", \[green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?E9, ?F9, ?G9)

| ?E9 | ?F9 | ?G9 |
| --- | --- | --- |
| \[green(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], ...H9]` | ?H9 |

### cases:known(\[green(beetle), striped(beetle)\], "\[\]")

No.

### cases:atoms(\[green(beetle), striped(beetle)\], \[green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?I9)

| ?I9 |
| --- |
| \[green(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:atoms(\[striped(beetle)\], \[green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?J9)

| ?J9 |
| --- |
| \[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?K9)

| ?K9 |
| --- |
| \[green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:collect("\[\]", "\[\]", \[green(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?L9, ?M9, ?N9)

| ?L9 | ?M9 | ?N9 |
| --- | --- | --- |
| \[green(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | ?O9 | ?O9 |

### cases:reach(\[green(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[green(beetle)\], ?P9)

| ?P9 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:member(green(beetle), \[green(beetle)\])

Yes.

### cases:reach(\[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[green(beetle)\], ?Q9)

| ?Q9 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:member(striped(beetle), \[green(beetle)\])

No.

### cases:collect(\[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[green(beetle)\], \[green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?R9, ?S9, ?T9)

| ?R9 | ?S9 | ?T9 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], ...U9]` | ?U9 |

### cases:known(\[green(beetle), striped(beetle)\], \[green(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[green(beetle)\], \[green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?V9, ?W9, ?X9)

| ?V9 | ?W9 | ?X9 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], ...Y9]` | ?Y9 |

### cases:known(\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle)\])

No.

### cases:member(inspect(beetle), \[green(beetle)\])

No.

### cases:member(blue(beetle), \[green(beetle)\])

No.

### cases:atoms(\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?Z9)

| ?Z9 |
| --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:atoms(\[never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?A10)

| ?A10 |
| --- |
| \[blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:atoms(\[never striped(beetle)\], \[green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?B10)

| ?B10 |
| --- |
| \[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:collect("\[\]", \[green(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?C10, ?D10, ?E10)

| ?C10 | ?D10 | ?E10 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | ?F10 | ?F10 |

### cases:reach(\[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[striped(beetle), green(beetle)\], ?G10)

| ?G10 |
| --- |
| \[\[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:member(inspect(beetle), \[striped(beetle), green(beetle)\])

No.

### cases:collect(\[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[striped(beetle), green(beetle)\], \[blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?H10, ?I10, ?J10)

| ?H10 | ?I10 | ?J10 |
| --- | --- | --- |
| \[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | `[[struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))], ...K10]` | ?K10 |

### cases:known(\[accounted\_for(beetle), never inspect(beetle)\], \[striped(beetle), green(beetle)\])

No.

### cases:member(accounted\_for(beetle), \[striped(beetle), green(beetle)\])

No.

### cases:member(accounted\_for(beetle), \[green(beetle)\])

No.

### cases:atoms(\[accounted\_for(beetle), never inspect(beetle)\], \[blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?L10)

| ?L10 |
| --- |
| \[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:atoms(\[never inspect(beetle)\], \[blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?M10)

| ?M10 |
| --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:atoms("\[\]", \[blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?N10)

| ?N10 |
| --- |
| \[blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[striped(beetle), green(beetle)\], \[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?O10, ?P10, ?Q10)

| ?O10 | ?P10 | ?Q10 |
| --- | --- | --- |
| \[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | ?R10 | ?R10 |

### cases:known(\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[striped(beetle), green(beetle)\])

Yes.

### cases:member(blue(beetle), \[striped(beetle), green(beetle)\])

No.

### cases:member(striped(beetle), \[striped(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[striped(beetle), green(beetle)\], \[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?S10, ?T10, ?U10)

| ?S10 | ?T10 | ?U10 |
| --- | --- | --- |
| \[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | ?V10 | ?V10 |

### cases:reach(\[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[inspect(beetle), striped(beetle), green(beetle)\], ?W10)

| ?W10 |
| --- |
| "\[\]" |

### cases:member(accounted\_for(beetle), \[inspect(beetle), striped(beetle), green(beetle)\])

No.

### cases:collect(\[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], \[inspect(beetle), striped(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?X10, ?Y10, ?Z10)

| ?X10 | ?Y10 | ?Z10 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | ?A11 | ?A11 |

### cases:known(\[accounted\_for(beetle), never green(beetle)\], \[inspect(beetle), striped(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[inspect(beetle), striped(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[striped(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[accounted\_for(beetle), never inspect(beetle)\]\], \[inspect(beetle), striped(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?B11, ?C11, ?D11)

| ?B11 | ?C11 | ?D11 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | ?E11 | ?E11 |

### cases:known(\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), striped(beetle), green(beetle)\])

Yes.

### cases:member(inspect(beetle), \[inspect(beetle), striped(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[inspect(beetle), striped(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?F11, ?G11, ?H11)

| ?F11 | ?G11 | ?H11 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | ?I11 | ?I11 |

### cases:reach(\[inspect(beetle), blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], ?J11)

| ?J11 |
| --- |
| "\[\]" |

### cases:member(inspect(beetle), \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\])

Yes.

### cases:reach(\[blue(beetle), striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], ?K11)

| ?K11 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\])

No.

### cases:member(blue(beetle), \[inspect(beetle), striped(beetle), green(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], \[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?L11, ?M11, ?N11)

| ?L11 | ?M11 | ?N11 |
| --- | --- | --- |
| \[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | ?O11 | ?O11 |

### cases:known(\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], \[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?P11, ?Q11, ?R11)

| ?P11 | ?Q11 | ?R11 |
| --- | --- | --- |
| \[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | ?S11 | ?S11 |

### cases:known(\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\])

Yes.
Yes.

### cases:member(striped(beetle), \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\])

Yes.

### cases:member(striped(beetle), \[inspect(beetle), striped(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], \[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], ?T11, ?U11, ?V11)

| ?T11 | ?U11 | ?V11 |
| --- | --- | --- |
| \[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\] | ?W11 | ?W11 |

### cases:reach(\[striped(beetle), green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[blue(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], ?X11)

| ?X11 |
| --- |
| "\[\]" |

### cases:member(striped(beetle), \[blue(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\])

Yes.

### cases:reach(\[green(beetle), blue(beetle), accounted\_for(beetle), green(beetle)\], \[blue(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], ?Y11)

| ?Y11 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[blue(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\])

Yes.

### cases:reach(\[blue(beetle), accounted\_for(beetle), green(beetle)\], \[blue(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], ?Z11)

| ?Z11 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[blue(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\])

Yes.

### cases:reach(\[accounted\_for(beetle), green(beetle)\], \[blue(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], ?A12)

| ?A12 |
| --- |
| "\[\]" |

### cases:member(accounted\_for(beetle), \[blue(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\])

Yes.

### cases:member(accounted\_for(beetle), \[accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\])

Yes.

### cases:reach(\[green(beetle)\], \[blue(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], ?B12)

| ?B12 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[blue(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle), green(beetle)\], ?C12)

| ?C12 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], cases:open(?D12))

| ?D12 |
| --- |
| \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle), accounted\_for(beetle)\] |

### cases:next(\[\[never green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], ?E12)

| ?E12 |
| --- |
| cases:unit(never green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

No.

### cases:member("\[\]", \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

No.

### cases:member("\[\]", \[\[accounted\_for(beetle), never inspect(beetle)\]\])

No.

### cases:member(\[?F12\], \[\[never green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

| ?F12 |
| --- |
| never green(beetle) |

### cases:member(\[?G12\], \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

No answers.

### cases:member(\[?H12\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

No answers.

### cases:member(\[?I12\], \[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

No answers.

### cases:member(\[?J12\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

No answers.

### cases:member(\[?K12\], \[\[accounted\_for(beetle), never inspect(beetle)\]\])

No answers.

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], cases:open(?L12))

| ?L12 |
| --- |
| \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle), accounted\_for(beetle)\] |

### cases:branch(\[\[never green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], never green(beetle), green(beetle), cases:open(?M12))

| ?M12 |
| --- |
| \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle), accounted\_for(beetle)\] |

### cases:assume(\[\[never green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], never green(beetle), green(beetle), ?N12)

| ?N12 |
| --- |
| \[\[blue(beetle)\], \[striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:assume(\[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], never green(beetle), green(beetle), ?O12)

| ?O12 |
| --- |
| \[\[blue(beetle)\], \[striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:member(never green(beetle), \[accounted\_for(beetle), never green(beetle)\])

Yes.

### cases:assume(\[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], never green(beetle), green(beetle), ?P12)

| ?P12 |
| --- |
| \[\[blue(beetle)\], \[striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:assume(\[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], never green(beetle), green(beetle), ?Q12)

| ?Q12 |
| --- |
| \[\[striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], never green(beetle), green(beetle), ?R12)

| ?R12 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:assume(\[\[accounted\_for(beetle), never inspect(beetle)\]\], never green(beetle), green(beetle), ?S12)

| ?S12 |
| --- |
| \[\[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:member(never green(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

No.

### cases:without(\[accounted\_for(beetle), never inspect(beetle)\], green(beetle), ?T12)

| ?T12 |
| --- |
| \[accounted\_for(beetle), never inspect(beetle)\] |

### cases:solve(\[\[blue(beetle)\], \[striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], ?U12)

| ?U12 |
| --- |
| cases:open(\[blue(beetle), striped(beetle), inspect(beetle), accounted\_for(beetle)\]) |

### cases:next(\[\[blue(beetle)\], \[striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], ?V12)

| ?V12 |
| --- |
| cases:unit(blue(beetle)) |
| cases:unit(striped(beetle)) |
| cases:split(blue(beetle)) |

### cases:member("\[\]", \[\[blue(beetle)\], \[striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

No.

### cases:member("\[\]", \[\[striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

No.

### cases:member(\[?W12\], \[\[blue(beetle)\], \[striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

| ?W12 |
| --- |
| blue(beetle) |
| striped(beetle) |

### cases:member(\[?X12\], \[\[striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

| ?X12 |
| --- |
| striped(beetle) |

### cases:step(cases:unit(blue(beetle)), \[\[blue(beetle)\], \[striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], ?Y12)

| ?Y12 |
| --- |
| cases:open(\[blue(beetle), striped(beetle), inspect(beetle), accounted\_for(beetle)\]) |

### cases:branch(\[\[blue(beetle)\], \[striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], blue(beetle), never blue(beetle), ?Z12)

| ?Z12 |
| --- |
| cases:open(\[blue(beetle), striped(beetle), inspect(beetle), accounted\_for(beetle)\]) |

### cases:assume(\[\[blue(beetle)\], \[striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], blue(beetle), never blue(beetle), ?A13)

| ?A13 |
| --- |
| \[\[striped(beetle)\], \[inspect(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:assume(\[\[striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], blue(beetle), never blue(beetle), ?B13)

| ?B13 |
| --- |
| \[\[striped(beetle)\], \[inspect(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], blue(beetle), never blue(beetle), ?C13)

| ?C13 |
| --- |
| \[\[inspect(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:member(blue(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never striped(beetle)\], never blue(beetle), ?D13)

| ?D13 |
| --- |
| \[inspect(beetle), never striped(beetle)\] |

### cases:assume(\[\[accounted\_for(beetle), never inspect(beetle)\]\], blue(beetle), never blue(beetle), ?E13)

| ?E13 |
| --- |
| \[\[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:member(blue(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

No.

### cases:member(blue(beetle), \[never inspect(beetle)\])

No.

### cases:without(\[accounted\_for(beetle), never inspect(beetle)\], never blue(beetle), ?F13)

| ?F13 |
| --- |
| \[accounted\_for(beetle), never inspect(beetle)\] |

### cases:without(\[never inspect(beetle)\], never blue(beetle), ?G13)

| ?G13 |
| --- |
| \[never inspect(beetle)\] |

### cases:solve(\[\[striped(beetle)\], \[inspect(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], ?H13)

| ?H13 |
| --- |
| cases:open(\[striped(beetle), inspect(beetle), accounted\_for(beetle)\]) |

### cases:next(\[\[striped(beetle)\], \[inspect(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], ?I13)

| ?I13 |
| --- |
| cases:unit(striped(beetle)) |
| cases:split(striped(beetle)) |

### cases:member("\[\]", \[\[striped(beetle)\], \[inspect(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

No.

### cases:member(\[?J13\], \[\[striped(beetle)\], \[inspect(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

| ?J13 |
| --- |
| striped(beetle) |

### cases:member(\[?K13\], \[\[inspect(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

No answers.

### cases:step(cases:unit(striped(beetle)), \[\[striped(beetle)\], \[inspect(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], ?L13)

| ?L13 |
| --- |
| cases:open(\[striped(beetle), inspect(beetle), accounted\_for(beetle)\]) |

### cases:opposite(striped(beetle), ?M13)

| ?M13 |
| --- |
| never striped(beetle) |

### cases:branch(\[\[striped(beetle)\], \[inspect(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], striped(beetle), never striped(beetle), ?N13)

| ?N13 |
| --- |
| cases:open(\[striped(beetle), inspect(beetle), accounted\_for(beetle)\]) |

### cases:assume(\[\[striped(beetle)\], \[inspect(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], striped(beetle), never striped(beetle), ?O13)

| ?O13 |
| --- |
| \[\[inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:member(striped(beetle), \[striped(beetle)\])

Yes.

### cases:assume(\[\[inspect(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], striped(beetle), never striped(beetle), ?P13)

| ?P13 |
| --- |
| \[\[inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:member(striped(beetle), \[inspect(beetle), never striped(beetle)\])

No.

### cases:member(striped(beetle), \[never striped(beetle)\])

No.

### cases:without(\[inspect(beetle), never striped(beetle)\], never striped(beetle), ?Q13)

| ?Q13 |
| --- |
| \[inspect(beetle)\] |

### cases:without(\[never striped(beetle)\], never striped(beetle), ?R13)

| ?R13 |
| --- |
| "\[\]" |

### cases:without("\[\]", never striped(beetle), ?S13)

| ?S13 |
| --- |
| "\[\]" |

### cases:assume(\[\[accounted\_for(beetle), never inspect(beetle)\]\], striped(beetle), never striped(beetle), ?T13)

| ?T13 |
| --- |
| \[\[accounted\_for(beetle), never inspect(beetle)\]\] |

### cases:member(striped(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

No.

### cases:member(striped(beetle), \[never inspect(beetle)\])

No.

### cases:without(\[accounted\_for(beetle), never inspect(beetle)\], never striped(beetle), ?U13)

| ?U13 |
| --- |
| \[accounted\_for(beetle), never inspect(beetle)\] |

### cases:without(\[never inspect(beetle)\], never striped(beetle), ?V13)

| ?V13 |
| --- |
| \[never inspect(beetle)\] |

### cases:assume("\[\]", striped(beetle), never striped(beetle), ?W13)

| ?W13 |
| --- |
| "\[\]" |

### cases:solve(\[\[inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], ?X13)

| ?X13 |
| --- |
| cases:open(\[inspect(beetle), accounted\_for(beetle)\]) |

### cases:next(\[\[inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], ?Y13)

| ?Y13 |
| --- |
| cases:unit(inspect(beetle)) |
| cases:split(inspect(beetle)) |

### cases:member("\[\]", \[\[inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

No.

### cases:member(\[?Z13\], \[\[inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\])

| ?Z13 |
| --- |
| inspect(beetle) |

### cases:step(cases:unit(inspect(beetle)), \[\[inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], ?A14)

| ?A14 |
| --- |
| cases:open(\[inspect(beetle), accounted\_for(beetle)\]) |

### cases:opposite(inspect(beetle), ?B14)

| ?B14 |
| --- |
| never inspect(beetle) |

### cases:branch(\[\[inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], inspect(beetle), never inspect(beetle), ?C14)

| ?C14 |
| --- |
| cases:open(\[inspect(beetle), accounted\_for(beetle)\]) |

### cases:assume(\[\[inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], inspect(beetle), never inspect(beetle), ?D14)

| ?D14 |
| --- |
| \[\[accounted\_for(beetle)\]\] |

### cases:member(inspect(beetle), \[inspect(beetle)\])

Yes.

### cases:assume(\[\[accounted\_for(beetle), never inspect(beetle)\]\], inspect(beetle), never inspect(beetle), ?E14)

| ?E14 |
| --- |
| \[\[accounted\_for(beetle)\]\] |

### cases:member(inspect(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

No.

### cases:member(inspect(beetle), \[never inspect(beetle)\])

No.

### cases:without(\[accounted\_for(beetle), never inspect(beetle)\], never inspect(beetle), ?F14)

| ?F14 |
| --- |
| \[accounted\_for(beetle)\] |

### cases:without(\[never inspect(beetle)\], never inspect(beetle), ?G14)

| ?G14 |
| --- |
| "\[\]" |

### cases:without("\[\]", never inspect(beetle), ?H14)

| ?H14 |
| --- |
| "\[\]" |

### cases:assume("\[\]", inspect(beetle), never inspect(beetle), ?I14)

| ?I14 |
| --- |
| "\[\]" |

### cases:solve(\[\[accounted\_for(beetle)\]\], ?J14)

| ?J14 |
| --- |
| cases:open(\[accounted\_for(beetle)\]) |

### cases:next(\[\[accounted\_for(beetle)\]\], ?K14)

| ?K14 |
| --- |
| cases:unit(accounted\_for(beetle)) |
| cases:split(accounted\_for(beetle)) |

### cases:member("\[\]", \[\[accounted\_for(beetle)\]\])

No.

### cases:member(\[?L14\], \[\[accounted\_for(beetle)\]\])

| ?L14 |
| --- |
| accounted\_for(beetle) |

### cases:step(cases:unit(accounted\_for(beetle)), \[\[accounted\_for(beetle)\]\], ?M14)

| ?M14 |
| --- |
| cases:open(\[accounted\_for(beetle)\]) |

### cases:opposite(accounted\_for(beetle), ?N14)

| ?N14 |
| --- |
| never accounted\_for(beetle) |

### cases:branch(\[\[accounted\_for(beetle)\]\], accounted\_for(beetle), never accounted\_for(beetle), ?O14)

| ?O14 |
| --- |
| cases:open(\[accounted\_for(beetle)\]) |

### cases:assume(\[\[accounted\_for(beetle)\]\], accounted\_for(beetle), never accounted\_for(beetle), ?P14)

| ?P14 |
| --- |
| "\[\]" |

### cases:assume("\[\]", accounted\_for(beetle), never accounted\_for(beetle), ?Q14)

| ?Q14 |
| --- |
| "\[\]" |

### cases:solve("\[\]", ?R14)

| ?R14 |
| --- |
| cases:open("\[\]") |

### cases:member(?S14, \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle), accounted\_for(beetle)\])

| ?S14 |
| --- |
| never green(beetle) |
| blue(beetle) |
| striped(beetle) |
| inspect(beetle) |
| accounted\_for(beetle) |

### cases:member(?T14, \[blue(beetle), striped(beetle), inspect(beetle), accounted\_for(beetle)\])

| ?T14 |
| --- |
| blue(beetle) |
| striped(beetle) |
| inspect(beetle) |
| accounted\_for(beetle) |

### cases:member(?U14, \[striped(beetle), inspect(beetle), accounted\_for(beetle)\])

| ?U14 |
| --- |
| striped(beetle) |
| inspect(beetle) |
| accounted\_for(beetle) |

### cases:member(?V14, \[inspect(beetle), accounted\_for(beetle)\])

| ?V14 |
| --- |
| inspect(beetle) |
| accounted\_for(beetle) |

### cases:member(?W14, \[accounted\_for(beetle)\])

| ?W14 |
| --- |
| accounted\_for(beetle) |

### question 3(?X14, ?Y14)

| ?X14 | ?Y14 |
| --- | --- |
| beetle | \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] |

### `open_case(struct('$md:inspect', Z14), A15)`

| ?Z14 | ?A15 |
| --- | --- |
| beetle | \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] |

### cases:connected(inspect(beetle), ?B15)

| ?B15 |
| --- |
| \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:reach(\[inspect(beetle)\], "\[\]", ?C15)

| ?C15 |
| --- |
| \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:collect(\[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], "\[\]", "\[\]", ?D15, ?E15, ?F15)

| ?D15 | ?E15 | ?F15 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | `[[struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], ...G15]` | ?G15 |

### cases:atoms(\[accounted\_for(beetle), never inspect(beetle)\], "\[\]", ?H15)

| ?H15 |
| --- |
| \[accounted\_for(beetle), inspect(beetle)\] |

### cases:atoms(\[never inspect(beetle)\], "\[\]", ?I15)

| ?I15 |
| --- |
| \[inspect(beetle)\] |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], "\[\]", \[accounted\_for(beetle), inspect(beetle)\], ?J15, ?K15, ?L15)

| ?J15 | ?K15 | ?L15 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], ...M15]` | ?M15 |

### cases:known(\[inspect(beetle), never blue(beetle), never striped(beetle)\], "\[\]")

No.

### cases:atoms(\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), inspect(beetle)\], ?N15)

| ?N15 |
| --- |
| \[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] |

### cases:atoms(\[never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), inspect(beetle)\], ?O15)

| ?O15 |
| --- |
| \[blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] |

### cases:atoms(\[never striped(beetle)\], \[accounted\_for(beetle), inspect(beetle)\], ?P15)

| ?P15 |
| --- |
| \[striped(beetle), accounted\_for(beetle), inspect(beetle)\] |

### cases:atoms("\[\]", \[accounted\_for(beetle), inspect(beetle)\], ?Q15)

| ?Q15 |
| --- |
| \[accounted\_for(beetle), inspect(beetle)\] |

### cases:collect("\[\]", "\[\]", \[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?R15, ?S15, ?T15)

| ?R15 | ?S15 | ?T15 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | ?U15 | ?U15 |

### cases:reach(\[inspect(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[inspect(beetle)\], ?V15)

| ?V15 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:reach(\[blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[inspect(beetle)\], ?W15)

| ?W15 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(blue(beetle), \[inspect(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[inspect(beetle)\], \[striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?X15, ?Y15, ?Z15)

| ?X15 | ?Y15 | ?Z15 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...A16]` | ?A16 |

### cases:known(\[green(beetle), blue(beetle)\], \[inspect(beetle)\])

No.

### cases:member(green(beetle), \[inspect(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?B16)

| ?B16 |
| --- |
| \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?C16)

| ?C16 |
| --- |
| \[blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] |

### cases:atoms("\[\]", \[striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?D16)

| ?D16 |
| --- |
| \[striped(beetle), accounted\_for(beetle), inspect(beetle)\] |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[inspect(beetle)\], \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?E16, ?F16, ?G16)

| ?E16 | ?F16 | ?G16 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | ?H16 | ?H16 |

### cases:known(\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[inspect(beetle)\])

Yes.

### cases:member(striped(beetle), \[inspect(beetle)\])

No.

### cases:collect("\[\]", \[inspect(beetle)\], \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?I16, ?J16, ?K16)

| ?I16 | ?J16 | ?K16 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | ?L16 | ?L16 |

### cases:reach(\[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[blue(beetle), inspect(beetle)\], ?M16)

| ?M16 |
| --- |
| \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(green(beetle), \[blue(beetle), inspect(beetle)\])

No.

### cases:collect(\[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[blue(beetle), inspect(beetle)\], \[blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?N16, ?O16, ?P16)

| ?N16 | ?O16 | ?P16 |
| --- | --- | --- |
| \[green(beetle), striped(beetle), accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | `[[struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], ...Q16]` | ?Q16 |

### cases:known(\[accounted\_for(beetle), never green(beetle)\], \[blue(beetle), inspect(beetle)\])

No.

### cases:member(accounted\_for(beetle), \[blue(beetle), inspect(beetle)\])

No.

### cases:member(accounted\_for(beetle), \[inspect(beetle)\])

No.

### cases:atoms(\[accounted\_for(beetle), never green(beetle)\], \[blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?R16)

| ?R16 |
| --- |
| \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?S16)

| ?S16 |
| --- |
| \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] |

### cases:atoms("\[\]", \[blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?T16)

| ?T16 |
| --- |
| \[blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[blue(beetle), inspect(beetle)\], \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?U16, ?V16, ?W16)

| ?U16 | ?V16 | ?W16 |
| --- | --- | --- |
| \[green(beetle), striped(beetle), accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], ...X16]` | ?X16 |

### cases:known(\[green(beetle), blue(beetle)\], \[blue(beetle), inspect(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), inspect(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), striped(beetle)\]\], \[blue(beetle), inspect(beetle)\], \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?Y16, ?Z16, ?A17)

| ?Y16 | ?Z16 | ?A17 |
| --- | --- | --- |
| \[green(beetle), striped(beetle), accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], ...B17]` | ?B17 |

### cases:known(\[green(beetle), striped(beetle)\], \[blue(beetle), inspect(beetle)\])

No.

### cases:member(striped(beetle), \[blue(beetle), inspect(beetle)\])

No.

### cases:atoms(\[green(beetle), striped(beetle)\], \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?C17)

| ?C17 |
| --- |
| \[green(beetle), striped(beetle), accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] |

### cases:atoms(\[striped(beetle)\], \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?D17)

| ?D17 |
| --- |
| \[striped(beetle), accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] |

### cases:atoms("\[\]", \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?E17)

| ?E17 |
| --- |
| \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] |

### cases:collect("\[\]", \[blue(beetle), inspect(beetle)\], \[green(beetle), striped(beetle), accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?F17, ?G17, ?H17)

| ?F17 | ?G17 | ?H17 |
| --- | --- | --- |
| \[green(beetle), striped(beetle), accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | ?I17 | ?I17 |

### cases:reach(\[green(beetle), striped(beetle), accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[green(beetle), blue(beetle), inspect(beetle)\], ?J17)

| ?J17 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), blue(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[striped(beetle), accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[green(beetle), blue(beetle), inspect(beetle)\], ?K17)

| ?K17 |
| --- |
| "\[\]" |

### cases:member(striped(beetle), \[green(beetle), blue(beetle), inspect(beetle)\])

No.

### cases:collect(\[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[green(beetle), blue(beetle), inspect(beetle)\], \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?L17, ?M17, ?N17)

| ?L17 | ?M17 | ?N17 |
| --- | --- | --- |
| \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | ?O17 | ?O17 |

### cases:known(\[green(beetle), striped(beetle)\], \[green(beetle), blue(beetle), inspect(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[green(beetle), blue(beetle), inspect(beetle)\], \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?P17, ?Q17, ?R17)

| ?P17 | ?Q17 | ?R17 |
| --- | --- | --- |
| \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | ?S17 | ?S17 |

### cases:known(\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle), inspect(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[green(beetle), blue(beetle), inspect(beetle)\])

Yes.

### cases:member(inspect(beetle), \[blue(beetle), inspect(beetle)\])

Yes.

### cases:member(blue(beetle), \[green(beetle), blue(beetle), inspect(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), blue(beetle), inspect(beetle)\], \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?T17, ?U17, ?V17)

| ?T17 | ?U17 | ?V17 |
| --- | --- | --- |
| \[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | ?W17 | ?W17 |

### cases:reach(\[accounted\_for(beetle), green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[striped(beetle), green(beetle), blue(beetle), inspect(beetle)\], ?X17)

| ?X17 |
| --- |
| "\[\]" |

### cases:member(accounted\_for(beetle), \[striped(beetle), green(beetle), blue(beetle), inspect(beetle)\])

No.

### cases:member(accounted\_for(beetle), \[green(beetle), blue(beetle), inspect(beetle)\])

No.

### cases:collect(\[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], \[striped(beetle), green(beetle), blue(beetle), inspect(beetle)\], \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?Y17, ?Z17, ?A18)

| ?Y17 | ?Z17 | ?A18 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | ?B18 | ?B18 |

### cases:known(\[accounted\_for(beetle), never green(beetle)\], \[striped(beetle), green(beetle), blue(beetle), inspect(beetle)\])

Yes.

### cases:member(green(beetle), \[striped(beetle), green(beetle), blue(beetle), inspect(beetle)\])

Yes.

### cases:collect(\[\[accounted\_for(beetle), never inspect(beetle)\]\], \[striped(beetle), green(beetle), blue(beetle), inspect(beetle)\], \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?C18, ?D18, ?E18)

| ?C18 | ?D18 | ?E18 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | ?F18 | ?F18 |

### cases:known(\[accounted\_for(beetle), never inspect(beetle)\], \[striped(beetle), green(beetle), blue(beetle), inspect(beetle)\])

Yes.

### cases:member(inspect(beetle), \[striped(beetle), green(beetle), blue(beetle), inspect(beetle)\])

Yes.

### cases:collect("\[\]", \[striped(beetle), green(beetle), blue(beetle), inspect(beetle)\], \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], ?G18, ?H18, ?I18)

| ?G18 | ?H18 | ?I18 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\] | ?J18 | ?J18 |

### cases:reach(\[green(beetle), blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[accounted\_for(beetle), striped(beetle), green(beetle), blue(beetle), inspect(beetle)\], ?K18)

| ?K18 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[accounted\_for(beetle), striped(beetle), green(beetle), blue(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[blue(beetle), striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[accounted\_for(beetle), striped(beetle), green(beetle), blue(beetle), inspect(beetle)\], ?L18)

| ?L18 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[accounted\_for(beetle), striped(beetle), green(beetle), blue(beetle), inspect(beetle)\])

Yes.

### cases:member(blue(beetle), \[striped(beetle), green(beetle), blue(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[striped(beetle), accounted\_for(beetle), inspect(beetle)\], \[accounted\_for(beetle), striped(beetle), green(beetle), blue(beetle), inspect(beetle)\], ?M18)

| ?M18 |
| --- |
| "\[\]" |

### cases:member(striped(beetle), \[accounted\_for(beetle), striped(beetle), green(beetle), blue(beetle), inspect(beetle)\])

Yes.

### cases:member(striped(beetle), \[striped(beetle), green(beetle), blue(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[accounted\_for(beetle), inspect(beetle)\], \[accounted\_for(beetle), striped(beetle), green(beetle), blue(beetle), inspect(beetle)\], ?N18)

| ?N18 |
| --- |
| "\[\]" |

### cases:member(accounted\_for(beetle), \[accounted\_for(beetle), striped(beetle), green(beetle), blue(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[inspect(beetle)\], \[accounted\_for(beetle), striped(beetle), green(beetle), blue(beetle), inspect(beetle)\], ?O18)

| ?O18 |
| --- |
| "\[\]" |

### cases:member(inspect(beetle), \[accounted\_for(beetle), striped(beetle), green(beetle), blue(beetle), inspect(beetle)\])

Yes.

### cases:reach("\[\]", \[accounted\_for(beetle), striped(beetle), green(beetle), blue(beetle), inspect(beetle)\], ?P18)

| ?P18 |
| --- |
| "\[\]" |

### cases:solve(\[\[never inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], cases:open(?Q18))

| ?Q18 |
| --- |
| \[never inspect(beetle), never blue(beetle), green(beetle), accounted\_for(beetle)\] |

### cases:next(\[\[never inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], ?R18)

| ?R18 |
| --- |
| cases:unit(never inspect(beetle)) |
| cases:split(never inspect(beetle)) |

### cases:member("\[\]", \[\[never inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

No.

### cases:member("\[\]", \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

No.

### cases:member("\[\]", \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

No.

### cases:member(\[?S18\], \[\[never inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

| ?S18 |
| --- |
| never inspect(beetle) |

### cases:member(\[?T18\], \[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

No answers.

### cases:member(\[?U18\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

No answers.

### cases:member(\[?V18\], \[\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

No answers.

### cases:member(\[?W18\], \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

No answers.

### cases:step(cases:unit(never inspect(beetle)), \[\[never inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], cases:open(?X18))

| ?X18 |
| --- |
| \[never inspect(beetle), never blue(beetle), green(beetle), accounted\_for(beetle)\] |

### cases:branch(\[\[never inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], never inspect(beetle), inspect(beetle), cases:open(?Y18))

| ?Y18 |
| --- |
| \[never inspect(beetle), never blue(beetle), green(beetle), accounted\_for(beetle)\] |

### cases:assume(\[\[never inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], never inspect(beetle), inspect(beetle), ?Z18)

| ?Z18 |
| --- |
| \[\[never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:assume(\[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], never inspect(beetle), inspect(beetle), ?A19)

| ?A19 |
| --- |
| \[\[never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(never inspect(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

Yes.

### cases:assume(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], never inspect(beetle), inspect(beetle), ?B19)

| ?B19 |
| --- |
| \[\[never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], never inspect(beetle), inspect(beetle), ?C19)

| ?C19 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(never inspect(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], inspect(beetle), ?D19)

| ?D19 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:assume(\[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], never inspect(beetle), inspect(beetle), ?E19)

| ?E19 |
| --- |
| \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(never inspect(beetle), \[accounted\_for(beetle), never green(beetle)\])

No.

### cases:member(never inspect(beetle), \[never green(beetle)\])

No.

### cases:without(\[accounted\_for(beetle), never green(beetle)\], inspect(beetle), ?F19)

| ?F19 |
| --- |
| \[accounted\_for(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], inspect(beetle), ?G19)

| ?G19 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[green(beetle), striped(beetle)\]\], never inspect(beetle), inspect(beetle), ?H19)

| ?H19 |
| --- |
| \[\[green(beetle), striped(beetle)\]\] |

### cases:member(never inspect(beetle), \[green(beetle), striped(beetle)\])

No.

### cases:without(\[green(beetle), striped(beetle)\], inspect(beetle), ?I19)

| ?I19 |
| --- |
| \[green(beetle), striped(beetle)\] |

### cases:solve(\[\[never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], ?J19)

| ?J19 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), accounted\_for(beetle)\]) |

### cases:next(\[\[never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], ?K19)

| ?K19 |
| --- |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

No.

### cases:member(\[?L19\], \[\[never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

No answers.

### cases:step(cases:split(never blue(beetle)), \[\[never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], ?M19)

| ?M19 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), accounted\_for(beetle)\]) |

### cases:opposite(never blue(beetle), ?N19)

| ?N19 |
| --- |
| blue(beetle) |

### cases:branch(\[\[never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], never blue(beetle), blue(beetle), ?O19)

| ?O19 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), accounted\_for(beetle)\]) |

### cases:assume(\[\[never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], never blue(beetle), blue(beetle), ?P19)

| ?P19 |
| --- |
| \[\[green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(never blue(beetle), \[never blue(beetle), never striped(beetle)\])

Yes.

### cases:member(never blue(beetle), \[never striped(beetle)\])

No.

### cases:member(never blue(beetle), "\[\]")

No.

### cases:assume(\[\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], never blue(beetle), blue(beetle), ?Q19)

| ?Q19 |
| --- |
| \[\[green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(never blue(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never blue(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], blue(beetle), ?R19)

| ?R19 |
| --- |
| \[green(beetle)\] |

### cases:without(\[blue(beetle)\], blue(beetle), ?S19)

| ?S19 |
| --- |
| "\[\]" |

### cases:without("\[\]", blue(beetle), ?T19)

| ?T19 |
| --- |
| "\[\]" |

### cases:assume(\[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], never blue(beetle), blue(beetle), ?U19)

| ?U19 |
| --- |
| \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:member(never blue(beetle), \[accounted\_for(beetle), never green(beetle)\])

No.

### cases:member(never blue(beetle), \[never green(beetle)\])

No.

### cases:without(\[accounted\_for(beetle), never green(beetle)\], blue(beetle), ?V19)

| ?V19 |
| --- |
| \[accounted\_for(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], blue(beetle), ?W19)

| ?W19 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[green(beetle), striped(beetle)\]\], never blue(beetle), blue(beetle), ?X19)

| ?X19 |
| --- |
| \[\[green(beetle), striped(beetle)\]\] |

### cases:member(never blue(beetle), \[green(beetle), striped(beetle)\])

No.

### cases:member(never blue(beetle), \[striped(beetle)\])

No.

### cases:without(\[green(beetle), striped(beetle)\], blue(beetle), ?Y19)

| ?Y19 |
| --- |
| \[green(beetle), striped(beetle)\] |

### cases:without(\[striped(beetle)\], blue(beetle), ?Z19)

| ?Z19 |
| --- |
| \[striped(beetle)\] |

### cases:assume("\[\]", never blue(beetle), blue(beetle), ?A20)

| ?A20 |
| --- |
| "\[\]" |

### cases:solve(\[\[green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], ?B20)

| ?B20 |
| --- |
| cases:open(\[green(beetle), accounted\_for(beetle)\]) |

### cases:next(\[\[green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], ?C20)

| ?C20 |
| --- |
| cases:unit(green(beetle)) |
| cases:split(green(beetle)) |

### cases:member("\[\]", \[\[green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

No.

### cases:member(\[?D20\], \[\[green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\])

| ?D20 |
| --- |
| green(beetle) |

### cases:step(cases:unit(green(beetle)), \[\[green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], ?E20)

| ?E20 |
| --- |
| cases:open(\[green(beetle), accounted\_for(beetle)\]) |

### cases:opposite(green(beetle), ?F20)

| ?F20 |
| --- |
| never green(beetle) |

### cases:branch(\[\[green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], green(beetle), never green(beetle), ?G20)

| ?G20 |
| --- |
| cases:open(\[green(beetle), accounted\_for(beetle)\]) |

### cases:assume(\[\[green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], green(beetle), never green(beetle), ?H20)

| ?H20 |
| --- |
| \[\[accounted\_for(beetle)\]\] |

### cases:assume(\[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], green(beetle), never green(beetle), ?I20)

| ?I20 |
| --- |
| \[\[accounted\_for(beetle)\]\] |

### cases:member(green(beetle), \[accounted\_for(beetle), never green(beetle)\])

No.

### cases:member(green(beetle), \[never green(beetle)\])

No.

### cases:without(\[accounted\_for(beetle), never green(beetle)\], never green(beetle), ?J20)

| ?J20 |
| --- |
| \[accounted\_for(beetle)\] |

### cases:without(\[never green(beetle)\], never green(beetle), ?K20)

| ?K20 |
| --- |
| "\[\]" |

### cases:without("\[\]", never green(beetle), ?L20)

| ?L20 |
| --- |
| "\[\]" |

### cases:assume(\[\[green(beetle), striped(beetle)\]\], green(beetle), never green(beetle), ?M20)

| ?M20 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), striped(beetle)\])

Yes.

### cases:member(green(beetle), \[striped(beetle)\])

No.

### cases:assume("\[\]", green(beetle), never green(beetle), ?N20)

| ?N20 |
| --- |
| "\[\]" |

### cases:otherwise(cases:open(\[never blue(beetle), green(beetle), accounted\_for(beetle)\]), \[\[never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], never blue(beetle), blue(beetle), ?O20)

| ?O20 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), accounted\_for(beetle)\]) |

### cases:member(?P20, \[never inspect(beetle), never blue(beetle), green(beetle), accounted\_for(beetle)\])

| ?P20 |
| --- |
| never inspect(beetle) |
| never blue(beetle) |
| green(beetle) |
| accounted\_for(beetle) |

### cases:member(?Q20, \[never blue(beetle), green(beetle), accounted\_for(beetle)\])

| ?Q20 |
| --- |
| never blue(beetle) |
| green(beetle) |
| accounted\_for(beetle) |

### cases:member(?R20, \[green(beetle), accounted\_for(beetle)\])

| ?R20 |
| --- |
| green(beetle) |
| accounted\_for(beetle) |

### certain accounted\_for(beetle)

Yes.

### cases:possible(accounted\_for(beetle))

Yes.

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:solve(\[\[never green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], none)

No.

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], none)

No.

### cases:branch(\[\[never green(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], never green(beetle), green(beetle), none)

No.

### certain inspect(beetle)

No.

### cases:possible(inspect(beetle))

Yes.

### cases:solve(\[\[never inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], none)

No.

### cases:step(cases:unit(never inspect(beetle)), \[\[never inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], none)

No.

### cases:branch(\[\[never inspect(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), striped(beetle)\]\], never inspect(beetle), inspect(beetle), none)

No.

### certain striped(beetle)

No.

### cases:connected(striped(beetle), ?S20)

| ?S20 |
| --- |
| \[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:reach(\[striped(beetle)\], "\[\]", ?T20)

| ?T20 |
| --- |
| \[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:collect(\[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], "\[\]", "\[\]", ?U20, ?V20, ?W20)

| ?U20 | ?V20 | ?W20 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], ...X20]` | ?X20 |

### cases:atoms(\[green(beetle), striped(beetle)\], "\[\]", ?Y20)

| ?Y20 |
| --- |
| \[green(beetle), striped(beetle)\] |

### cases:atoms(\[striped(beetle)\], "\[\]", ?Z20)

| ?Z20 |
| --- |
| \[striped(beetle)\] |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], "\[\]", \[green(beetle), striped(beetle)\], ?A21, ?B21, ?C21)

| ?A21 | ?B21 | ?C21 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], ...D21]` | ?D21 |

### cases:atoms(\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), striped(beetle)\], ?E21)

| ?E21 |
| --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] |

### cases:atoms(\[never blue(beetle), never striped(beetle)\], \[green(beetle), striped(beetle)\], ?F21)

| ?F21 |
| --- |
| \[blue(beetle), striped(beetle), green(beetle), striped(beetle)\] |

### cases:atoms(\[never striped(beetle)\], \[green(beetle), striped(beetle)\], ?G21)

| ?G21 |
| --- |
| \[striped(beetle), green(beetle), striped(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), striped(beetle)\], ?H21)

| ?H21 |
| --- |
| \[green(beetle), striped(beetle)\] |

### cases:collect("\[\]", "\[\]", \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?I21, ?J21, ?K21)

| ?I21 | ?J21 | ?K21 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] | ?L21 | ?L21 |

### cases:reach(\[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], \[striped(beetle)\], ?M21)

| ?M21 |
| --- |
| \[\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(inspect(beetle), \[striped(beetle)\])

No.

### cases:collect(\[\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[striped(beetle)\], \[blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?N21, ?O21, ?P21)

| ?N21 | ?O21 | ?P21 |
| --- | --- | --- |
| \[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] | `[[struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))], ...Q21]` | ?Q21 |

### cases:known(\[accounted\_for(beetle), never inspect(beetle)\], \[striped(beetle)\])

No.

### cases:member(accounted\_for(beetle), \[striped(beetle)\])

No.

### cases:atoms(\[accounted\_for(beetle), never inspect(beetle)\], \[blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?R21)

| ?R21 |
| --- |
| \[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] |

### cases:atoms(\[never inspect(beetle)\], \[blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?S21)

| ?S21 |
| --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] |

### cases:atoms("\[\]", \[blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?T21)

| ?T21 |
| --- |
| \[blue(beetle), striped(beetle), green(beetle), striped(beetle)\] |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[striped(beetle)\], \[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?U21, ?V21, ?W21)

| ?U21 | ?V21 | ?W21 |
| --- | --- | --- |
| \[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] | ?X21 | ?X21 |

### cases:known(\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[striped(beetle)\])

Yes.

### cases:collect("\[\]", \[striped(beetle)\], \[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?Y21, ?Z21, ?A22)

| ?Y21 | ?Z21 | ?A22 |
| --- | --- | --- |
| \[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] | ?B22 | ?B22 |

### cases:reach(\[accounted\_for(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], \[inspect(beetle), striped(beetle)\], ?C22)

| ?C22 |
| --- |
| \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(accounted\_for(beetle), \[inspect(beetle), striped(beetle)\])

No.

### cases:collect(\[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], \[inspect(beetle), striped(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?D22, ?E22, ?F22)

| ?D22 | ?E22 | ?F22 |
| --- | --- | --- |
| \[accounted\_for(beetle), green(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] | `[[struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], ...G22]` | ?G22 |

### cases:known(\[accounted\_for(beetle), never green(beetle)\], \[inspect(beetle), striped(beetle)\])

No.

### cases:member(green(beetle), \[inspect(beetle), striped(beetle)\])

No.

### cases:atoms(\[accounted\_for(beetle), never green(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?H22)

| ?H22 |
| --- |
| \[accounted\_for(beetle), green(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] |

### cases:atoms(\[never green(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?I22)

| ?I22 |
| --- |
| \[green(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?J22)

| ?J22 |
| --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] |

### cases:collect(\[\[accounted\_for(beetle), never inspect(beetle)\]\], \[inspect(beetle), striped(beetle)\], \[accounted\_for(beetle), green(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?K22, ?L22, ?M22)

| ?K22 | ?L22 | ?M22 |
| --- | --- | --- |
| \[accounted\_for(beetle), green(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] | ?N22 | ?N22 |

### cases:known(\[accounted\_for(beetle), never inspect(beetle)\], \[inspect(beetle), striped(beetle)\])

Yes.

### cases:member(inspect(beetle), \[inspect(beetle), striped(beetle)\])

Yes.

### cases:collect("\[\]", \[inspect(beetle), striped(beetle)\], \[accounted\_for(beetle), green(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?O22, ?P22, ?Q22)

| ?O22 | ?P22 | ?Q22 |
| --- | --- | --- |
| \[accounted\_for(beetle), green(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] | ?R22 | ?R22 |

### cases:reach(\[accounted\_for(beetle), green(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], \[accounted\_for(beetle), inspect(beetle), striped(beetle)\], ?S22)

| ?S22 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(accounted\_for(beetle), \[accounted\_for(beetle), inspect(beetle), striped(beetle)\])

Yes.

### cases:reach(\[green(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], \[accounted\_for(beetle), inspect(beetle), striped(beetle)\], ?T22)

| ?T22 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(green(beetle), \[accounted\_for(beetle), inspect(beetle), striped(beetle)\])

No.

### cases:collect(\[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[accounted\_for(beetle), inspect(beetle), striped(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?U22, ?V22, ?W22)

| ?U22 | ?V22 | ?W22 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...X22]` | ?X22 |

### cases:known(\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), inspect(beetle), striped(beetle)\])

Yes.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[accounted\_for(beetle), inspect(beetle), striped(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?Y22, ?Z22, ?A23)

| ?Y22 | ?Z22 | ?A23 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...B23]` | ?B23 |

### cases:known(\[green(beetle), blue(beetle)\], \[accounted\_for(beetle), inspect(beetle), striped(beetle)\])

No.

### cases:member(blue(beetle), \[accounted\_for(beetle), inspect(beetle), striped(beetle)\])

No.

### cases:member(blue(beetle), \[inspect(beetle), striped(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?C23)

| ?C23 |
| --- |
| \[green(beetle), blue(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?D23)

| ?D23 |
| --- |
| \[blue(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] |

### cases:collect(\[\[green(beetle), striped(beetle)\]\], \[accounted\_for(beetle), inspect(beetle), striped(beetle)\], \[green(beetle), blue(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?E23, ?F23, ?G23)

| ?E23 | ?F23 | ?G23 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] | ?H23 | ?H23 |

### cases:known(\[green(beetle), striped(beetle)\], \[accounted\_for(beetle), inspect(beetle), striped(beetle)\])

Yes.

### cases:member(striped(beetle), \[accounted\_for(beetle), inspect(beetle), striped(beetle)\])

Yes.

### cases:member(striped(beetle), \[inspect(beetle), striped(beetle)\])

Yes.

### cases:collect("\[\]", \[accounted\_for(beetle), inspect(beetle), striped(beetle)\], \[green(beetle), blue(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?I23, ?J23, ?K23)

| ?I23 | ?J23 | ?K23 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] | ?L23 | ?L23 |

### cases:reach(\[green(beetle), blue(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], \[green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\], ?M23)

| ?M23 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\])

Yes.

### cases:reach(\[blue(beetle), inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], \[green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\], ?N23)

| ?N23 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?O23, ?P23, ?Q23)

| ?O23 | ?P23 | ?Q23 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] | ?R23 | ?R23 |

### cases:known(\[green(beetle), blue(beetle)\], \[green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?S23, ?T23, ?U23)

| ?S23 | ?T23 | ?U23 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] | ?V23 | ?V23 |

### cases:known(\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\])

Yes.

### cases:member(inspect(beetle), \[accounted\_for(beetle), inspect(beetle), striped(beetle)\])

Yes.

### cases:member(striped(beetle), \[green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\], \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], ?W23, ?X23, ?Y23)

| ?W23 | ?X23 | ?Y23 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\] | ?Z23 | ?Z23 |

### cases:reach(\[inspect(beetle), blue(beetle), striped(beetle), green(beetle), striped(beetle)\], \[blue(beetle), green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\], ?A24)

| ?A24 |
| --- |
| "\[\]" |

### cases:member(inspect(beetle), \[blue(beetle), green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\])

Yes.

### cases:reach(\[blue(beetle), striped(beetle), green(beetle), striped(beetle)\], \[blue(beetle), green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\], ?B24)

| ?B24 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[blue(beetle), green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\])

Yes.

### cases:reach(\[striped(beetle), green(beetle), striped(beetle)\], \[blue(beetle), green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\], ?C24)

| ?C24 |
| --- |
| "\[\]" |

### cases:member(striped(beetle), \[blue(beetle), green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\])

Yes.

### cases:reach(\[green(beetle), striped(beetle)\], \[blue(beetle), green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\], ?D24)

| ?D24 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[blue(beetle), green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\])

Yes.

### cases:reach(\[striped(beetle)\], \[blue(beetle), green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\], ?E24)

| ?E24 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[blue(beetle), green(beetle), accounted\_for(beetle), inspect(beetle), striped(beetle)\], ?F24)

| ?F24 |
| --- |
| "\[\]" |

### cases:solve(\[\[never striped(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:next(\[\[never striped(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?G24)

| ?G24 |
| --- |
| cases:unit(never striped(beetle)) |
| cases:split(never striped(beetle)) |

### cases:member("\[\]", \[\[never striped(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?H24\], \[\[never striped(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?H24 |
| --- |
| never striped(beetle) |

### cases:member(\[?I24\], \[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?J24\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?K24\], \[\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?L24\], \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No answers.

### cases:member(\[?M24\], \[\[green(beetle), blue(beetle)\]\])

No answers.

### cases:step(cases:unit(never striped(beetle)), \[\[never striped(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:branch(\[\[never striped(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never striped(beetle), striped(beetle), none)

No.

### cases:assume(\[\[never striped(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never striped(beetle), striped(beetle), ?N24)

| ?N24 |
| --- |
| \[\[green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:assume(\[\[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never striped(beetle), striped(beetle), ?O24)

| ?O24 |
| --- |
| \[\[green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never striped(beetle), \[green(beetle), striped(beetle)\])

No.

### cases:without(\[green(beetle), striped(beetle)\], striped(beetle), ?P24)

| ?P24 |
| --- |
| \[green(beetle)\] |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never striped(beetle), striped(beetle), ?Q24)

| ?Q24 |
| --- |
| \[\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never striped(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

Yes.

### cases:member(never striped(beetle), \[never blue(beetle), never striped(beetle)\])

Yes.

### cases:assume(\[\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never striped(beetle), striped(beetle), ?R24)

| ?R24 |
| --- |
| \[\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never striped(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

No.

### cases:member(never striped(beetle), \[never inspect(beetle)\])

No.

### cases:without(\[accounted\_for(beetle), never inspect(beetle)\], striped(beetle), ?S24)

| ?S24 |
| --- |
| \[accounted\_for(beetle), never inspect(beetle)\] |

### cases:without(\[never inspect(beetle)\], striped(beetle), ?T24)

| ?T24 |
| --- |
| \[never inspect(beetle)\] |

### cases:assume(\[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], never striped(beetle), striped(beetle), ?U24)

| ?U24 |
| --- |
| \[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:member(never striped(beetle), \[accounted\_for(beetle), never green(beetle)\])

No.

### cases:member(never striped(beetle), \[never green(beetle)\])

No.

### cases:without(\[accounted\_for(beetle), never green(beetle)\], striped(beetle), ?V24)

| ?V24 |
| --- |
| \[accounted\_for(beetle), never green(beetle)\] |

### cases:without(\[never green(beetle)\], striped(beetle), ?W24)

| ?W24 |
| --- |
| \[never green(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], never striped(beetle), striped(beetle), ?X24)

| ?X24 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:member(never striped(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never striped(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], striped(beetle), ?Y24)

| ?Y24 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], striped(beetle), ?Z24)

| ?Z24 |
| --- |
| \[blue(beetle)\] |

### cases:solve(\[\[green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?A25)

| ?A25 |
| --- |
| cases:open(\[green(beetle), accounted\_for(beetle)\]) |

### cases:next(\[\[green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?B25)

| ?B25 |
| --- |
| cases:unit(green(beetle)) |
| cases:split(green(beetle)) |

### cases:member("\[\]", \[\[green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

No.

### cases:member(\[?C25\], \[\[green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

| ?C25 |
| --- |
| green(beetle) |

### cases:step(cases:unit(green(beetle)), \[\[green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?D25)

| ?D25 |
| --- |
| cases:open(\[green(beetle), accounted\_for(beetle)\]) |

### cases:branch(\[\[green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], green(beetle), never green(beetle), ?E25)

| ?E25 |
| --- |
| cases:open(\[green(beetle), accounted\_for(beetle)\]) |

### cases:assume(\[\[green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], green(beetle), never green(beetle), ?F25)

| ?F25 |
| --- |
| \[\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle)\]\] |

### cases:assume(\[\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], green(beetle), never green(beetle), ?G25)

| ?G25 |
| --- |
| \[\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle)\]\] |

### cases:member(green(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

No.

### cases:member(green(beetle), \[never inspect(beetle)\])

No.

### cases:without(\[accounted\_for(beetle), never inspect(beetle)\], never green(beetle), ?H25)

| ?H25 |
| --- |
| \[accounted\_for(beetle), never inspect(beetle)\] |

### cases:without(\[never inspect(beetle)\], never green(beetle), ?I25)

| ?I25 |
| --- |
| \[never inspect(beetle)\] |

### cases:assume(\[\[accounted\_for(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], green(beetle), never green(beetle), ?J25)

| ?J25 |
| --- |
| \[\[accounted\_for(beetle)\]\] |

### cases:assume(\[\[green(beetle), blue(beetle)\]\], green(beetle), never green(beetle), ?K25)

| ?K25 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[green(beetle), blue(beetle)\])

Yes.

### cases:member(green(beetle), \[blue(beetle)\])

No.

### cases:solve(\[\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle)\]\], ?L25)

| ?L25 |
| --- |
| cases:open(\[accounted\_for(beetle)\]) |

### cases:next(\[\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle)\]\], ?M25)

| ?M25 |
| --- |
| cases:unit(accounted\_for(beetle)) |
| cases:split(accounted\_for(beetle)) |

### cases:member("\[\]", \[\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle)\]\])

No.

### cases:member(\[?N25\], \[\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle)\]\])

| ?N25 |
| --- |
| accounted\_for(beetle) |

### cases:step(cases:unit(accounted\_for(beetle)), \[\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle)\]\], ?O25)

| ?O25 |
| --- |
| cases:open(\[accounted\_for(beetle)\]) |

### cases:branch(\[\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle)\]\], accounted\_for(beetle), never accounted\_for(beetle), ?P25)

| ?P25 |
| --- |
| cases:open(\[accounted\_for(beetle)\]) |

### cases:assume(\[\[accounted\_for(beetle), never inspect(beetle)\], \[accounted\_for(beetle)\]\], accounted\_for(beetle), never accounted\_for(beetle), ?Q25)

| ?Q25 |
| --- |
| "\[\]" |

### cases:member(accounted\_for(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

Yes.

### cases:member(accounted\_for(beetle), \[never inspect(beetle)\])

No.
