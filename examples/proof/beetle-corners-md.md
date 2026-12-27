# Proof in Logic Markdown

## Answers

### certain inspect(?car)

| car |
| --- |
| beetle |

### certain new(?car)

| car |
| --- |
| beetle |

### certain never old(?car)

| car |
| --- |
| beetle |

### open paint\_test(?car)

| car | open case |
| --- | --- |
| beetle | glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle) |

## Steps

### question 1(beetle)

Clause 12, line 70:

| ?car |
| --- |
| beetle |

- certain inspect(beetle)

### certain inspect(beetle)

Clause 86:

| `A` | `Cs` |
| --- | --- |
| inspect(beetle) | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- cases:possible(inspect(beetle))
- cases:connected(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

### cases:possible(inspect(beetle))

Clause 28, line 42:

| ?car |
| --- |
| beetle |

- cases:possible(paint\_test(beetle))

### cases:possible(paint\_test(beetle))

Clause 26, line 32:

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

### cases:connected(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 74:

| `A` | `Cs` |
| --- | --- |
| inspect(beetle) | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- cases:reach(\[inspect(beetle)\], "\[\]", \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[inspect(beetle)\], "\[\]", \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| inspect(beetle) | "\[\]" | "\[\]" | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | ?A | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\] | \[inspect(beetle), paint\_test(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- not cases:member(inspect(beetle), "\[\]")
- `findall_sorted(A, struct('cases:clause', struct('$md:inspect', 'beetle'), A), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]])`
- cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], "\[\]", "\[\]", \[inspect(beetle), paint\_test(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[inspect(beetle), paint\_test(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[inspect(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[inspect(beetle), paint\_test(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[inspect(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 76:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| inspect(beetle) | \[paint\_test(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[inspect(beetle)\] | \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- cases:member(inspect(beetle), \[inspect(beetle)\])
- cases:reach(\[paint\_test(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[inspect(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[paint\_test(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[inspect(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| paint\_test(beetle) | \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[inspect(beetle)\] | \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | ?B | \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | \[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- not cases:member(paint\_test(beetle), \[inspect(beetle)\])
- `findall_sorted(B, struct('cases:clause', struct('$md:paint_test', 'beetle'), B), [[struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[paint\_test(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[paint\_test(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 76:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| paint\_test(beetle) | \[green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[paint\_test(beetle), inspect(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- cases:member(paint\_test(beetle), \[paint\_test(beetle), inspect(beetle)\])
- cases:reach(\[green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[paint\_test(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[paint\_test(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[paint\_test(beetle), inspect(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | ?C | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] |

- not cases:member(green(beetle), \[paint\_test(beetle), inspect(beetle)\])
- `findall_sorted(C, struct('cases:clause', struct('$md:green', 'beetle'), C), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[paint\_test(beetle), inspect(beetle)\], \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), paint\_test(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), paint\_test(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

Clause 76:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| green(beetle) | \[blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[green(beetle), paint\_test(beetle), inspect(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] |

- cases:member(green(beetle), \[green(beetle), paint\_test(beetle), inspect(beetle)\])
- cases:reach(\[blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), paint\_test(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), paint\_test(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[green(beetle), paint\_test(beetle), inspect(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] | ?D | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\] | \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] |

- not cases:member(blue(beetle), \[green(beetle), paint\_test(beetle), inspect(beetle)\])
- `findall_sorted(D, struct('cases:clause', struct('$md:blue', 'beetle'), D), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[green(beetle), paint\_test(beetle), inspect(beetle)\], \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], \[\[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| matte(beetle) | \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] | ?E | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | \[matte(beetle), glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | "\[\]" |

- not cases:member(matte(beetle), \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])
- `findall_sorted(E, struct('cases:clause', struct('$md:matte', 'beetle'), E), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle), glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], "\[\]")
- cases:reach(\[matte(beetle), glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], "\[\]")

### cases:reach(\[matte(beetle), glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], "\[\]")

Clause 76:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| matte(beetle) | \[glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\] | "\[\]" |

- cases:member(matte(beetle), \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])
- cases:reach(\[glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], "\[\]")

### cases:reach(\[glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], "\[\]")

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| glossy(beetle) | \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\] | "\[\]" | ?F | \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\] | \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | "\[\]" |

- not cases:member(glossy(beetle), \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])
- `findall_sorted(F, struct('cases:clause', struct('$md:glossy', 'beetle'), F), [[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))]])`
- cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], "\[\]", "\[\]")
- cases:reach(\[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], "\[\]")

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

### cases:possible(old(beetle))

Clause 11, line 64:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(new(beetle))

Clause 11, line 64:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(rusty(beetle))

Clause 31, line 60:

| ?car |
| --- |
| beetle |

- cases:possible(old(beetle))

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

### cases:clause(old(beetle), \[old(beetle), new(beetle)\])

Clause 11, line 64:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(new(beetle), \[old(beetle), new(beetle)\])

Clause 11, line 64:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

Clause 26, line 32:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(green(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

Clause 26, line 32:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(matte(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

Clause 26, line 32:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(paint\_test(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

Clause 27, line 37:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(glossy(beetle))

### cases:clause(blue(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

Clause 27, line 37:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(glossy(beetle))

### cases:clause(glossy(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

Clause 27, line 37:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(glossy(beetle))

### cases:clause(inspect(beetle), \[inspect(beetle), never paint\_test(beetle)\])

Clause 28, line 42:

| ?car |
| --- |
| beetle |

- cases:possible(paint\_test(beetle))

### cases:clause(paint\_test(beetle), \[inspect(beetle), never paint\_test(beetle)\])

Clause 28, line 42:

| ?car |
| --- |
| beetle |

- cases:possible(paint\_test(beetle))

### cases:clause(inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 29, line 46:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 29, line 46:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 29, line 46:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 30, line 51:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 30, line 51:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 30, line 51:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(rusty(beetle), \[rusty(beetle), never old(beetle)\])

Clause 31, line 60:

| ?car |
| --- |
| beetle |

- cases:possible(old(beetle))

### cases:clause(old(beetle), \[rusty(beetle), never old(beetle)\])

Clause 31, line 60:

| ?car |
| --- |
| beetle |

- cases:possible(old(beetle))

### never rusty(beetle)

Clause 49:

| `A1` |
| --- |
| beetle |

- never rusty(beetle)

### question 2(beetle)

Clause 14, line 71:

| ?car |
| --- |
| beetle |

- certain new(beetle)

### certain new(beetle)

Clause 86:

| `A` | `Cs` |
| --- | --- |
| new(beetle) | \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

- cases:possible(new(beetle))
- cases:connected(new(beetle), \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])
- cases:solve(\[\[never new(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], none)

### cases:connected(new(beetle), \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 74:

| `A` | `Cs` |
| --- | --- |
| new(beetle) | \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

- cases:reach(\[new(beetle)\], "\[\]", \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:reach(\[new(beetle)\], "\[\]", \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| new(beetle) | "\[\]" | "\[\]" | \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] | ?G | \[\[old(beetle), new(beetle)\]\] | \[old(beetle), new(beetle)\] | \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

- not cases:member(new(beetle), "\[\]")
- `findall_sorted(G, struct('cases:clause', struct('$md:new', 'beetle'), G), [[struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]])`
- cases:collect(\[\[old(beetle), new(beetle)\]\], "\[\]", "\[\]", \[old(beetle), new(beetle)\], \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])
- cases:reach(\[old(beetle), new(beetle)\], \[new(beetle)\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:reach(\[old(beetle), new(beetle)\], \[new(beetle)\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| old(beetle) | \[new(beetle)\] | \[new(beetle)\] | \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] | ?H | \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\]\] | \[rusty(beetle), old(beetle), new(beetle)\] | \[\[never rusty(beetle)\]\] |

- not cases:member(old(beetle), \[new(beetle)\])
- `findall_sorted(H, struct('cases:clause', struct('$md:old', 'beetle'), H), [[struct('$md:old', 'beetle'), struct('$md:new', 'beetle')], [struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]])`
- cases:collect(\[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\]\], \[new(beetle)\], \[new(beetle)\], \[rusty(beetle), old(beetle), new(beetle)\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], \[\[never rusty(beetle)\]\])
- cases:reach(\[rusty(beetle), old(beetle), new(beetle)\], \[old(beetle), new(beetle)\], \[\[never rusty(beetle)\]\])

### cases:reach(\[rusty(beetle), old(beetle), new(beetle)\], \[old(beetle), new(beetle)\], \[\[never rusty(beetle)\]\])

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| rusty(beetle) | \[old(beetle), new(beetle)\] | \[old(beetle), new(beetle)\] | \[\[never rusty(beetle)\]\] | ?I | \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] | \[rusty(beetle), old(beetle), new(beetle)\] | "\[\]" |

- not cases:member(rusty(beetle), \[old(beetle), new(beetle)\])
- `findall_sorted(I, struct('cases:clause', struct('$md:rusty', 'beetle'), I), [[struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))]])`
- cases:collect(\[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], \[old(beetle), new(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), old(beetle), new(beetle)\], \[\[never rusty(beetle)\]\], "\[\]")
- cases:reach(\[rusty(beetle), old(beetle), new(beetle)\], \[rusty(beetle), old(beetle), new(beetle)\], "\[\]")

### question 3(beetle)

Clause 16, line 72:

| ?car |
| --- |
| beetle |

- certain never old(beetle)

### certain never old(beetle)

Clause 87:

| `A` | `Cs` |
| --- | --- |
| old(beetle) | \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

- cases:possible(old(beetle))
- cases:connected(old(beetle), \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])
- cases:solve(\[\[old(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], none)

### cases:connected(old(beetle), \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 74:

| `A` | `Cs` |
| --- | --- |
| old(beetle) | \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

- cases:reach(\[old(beetle)\], "\[\]", \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:reach(\[old(beetle)\], "\[\]", \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| old(beetle) | "\[\]" | "\[\]" | \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] | ?J | \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\]\] | \[rusty(beetle), old(beetle), old(beetle), new(beetle)\] | \[\[never rusty(beetle)\]\] |

- not cases:member(old(beetle), "\[\]")
- `findall_sorted(J, struct('cases:clause', struct('$md:old', 'beetle'), J), [[struct('$md:old', 'beetle'), struct('$md:new', 'beetle')], [struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]])`
- cases:collect(\[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\]\], "\[\]", "\[\]", \[rusty(beetle), old(beetle), old(beetle), new(beetle)\], \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], \[\[never rusty(beetle)\]\])
- cases:reach(\[rusty(beetle), old(beetle), old(beetle), new(beetle)\], \[old(beetle)\], \[\[never rusty(beetle)\]\])

### cases:reach(\[rusty(beetle), old(beetle), old(beetle), new(beetle)\], \[old(beetle)\], \[\[never rusty(beetle)\]\])

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| rusty(beetle) | \[old(beetle), old(beetle), new(beetle)\] | \[old(beetle)\] | \[\[never rusty(beetle)\]\] | ?K | \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] | \[rusty(beetle), old(beetle), old(beetle), new(beetle)\] | "\[\]" |

- not cases:member(rusty(beetle), \[old(beetle)\])
- `findall_sorted(K, struct('cases:clause', struct('$md:rusty', 'beetle'), K), [[struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))]])`
- cases:collect(\[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], \[old(beetle)\], \[old(beetle), old(beetle), new(beetle)\], \[rusty(beetle), old(beetle), old(beetle), new(beetle)\], \[\[never rusty(beetle)\]\], "\[\]")
- cases:reach(\[rusty(beetle), old(beetle), old(beetle), new(beetle)\], \[rusty(beetle), old(beetle)\], "\[\]")

### cases:reach(\[rusty(beetle), old(beetle), old(beetle), new(beetle)\], \[rusty(beetle), old(beetle)\], "\[\]")

Clause 76:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| rusty(beetle) | \[old(beetle), old(beetle), new(beetle)\] | \[rusty(beetle), old(beetle)\] | "\[\]" |

- cases:member(rusty(beetle), \[rusty(beetle), old(beetle)\])
- cases:reach(\[old(beetle), old(beetle), new(beetle)\], \[rusty(beetle), old(beetle)\], "\[\]")

### cases:reach(\[old(beetle), old(beetle), new(beetle)\], \[rusty(beetle), old(beetle)\], "\[\]")

Clause 76:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| old(beetle) | \[old(beetle), new(beetle)\] | \[rusty(beetle), old(beetle)\] | "\[\]" |

- cases:member(old(beetle), \[rusty(beetle), old(beetle)\])
- cases:reach(\[old(beetle), new(beetle)\], \[rusty(beetle), old(beetle)\], "\[\]")

### cases:reach(\[old(beetle), new(beetle)\], \[rusty(beetle), old(beetle)\], "\[\]")

Clause 76:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| old(beetle) | \[new(beetle)\] | \[rusty(beetle), old(beetle)\] | "\[\]" |

- cases:member(old(beetle), \[rusty(beetle), old(beetle)\])
- cases:reach(\[new(beetle)\], \[rusty(beetle), old(beetle)\], "\[\]")

### cases:reach(\[new(beetle)\], \[rusty(beetle), old(beetle)\], "\[\]")

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| new(beetle) | "\[\]" | \[rusty(beetle), old(beetle)\] | "\[\]" | ?L | \[\[old(beetle), new(beetle)\]\] | "\[\]" | "\[\]" |

- not cases:member(new(beetle), \[rusty(beetle), old(beetle)\])
- `findall_sorted(L, struct('cases:clause', struct('$md:new', 'beetle'), L), [[struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]])`
- cases:collect(\[\[old(beetle), new(beetle)\]\], \[rusty(beetle), old(beetle)\], "\[\]", "\[\]", "\[\]", "\[\]")
- cases:reach("\[\]", \[new(beetle), rusty(beetle), old(beetle)\], "\[\]")

### question 4(beetle, \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

Clause 18, line 73:

| ?car | `V1` |
| --- | --- |
| beetle | \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] |

- open paint\_test(beetle)

### open paint\_test(beetle)

Clause 88:

| `A` | `Case` | `Cs` | `Ls` | `L` |
| --- | --- | --- | --- | --- |
| paint\_test(beetle) | \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] | \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] | \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle), inspect(beetle)\] | ?M |

- cases:possible(paint\_test(beetle))
- cases:connected(paint\_test(beetle), \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:solve(\[\[never paint\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(\[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle), inspect(beetle)\]))
- `findall_sorted(M, struct('cases:member', M, [never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:inspect', 'beetle')]), [struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`

### cases:connected(paint\_test(beetle), \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 74:

| `A` | `Cs` |
| --- | --- |
| paint\_test(beetle) | \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- cases:reach(\[paint\_test(beetle)\], "\[\]", \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[paint\_test(beetle)\], "\[\]", \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| paint\_test(beetle) | "\[\]" | "\[\]" | \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] | ?N | \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | \[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- not cases:member(paint\_test(beetle), "\[\]")
- `findall_sorted(N, struct('cases:clause', struct('$md:paint_test', 'beetle'), N), [[struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", "\[\]", \[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 76:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| paint\_test(beetle) | \[green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | \[paint\_test(beetle)\] | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- cases:member(paint\_test(beetle), \[paint\_test(beetle)\])
- cases:reach(\[green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | \[paint\_test(beetle)\] | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] | ?O | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

- not cases:member(green(beetle), \[paint\_test(beetle)\])
- `findall_sorted(O, struct('cases:clause', struct('$md:green', 'beetle'), O), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[paint\_test(beetle)\], \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[green(beetle), paint\_test(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[green(beetle), paint\_test(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| inspect(beetle) | \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | \[green(beetle), paint\_test(beetle)\] | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] | ?P | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\] | \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] |

- not cases:member(inspect(beetle), \[green(beetle), paint\_test(beetle)\])
- `findall_sorted(P, struct('cases:clause', struct('$md:inspect', 'beetle'), P), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]])`
- cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], \[green(beetle), paint\_test(beetle)\], \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[inspect(beetle), blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[inspect(beetle), green(beetle), paint\_test(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[inspect(beetle), blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[inspect(beetle), green(beetle), paint\_test(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

Clause 76:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| inspect(beetle) | \[blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | \[inspect(beetle), green(beetle), paint\_test(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] |

- cases:member(inspect(beetle), \[inspect(beetle), green(beetle), paint\_test(beetle)\])
- cases:reach(\[blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[inspect(beetle), green(beetle), paint\_test(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[inspect(beetle), green(beetle), paint\_test(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | \[inspect(beetle), green(beetle), paint\_test(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] | ?Q | \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\] | \[matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] |

- not cases:member(blue(beetle), \[inspect(beetle), green(beetle), paint\_test(beetle)\])
- `findall_sorted(Q, struct('cases:clause', struct('$md:blue', 'beetle'), Q), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))]])`
- cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[inspect(beetle), green(beetle), paint\_test(beetle)\], \[matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], \[\[matte(beetle), glossy(beetle)\]\])
- cases:reach(\[matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:reach(\[matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| matte(beetle) | \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\] | \[\[matte(beetle), glossy(beetle)\]\] | ?R | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | \[matte(beetle), glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | "\[\]" |

- not cases:member(matte(beetle), \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])
- `findall_sorted(R, struct('cases:clause', struct('$md:matte', 'beetle'), R), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[matte(beetle), glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], "\[\]")
- cases:reach(\[matte(beetle), glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], "\[\]")

### cases:reach(\[matte(beetle), glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], "\[\]")

Clause 76:

| `A` | `As` | `Seen` | `Cs` |
| --- | --- | --- | --- |
| matte(beetle) | \[glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\] | "\[\]" |

- cases:member(matte(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])
- cases:reach(\[glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], "\[\]")

### cases:reach(\[glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], "\[\]")

Clause 77:

| `A` | `As` | `Seen` | `Cs` | `C` | `Found` | `Bs` | `Rest` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| glossy(beetle) | \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\] | "\[\]" | ?S | \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\] | \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | "\[\]" |

- not cases:member(glossy(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])
- `findall_sorted(S, struct('cases:clause', struct('$md:glossy', 'beetle'), S), [[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))]])`
- cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], "\[\]", "\[\]")
- cases:reach(\[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], "\[\]")

## Derived facts

### question 1(?T)

| ?T |
| --- |
| beetle |

### cases:possible(?T)

| ?T |
| --- |
| green(beetle) |
| blue(beetle) |
| matte(beetle) |
| glossy(beetle) |
| old(beetle) |
| new(beetle) |
| paint\_test(beetle) |
| inspect(beetle) |
| rusty(beetle) |

### cases:clause(?T, ?U)

| ?T | ?U |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| matte(beetle) | \[matte(beetle), glossy(beetle)\] |
| glossy(beetle) | \[matte(beetle), glossy(beetle)\] |
| old(beetle) | \[old(beetle), new(beetle)\] |
| new(beetle) | \[old(beetle), new(beetle)\] |
| paint\_test(beetle) | \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| green(beetle) | \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| matte(beetle) | \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| paint\_test(beetle) | \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |
| blue(beetle) | \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |
| glossy(beetle) | \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |
| inspect(beetle) | \[inspect(beetle), never paint\_test(beetle)\] |
| paint\_test(beetle) | \[inspect(beetle), never paint\_test(beetle)\] |
| inspect(beetle) | \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| green(beetle) | \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| glossy(beetle) | \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| inspect(beetle) | \[inspect(beetle), never blue(beetle), never matte(beetle)\] |
| blue(beetle) | \[inspect(beetle), never blue(beetle), never matte(beetle)\] |
| matte(beetle) | \[inspect(beetle), never blue(beetle), never matte(beetle)\] |
| rusty(beetle) | \[rusty(beetle), never old(beetle)\] |
| old(beetle) | \[rusty(beetle), never old(beetle)\] |
| rusty(beetle) | \[never rusty(beetle)\] |

### inspect(?T)

No answers.

### paint\_test(?T)

No answers.

### rusty(?T)

No answers.

### question 2(?T)

| ?T |
| --- |
| beetle |

### question 3(?T)

| ?T |
| --- |
| beetle |

### question 4(?T, ?U)

| ?T | ?U |
| --- | --- |
| beetle | \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] |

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
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:reach(\[inspect(beetle)\], "\[\]", ?E)

| ?E |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), "\[\]")

No.

### cases:clause(inspect(beetle), ?F)

| ?F |
| --- |
| \[inspect(beetle), never paint\_test(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], "\[\]", "\[\]", ?G, ?H, ?I)

| ?G | ?H | ?I |
| --- | --- | --- |
| \[inspect(beetle), paint\_test(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))], ...J]` | ?J |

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

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], "\[\]", \[inspect(beetle), blue(beetle), matte(beetle)\], ?T, ?U, ?V)

| ?T | ?U | ?V |
| --- | --- | --- |
| \[inspect(beetle), paint\_test(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))], ...W]` | ?W |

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

### cases:collect(\[\[inspect(beetle), never paint\_test(beetle)\]\], "\[\]", \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?F1, ?G1, ?H1)

| ?F1 | ?G1 | ?H1 |
| --- | --- | --- |
| \[inspect(beetle), paint\_test(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))], ...I1]` | ?I1 |

### cases:known(\[inspect(beetle), never paint\_test(beetle)\], "\[\]")

No.

### cases:member(?J1, \[inspect(beetle), never paint\_test(beetle)\])

| ?J1 |
| --- |
| inspect(beetle) |
| never paint\_test(beetle) |

### cases:member(?K1, \[never paint\_test(beetle)\])

| ?K1 |
| --- |
| never paint\_test(beetle) |

### cases:atom(never paint\_test(beetle), ?L1)

| ?L1 |
| --- |
| paint\_test(beetle) |

### cases:member(paint\_test(beetle), "\[\]")

No.

### cases:atoms(\[inspect(beetle), never paint\_test(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?M1)

| ?M1 |
| --- |
| \[inspect(beetle), paint\_test(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never paint\_test(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?N1)

| ?N1 |
| --- |
| \[paint\_test(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?O1)

| ?O1 |
| --- |
| \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect("\[\]", "\[\]", \[inspect(beetle), paint\_test(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?P1, ?Q1, ?R1)

| ?P1 | ?Q1 | ?R1 |
| --- | --- | --- |
| \[inspect(beetle), paint\_test(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?S1 | ?S1 |

### cases:reach(\[inspect(beetle), paint\_test(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[inspect(beetle)\], ?T1)

| ?T1 |
| --- |
| \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[inspect(beetle)\])

Yes.

### cases:reach(\[paint\_test(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[inspect(beetle)\], ?U1)

| ?U1 |
| --- |
| \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(paint\_test(beetle), \[inspect(beetle)\])

No.

### cases:clause(paint\_test(beetle), ?V1)

| ?V1 |
| --- |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |
| \[inspect(beetle), never paint\_test(beetle)\] |

### cases:collect(\[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?W1, ?X1, ?Y1)

| ?W1 | ?X1 | ?Y1 |
| --- | --- | --- |
| \[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...Z1]` | ?Z1 |

### cases:known(\[inspect(beetle), never paint\_test(beetle)\], \[inspect(beetle)\])

Yes.

### cases:collect(\[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?A2, ?B2, ?C2)

| ?A2 | ?B2 | ?C2 |
| --- | --- | --- |
| \[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...D2]` | ?D2 |

### cases:known(\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle)\])

No.

### cases:member(?E2, \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

| ?E2 |
| --- |
| paint\_test(beetle) |
| never blue(beetle) |
| never glossy(beetle) |

### cases:member(?F2, \[never blue(beetle), never glossy(beetle)\])

| ?F2 |
| --- |
| never blue(beetle) |
| never glossy(beetle) |

### cases:atom(paint\_test(beetle), ?G2)

| ?G2 |
| --- |
| paint\_test(beetle) |

### cases:member(blue(beetle), \[inspect(beetle)\])

No.

### cases:member(glossy(beetle), \[inspect(beetle)\])

No.

### cases:atoms(\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?H2)

| ?H2 |
| --- |
| \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never blue(beetle), never glossy(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?I2)

| ?I2 |
| --- |
| \[blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?J2)

| ?J2 |
| --- |
| \[glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect(\[\[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?K2, ?L2, ?M2)

| ?K2 | ?L2 | ?M2 |
| --- | --- | --- |
| \[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...N2]` | ?N2 |

### cases:known(\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle)\])

No.

### cases:member(?O2, \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

| ?O2 |
| --- |
| paint\_test(beetle) |
| never green(beetle) |
| never matte(beetle) |

### cases:member(?P2, \[never green(beetle), never matte(beetle)\])

| ?P2 |
| --- |
| never green(beetle) |
| never matte(beetle) |

### cases:member(green(beetle), \[inspect(beetle)\])

No.

### cases:member(matte(beetle), \[inspect(beetle)\])

No.

### cases:atoms(\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?Q2)

| ?Q2 |
| --- |
| \[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never green(beetle), never matte(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?R2)

| ?R2 |
| --- |
| \[green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?S2)

| ?S2 |
| --- |
| \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms("\[\]", \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?T2)

| ?T2 |
| --- |
| \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect("\[\]", \[inspect(beetle)\], \[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?U2, ?V2, ?W2)

| ?U2 | ?V2 | ?W2 |
| --- | --- | --- |
| \[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?X2 | ?X2 |

### cases:reach(\[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[paint\_test(beetle), inspect(beetle)\], ?Y2)

| ?Y2 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(paint\_test(beetle), \[paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[paint\_test(beetle), inspect(beetle)\], ?Z2)

| ?Z2 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[paint\_test(beetle), inspect(beetle)\])

No.

### cases:clause(green(beetle), ?A3)

| ?A3 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[paint\_test(beetle), inspect(beetle)\], \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?B3, ?C3, ?D3)

| ?B3 | ?C3 | ?D3 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], ...E3]` | ?E3 |

### cases:known(\[green(beetle), blue(beetle)\], \[paint\_test(beetle), inspect(beetle)\])

No.

### cases:member(?F3, \[green(beetle), blue(beetle)\])

| ?F3 |
| --- |
| green(beetle) |
| blue(beetle) |

### cases:member(?G3, \[blue(beetle)\])

| ?G3 |
| --- |
| blue(beetle) |

### cases:atom(green(beetle), ?H3)

| ?H3 |
| --- |
| green(beetle) |

### cases:atom(blue(beetle), ?H3)

| ?H3 |
| --- |
| blue(beetle) |

### cases:member(blue(beetle), \[paint\_test(beetle), inspect(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?I3)

| ?I3 |
| --- |
| \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?J3)

| ?J3 |
| --- |
| \[blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms("\[\]", \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?K3)

| ?K3 |
| --- |
| \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[paint\_test(beetle), inspect(beetle)\], \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?L3, ?M3, ?N3)

| ?L3 | ?M3 | ?N3 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?O3 | ?O3 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:member(inspect(beetle), \[paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:member(glossy(beetle), \[paint\_test(beetle), inspect(beetle)\])

No.

### cases:collect(\[\[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[paint\_test(beetle), inspect(beetle)\], \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?P3, ?Q3, ?R3)

| ?P3 | ?Q3 | ?R3 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?S3 | ?S3 |

### cases:known(\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:member(matte(beetle), \[paint\_test(beetle), inspect(beetle)\])

No.

### cases:collect("\[\]", \[paint\_test(beetle), inspect(beetle)\], \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?T3, ?U3, ?V3)

| ?T3 | ?U3 | ?V3 |
| --- | --- | --- |
| \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?W3 | ?W3 |

### cases:reach(\[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), paint\_test(beetle), inspect(beetle)\], ?X3)

| ?X3 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[green(beetle), paint\_test(beetle), inspect(beetle)\], ?Y3)

| ?Y3 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[green(beetle), paint\_test(beetle), inspect(beetle)\])

No.

### cases:clause(blue(beetle), ?Z3)

| ?Z3 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[green(beetle), paint\_test(beetle), inspect(beetle)\], \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?A4, ?B4, ?C4)

| ?A4 | ?B4 | ?C4 |
| --- | --- | --- |
| \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?D4 | ?D4 |

### cases:known(\[green(beetle), blue(beetle)\], \[green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[green(beetle), paint\_test(beetle), inspect(beetle)\], \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?E4, ?F4, ?G4)

| ?E4 | ?F4 | ?G4 |
| --- | --- | --- |
| \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?H4 | ?H4 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:member(inspect(beetle), \[green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:member(matte(beetle), \[green(beetle), paint\_test(beetle), inspect(beetle)\])

No.

### cases:collect(\[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[green(beetle), paint\_test(beetle), inspect(beetle)\], \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?I4, ?J4, ?K4)

| ?I4 | ?J4 | ?K4 |
| --- | --- | --- |
| \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?L4 | ?L4 |

### cases:known(\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:member(paint\_test(beetle), \[green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:member(glossy(beetle), \[green(beetle), paint\_test(beetle), inspect(beetle)\])

No.

### cases:collect("\[\]", \[green(beetle), paint\_test(beetle), inspect(beetle)\], \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?M4, ?N4, ?O4)

| ?M4 | ?N4 | ?O4 |
| --- | --- | --- |
| \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?P4 | ?P4 |

### cases:reach(\[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], ?Q4)

| ?Q4 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(matte(beetle), \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

No.

### cases:clause(matte(beetle), ?R4)

| ?R4 |
| --- |
| \[matte(beetle), glossy(beetle)\] |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?S4, ?T4, ?U4)

| ?S4 | ?T4 | ?U4 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...V4]` | ?V4 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:collect(\[\[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?W4, ?X4, ?Y4)

| ?W4 | ?X4 | ?Y4 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...Z4]` | ?Z4 |

### cases:known(\[matte(beetle), glossy(beetle)\], \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

No.

### cases:member(?A5, \[matte(beetle), glossy(beetle)\])

| ?A5 |
| --- |
| matte(beetle) |
| glossy(beetle) |

### cases:member(?B5, \[glossy(beetle)\])

| ?B5 |
| --- |
| glossy(beetle) |

### cases:atom(matte(beetle), ?C5)

| ?C5 |
| --- |
| matte(beetle) |

### cases:atom(glossy(beetle), ?C5)

| ?C5 |
| --- |
| glossy(beetle) |

### cases:member(glossy(beetle), \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

No.

### cases:atoms(\[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?D5)

| ?D5 |
| --- |
| \[matte(beetle), glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:atoms(\[glossy(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?E5)

| ?E5 |
| --- |
| \[glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] |

### cases:collect(\[\[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], \[matte(beetle), glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?F5, ?G5, ?H5)

| ?F5 | ?G5 | ?H5 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?I5 | ?I5 |

### cases:known(\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.
Yes.

### cases:member(paint\_test(beetle), \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:member(green(beetle), \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:collect("\[\]", \[blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], \[matte(beetle), glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?J5, ?K5, ?L5)

| ?J5 | ?K5 | ?L5 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?M5 | ?M5 |

### cases:reach(\[matte(beetle), glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], ?N5)

| ?N5 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], ?O5)

| ?O5 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

No.

### cases:clause(glossy(beetle), ?P5)

| ?P5 |
| --- |
| \[matte(beetle), glossy(beetle)\] |
| \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?Q5, ?R5, ?S5)

| ?Q5 | ?R5 | ?S5 |
| --- | --- | --- |
| \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?T5 | ?T5 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:member(green(beetle), \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:collect(\[\[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?U5, ?V5, ?W5)

| ?U5 | ?V5 | ?W5 |
| --- | --- | --- |
| \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?X5 | ?X5 |

### cases:known(\[matte(beetle), glossy(beetle)\], \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:collect(\[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?Y5, ?Z5, ?A6)

| ?Y5 | ?Z5 | ?A6 |
| --- | --- | --- |
| \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?B6 | ?B6 |

### cases:known(\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.
Yes.

### cases:member(paint\_test(beetle), \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:member(blue(beetle), \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:collect("\[\]", \[matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], ?C6, ?D6, ?E6)

| ?C6 | ?D6 | ?E6 |
| --- | --- | --- |
| \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\] | ?F6 | ?F6 |

### cases:reach(\[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], ?G6)

| ?G6 |
| --- |
| "\[\]" |

### cases:member(paint\_test(beetle), \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[blue(beetle), glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], ?H6)

| ?H6 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], ?I6)

| ?I6 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[inspect(beetle), green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], ?J6)

| ?J6 |
| --- |
| "\[\]" |

### cases:member(inspect(beetle), \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[green(beetle), glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], ?K6)

| ?K6 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), inspect(beetle), blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], ?L6)

| ?L6 |
| --- |
| "\[\]" |

### cases:reach(\[inspect(beetle), blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], ?M6)

| ?M6 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle), matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], ?N6)

| ?N6 |
| --- |
| "\[\]" |

### cases:reach(\[matte(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], ?O6)

| ?O6 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\])

Yes.

### cases:reach("\[\]", \[glossy(beetle), matte(beetle), blue(beetle), green(beetle), paint\_test(beetle), inspect(beetle)\], ?P6)

| ?P6 |
| --- |
| "\[\]" |

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

Yes.

### cases:next(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?Q6)

| ?Q6 |
| --- |
| cases:unit(never inspect(beetle)) |
| cases:split(never inspect(beetle)) |

### cases:member("\[\]", \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", "\[\]")

No.

### cases:member(\[?R6\], \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?R6 |
| --- |
| never inspect(beetle) |

### cases:member(\[?S6\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?T6\], \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?U6\], \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?V6\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?W6\], \[\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?X6\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?Y6\], \[\[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?Z6\], "\[\]")

No answers.

### cases:step(cases:unit(never inspect(beetle)), \[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

Yes.

### cases:opposite(never inspect(beetle), ?A7)

| ?A7 |
| --- |
| inspect(beetle) |

### cases:branch(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), none)

Yes.

### cases:assume(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?B7)

| ?B7 |
| --- |
| \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[never inspect(beetle)\])

Yes.

### cases:member(never inspect(beetle), "\[\]")

No.

### cases:assume(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?C7)

| ?C7 |
| --- |
| \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

No.

### cases:member(never inspect(beetle), \[never blue(beetle), never matte(beetle)\])

No.

### cases:member(never inspect(beetle), \[never matte(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never matte(beetle)\], inspect(beetle), ?D7)

| ?D7 |
| --- |
| \[never blue(beetle), never matte(beetle)\] |

### cases:without(\[never blue(beetle), never matte(beetle)\], inspect(beetle), ?E7)

| ?E7 |
| --- |
| \[never blue(beetle), never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], inspect(beetle), ?F7)

| ?F7 |
| --- |
| \[never matte(beetle)\] |

### cases:without("\[\]", inspect(beetle), ?G7)

| ?G7 |
| --- |
| "\[\]" |

### cases:assume(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?H7)

| ?H7 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

No.

### cases:member(never inspect(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:member(never inspect(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never green(beetle), never glossy(beetle)\], inspect(beetle), ?I7)

| ?I7 |
| --- |
| \[never green(beetle), never glossy(beetle)\] |

### cases:without(\[never green(beetle), never glossy(beetle)\], inspect(beetle), ?J7)

| ?J7 |
| --- |
| \[never green(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], inspect(beetle), ?K7)

| ?K7 |
| --- |
| \[never glossy(beetle)\] |

### cases:assume(\[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?L7)

| ?L7 |
| --- |
| \[\[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[inspect(beetle), never paint\_test(beetle)\])

No.

### cases:member(never inspect(beetle), \[never paint\_test(beetle)\])

No.

### cases:without(\[inspect(beetle), never paint\_test(beetle)\], inspect(beetle), ?M7)

| ?M7 |
| --- |
| \[never paint\_test(beetle)\] |

### cases:without(\[never paint\_test(beetle)\], inspect(beetle), ?N7)

| ?N7 |
| --- |
| \[never paint\_test(beetle)\] |

### cases:assume(\[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?O7)

| ?O7 |
| --- |
| \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

No.

### cases:member(never inspect(beetle), \[never blue(beetle), never glossy(beetle)\])

No.

### cases:without(\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], inspect(beetle), ?P7)

| ?P7 |
| --- |
| \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |

### cases:without(\[never blue(beetle), never glossy(beetle)\], inspect(beetle), ?Q7)

| ?Q7 |
| --- |
| \[never blue(beetle), never glossy(beetle)\] |

### cases:assume(\[\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?R7)

| ?R7 |
| --- |
| \[\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

No.

### cases:member(never inspect(beetle), \[never green(beetle), never matte(beetle)\])

No.

### cases:without(\[paint\_test(beetle), never green(beetle), never matte(beetle)\], inspect(beetle), ?S7)

| ?S7 |
| --- |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |

### cases:without(\[never green(beetle), never matte(beetle)\], inspect(beetle), ?T7)

| ?T7 |
| --- |
| \[never green(beetle), never matte(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?U7)

| ?U7 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never inspect(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], inspect(beetle), ?V7)

| ?V7 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], inspect(beetle), ?W7)

| ?W7 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], never inspect(beetle), inspect(beetle), ?X7)

| ?X7 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(never inspect(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(never inspect(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], inspect(beetle), ?Y7)

| ?Y7 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], inspect(beetle), ?Z7)

| ?Z7 |
| --- |
| \[glossy(beetle)\] |

### cases:assume("\[\]", never inspect(beetle), inspect(beetle), ?A8)

| ?A8 |
| --- |
| "\[\]" |

### cases:solve(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?B8)

| ?B8 |
| --- |
| none |

### cases:next(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?C8)

| ?C8 |
| --- |
| cases:unit(never paint\_test(beetle)) |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never glossy(beetle)\], \[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?D8\], \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?D8 |
| --- |
| never paint\_test(beetle) |

### cases:member(\[?E8\], \[\[never green(beetle), never glossy(beetle)\], \[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?E8 |
| --- |
| never paint\_test(beetle) |

### cases:member(\[?F8\], \[\[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?F8 |
| --- |
| never paint\_test(beetle) |

### cases:step(cases:unit(never paint\_test(beetle)), \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?G8)

| ?G8 |
| --- |
| none |

### cases:opposite(never paint\_test(beetle), ?H8)

| ?H8 |
| --- |
| paint\_test(beetle) |

### cases:branch(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), ?I8)

| ?I8 |
| --- |
| none |

### cases:assume(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), ?J8)

| ?J8 |
| --- |
| \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never paint\_test(beetle), \[never blue(beetle), never matte(beetle)\])

No.

### cases:member(never paint\_test(beetle), \[never matte(beetle)\])

No.

### cases:member(never paint\_test(beetle), "\[\]")

No.

### cases:without(\[never blue(beetle), never matte(beetle)\], paint\_test(beetle), ?K8)

| ?K8 |
| --- |
| \[never blue(beetle), never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], paint\_test(beetle), ?L8)

| ?L8 |
| --- |
| \[never matte(beetle)\] |

### cases:without("\[\]", paint\_test(beetle), ?M8)

| ?M8 |
| --- |
| "\[\]" |

### cases:assume(\[\[never green(beetle), never glossy(beetle)\], \[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), ?N8)

| ?N8 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never paint\_test(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:member(never paint\_test(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[never green(beetle), never glossy(beetle)\], paint\_test(beetle), ?O8)

| ?O8 |
| --- |
| \[never green(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], paint\_test(beetle), ?P8)

| ?P8 |
| --- |
| \[never glossy(beetle)\] |

### cases:assume(\[\[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), ?Q8)

| ?Q8 |
| --- |
| \[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never paint\_test(beetle), \[never paint\_test(beetle)\])

Yes.

### cases:assume(\[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), ?R8)

| ?R8 |
| --- |
| \[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never paint\_test(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

No.

### cases:member(never paint\_test(beetle), \[never blue(beetle), never glossy(beetle)\])

No.

### cases:without(\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], paint\_test(beetle), ?S8)

| ?S8 |
| --- |
| \[never blue(beetle), never glossy(beetle)\] |

### cases:without(\[never blue(beetle), never glossy(beetle)\], paint\_test(beetle), ?T8)

| ?T8 |
| --- |
| \[never blue(beetle), never glossy(beetle)\] |

### cases:assume(\[\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), ?U8)

| ?U8 |
| --- |
| \[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

No.

### cases:member(never paint\_test(beetle), \[never green(beetle), never matte(beetle)\])

No.

### cases:without(\[paint\_test(beetle), never green(beetle), never matte(beetle)\], paint\_test(beetle), ?V8)

| ?V8 |
| --- |
| \[never green(beetle), never matte(beetle)\] |

### cases:without(\[never green(beetle), never matte(beetle)\], paint\_test(beetle), ?W8)

| ?W8 |
| --- |
| \[never green(beetle), never matte(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), ?X8)

| ?X8 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never paint\_test(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never paint\_test(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], paint\_test(beetle), ?Y8)

| ?Y8 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:without(\[blue(beetle)\], paint\_test(beetle), ?Z8)

| ?Z8 |
| --- |
| \[blue(beetle)\] |

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), ?A9)

| ?A9 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(never paint\_test(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(never paint\_test(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], paint\_test(beetle), ?B9)

| ?B9 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], paint\_test(beetle), ?C9)

| ?C9 |
| --- |
| \[glossy(beetle)\] |

### cases:assume("\[\]", never paint\_test(beetle), paint\_test(beetle), ?D9)

| ?D9 |
| --- |
| "\[\]" |

### cases:solve(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?E9)

| ?E9 |
| --- |
| none |

### cases:next(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?F9)

| ?F9 |
| --- |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never glossy(beetle)\], \[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?G9\], \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?H9\], \[\[never green(beetle), never glossy(beetle)\], \[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?I9\], \[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?J9\], \[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:split(never blue(beetle)), \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?K9)

| ?K9 |
| --- |
| none |

### cases:opposite(never blue(beetle), ?L9)

| ?L9 |
| --- |
| blue(beetle) |

### cases:branch(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?M9)

| ?M9 |
| --- |
| none |

### cases:assume(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?N9)

| ?N9 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[never blue(beetle), never matte(beetle)\])

Yes.

### cases:member(never blue(beetle), \[never matte(beetle)\])

No.

### cases:member(never blue(beetle), "\[\]")

No.

### cases:assume(\[\[never green(beetle), never glossy(beetle)\], \[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?O9)

| ?O9 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:member(never blue(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[never green(beetle), never glossy(beetle)\], blue(beetle), ?P9)

| ?P9 |
| --- |
| \[never green(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], blue(beetle), ?Q9)

| ?Q9 |
| --- |
| \[never glossy(beetle)\] |

### cases:without("\[\]", blue(beetle), ?R9)

| ?R9 |
| --- |
| "\[\]" |

### cases:assume(\[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?S9)

| ?S9 |
| --- |
| \[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[never blue(beetle), never glossy(beetle)\])

Yes.

### cases:assume(\[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?T9)

| ?T9 |
| --- |
| \[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[never green(beetle), never matte(beetle)\])

No.

### cases:without(\[never green(beetle), never matte(beetle)\], blue(beetle), ?U9)

| ?U9 |
| --- |
| \[never green(beetle), never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], blue(beetle), ?V9)

| ?V9 |
| --- |
| \[never matte(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?W9)

| ?W9 |
| --- |
| \[\[green(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never blue(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], blue(beetle), ?X9)

| ?X9 |
| --- |
| \[green(beetle)\] |

### cases:without(\[blue(beetle)\], blue(beetle), ?Y9)

| ?Y9 |
| --- |
| "\[\]" |

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?Z9)

| ?Z9 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(never blue(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], blue(beetle), ?A10)

| ?A10 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], blue(beetle), ?B10)

| ?B10 |
| --- |
| \[glossy(beetle)\] |

### cases:assume("\[\]", never blue(beetle), blue(beetle), ?C10)

| ?C10 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?D10)

| ?D10 |
| --- |
| none |

### cases:next(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?E10)

| ?E10 |
| --- |
| cases:unit(green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?F10\], \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?F10 |
| --- |
| green(beetle) |

### cases:member(\[?G10\], \[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?G10 |
| --- |
| green(beetle) |

### cases:member(\[?H10\], \[\[green(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?H10 |
| --- |
| green(beetle) |

### cases:step(cases:unit(green(beetle)), \[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?I10)

| ?I10 |
| --- |
| none |

### cases:opposite(green(beetle), ?J10)

| ?J10 |
| --- |
| never green(beetle) |

### cases:branch(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?K10)

| ?K10 |
| --- |
| none |

### cases:assume(\[\[never green(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?L10)

| ?L10 |
| --- |
| \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:member(green(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[never green(beetle), never glossy(beetle)\], never green(beetle), ?M10)

| ?M10 |
| --- |
| \[never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], never green(beetle), ?N10)

| ?N10 |
| --- |
| \[never glossy(beetle)\] |

### cases:without("\[\]", never green(beetle), ?O10)

| ?O10 |
| --- |
| "\[\]" |

### cases:assume(\[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?P10)

| ?P10 |
| --- |
| \[\[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[never green(beetle), never matte(beetle)\])

No.

### cases:member(green(beetle), \[never matte(beetle)\])

No.

### cases:without(\[never green(beetle), never matte(beetle)\], never green(beetle), ?Q10)

| ?Q10 |
| --- |
| \[never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], never green(beetle), ?R10)

| ?R10 |
| --- |
| \[never matte(beetle)\] |

### cases:assume(\[\[green(beetle)\], \[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?S10)

| ?S10 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[green(beetle)\])

Yes.

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?T10)

| ?T10 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(green(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], never green(beetle), ?U10)

| ?U10 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], never green(beetle), ?V10)

| ?V10 |
| --- |
| \[glossy(beetle)\] |

### cases:assume("\[\]", green(beetle), never green(beetle), ?W10)

| ?W10 |
| --- |
| "\[\]" |

### cases:solve(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?X10)

| ?X10 |
| --- |
| none |

### cases:next(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?Y10)

| ?Y10 |
| --- |
| cases:unit(never glossy(beetle)) |
| cases:unit(never matte(beetle)) |
| cases:split(never glossy(beetle)) |

### cases:member("\[\]", \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?Z10\], \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?Z10 |
| --- |
| never glossy(beetle) |
| never matte(beetle) |

### cases:member(\[?A11\], \[\[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?A11 |
| --- |
| never matte(beetle) |

### cases:step(cases:unit(never glossy(beetle)), \[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?B11)

| ?B11 |
| --- |
| none |

### cases:opposite(never glossy(beetle), ?C11)

| ?C11 |
| --- |
| glossy(beetle) |

### cases:branch(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?D11)

| ?D11 |
| --- |
| none |

### cases:assume(\[\[never glossy(beetle)\], \[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?E11)

| ?E11 |
| --- |
| \[\[never matte(beetle)\], \[matte(beetle)\]\] |

### cases:member(never glossy(beetle), \[never glossy(beetle)\])

Yes.

### cases:member(never glossy(beetle), "\[\]")

No.

### cases:assume(\[\[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?F11)

| ?F11 |
| --- |
| \[\[never matte(beetle)\], \[matte(beetle)\]\] |

### cases:member(never glossy(beetle), \[never matte(beetle)\])

No.

### cases:without(\[never matte(beetle)\], glossy(beetle), ?G11)

| ?G11 |
| --- |
| \[never matte(beetle)\] |

### cases:without("\[\]", glossy(beetle), ?H11)

| ?H11 |
| --- |
| "\[\]" |

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?I11)

| ?I11 |
| --- |
| \[\[matte(beetle)\]\] |

### cases:member(never glossy(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(never glossy(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], glossy(beetle), ?J11)

| ?J11 |
| --- |
| \[matte(beetle)\] |

### cases:without(\[glossy(beetle)\], glossy(beetle), ?K11)

| ?K11 |
| --- |
| "\[\]" |

### cases:assume("\[\]", never glossy(beetle), glossy(beetle), ?L11)

| ?L11 |
| --- |
| "\[\]" |

### cases:solve(\[\[never matte(beetle)\], \[matte(beetle)\]\], ?M11)

| ?M11 |
| --- |
| none |

### cases:next(\[\[never matte(beetle)\], \[matte(beetle)\]\], ?N11)

| ?N11 |
| --- |
| cases:unit(never matte(beetle)) |
| cases:unit(matte(beetle)) |
| cases:split(never matte(beetle)) |

### cases:member("\[\]", \[\[never matte(beetle)\], \[matte(beetle)\]\])

No.

### cases:member("\[\]", \[\[matte(beetle)\]\])

No.

### cases:member(\[?O11\], \[\[never matte(beetle)\], \[matte(beetle)\]\])

| ?O11 |
| --- |
| never matte(beetle) |
| matte(beetle) |

### cases:member(\[?P11\], \[\[matte(beetle)\]\])

| ?P11 |
| --- |
| matte(beetle) |

### cases:step(cases:unit(never matte(beetle)), \[\[never matte(beetle)\], \[matte(beetle)\]\], ?Q11)

| ?Q11 |
| --- |
| none |

### cases:opposite(never matte(beetle), ?R11)

| ?R11 |
| --- |
| matte(beetle) |

### cases:branch(\[\[never matte(beetle)\], \[matte(beetle)\]\], never matte(beetle), matte(beetle), ?S11)

| ?S11 |
| --- |
| none |

### cases:assume(\[\[never matte(beetle)\], \[matte(beetle)\]\], never matte(beetle), matte(beetle), ?T11)

| ?T11 |
| --- |
| \["\[\]"\] |

### cases:member(never matte(beetle), \[never matte(beetle)\])

Yes.

### cases:member(never matte(beetle), "\[\]")

No.

### cases:assume(\[\[matte(beetle)\]\], never matte(beetle), matte(beetle), ?U11)

| ?U11 |
| --- |
| \["\[\]"\] |

### cases:member(never matte(beetle), \[matte(beetle)\])

No.

### cases:without(\[matte(beetle)\], matte(beetle), ?V11)

| ?V11 |
| --- |
| "\[\]" |

### cases:without("\[\]", matte(beetle), ?W11)

| ?W11 |
| --- |
| "\[\]" |

### cases:assume("\[\]", never matte(beetle), matte(beetle), ?X11)

| ?X11 |
| --- |
| "\[\]" |

### cases:solve(\["\[\]"\], ?Y11)

| ?Y11 |
| --- |
| none |

### cases:next(\["\[\]"\], ?Z11)

| ?Z11 |
| --- |
| empty |

### cases:member("\[\]", \["\[\]"\])

Yes.

### cases:member(\[?A12\], \["\[\]"\])

No answers.

### cases:step(empty, \["\[\]"\], ?B12)

| ?B12 |
| --- |
| none |

### cases:otherwise(none, \[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?C12)

| ?C12 |
| --- |
| none |

### cases:branch(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?D12)

| ?D12 |
| --- |
| none |

### cases:assume(\[\[never blue(beetle), never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?E12)

| ?E12 |
| --- |
| \[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[never blue(beetle), never matte(beetle)\])

No.

### cases:member(blue(beetle), \[never matte(beetle)\])

No.

### cases:without(\[never blue(beetle), never matte(beetle)\], never blue(beetle), ?F12)

| ?F12 |
| --- |
| \[never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], never blue(beetle), ?G12)

| ?G12 |
| --- |
| \[never matte(beetle)\] |

### cases:without("\[\]", never blue(beetle), ?H12)

| ?H12 |
| --- |
| "\[\]" |

### cases:assume(\[\[never green(beetle), never glossy(beetle)\], \[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?I12)

| ?I12 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:member(blue(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[never green(beetle), never glossy(beetle)\], never blue(beetle), ?J12)

| ?J12 |
| --- |
| \[never green(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], never blue(beetle), ?K12)

| ?K12 |
| --- |
| \[never glossy(beetle)\] |

### cases:assume(\[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?L12)

| ?L12 |
| --- |
| \[\[never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[never blue(beetle), never glossy(beetle)\])

No.

### cases:without(\[never blue(beetle), never glossy(beetle)\], never blue(beetle), ?M12)

| ?M12 |
| --- |
| \[never glossy(beetle)\] |

### cases:assume(\[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?N12)

| ?N12 |
| --- |
| \[\[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[never green(beetle), never matte(beetle)\])

No.

### cases:without(\[never green(beetle), never matte(beetle)\], never blue(beetle), ?O12)

| ?O12 |
| --- |
| \[never green(beetle), never matte(beetle)\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?P12)

| ?P12 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[green(beetle), blue(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle)\])

Yes.

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?Q12)

| ?Q12 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(blue(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], never blue(beetle), ?R12)

| ?R12 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], never blue(beetle), ?S12)

| ?S12 |
| --- |
| \[glossy(beetle)\] |

### cases:assume("\[\]", blue(beetle), never blue(beetle), ?T12)

| ?T12 |
| --- |
| "\[\]" |

### cases:solve(\[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?U12)

| ?U12 |
| --- |
| none |

### cases:next(\[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?V12)

| ?V12 |
| --- |
| cases:unit(never matte(beetle)) |
| cases:unit(never glossy(beetle)) |
| cases:split(never matte(beetle)) |

### cases:member("\[\]", \[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?W12\], \[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?W12 |
| --- |
| never matte(beetle) |
| never glossy(beetle) |

### cases:member(\[?X12\], \[\[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?X12 |
| --- |
| never glossy(beetle) |

### cases:member(\[?Y12\], \[\[never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?Y12 |
| --- |
| never glossy(beetle) |

### cases:member(\[?Z12\], \[\[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:unit(never matte(beetle)), \[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?A13)

| ?A13 |
| --- |
| none |

### cases:branch(\[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never matte(beetle), matte(beetle), ?B13)

| ?B13 |
| --- |
| none |

### cases:assume(\[\[never matte(beetle)\], \[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never matte(beetle), matte(beetle), ?C13)

| ?C13 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[glossy(beetle)\]\] |

### cases:assume(\[\[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never matte(beetle), matte(beetle), ?D13)

| ?D13 |
| --- |
| \[\[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[glossy(beetle)\]\] |

### cases:member(never matte(beetle), \[never green(beetle), never glossy(beetle)\])

No.

### cases:member(never matte(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[never green(beetle), never glossy(beetle)\], matte(beetle), ?E13)

| ?E13 |
| --- |
| \[never green(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], matte(beetle), ?F13)

| ?F13 |
| --- |
| \[never glossy(beetle)\] |

### cases:assume(\[\[never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never matte(beetle), matte(beetle), ?G13)

| ?G13 |
| --- |
| \[\[never glossy(beetle)\], \[glossy(beetle)\]\] |

### cases:assume(\[\[never green(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never matte(beetle), matte(beetle), ?H13)

| ?H13 |
| --- |
| \[\[glossy(beetle)\]\] |

### cases:member(never matte(beetle), \[never green(beetle), never matte(beetle)\])

Yes.

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], never matte(beetle), matte(beetle), ?I13)

| ?I13 |
| --- |
| \[\[glossy(beetle)\]\] |

### cases:member(never matte(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(never matte(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], matte(beetle), ?J13)

| ?J13 |
| --- |
| \[glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], matte(beetle), ?K13)

| ?K13 |
| --- |
| \[glossy(beetle)\] |

### cases:solve(\[\[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[glossy(beetle)\]\], ?L13)

| ?L13 |
| --- |
| none |

### cases:next(\[\[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[glossy(beetle)\]\], ?M13)

| ?M13 |
| --- |
| cases:unit(never glossy(beetle)) |
| cases:unit(glossy(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never glossy(beetle)\], \[glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[glossy(beetle)\]\])

No.

### cases:member(\[?N13\], \[\[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[glossy(beetle)\]\])

| ?N13 |
| --- |
| never glossy(beetle) |
| glossy(beetle) |

### cases:member(\[?O13\], \[\[never glossy(beetle)\], \[glossy(beetle)\]\])

| ?O13 |
| --- |
| never glossy(beetle) |
| glossy(beetle) |

### cases:member(\[?P13\], \[\[glossy(beetle)\]\])

| ?P13 |
| --- |
| glossy(beetle) |

### cases:step(cases:unit(never glossy(beetle)), \[\[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[glossy(beetle)\]\], ?Q13)

| ?Q13 |
| --- |
| none |

### cases:branch(\[\[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?R13)

| ?R13 |
| --- |
| none |

### cases:assume(\[\[never green(beetle), never glossy(beetle)\], \[never glossy(beetle)\], \[glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?S13)

| ?S13 |
| --- |
| \["\[\]"\] |

### cases:member(never glossy(beetle), \[never green(beetle), never glossy(beetle)\])

Yes.

### cases:assume(\[\[never glossy(beetle)\], \[glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?T13)

| ?T13 |
| --- |
| \["\[\]"\] |

### cases:assume(\[\[glossy(beetle)\]\], never glossy(beetle), glossy(beetle), ?U13)

| ?U13 |
| --- |
| \["\[\]"\] |

### cases:possible(green(?V13))

| ?V13 |
| --- |
| beetle |

### cases:possible(matte(beetle))

Yes.

### cases:possible(blue(?W13))

| ?W13 |
| --- |
| beetle |

### cases:possible(glossy(beetle))

Yes.

### cases:possible(paint\_test(?X13))

| ?X13 |
| --- |
| beetle |

### cases:possible(old(?Y13))

| ?Y13 |
| --- |
| beetle |

### inspect(?Z13)

No answers.

### paint\_test(?A14)

No answers.

### rusty(?B14)

No answers.

### question 2(?C14)

| ?C14 |
| --- |
| beetle |

### certain new(?D14)

| ?D14 |
| --- |
| beetle |

### cases:possible(new(?E14))

| ?E14 |
| --- |
| beetle |

### cases:connected(new(beetle), ?F14)

| ?F14 |
| --- |
| \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

### cases:reach(\[new(beetle)\], "\[\]", ?G14)

| ?G14 |
| --- |
| \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

### cases:member(new(beetle), "\[\]")

No.

### cases:clause(new(beetle), ?H14)

| ?H14 |
| --- |
| \[old(beetle), new(beetle)\] |

### cases:collect(\[\[old(beetle), new(beetle)\]\], "\[\]", "\[\]", ?I14, ?J14, ?K14)

| ?I14 | ?J14 | ?K14 |
| --- | --- | --- |
| \[old(beetle), new(beetle)\] | `[[struct('$md:old', 'beetle'), struct('$md:new', 'beetle')], ...L14]` | ?L14 |

### cases:known(\[old(beetle), new(beetle)\], "\[\]")

No.

### cases:member(?M14, \[old(beetle), new(beetle)\])

| ?M14 |
| --- |
| old(beetle) |
| new(beetle) |

### cases:member(?N14, \[new(beetle)\])

| ?N14 |
| --- |
| new(beetle) |

### cases:atom(old(beetle), ?O14)

| ?O14 |
| --- |
| old(beetle) |

### cases:member(old(beetle), "\[\]")

No.

### cases:atom(new(beetle), ?O14)

| ?O14 |
| --- |
| new(beetle) |

### cases:atoms(\[old(beetle), new(beetle)\], "\[\]", ?P14)

| ?P14 |
| --- |
| \[old(beetle), new(beetle)\] |

### cases:atoms(\[new(beetle)\], "\[\]", ?Q14)

| ?Q14 |
| --- |
| \[new(beetle)\] |

### cases:collect("\[\]", "\[\]", \[old(beetle), new(beetle)\], ?R14, ?S14, ?T14)

| ?R14 | ?S14 | ?T14 |
| --- | --- | --- |
| \[old(beetle), new(beetle)\] | ?U14 | ?U14 |

### cases:reach(\[old(beetle), new(beetle)\], \[new(beetle)\], ?V14)

| ?V14 |
| --- |
| \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

### cases:member(old(beetle), \[new(beetle)\])

No.

### cases:clause(old(beetle), ?W14)

| ?W14 |
| --- |
| \[old(beetle), new(beetle)\] |
| \[rusty(beetle), never old(beetle)\] |

### cases:collect(\[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\]\], \[new(beetle)\], \[new(beetle)\], ?X14, ?Y14, ?Z14)

| ?X14 | ?Y14 | ?Z14 |
| --- | --- | --- |
| \[rusty(beetle), old(beetle), new(beetle)\] | `[[struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], ...A15]` | ?A15 |

### cases:known(\[old(beetle), new(beetle)\], \[new(beetle)\])

Yes.

### cases:member(new(beetle), \[new(beetle)\])

Yes.

### cases:collect(\[\[rusty(beetle), never old(beetle)\]\], \[new(beetle)\], \[new(beetle)\], ?B15, ?C15, ?D15)

| ?B15 | ?C15 | ?D15 |
| --- | --- | --- |
| \[rusty(beetle), old(beetle), new(beetle)\] | `[[struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], ...E15]` | ?E15 |

### cases:known(\[rusty(beetle), never old(beetle)\], \[new(beetle)\])

No.

### cases:member(?F15, \[rusty(beetle), never old(beetle)\])

| ?F15 |
| --- |
| rusty(beetle) |
| never old(beetle) |

### cases:member(?G15, \[never old(beetle)\])

| ?G15 |
| --- |
| never old(beetle) |

### cases:atom(rusty(beetle), ?H15)

| ?H15 |
| --- |
| rusty(beetle) |

### cases:member(rusty(beetle), \[new(beetle)\])

No.

### cases:member(rusty(beetle), "\[\]")

No.

### cases:atom(never old(beetle), ?H15)

| ?H15 |
| --- |
| old(beetle) |

### cases:atoms(\[rusty(beetle), never old(beetle)\], \[new(beetle)\], ?I15)

| ?I15 |
| --- |
| \[rusty(beetle), old(beetle), new(beetle)\] |

### cases:atoms(\[never old(beetle)\], \[new(beetle)\], ?J15)

| ?J15 |
| --- |
| \[old(beetle), new(beetle)\] |

### cases:atoms("\[\]", \[new(beetle)\], ?K15)

| ?K15 |
| --- |
| \[new(beetle)\] |

### cases:collect("\[\]", \[new(beetle)\], \[rusty(beetle), old(beetle), new(beetle)\], ?L15, ?M15, ?N15)

| ?L15 | ?M15 | ?N15 |
| --- | --- | --- |
| \[rusty(beetle), old(beetle), new(beetle)\] | ?O15 | ?O15 |

### cases:reach(\[rusty(beetle), old(beetle), new(beetle)\], \[old(beetle), new(beetle)\], ?P15)

| ?P15 |
| --- |
| \[\[never rusty(beetle)\]\] |

### cases:member(rusty(beetle), \[old(beetle), new(beetle)\])

No.

### cases:clause(rusty(beetle), ?Q15)

| ?Q15 |
| --- |
| \[rusty(beetle), never old(beetle)\] |
| \[never rusty(beetle)\] |

### cases:collect(\[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], \[old(beetle), new(beetle)\], \[old(beetle), new(beetle)\], ?R15, ?S15, ?T15)

| ?R15 | ?S15 | ?T15 |
| --- | --- | --- |
| \[rusty(beetle), old(beetle), new(beetle)\] | `[[never(struct('$md:rusty', 'beetle'))], ...U15]` | ?U15 |

### cases:known(\[rusty(beetle), never old(beetle)\], \[old(beetle), new(beetle)\])

Yes.

### cases:member(old(beetle), \[old(beetle), new(beetle)\])

Yes.

### cases:collect(\[\[never rusty(beetle)\]\], \[old(beetle), new(beetle)\], \[old(beetle), new(beetle)\], ?V15, ?W15, ?X15)

| ?V15 | ?W15 | ?X15 |
| --- | --- | --- |
| \[rusty(beetle), old(beetle), new(beetle)\] | `[[never(struct('$md:rusty', 'beetle'))], ...Y15]` | ?Y15 |

### cases:known(\[never rusty(beetle)\], \[old(beetle), new(beetle)\])

No.

### cases:member(?Z15, \[never rusty(beetle)\])

| ?Z15 |
| --- |
| never rusty(beetle) |

### cases:atom(never rusty(beetle), ?A16)

| ?A16 |
| --- |
| rusty(beetle) |

### cases:atoms(\[never rusty(beetle)\], \[old(beetle), new(beetle)\], ?B16)

| ?B16 |
| --- |
| \[rusty(beetle), old(beetle), new(beetle)\] |

### cases:atoms("\[\]", \[old(beetle), new(beetle)\], ?C16)

| ?C16 |
| --- |
| \[old(beetle), new(beetle)\] |

### cases:collect("\[\]", \[old(beetle), new(beetle)\], \[rusty(beetle), old(beetle), new(beetle)\], ?D16, ?E16, ?F16)

| ?D16 | ?E16 | ?F16 |
| --- | --- | --- |
| \[rusty(beetle), old(beetle), new(beetle)\] | ?G16 | ?G16 |

### cases:reach(\[rusty(beetle), old(beetle), new(beetle)\], \[rusty(beetle), old(beetle), new(beetle)\], ?H16)

| ?H16 |
| --- |
| "\[\]" |

### cases:member(rusty(beetle), \[rusty(beetle), old(beetle), new(beetle)\])

Yes.

### cases:reach(\[old(beetle), new(beetle)\], \[rusty(beetle), old(beetle), new(beetle)\], ?I16)

| ?I16 |
| --- |
| "\[\]" |

### cases:member(old(beetle), \[rusty(beetle), old(beetle), new(beetle)\])

Yes.

### cases:reach(\[new(beetle)\], \[rusty(beetle), old(beetle), new(beetle)\], ?J16)

| ?J16 |
| --- |
| "\[\]" |

### cases:member(new(beetle), \[rusty(beetle), old(beetle), new(beetle)\])

Yes.

### cases:member(new(beetle), \[old(beetle), new(beetle)\])

Yes.

### cases:reach("\[\]", \[rusty(beetle), old(beetle), new(beetle)\], ?K16)

| ?K16 |
| --- |
| "\[\]" |

### cases:solve(\[\[never new(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], none)

Yes.

### cases:next(\[\[never new(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], ?L16)

| ?L16 |
| --- |
| cases:unit(never new(beetle)) |
| cases:unit(never rusty(beetle)) |
| cases:split(never new(beetle)) |

### cases:member("\[\]", \[\[never new(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

No.

### cases:member("\[\]", \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

No.

### cases:member("\[\]", \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

No.

### cases:member("\[\]", \[\[never rusty(beetle)\]\])

No.

### cases:member(\[?M16\], \[\[never new(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

| ?M16 |
| --- |
| never new(beetle) |
| never rusty(beetle) |

### cases:member(\[?N16\], \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

| ?N16 |
| --- |
| never rusty(beetle) |

### cases:member(\[?O16\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

| ?O16 |
| --- |
| never rusty(beetle) |

### cases:member(\[?P16\], \[\[never rusty(beetle)\]\])

| ?P16 |
| --- |
| never rusty(beetle) |

### cases:step(cases:unit(never new(beetle)), \[\[never new(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], none)

Yes.

### cases:opposite(never new(beetle), ?Q16)

| ?Q16 |
| --- |
| new(beetle) |

### cases:branch(\[\[never new(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], never new(beetle), new(beetle), none)

Yes.

### cases:assume(\[\[never new(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], never new(beetle), new(beetle), ?R16)

| ?R16 |
| --- |
| \[\[old(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

### cases:member(never new(beetle), \[never new(beetle)\])

Yes.

### cases:member(never new(beetle), "\[\]")

No.

### cases:assume(\[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], never new(beetle), new(beetle), ?S16)

| ?S16 |
| --- |
| \[\[old(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

### cases:member(never new(beetle), \[old(beetle), new(beetle)\])

No.

### cases:member(never new(beetle), \[new(beetle)\])

No.

### cases:without(\[old(beetle), new(beetle)\], new(beetle), ?T16)

| ?T16 |
| --- |
| \[old(beetle)\] |

### cases:without(\[new(beetle)\], new(beetle), ?U16)

| ?U16 |
| --- |
| "\[\]" |

### cases:without("\[\]", new(beetle), ?V16)

| ?V16 |
| --- |
| "\[\]" |

### cases:assume(\[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], never new(beetle), new(beetle), ?W16)

| ?W16 |
| --- |
| \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

### cases:member(never new(beetle), \[rusty(beetle), never old(beetle)\])

No.

### cases:member(never new(beetle), \[never old(beetle)\])

No.

### cases:without(\[rusty(beetle), never old(beetle)\], new(beetle), ?X16)

| ?X16 |
| --- |
| \[rusty(beetle), never old(beetle)\] |

### cases:without(\[never old(beetle)\], new(beetle), ?Y16)

| ?Y16 |
| --- |
| \[never old(beetle)\] |

### cases:assume(\[\[never rusty(beetle)\]\], never new(beetle), new(beetle), ?Z16)

| ?Z16 |
| --- |
| \[\[never rusty(beetle)\]\] |

### cases:member(never new(beetle), \[never rusty(beetle)\])

No.

### cases:without(\[never rusty(beetle)\], new(beetle), ?A17)

| ?A17 |
| --- |
| \[never rusty(beetle)\] |

### cases:assume("\[\]", never new(beetle), new(beetle), ?B17)

| ?B17 |
| --- |
| "\[\]" |

### cases:solve(\[\[old(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], ?C17)

| ?C17 |
| --- |
| none |

### cases:next(\[\[old(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], ?D17)

| ?D17 |
| --- |
| cases:unit(old(beetle)) |
| cases:unit(never rusty(beetle)) |
| cases:split(old(beetle)) |

### cases:member("\[\]", \[\[old(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

No.

### cases:member(\[?E17\], \[\[old(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

| ?E17 |
| --- |
| old(beetle) |
| never rusty(beetle) |

### cases:step(cases:unit(old(beetle)), \[\[old(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], ?F17)

| ?F17 |
| --- |
| none |

### cases:opposite(old(beetle), ?G17)

| ?G17 |
| --- |
| never old(beetle) |

### cases:branch(\[\[old(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], old(beetle), never old(beetle), ?H17)

| ?H17 |
| --- |
| none |

### cases:assume(\[\[old(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], old(beetle), never old(beetle), ?I17)

| ?I17 |
| --- |
| \[\[rusty(beetle)\], \[never rusty(beetle)\]\] |

### cases:member(old(beetle), \[old(beetle)\])

Yes.

### cases:assume(\[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], old(beetle), never old(beetle), ?J17)

| ?J17 |
| --- |
| \[\[rusty(beetle)\], \[never rusty(beetle)\]\] |

### cases:member(old(beetle), \[rusty(beetle), never old(beetle)\])

No.

### cases:member(old(beetle), \[never old(beetle)\])

No.

### cases:without(\[rusty(beetle), never old(beetle)\], never old(beetle), ?K17)

| ?K17 |
| --- |
| \[rusty(beetle)\] |

### cases:without(\[never old(beetle)\], never old(beetle), ?L17)

| ?L17 |
| --- |
| "\[\]" |

### cases:without("\[\]", never old(beetle), ?M17)

| ?M17 |
| --- |
| "\[\]" |

### cases:assume(\[\[never rusty(beetle)\]\], old(beetle), never old(beetle), ?N17)

| ?N17 |
| --- |
| \[\[never rusty(beetle)\]\] |

### cases:member(old(beetle), \[never rusty(beetle)\])

No.

### cases:without(\[never rusty(beetle)\], never old(beetle), ?O17)

| ?O17 |
| --- |
| \[never rusty(beetle)\] |

### cases:assume("\[\]", old(beetle), never old(beetle), ?P17)

| ?P17 |
| --- |
| "\[\]" |

### cases:solve(\[\[rusty(beetle)\], \[never rusty(beetle)\]\], ?Q17)

| ?Q17 |
| --- |
| none |

### cases:next(\[\[rusty(beetle)\], \[never rusty(beetle)\]\], ?R17)

| ?R17 |
| --- |
| cases:unit(rusty(beetle)) |
| cases:unit(never rusty(beetle)) |
| cases:split(rusty(beetle)) |

### cases:member("\[\]", \[\[rusty(beetle)\], \[never rusty(beetle)\]\])

No.

### cases:member(\[?S17\], \[\[rusty(beetle)\], \[never rusty(beetle)\]\])

| ?S17 |
| --- |
| rusty(beetle) |
| never rusty(beetle) |

### cases:step(cases:unit(rusty(beetle)), \[\[rusty(beetle)\], \[never rusty(beetle)\]\], ?T17)

| ?T17 |
| --- |
| none |

### cases:opposite(rusty(beetle), ?U17)

| ?U17 |
| --- |
| never rusty(beetle) |

### cases:branch(\[\[rusty(beetle)\], \[never rusty(beetle)\]\], rusty(beetle), never rusty(beetle), ?V17)

| ?V17 |
| --- |
| none |

### cases:assume(\[\[rusty(beetle)\], \[never rusty(beetle)\]\], rusty(beetle), never rusty(beetle), ?W17)

| ?W17 |
| --- |
| \["\[\]"\] |

### cases:member(rusty(beetle), \[rusty(beetle)\])

Yes.

### cases:assume(\[\[never rusty(beetle)\]\], rusty(beetle), never rusty(beetle), ?X17)

| ?X17 |
| --- |
| \["\[\]"\] |

### cases:member(rusty(beetle), \[never rusty(beetle)\])

No.

### cases:without(\[never rusty(beetle)\], never rusty(beetle), ?Y17)

| ?Y17 |
| --- |
| "\[\]" |

### cases:without("\[\]", never rusty(beetle), ?Z17)

| ?Z17 |
| --- |
| "\[\]" |

### cases:assume("\[\]", rusty(beetle), never rusty(beetle), ?A18)

| ?A18 |
| --- |
| "\[\]" |

### question 3(?B18)

| ?B18 |
| --- |
| beetle |

### certain never old(?C18)

| ?C18 |
| --- |
| beetle |

### cases:possible(never old(?D18))

No answers.

### cases:connected(old(beetle), ?E18)

| ?E18 |
| --- |
| \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

### cases:reach(\[old(beetle)\], "\[\]", ?F18)

| ?F18 |
| --- |
| \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

### cases:collect(\[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\]\], "\[\]", "\[\]", ?G18, ?H18, ?I18)

| ?G18 | ?H18 | ?I18 |
| --- | --- | --- |
| \[rusty(beetle), old(beetle), old(beetle), new(beetle)\] | `[[struct('$md:old', 'beetle'), struct('$md:new', 'beetle')], [struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], ...J18]` | ?J18 |

### cases:collect(\[\[rusty(beetle), never old(beetle)\]\], "\[\]", \[old(beetle), new(beetle)\], ?K18, ?L18, ?M18)

| ?K18 | ?L18 | ?M18 |
| --- | --- | --- |
| \[rusty(beetle), old(beetle), old(beetle), new(beetle)\] | `[[struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], ...N18]` | ?N18 |

### cases:known(\[rusty(beetle), never old(beetle)\], "\[\]")

No.

### cases:atoms(\[rusty(beetle), never old(beetle)\], \[old(beetle), new(beetle)\], ?O18)

| ?O18 |
| --- |
| \[rusty(beetle), old(beetle), old(beetle), new(beetle)\] |

### cases:atoms(\[never old(beetle)\], \[old(beetle), new(beetle)\], ?P18)

| ?P18 |
| --- |
| \[old(beetle), old(beetle), new(beetle)\] |

### cases:collect("\[\]", "\[\]", \[rusty(beetle), old(beetle), old(beetle), new(beetle)\], ?Q18, ?R18, ?S18)

| ?Q18 | ?R18 | ?S18 |
| --- | --- | --- |
| \[rusty(beetle), old(beetle), old(beetle), new(beetle)\] | ?T18 | ?T18 |

### cases:reach(\[rusty(beetle), old(beetle), old(beetle), new(beetle)\], \[old(beetle)\], ?U18)

| ?U18 |
| --- |
| \[\[never rusty(beetle)\]\] |

### cases:member(rusty(beetle), \[old(beetle)\])

No.

### cases:collect(\[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], \[old(beetle)\], \[old(beetle), old(beetle), new(beetle)\], ?V18, ?W18, ?X18)

| ?V18 | ?W18 | ?X18 |
| --- | --- | --- |
| \[rusty(beetle), old(beetle), old(beetle), new(beetle)\] | `[[never(struct('$md:rusty', 'beetle'))], ...Y18]` | ?Y18 |

### cases:known(\[rusty(beetle), never old(beetle)\], \[old(beetle)\])

Yes.

### cases:collect(\[\[never rusty(beetle)\]\], \[old(beetle)\], \[old(beetle), old(beetle), new(beetle)\], ?Z18, ?A19, ?B19)

| ?Z18 | ?A19 | ?B19 |
| --- | --- | --- |
| \[rusty(beetle), old(beetle), old(beetle), new(beetle)\] | `[[never(struct('$md:rusty', 'beetle'))], ...C19]` | ?C19 |

### cases:known(\[never rusty(beetle)\], \[old(beetle)\])

No.

### cases:atoms(\[never rusty(beetle)\], \[old(beetle), old(beetle), new(beetle)\], ?D19)

| ?D19 |
| --- |
| \[rusty(beetle), old(beetle), old(beetle), new(beetle)\] |

### cases:atoms("\[\]", \[old(beetle), old(beetle), new(beetle)\], ?E19)

| ?E19 |
| --- |
| \[old(beetle), old(beetle), new(beetle)\] |

### cases:collect("\[\]", \[old(beetle)\], \[rusty(beetle), old(beetle), old(beetle), new(beetle)\], ?F19, ?G19, ?H19)

| ?F19 | ?G19 | ?H19 |
| --- | --- | --- |
| \[rusty(beetle), old(beetle), old(beetle), new(beetle)\] | ?I19 | ?I19 |

### cases:reach(\[rusty(beetle), old(beetle), old(beetle), new(beetle)\], \[rusty(beetle), old(beetle)\], ?J19)

| ?J19 |
| --- |
| "\[\]" |

### cases:member(rusty(beetle), \[rusty(beetle), old(beetle)\])

Yes.

### cases:reach(\[old(beetle), old(beetle), new(beetle)\], \[rusty(beetle), old(beetle)\], ?K19)

| ?K19 |
| --- |
| "\[\]" |

### cases:member(old(beetle), \[rusty(beetle), old(beetle)\])

Yes.

### cases:reach(\[old(beetle), new(beetle)\], \[rusty(beetle), old(beetle)\], ?L19)

| ?L19 |
| --- |
| "\[\]" |

### cases:reach(\[new(beetle)\], \[rusty(beetle), old(beetle)\], ?M19)

| ?M19 |
| --- |
| "\[\]" |

### cases:member(new(beetle), \[rusty(beetle), old(beetle)\])

No.

### cases:member(new(beetle), \[old(beetle)\])

No.

### cases:collect(\[\[old(beetle), new(beetle)\]\], \[rusty(beetle), old(beetle)\], "\[\]", ?N19, ?O19, ?P19)

| ?N19 | ?O19 | ?P19 |
| --- | --- | --- |
| "\[\]" | ?Q19 | ?Q19 |

### cases:known(\[old(beetle), new(beetle)\], \[rusty(beetle), old(beetle)\])

Yes.

### cases:collect("\[\]", \[rusty(beetle), old(beetle)\], "\[\]", ?R19, ?S19, ?T19)

| ?R19 | ?S19 | ?T19 |
| --- | --- | --- |
| "\[\]" | ?U19 | ?U19 |

### cases:reach("\[\]", \[new(beetle), rusty(beetle), old(beetle)\], ?V19)

| ?V19 |
| --- |
| "\[\]" |

### cases:solve(\[\[old(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], none)

Yes.

### cases:next(\[\[old(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], ?W19)

| ?W19 |
| --- |
| cases:unit(old(beetle)) |
| cases:unit(never rusty(beetle)) |
| cases:split(old(beetle)) |

### cases:member("\[\]", \[\[old(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

No.

### cases:member(\[?X19\], \[\[old(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

| ?X19 |
| --- |
| old(beetle) |
| never rusty(beetle) |

### cases:step(cases:unit(old(beetle)), \[\[old(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], none)

Yes.

### cases:branch(\[\[old(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], old(beetle), never old(beetle), none)

Yes.

### cases:assume(\[\[old(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], old(beetle), never old(beetle), ?Y19)

| ?Y19 |
| --- |
| \[\[rusty(beetle)\], \[never rusty(beetle)\]\] |

### cases:assume(\[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], old(beetle), never old(beetle), ?Z19)

| ?Z19 |
| --- |
| \[\[rusty(beetle)\], \[never rusty(beetle)\]\] |

### question 4(?A20, ?B20)

| ?A20 | ?B20 |
| --- | --- |
| beetle | \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] |

### `open_case(struct('$md:paint_test', C20), D20)`

| ?C20 | ?D20 |
| --- | --- |
| beetle | \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] |

### cases:connected(paint\_test(beetle), ?E20)

| ?E20 |
| --- |
| \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:reach(\[paint\_test(beetle)\], "\[\]", ?F20)

| ?F20 |
| --- |
| \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:collect(\[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", "\[\]", ?G20, ?H20, ?I20)

| ?G20 | ?H20 | ?I20 |
| --- | --- | --- |
| \[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...J20]` | ?J20 |

### cases:atoms(\[inspect(beetle), never paint\_test(beetle)\], "\[\]", ?K20)

| ?K20 |
| --- |
| \[inspect(beetle), paint\_test(beetle)\] |

### cases:atoms(\[never paint\_test(beetle)\], "\[\]", ?L20)

| ?L20 |
| --- |
| \[paint\_test(beetle)\] |

### cases:collect(\[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", \[inspect(beetle), paint\_test(beetle)\], ?M20, ?N20, ?O20)

| ?M20 | ?N20 | ?O20 |
| --- | --- | --- |
| \[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | `[[struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...P20]` | ?P20 |

### cases:known(\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], "\[\]")

No.

### cases:atoms(\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), paint\_test(beetle)\], ?Q20)

| ?Q20 |
| --- |
| \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:atoms(\[never blue(beetle), never glossy(beetle)\], \[inspect(beetle), paint\_test(beetle)\], ?R20)

| ?R20 |
| --- |
| \[blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[inspect(beetle), paint\_test(beetle)\], ?S20)

| ?S20 |
| --- |
| \[glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), paint\_test(beetle)\], ?T20)

| ?T20 |
| --- |
| \[inspect(beetle), paint\_test(beetle)\] |

### cases:collect(\[\[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?U20, ?V20, ?W20)

| ?U20 | ?V20 | ?W20 |
| --- | --- | --- |
| \[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | `[[struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...X20]` | ?X20 |

### cases:known(\[paint\_test(beetle), never green(beetle), never matte(beetle)\], "\[\]")

No.

### cases:atoms(\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?Y20)

| ?Y20 |
| --- |
| \[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:atoms(\[never green(beetle), never matte(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?Z20)

| ?Z20 |
| --- |
| \[green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?A21)

| ?A21 |
| --- |
| \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:atoms("\[\]", \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?B21)

| ?B21 |
| --- |
| \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:collect("\[\]", "\[\]", \[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?C21, ?D21, ?E21)

| ?C21 | ?D21 | ?E21 |
| --- | --- | --- |
| \[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | ?F21 | ?F21 |

### cases:reach(\[paint\_test(beetle), green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[paint\_test(beetle)\], ?G21)

| ?G21 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(paint\_test(beetle), \[paint\_test(beetle)\])

Yes.

### cases:reach(\[green(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[paint\_test(beetle)\], ?H21)

| ?H21 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[paint\_test(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[paint\_test(beetle)\], \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?I21, ?J21, ?K21)

| ?I21 | ?J21 | ?K21 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], ...L21]` | ?L21 |

### cases:known(\[green(beetle), blue(beetle)\], \[paint\_test(beetle)\])

No.

### cases:member(blue(beetle), \[paint\_test(beetle)\])

No.

### cases:atoms(\[green(beetle), blue(beetle)\], \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?M21)

| ?M21 |
| --- |
| \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:atoms(\[blue(beetle)\], \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?N21)

| ?N21 |
| --- |
| \[blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:atoms("\[\]", \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?O21)

| ?O21 |
| --- |
| \[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[paint\_test(beetle)\], \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?P21, ?Q21, ?R21)

| ?P21 | ?Q21 | ?R21 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], ...S21]` | ?S21 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle)\])

No.

### cases:member(inspect(beetle), \[paint\_test(beetle)\])

No.

### cases:member(glossy(beetle), \[paint\_test(beetle)\])

No.

### cases:atoms(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?T21)

| ?T21 |
| --- |
| \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:atoms(\[never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?U21)

| ?U21 |
| --- |
| \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?V21)

| ?V21 |
| --- |
| \[glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?W21)

| ?W21 |
| --- |
| \[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:collect(\[\[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[paint\_test(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?X21, ?Y21, ?Z21)

| ?X21 | ?Y21 | ?Z21 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | ?A22 | ?A22 |

### cases:known(\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[paint\_test(beetle)\])

Yes.

### cases:member(matte(beetle), \[paint\_test(beetle)\])

No.

### cases:collect("\[\]", \[paint\_test(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?B22, ?C22, ?D22)

| ?B22 | ?C22 | ?D22 |
| --- | --- | --- |
| \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | ?E22 | ?E22 |

### cases:reach(\[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[green(beetle), paint\_test(beetle)\], ?F22)

| ?F22 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[green(beetle), paint\_test(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], \[green(beetle), paint\_test(beetle)\], \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?G22, ?H22, ?I22)

| ?G22 | ?H22 | ?I22 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], ...J22]` | ?J22 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[green(beetle), paint\_test(beetle)\])

No.

### cases:member(blue(beetle), \[green(beetle), paint\_test(beetle)\])

No.

### cases:member(matte(beetle), \[green(beetle), paint\_test(beetle)\])

No.

### cases:atoms(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?K22)

| ?K22 |
| --- |
| \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:atoms(\[never blue(beetle), never matte(beetle)\], \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?L22)

| ?L22 |
| --- |
| \[blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?M22)

| ?M22 |
| --- |
| \[matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?N22)

| ?N22 |
| --- |
| \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], \[green(beetle), paint\_test(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?O22, ?P22, ?Q22)

| ?O22 | ?P22 | ?Q22 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | ?R22 | ?R22 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), paint\_test(beetle)\])

Yes.

### cases:member(green(beetle), \[green(beetle), paint\_test(beetle)\])

Yes.

### cases:member(glossy(beetle), \[green(beetle), paint\_test(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never paint\_test(beetle)\]\], \[green(beetle), paint\_test(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?S22, ?T22, ?U22)

| ?S22 | ?T22 | ?U22 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | ?V22 | ?V22 |

### cases:known(\[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), paint\_test(beetle)\])

Yes.

### cases:member(paint\_test(beetle), \[green(beetle), paint\_test(beetle)\])

Yes.

### cases:collect("\[\]", \[green(beetle), paint\_test(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?W22, ?X22, ?Y22)

| ?W22 | ?X22 | ?Y22 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | ?Z22 | ?Z22 |

### cases:reach(\[inspect(beetle), blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[inspect(beetle), green(beetle), paint\_test(beetle)\], ?A23)

| ?A23 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:reach(\[blue(beetle), matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[inspect(beetle), green(beetle), paint\_test(beetle)\], ?B23)

| ?B23 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[inspect(beetle), green(beetle), paint\_test(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[inspect(beetle), green(beetle), paint\_test(beetle)\], \[matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?C23, ?D23, ?E23)

| ?C23 | ?D23 | ?E23 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | ?F23 | ?F23 |

### cases:known(\[green(beetle), blue(beetle)\], \[inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:member(green(beetle), \[inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[inspect(beetle), green(beetle), paint\_test(beetle)\], \[matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?G23, ?H23, ?I23)

| ?G23 | ?H23 | ?I23 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | ?J23 | ?J23 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:member(matte(beetle), \[inspect(beetle), green(beetle), paint\_test(beetle)\])

No.

### cases:collect(\[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[inspect(beetle), green(beetle), paint\_test(beetle)\], \[matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?K23, ?L23, ?M23)

| ?K23 | ?L23 | ?M23 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | ?N23 | ?N23 |

### cases:known(\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:member(paint\_test(beetle), \[inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:member(glossy(beetle), \[inspect(beetle), green(beetle), paint\_test(beetle)\])

No.

### cases:collect("\[\]", \[inspect(beetle), green(beetle), paint\_test(beetle)\], \[matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?O23, ?P23, ?Q23)

| ?O23 | ?P23 | ?Q23 |
| --- | --- | --- |
| \[matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | ?R23 | ?R23 |

### cases:reach(\[matte(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], ?S23)

| ?S23 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(matte(beetle), \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?T23, ?U23, ?V23)

| ?T23 | ?U23 | ?V23 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...W23]` | ?W23 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:collect(\[\[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?X23, ?Y23, ?Z23)

| ?X23 | ?Y23 | ?Z23 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...A24]` | ?A24 |

### cases:known(\[matte(beetle), glossy(beetle)\], \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

No.

### cases:member(glossy(beetle), \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

No.

### cases:atoms(\[matte(beetle), glossy(beetle)\], \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?B24)

| ?B24 |
| --- |
| \[matte(beetle), glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:atoms(\[glossy(beetle)\], \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?C24)

| ?C24 |
| --- |
| \[glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] |

### cases:collect(\[\[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], \[matte(beetle), glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?D24, ?E24, ?F24)

| ?D24 | ?E24 | ?F24 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | ?G24 | ?G24 |

### cases:known(\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.
Yes.

### cases:member(paint\_test(beetle), \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:member(green(beetle), \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:collect("\[\]", \[blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], \[matte(beetle), glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?H24, ?I24, ?J24)

| ?H24 | ?I24 | ?J24 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | ?K24 | ?K24 |

### cases:reach(\[matte(beetle), glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], ?L24)

| ?L24 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], ?M24)

| ?M24 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?N24, ?O24, ?P24)

| ?N24 | ?O24 | ?P24 |
| --- | --- | --- |
| \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | ?Q24 | ?Q24 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:member(green(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:collect(\[\[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?R24, ?S24, ?T24)

| ?R24 | ?S24 | ?T24 |
| --- | --- | --- |
| \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | ?U24 | ?U24 |

### cases:known(\[matte(beetle), glossy(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:collect(\[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?V24, ?W24, ?X24)

| ?V24 | ?W24 | ?X24 |
| --- | --- | --- |
| \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | ?Y24 | ?Y24 |

### cases:known(\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.
Yes.

### cases:member(paint\_test(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:member(blue(beetle), \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:collect("\[\]", \[matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], ?Z24, ?A25, ?B25)

| ?Z24 | ?A25 | ?B25 |
| --- | --- | --- |
| \[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\] | ?C25 | ?C25 |

### cases:reach(\[green(beetle), glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], ?D25)

| ?D25 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], ?E25)

| ?E25 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:reach(\[green(beetle), blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], ?F25)

| ?F25 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle), matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], ?G25)

| ?G25 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:reach(\[matte(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], ?H25)

| ?H25 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:reach(\[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], ?I25)

| ?I25 |
| --- |
| "\[\]" |

### cases:member(paint\_test(beetle), \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:reach(\[blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], ?J25)

| ?J25 |
| --- |
| "\[\]" |

### cases:reach(\[glossy(beetle), inspect(beetle), paint\_test(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], ?K25)

| ?K25 |
| --- |
| "\[\]" |

### cases:reach(\[inspect(beetle), paint\_test(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], ?L25)

| ?L25 |
| --- |
| "\[\]" |

### cases:member(inspect(beetle), \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\])

Yes.

### cases:reach(\[paint\_test(beetle)\], \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], ?M25)

| ?M25 |
| --- |
| "\[\]" |

### cases:reach("\[\]", \[glossy(beetle), matte(beetle), blue(beetle), inspect(beetle), green(beetle), paint\_test(beetle)\], ?N25)

| ?N25 |
| --- |
| "\[\]" |

### cases:solve(\[\[never paint\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(?O25))

| ?O25 |
| --- |
| \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle), inspect(beetle)\] |

### cases:next(\[\[never paint\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?P25)

| ?P25 |
| --- |
| cases:unit(never paint\_test(beetle)) |
| cases:split(never paint\_test(beetle)) |

### cases:member("\[\]", \[\[never paint\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?Q25\], \[\[never paint\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?Q25 |
| --- |
| never paint\_test(beetle) |

### cases:member(\[?R25\], \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?S25\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?T25\], \[\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?U25\], \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?V25\], \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?W25\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:unit(never paint\_test(beetle)), \[\[never paint\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(?X25))

| ?X25 |
| --- |
| \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle), inspect(beetle)\] |

### cases:branch(\[\[never paint\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), cases:open(?Y25))

| ?Y25 |
| --- |
| \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle), inspect(beetle)\] |

### cases:assume(\[\[never paint\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), ?Z25)

| ?Z25 |
| --- |
| \[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:assume(\[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), ?A26)

| ?A26 |
| --- |
| \[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never paint\_test(beetle), \[inspect(beetle), never paint\_test(beetle)\])

Yes.

### cases:assume(\[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), ?B26)

| ?B26 |
| --- |
| \[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:assume(\[\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), ?C26)

| ?C26 |
| --- |
| \[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), ?D26)

| ?D26 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:assume(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), ?E26)

| ?E26 |
| --- |
| \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never paint\_test(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never green(beetle), never glossy(beetle)\], paint\_test(beetle), ?F26)

| ?F26 |
| --- |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), ?G26)

| ?G26 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never paint\_test(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never matte(beetle)\], paint\_test(beetle), ?H26)

| ?H26 |
| --- |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:solve(\[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?I26)

| ?I26 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle), inspect(beetle)\]) |

### cases:next(\[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?J26)

| ?J26 |
| --- |
| cases:split(never blue(beetle)) |

### cases:member("\[\]", \[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?K26\], \[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?L26\], \[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:split(never blue(beetle)), \[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?M26)

| ?M26 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle), inspect(beetle)\]) |

### cases:branch(\[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?N26)

| ?N26 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle), inspect(beetle)\]) |

### cases:assume(\[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?O26)

| ?O26 |
| --- |
| \[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:assume(\[\[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?P26)

| ?P26 |
| --- |
| \[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:assume(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?Q26)

| ?Q26 |
| --- |
| \[\[green(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:assume(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?R26)

| ?R26 |
| --- |
| \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never green(beetle), never glossy(beetle)\], blue(beetle), ?S26)

| ?S26 |
| --- |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?T26)

| ?T26 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(never blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Yes.

### cases:solve(\[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?U26)

| ?U26 |
| --- |
| cases:open(\[green(beetle), never matte(beetle), glossy(beetle), inspect(beetle)\]) |

### cases:next(\[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?V26)

| ?V26 |
| --- |
| cases:unit(green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?W26\], \[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?W26 |
| --- |
| green(beetle) |

### cases:member(\[?X26\], \[\[green(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?X26 |
| --- |
| green(beetle) |

### cases:member(\[?Y26\], \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:unit(green(beetle)), \[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?Z26)

| ?Z26 |
| --- |
| cases:open(\[green(beetle), never matte(beetle), glossy(beetle), inspect(beetle)\]) |

### cases:branch(\[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?A27)

| ?A27 |
| --- |
| cases:open(\[green(beetle), never matte(beetle), glossy(beetle), inspect(beetle)\]) |

### cases:assume(\[\[never green(beetle), never matte(beetle)\], \[green(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?B27)

| ?B27 |
| --- |
| \[\[never matte(beetle)\], \[inspect(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:assume(\[\[green(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?C27)

| ?C27 |
| --- |
| \[\[inspect(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:assume(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], green(beetle), never green(beetle), ?D27)

| ?D27 |
| --- |
| \[\[inspect(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never green(beetle), never glossy(beetle)\], never green(beetle), ?E27)

| ?E27 |
| --- |
| \[inspect(beetle), never glossy(beetle)\] |

### cases:solve(\[\[never matte(beetle)\], \[inspect(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?F27)

| ?F27 |
| --- |
| cases:open(\[never matte(beetle), glossy(beetle), inspect(beetle)\]) |

### cases:next(\[\[never matte(beetle)\], \[inspect(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?G27)

| ?G27 |
| --- |
| cases:unit(never matte(beetle)) |
| cases:split(never matte(beetle)) |

### cases:member("\[\]", \[\[never matte(beetle)\], \[inspect(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?H27\], \[\[never matte(beetle)\], \[inspect(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?H27 |
| --- |
| never matte(beetle) |

### cases:member(\[?I27\], \[\[inspect(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:unit(never matte(beetle)), \[\[never matte(beetle)\], \[inspect(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?J27)

| ?J27 |
| --- |
| cases:open(\[never matte(beetle), glossy(beetle), inspect(beetle)\]) |

### cases:branch(\[\[never matte(beetle)\], \[inspect(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], never matte(beetle), matte(beetle), ?K27)

| ?K27 |
| --- |
| cases:open(\[never matte(beetle), glossy(beetle), inspect(beetle)\]) |

### cases:assume(\[\[never matte(beetle)\], \[inspect(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], never matte(beetle), matte(beetle), ?L27)

| ?L27 |
| --- |
| \[\[inspect(beetle), never glossy(beetle)\], \[glossy(beetle)\]\] |

### cases:assume(\[\[inspect(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], never matte(beetle), matte(beetle), ?M27)

| ?M27 |
| --- |
| \[\[inspect(beetle), never glossy(beetle)\], \[glossy(beetle)\]\] |

### cases:member(never matte(beetle), \[inspect(beetle), never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never glossy(beetle)\], matte(beetle), ?N27)

| ?N27 |
| --- |
| \[inspect(beetle), never glossy(beetle)\] |

### cases:solve(\[\[inspect(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], ?O27)

| ?O27 |
| --- |
| cases:open(\[glossy(beetle), inspect(beetle)\]) |

### cases:next(\[\[inspect(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], ?P27)

| ?P27 |
| --- |
| cases:unit(glossy(beetle)) |
| cases:split(inspect(beetle)) |

### cases:member("\[\]", \[\[inspect(beetle), never glossy(beetle)\], \[glossy(beetle)\]\])

No.

### cases:member(\[?Q27\], \[\[inspect(beetle), never glossy(beetle)\], \[glossy(beetle)\]\])

| ?Q27 |
| --- |
| glossy(beetle) |

### cases:step(cases:unit(glossy(beetle)), \[\[inspect(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], ?R27)

| ?R27 |
| --- |
| cases:open(\[glossy(beetle), inspect(beetle)\]) |

### cases:opposite(glossy(beetle), ?S27)

| ?S27 |
| --- |
| never glossy(beetle) |

### cases:branch(\[\[inspect(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], glossy(beetle), never glossy(beetle), ?T27)

| ?T27 |
| --- |
| cases:open(\[glossy(beetle), inspect(beetle)\]) |

### cases:assume(\[\[inspect(beetle), never glossy(beetle)\], \[glossy(beetle)\]\], glossy(beetle), never glossy(beetle), ?U27)

| ?U27 |
| --- |
| \[\[inspect(beetle)\]\] |

### cases:member(glossy(beetle), \[inspect(beetle), never glossy(beetle)\])

No.

### cases:member(glossy(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[inspect(beetle), never glossy(beetle)\], never glossy(beetle), ?V27)

| ?V27 |
| --- |
| \[inspect(beetle)\] |

### cases:without(\[never glossy(beetle)\], never glossy(beetle), ?W27)

| ?W27 |
| --- |
| "\[\]" |

### cases:without("\[\]", never glossy(beetle), ?X27)

| ?X27 |
| --- |
| "\[\]" |

### cases:assume(\[\[glossy(beetle)\]\], glossy(beetle), never glossy(beetle), ?Y27)

| ?Y27 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[glossy(beetle)\])

Yes.

### cases:assume("\[\]", glossy(beetle), never glossy(beetle), ?Z27)

| ?Z27 |
| --- |
| "\[\]" |

### cases:solve(\[\[inspect(beetle)\]\], ?A28)

| ?A28 |
| --- |
| cases:open(\[inspect(beetle)\]) |

### cases:next(\[\[inspect(beetle)\]\], ?B28)

| ?B28 |
| --- |
| cases:unit(inspect(beetle)) |
| cases:split(inspect(beetle)) |

### cases:member("\[\]", \[\[inspect(beetle)\]\])

No.

### cases:member(\[?C28\], \[\[inspect(beetle)\]\])

| ?C28 |
| --- |
| inspect(beetle) |

### cases:step(cases:unit(inspect(beetle)), \[\[inspect(beetle)\]\], ?D28)

| ?D28 |
| --- |
| cases:open(\[inspect(beetle)\]) |

### cases:opposite(inspect(beetle), ?E28)

| ?E28 |
| --- |
| never inspect(beetle) |

### cases:branch(\[\[inspect(beetle)\]\], inspect(beetle), never inspect(beetle), ?F28)

| ?F28 |
| --- |
| cases:open(\[inspect(beetle)\]) |

### cases:assume(\[\[inspect(beetle)\]\], inspect(beetle), never inspect(beetle), ?G28)

| ?G28 |
| --- |
| "\[\]" |

### cases:assume("\[\]", inspect(beetle), never inspect(beetle), ?H28)

| ?H28 |
| --- |
| "\[\]" |

### cases:solve("\[\]", ?I28)

| ?I28 |
| --- |
| cases:open("\[\]") |

### cases:otherwise(cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle), inspect(beetle)\]), \[\[never blue(beetle), never glossy(beetle)\], \[never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never blue(beetle), blue(beetle), ?J28)

| ?J28 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle), inspect(beetle)\]) |

### cases:member(?K28, \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle), inspect(beetle)\])

| ?K28 |
| --- |
| never paint\_test(beetle) |
| never blue(beetle) |
| green(beetle) |
| never matte(beetle) |
| glossy(beetle) |
| inspect(beetle) |

### cases:member(?L28, \[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle), inspect(beetle)\])

| ?L28 |
| --- |
| never blue(beetle) |
| green(beetle) |
| never matte(beetle) |
| glossy(beetle) |
| inspect(beetle) |

### cases:member(?M28, \[green(beetle), never matte(beetle), glossy(beetle), inspect(beetle)\])

| ?M28 |
| --- |
| green(beetle) |
| never matte(beetle) |
| glossy(beetle) |
| inspect(beetle) |

### cases:member(?N28, \[never matte(beetle), glossy(beetle), inspect(beetle)\])

| ?N28 |
| --- |
| never matte(beetle) |
| glossy(beetle) |
| inspect(beetle) |

### cases:member(?O28, \[glossy(beetle), inspect(beetle)\])

| ?O28 |
| --- |
| glossy(beetle) |
| inspect(beetle) |

### cases:member(?P28, \[inspect(beetle)\])

| ?P28 |
| --- |
| inspect(beetle) |

### certain inspect(beetle)

Yes.

### cases:possible(inspect(beetle))

Yes.

### certain new(beetle)

Yes.

### cases:possible(new(beetle))

Yes.

### certain never old(beetle)

Yes.

### cases:possible(never old(beetle))

No.

### cases:possible(old(beetle))

Yes.

### `open_case(struct('$md:paint_test', 'beetle'), _744)`

| ?_744 |
| --- |
| \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] |

### cases:possible(paint\_test(beetle))

Yes.

### certain paint\_test(beetle)

No.

### cases:solve(\[\[never paint\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:step(cases:unit(never paint\_test(beetle)), \[\[never paint\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:branch(\[\[never paint\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never paint\_test(beetle), paint\_test(beetle), none)

No.

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:connected(green(beetle), ?R28)

| ?R28 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:reach(\[green(beetle)\], "\[\]", ?S28)

| ?S28 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", "\[\]", ?T28, ?U28, ?V28)

| ?T28 | ?U28 | ?V28 |
| --- | --- | --- |
| \[paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...W28]` | ?W28 |

### cases:known(\[green(beetle), blue(beetle)\], "\[\]")

No.

### cases:atoms(\[green(beetle), blue(beetle)\], "\[\]", ?X28)

| ?X28 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:atoms(\[blue(beetle)\], "\[\]", ?Y28)

| ?Y28 |
| --- |
| \[blue(beetle)\] |

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", \[green(beetle), blue(beetle)\], ?Z28, ?A29, ?B29)

| ?Z28 | ?A29 | ?B29 |
| --- | --- | --- |
| \[paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...C29]` | ?C29 |

### cases:atoms(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\], ?D29)

| ?D29 |
| --- |
| \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle), never glossy(beetle)\], \[green(beetle), blue(beetle)\], ?E29)

| ?E29 |
| --- |
| \[green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[green(beetle), blue(beetle)\], ?F29)

| ?F29 |
| --- |
| \[glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), blue(beetle)\], ?G29)

| ?G29 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:collect(\[\[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], "\[\]", \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?H29, ?I29, ?J29)

| ?H29 | ?I29 | ?J29 |
| --- | --- | --- |
| \[paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], ...K29]` | ?K29 |

### cases:atoms(\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?L29)

| ?L29 |
| --- |
| \[paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never green(beetle), never matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?M29)

| ?M29 |
| --- |
| \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?N29)

| ?N29 |
| --- |
| \[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?O29)

| ?O29 |
| --- |
| \[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:collect("\[\]", "\[\]", \[paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?P29, ?Q29, ?R29)

| ?P29 | ?Q29 | ?R29 |
| --- | --- | --- |
| \[paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?S29 | ?S29 |

### cases:reach(\[paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[green(beetle)\], ?T29)

| ?T29 |
| --- |
| \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(paint\_test(beetle), \[green(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[green(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?U29, ?V29, ?W29)

| ?U29 | ?V29 | ?W29 |
| --- | --- | --- |
| \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], ...X29]` | ?X29 |

### cases:known(\[inspect(beetle), never paint\_test(beetle)\], \[green(beetle)\])

No.

### cases:member(inspect(beetle), \[green(beetle)\])

No.

### cases:atoms(\[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?Y29)

| ?Y29 |
| --- |
| \[inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never paint\_test(beetle)\], \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?Z29)

| ?Z29 |
| --- |
| \[paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?A30)

| ?A30 |
| --- |
| \[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:collect(\[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[green(beetle)\], \[inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?B30, ?C30, ?D30)

| ?B30 | ?C30 | ?D30 |
| --- | --- | --- |
| \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], ...E30]` | ?E30 |

### cases:known(\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[green(beetle)\])

No.

### cases:member(blue(beetle), \[green(beetle)\])

No.

### cases:member(glossy(beetle), \[green(beetle)\])

No.

### cases:atoms(\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?F30)

| ?F30 |
| --- |
| \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle), never glossy(beetle)\], \[inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?G30)

| ?G30 |
| --- |
| \[blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never glossy(beetle)\], \[inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?H30)

| ?H30 |
| --- |
| \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?I30)

| ?I30 |
| --- |
| \[inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:collect(\[\[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[green(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?J30, ?K30, ?L30)

| ?J30 | ?K30 | ?L30 |
| --- | --- | --- |
| \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?M30 | ?M30 |

### cases:known(\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle)\])

Yes.

### cases:member(matte(beetle), \[green(beetle)\])

No.

### cases:collect("\[\]", \[green(beetle)\], \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?N30, ?O30, ?P30)

| ?N30 | ?O30 | ?P30 |
| --- | --- | --- |
| \[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?Q30 | ?Q30 |

### cases:reach(\[paint\_test(beetle), blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[paint\_test(beetle), green(beetle)\], ?R30)

| ?R30 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(paint\_test(beetle), \[paint\_test(beetle), green(beetle)\])

Yes.

### cases:reach(\[blue(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[paint\_test(beetle), green(beetle)\], ?S30)

| ?S30 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[paint\_test(beetle), green(beetle)\])

No.

### cases:collect(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[paint\_test(beetle), green(beetle)\], \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?T30, ?U30, ?V30)

| ?T30 | ?U30 | ?V30 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], ...W30]` | ?W30 |

### cases:known(\[green(beetle), blue(beetle)\], \[paint\_test(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[paint\_test(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[paint\_test(beetle), green(beetle)\], \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?X30, ?Y30, ?Z30)

| ?X30 | ?Y30 | ?Z30 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], ...A31]` | ?A31 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[paint\_test(beetle), green(beetle)\])

No.

### cases:member(inspect(beetle), \[paint\_test(beetle), green(beetle)\])

No.

### cases:member(matte(beetle), \[paint\_test(beetle), green(beetle)\])

No.

### cases:atoms(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?B31)

| ?B31 |
| --- |
| \[inspect(beetle), blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never blue(beetle), never matte(beetle)\], \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?C31)

| ?C31 |
| --- |
| \[blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[never matte(beetle)\], \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?D31)

| ?D31 |
| --- |
| \[matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms("\[\]", \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?E31)

| ?E31 |
| --- |
| \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:collect(\[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[paint\_test(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?F31, ?G31, ?H31)

| ?F31 | ?G31 | ?H31 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?I31 | ?I31 |

### cases:known(\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), green(beetle)\])

Yes.

### cases:member(glossy(beetle), \[paint\_test(beetle), green(beetle)\])

No.

### cases:collect("\[\]", \[paint\_test(beetle), green(beetle)\], \[inspect(beetle), blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?J31, ?K31, ?L31)

| ?J31 | ?K31 | ?L31 |
| --- | --- | --- |
| \[inspect(beetle), blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?M31 | ?M31 |

### cases:reach(\[inspect(beetle), blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[blue(beetle), paint\_test(beetle), green(beetle)\], ?N31)

| ?N31 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[blue(beetle), paint\_test(beetle), green(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], \[blue(beetle), paint\_test(beetle), green(beetle)\], \[blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?O31, ?P31, ?Q31)

| ?O31 | ?P31 | ?Q31 |
| --- | --- | --- |
| \[blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?R31 | ?R31 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:member(blue(beetle), \[blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:member(matte(beetle), \[blue(beetle), paint\_test(beetle), green(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], \[blue(beetle), paint\_test(beetle), green(beetle)\], \[blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?S31, ?T31, ?U31)

| ?S31 | ?T31 | ?U31 |
| --- | --- | --- |
| \[blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?V31 | ?V31 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:member(glossy(beetle), \[blue(beetle), paint\_test(beetle), green(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never paint\_test(beetle)\]\], \[blue(beetle), paint\_test(beetle), green(beetle)\], \[blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?W31, ?X31, ?Y31)

| ?W31 | ?X31 | ?Y31 |
| --- | --- | --- |
| \[blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?Z31 | ?Z31 |

### cases:known(\[inspect(beetle), never paint\_test(beetle)\], \[blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:member(paint\_test(beetle), \[blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[blue(beetle), paint\_test(beetle), green(beetle)\], \[blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?A32, ?B32, ?C32)

| ?A32 | ?B32 | ?C32 |
| --- | --- | --- |
| \[blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?D32 | ?D32 |

### cases:reach(\[blue(beetle), matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], ?E32)

| ?E32 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:reach(\[matte(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], ?F32)

| ?F32 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(matte(beetle), \[inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?G32, ?H32, ?I32)

| ?G32 | ?H32 | ?I32 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...J32]` | ?J32 |

### cases:known(\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?K32, ?L32, ?M32)

| ?K32 | ?L32 | ?M32 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | `[[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], ...N32]` | ?N32 |

### cases:known(\[matte(beetle), glossy(beetle)\], \[inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

No.

### cases:member(glossy(beetle), \[inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

No.

### cases:atoms(\[matte(beetle), glossy(beetle)\], \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?O32)

| ?O32 |
| --- |
| \[matte(beetle), glossy(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:atoms(\[glossy(beetle)\], \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?P32)

| ?P32 |
| --- |
| \[glossy(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] |

### cases:collect(\[\[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], \[matte(beetle), glossy(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?Q32, ?R32, ?S32)

| ?Q32 | ?R32 | ?S32 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?T32 | ?T32 |

### cases:known(\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.
Yes.

### cases:member(paint\_test(beetle), \[inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], \[matte(beetle), glossy(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?U32, ?V32, ?W32)

| ?U32 | ?V32 | ?W32 |
| --- | --- | --- |
| \[matte(beetle), glossy(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?X32 | ?X32 |

### cases:reach(\[matte(beetle), glossy(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], ?Y32)

| ?Y32 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:reach(\[glossy(beetle), glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], ?Z32)

| ?Z32 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

No.

### cases:collect(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?A33, ?B33, ?C33)

| ?A33 | ?B33 | ?C33 |
| --- | --- | --- |
| \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?D33 | ?D33 |

### cases:known(\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.
Yes.

### cases:member(inspect(beetle), \[matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:member(green(beetle), \[matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?E33, ?F33, ?G33)

| ?E33 | ?F33 | ?G33 |
| --- | --- | --- |
| \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?H33 | ?H33 |

### cases:known(\[matte(beetle), glossy(beetle)\], \[matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:collect(\[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?I33, ?J33, ?K33)

| ?I33 | ?J33 | ?K33 |
| --- | --- | --- |
| \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?L33 | ?L33 |

### cases:known(\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.
Yes.

### cases:member(paint\_test(beetle), \[matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:member(blue(beetle), \[matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:collect("\[\]", \[matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], ?M33, ?N33, ?O33)

| ?M33 | ?N33 | ?O33 |
| --- | --- | --- |
| \[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\] | ?P33 | ?P33 |

### cases:reach(\[glossy(beetle), inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], ?Q33)

| ?Q33 |
| --- |
| "\[\]" |

### cases:member(glossy(beetle), \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:reach(\[inspect(beetle), paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], ?R33)

| ?R33 |
| --- |
| "\[\]" |

### cases:member(inspect(beetle), \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:reach(\[paint\_test(beetle), green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], ?S33)

| ?S33 |
| --- |
| "\[\]" |

### cases:member(paint\_test(beetle), \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:reach(\[green(beetle), matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], ?T33)

| ?T33 |
| --- |
| "\[\]" |

### cases:member(green(beetle), \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:reach(\[matte(beetle), inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], ?U33)

| ?U33 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:reach(\[inspect(beetle), green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], ?V33)

| ?V33 |
| --- |
| "\[\]" |

### cases:reach(\[green(beetle), glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], ?W33)

| ?W33 |
| --- |
| "\[\]" |

### cases:reach(\[glossy(beetle), green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], ?X33)

| ?X33 |
| --- |
| "\[\]" |

### cases:reach(\[green(beetle), blue(beetle)\], \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], ?Y33)

| ?Y33 |
| --- |
| "\[\]" |

### cases:reach(\[blue(beetle)\], \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], ?Z33)

| ?Z33 |
| --- |
| "\[\]" |

### cases:member(blue(beetle), \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\])

Yes.

### cases:reach("\[\]", \[glossy(beetle), matte(beetle), inspect(beetle), blue(beetle), paint\_test(beetle), green(beetle)\], ?A34)

| ?A34 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:next(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?B34)

| ?B34 |
| --- |
| cases:unit(never green(beetle)) |
| cases:split(never green(beetle)) |

### cases:member("\[\]", \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?C34\], \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?C34 |
| --- |
| never green(beetle) |

### cases:member(\[?D34\], \[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?E34\], \[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?F34\], \[\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?G34\], \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?H34\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:unit(never green(beetle)), \[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:opposite(never green(beetle), ?I34)

| ?I34 |
| --- |
| green(beetle) |

### cases:branch(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), none)

No.

### cases:assume(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?J34)

| ?J34 |
| --- |
| \[\[blue(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[never green(beetle)\])

Yes.

### cases:member(never green(beetle), "\[\]")

No.

### cases:assume(\[\[green(beetle), blue(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?K34)

| ?K34 |
| --- |
| \[\[blue(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[green(beetle), blue(beetle)\])

No.

### cases:member(never green(beetle), \[blue(beetle)\])

No.

### cases:without(\[green(beetle), blue(beetle)\], green(beetle), ?L34)

| ?L34 |
| --- |
| \[blue(beetle)\] |

### cases:without(\[blue(beetle)\], green(beetle), ?M34)

| ?M34 |
| --- |
| \[blue(beetle)\] |

### cases:without("\[\]", green(beetle), ?N34)

| ?N34 |
| --- |
| "\[\]" |

### cases:assume(\[\[inspect(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?O34)

| ?O34 |
| --- |
| \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Yes.

### cases:member(never green(beetle), \[never green(beetle), never glossy(beetle)\])

Yes.

### cases:member(never green(beetle), \[never glossy(beetle)\])

No.

### cases:assume(\[\[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?P34)

| ?P34 |
| --- |
| \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

Yes.

### cases:member(never green(beetle), \[never green(beetle), never matte(beetle)\])

Yes.

### cases:member(never green(beetle), \[never matte(beetle)\])

No.

### cases:assume(\[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?Q34)

| ?Q34 |
| --- |
| \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[inspect(beetle), never paint\_test(beetle)\])

No.

### cases:member(never green(beetle), \[never paint\_test(beetle)\])

No.

### cases:without(\[inspect(beetle), never paint\_test(beetle)\], green(beetle), ?R34)

| ?R34 |
| --- |
| \[inspect(beetle), never paint\_test(beetle)\] |

### cases:without(\[never paint\_test(beetle)\], green(beetle), ?S34)

| ?S34 |
| --- |
| \[never paint\_test(beetle)\] |

### cases:assume(\[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?T34)

| ?T34 |
| --- |
| \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

No.

### cases:member(never green(beetle), \[never blue(beetle), never glossy(beetle)\])

No.

### cases:without(\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], green(beetle), ?U34)

| ?U34 |
| --- |
| \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |

### cases:without(\[never blue(beetle), never glossy(beetle)\], green(beetle), ?V34)

| ?V34 |
| --- |
| \[never blue(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], green(beetle), ?W34)

| ?W34 |
| --- |
| \[never glossy(beetle)\] |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?X34)

| ?X34 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

No.

### cases:member(never green(beetle), \[never blue(beetle), never matte(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never matte(beetle)\], green(beetle), ?Y34)

| ?Y34 |
| --- |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:without(\[never blue(beetle), never matte(beetle)\], green(beetle), ?Z34)

| ?Z34 |
| --- |
| \[never blue(beetle), never matte(beetle)\] |

### cases:without(\[never matte(beetle)\], green(beetle), ?A35)

| ?A35 |
| --- |
| \[never matte(beetle)\] |

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], never green(beetle), green(beetle), ?B35)

| ?B35 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(never green(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(never green(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], green(beetle), ?C35)

| ?C35 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], green(beetle), ?D35)

| ?D35 |
| --- |
| \[glossy(beetle)\] |

### cases:assume("\[\]", never green(beetle), green(beetle), ?E35)

| ?E35 |
| --- |
| "\[\]" |

### cases:solve(\[\[blue(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?F35)

| ?F35 |
| --- |
| cases:open(\[blue(beetle), inspect(beetle), paint\_test(beetle), matte(beetle)\]) |

### cases:next(\[\[blue(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?G35)

| ?G35 |
| --- |
| cases:unit(blue(beetle)) |
| cases:split(blue(beetle)) |

### cases:member("\[\]", \[\[blue(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?H35\], \[\[blue(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

| ?H35 |
| --- |
| blue(beetle) |

### cases:step(cases:unit(blue(beetle)), \[\[blue(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?I35)

| ?I35 |
| --- |
| cases:open(\[blue(beetle), inspect(beetle), paint\_test(beetle), matte(beetle)\]) |

### cases:opposite(blue(beetle), ?J35)

| ?J35 |
| --- |
| never blue(beetle) |

### cases:branch(\[\[blue(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?K35)

| ?K35 |
| --- |
| cases:open(\[blue(beetle), inspect(beetle), paint\_test(beetle), matte(beetle)\]) |

### cases:assume(\[\[blue(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?L35)

| ?L35 |
| --- |
| \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:assume(\[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?M35)

| ?M35 |
| --- |
| \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[inspect(beetle), never paint\_test(beetle)\])

No.

### cases:member(blue(beetle), \[never paint\_test(beetle)\])

No.

### cases:without(\[inspect(beetle), never paint\_test(beetle)\], never blue(beetle), ?N35)

| ?N35 |
| --- |
| \[inspect(beetle), never paint\_test(beetle)\] |

### cases:without(\[never paint\_test(beetle)\], never blue(beetle), ?O35)

| ?O35 |
| --- |
| \[never paint\_test(beetle)\] |

### cases:assume(\[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?P35)

| ?P35 |
| --- |
| \[\[paint\_test(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

No.

### cases:without(\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], never blue(beetle), ?Q35)

| ?Q35 |
| --- |
| \[paint\_test(beetle), never glossy(beetle)\] |

### cases:assume(\[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], blue(beetle), never blue(beetle), ?R35)

| ?R35 |
| --- |
| \[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

No.

### cases:without(\[inspect(beetle), never blue(beetle), never matte(beetle)\], never blue(beetle), ?S35)

| ?S35 |
| --- |
| \[inspect(beetle), never matte(beetle)\] |

### cases:solve(\[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?T35)

| ?T35 |
| --- |
| cases:open(\[inspect(beetle), paint\_test(beetle), matte(beetle)\]) |

### cases:next(\[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?U35)

| ?U35 |
| --- |
| cases:split(inspect(beetle)) |

### cases:member("\[\]", \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[paint\_test(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member("\[\]", \[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?V35\], \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?W35\], \[\[paint\_test(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:member(\[?X35\], \[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:split(inspect(beetle)), \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?Y35)

| ?Y35 |
| --- |
| cases:open(\[inspect(beetle), paint\_test(beetle), matte(beetle)\]) |

### cases:branch(\[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], inspect(beetle), never inspect(beetle), ?Z35)

| ?Z35 |
| --- |
| cases:open(\[inspect(beetle), paint\_test(beetle), matte(beetle)\]) |

### cases:assume(\[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], inspect(beetle), never inspect(beetle), ?A36)

| ?A36 |
| --- |
| \[\[paint\_test(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[inspect(beetle), never paint\_test(beetle)\])

Yes.

### cases:member(inspect(beetle), \[never paint\_test(beetle)\])

No.

### cases:assume(\[\[paint\_test(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], inspect(beetle), never inspect(beetle), ?B36)

| ?B36 |
| --- |
| \[\[paint\_test(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[paint\_test(beetle), never glossy(beetle)\])

No.

### cases:member(inspect(beetle), \[never glossy(beetle)\])

No.

### cases:without(\[paint\_test(beetle), never glossy(beetle)\], never inspect(beetle), ?C36)

| ?C36 |
| --- |
| \[paint\_test(beetle), never glossy(beetle)\] |

### cases:without(\[never glossy(beetle)\], never inspect(beetle), ?D36)

| ?D36 |
| --- |
| \[never glossy(beetle)\] |

### cases:without("\[\]", never inspect(beetle), ?E36)

| ?E36 |
| --- |
| "\[\]" |

### cases:assume(\[\[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], inspect(beetle), never inspect(beetle), ?F36)

| ?F36 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[inspect(beetle), never matte(beetle)\])

Yes.

### cases:member(inspect(beetle), \[never matte(beetle)\])

No.

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], inspect(beetle), never inspect(beetle), ?G36)

| ?G36 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(inspect(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(inspect(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], never inspect(beetle), ?H36)

| ?H36 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], never inspect(beetle), ?I36)

| ?I36 |
| --- |
| \[glossy(beetle)\] |

### cases:solve(\[\[paint\_test(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?J36)

| ?J36 |
| --- |
| cases:open(\[paint\_test(beetle), matte(beetle)\]) |

### cases:next(\[\[paint\_test(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?K36)

| ?K36 |
| --- |
| cases:split(paint\_test(beetle)) |

### cases:member("\[\]", \[\[paint\_test(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No.

### cases:member(\[?L36\], \[\[paint\_test(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

No answers.

### cases:step(cases:split(paint\_test(beetle)), \[\[paint\_test(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?M36)

| ?M36 |
| --- |
| cases:open(\[paint\_test(beetle), matte(beetle)\]) |

### cases:opposite(paint\_test(beetle), ?N36)

| ?N36 |
| --- |
| never paint\_test(beetle) |

### cases:branch(\[\[paint\_test(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], paint\_test(beetle), never paint\_test(beetle), ?O36)

| ?O36 |
| --- |
| cases:open(\[paint\_test(beetle), matte(beetle)\]) |

### cases:assume(\[\[paint\_test(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], paint\_test(beetle), never paint\_test(beetle), ?P36)

| ?P36 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(paint\_test(beetle), \[paint\_test(beetle), never glossy(beetle)\])

Yes.

### cases:member(paint\_test(beetle), \[never glossy(beetle)\])

No.

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], paint\_test(beetle), never paint\_test(beetle), ?Q36)

| ?Q36 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:member(paint\_test(beetle), \[matte(beetle), glossy(beetle)\])

No.

### cases:member(paint\_test(beetle), \[glossy(beetle)\])

No.

### cases:without(\[matte(beetle), glossy(beetle)\], never paint\_test(beetle), ?R36)

| ?R36 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:without(\[glossy(beetle)\], never paint\_test(beetle), ?S36)

| ?S36 |
| --- |
| \[glossy(beetle)\] |

### cases:without("\[\]", never paint\_test(beetle), ?T36)

| ?T36 |
| --- |
| "\[\]" |

### cases:assume("\[\]", paint\_test(beetle), never paint\_test(beetle), ?U36)

| ?U36 |
| --- |
| "\[\]" |

### cases:solve(\[\[matte(beetle), glossy(beetle)\]\], ?V36)

| ?V36 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:next(\[\[matte(beetle), glossy(beetle)\]\], ?W36)

| ?W36 |
| --- |
| cases:split(matte(beetle)) |

### cases:step(cases:split(matte(beetle)), \[\[matte(beetle), glossy(beetle)\]\], ?X36)

| ?X36 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:opposite(matte(beetle), ?Y36)

| ?Y36 |
| --- |
| never matte(beetle) |

### cases:branch(\[\[matte(beetle), glossy(beetle)\]\], matte(beetle), never matte(beetle), ?Z36)

| ?Z36 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:assume(\[\[matte(beetle), glossy(beetle)\]\], matte(beetle), never matte(beetle), ?A37)

| ?A37 |
| --- |
| "\[\]" |

### cases:member(matte(beetle), \[matte(beetle), glossy(beetle)\])

Yes.

### cases:member(matte(beetle), \[glossy(beetle)\])

No.

### cases:assume("\[\]", matte(beetle), never matte(beetle), ?B37)

| ?B37 |
| --- |
| "\[\]" |

### cases:otherwise(cases:open(\[matte(beetle)\]), \[\[matte(beetle), glossy(beetle)\]\], matte(beetle), never matte(beetle), ?C37)

| ?C37 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:otherwise(cases:open(\[paint\_test(beetle), matte(beetle)\]), \[\[paint\_test(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], paint\_test(beetle), never paint\_test(beetle), ?D37)

| ?D37 |
| --- |
| cases:open(\[paint\_test(beetle), matte(beetle)\]) |

### cases:otherwise(cases:open(\[inspect(beetle), paint\_test(beetle), matte(beetle)\]), \[\[inspect(beetle), never paint\_test(beetle)\], \[paint\_test(beetle), never glossy(beetle)\], \[inspect(beetle), never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], inspect(beetle), never inspect(beetle), ?E37)

| ?E37 |
| --- |
| cases:open(\[inspect(beetle), paint\_test(beetle), matte(beetle)\]) |
