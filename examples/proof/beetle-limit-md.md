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

### cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

Clause 15, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(never matte(beetle), \[inspect(beetle), never green(beetle), never matte(beetle)\])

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

### cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 16, line 36:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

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

### cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 17, line 41:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(never matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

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

Clause 53:

| `A` | `Case` | `Cs` | `Ls` |
| --- | --- | --- | --- |
| inspect(beetle) | \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\] | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\] |

- cases:possible(inspect(beetle))
- cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(\[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]))
- cases:shown(\[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\], \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\])

### cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 35:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| inspect(beetle) | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | never inspect(beetle) | ?A |

- `once(or(unify(struct('$md:inspect', 'beetle'), never(never(struct('$md:inspect', 'beetle')))), and(not_unify(struct('$md:inspect', 'beetle'), never(A)), unify(never(struct('$md:inspect', 'beetle')), never(struct('$md:inspect', 'beetle'))))))`
- cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 36:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[inspect(beetle)\] | \[never inspect(beetle)\] | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | `all(struct('$md:inspect', 'beetle'))` | `old(never(struct('$md:inspect', 'beetle')))` | ?B | ?C | ?D | ?E | ?F | ?G | ?H | ?I | ?J | ?K | ?L | ?M | ?N | ?O | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\] | `all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | ?P | ?Q | ?R | ?S | ?T | ?U | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\] | `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | ?V | ?W | ?X | ?Y | \[never inspect(beetle), inspect(beetle)\] | `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))` | ?Z | ?A1 | ?B1 | ?C1 | ?D1 | ?E1 | ?F1 | ?G1 | ?H1 | ?I1 | \[blue(beetle), glossy(beetle), green(beetle), green(beetle), matte(beetle), matte(beetle)\] | `all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle'))` | ?J1 | ?K1 | ?L1 | ?M1 | ?N1 | ?O1 | \[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\] |

- `univ(all(struct('$md:inspect', 'beetle')), ['all', struct('$md:inspect', 'beetle')])`
- `univ(old(never(struct('$md:inspect', 'beetle'))), ['old', never(struct('$md:inspect', 'beetle'))])`
- `findall_sorted(B, and(functor(all(struct('$md:inspect', 'beetle')), C, D), struct('amounts:upto', D, E), arg(E, all(struct('$md:inspect', 'beetle')), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(never(struct('$md:inspect', 'beetle'))), L, M), struct('amounts:upto', M, N), arg(N, old(never(struct('$md:inspect', 'beetle'))), O), identical(K, O)), [])), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['all', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(P, and(functor(all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), Q, R), struct('amounts:upto', R, S), arg(S, all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), U), not_identical(P, U))))), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(F, or(and(functor(old(never(struct('$md:inspect', 'beetle'))), V, W), struct('amounts:upto', W, E), arg(E, old(never(struct('$md:inspect', 'beetle'))), F)), and(functor(all(struct('$md:inspect', 'beetle')), X, Y), struct('amounts:upto', Y, E), arg(E, all(struct('$md:inspect', 'beetle')), F))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `findall_sorted(Z, and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), I1), identical(I1, Z)), [])), [struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')])`
- `univ(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall(J1, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')), K1, L1), struct('amounts:upto', L1, M1), arg(M1, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')), J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:matte', 'beetle')), O1), not_identical(J1, O1))))), [struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 38:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[glossy(beetle), green(beetle), matte(beetle)\] | \[never inspect(beetle), inspect(beetle)\] | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\] | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])` | ?P1 | ?Q1 | ?R1 | ?S1 | ?T1 | ?U1 |

- cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `findall(P1, or(and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), P1)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), P1))), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 36:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\] | \[never inspect(beetle), inspect(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | `all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))` | `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))` | ?V1 | ?W1 | ?X1 | ?Y1 | ?Z1 | ?A2 | ?B2 | ?C2 | ?D2 | ?E2 | ?F2 | ?G2 | ?H2 | ?I2 | \[\[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])` | ?J2 | ?K2 | ?L2 | ?M2 | ?N2 | ?O2 | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])` | ?P2 | ?Q2 | ?R2 | ?S2 | \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\] | `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))` | ?T2 | ?U2 | ?V2 | ?W2 | ?X2 | ?Y2 | ?Z2 | ?A3 | ?B3 | ?C3 | \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')))` | ?D3 | ?E3 | ?F3 | ?G3 | ?H3 | ?I3 | \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\] |

- `univ(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `univ(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), ['old', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `findall_sorted(V1, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), W1, X1), struct('amounts:upto', X1, Y1), arg(Y1, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), Z1), struct('cases:helps', Z1, V1), univ(A2, ['c', ...V1]), findall(1, and(functor(A2, B2, C2), struct('amounts:upto', C2, D2), arg(D2, A2, E2), functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), F2, G2), struct('amounts:upto', G2, H2), arg(H2, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), I2), identical(E2, I2)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `findall(J2, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), K2, L2), struct('amounts:upto', L2, M2), arg(M2, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), J2), once(or(eq(M2, 1), and(is(N2, sub(M2, 1)), arg(N2, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), O2), not_identical(J2, O2))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `findall(Z1, or(and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), P2, Q2), struct('amounts:upto', Q2, Y1), arg(Y1, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), Z1)), and(functor(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), R2, S2), struct('amounts:upto', S2, Y1), arg(Y1, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), Z1))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall_sorted(T2, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), U2, V2), struct('amounts:upto', V2, Y1), arg(Y1, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), V1), univ(A2, ['c', ...V1]), functor(A2, W2, X2), struct('amounts:upto', X2, D2), arg(D2, A2, E2), once(or(unify(E2, never(T2)), and(not_unify(E2, never(Y2)), unify(T2, never(E2))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), Z2, A3), struct('amounts:upto', A3, B3), arg(B3, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), C3), identical(C3, T2)), [])), [never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `findall(D3, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), E3, F3), struct('amounts:upto', F3, G3), arg(G3, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), D3), once(or(eq(G3, 1), and(is(H3, sub(G3, 1)), arg(H3, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), I3), not_identical(D3, I3))))), [never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 38:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | \[never glossy(beetle), never green(beetle), never matte(beetle)\] | \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | "\[\]" | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])` | more | ?J3 | ?K3 | ?L3 | ?M3 | ?N3 | ?O3 |

- cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(J3, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), J3)), and(functor('more', N3, O3), struct('amounts:upto', O3, M3), arg(M3, 'more', J3))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], "\[\]")

Clause 36:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\] | \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\] | "\[\]" | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')))` | `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))` | ?P3 | ?Q3 | ?R3 | ?S3 | ?T3 | ?U3 | ?V3 | ?W3 | ?X3 | ?Y3 | ?Z3 | ?A4 | ?B4 | ?C4 | "\[\]" | all | ?D4 | ?E4 | ?F4 | ?G4 | ?H4 | ?I4 | "\[\]" | set | ?J4 | ?K4 | ?L4 | ?M4 | \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\] | `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')))` | ?N4 | ?O4 | ?P4 | ?Q4 | ?R4 | ?S4 | ?T4 | ?U4 | ?V4 | ?W4 | "\[\]" | all | ?X4 | ?Y4 | ?Z4 | ?A5 | ?B5 | ?C5 | "\[\]" |

- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `univ(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), ['old', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall_sorted(P3, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), Q3, R3), struct('amounts:upto', R3, S3), arg(S3, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), T3), struct('cases:helps', T3, P3), univ(U3, ['c', ...P3]), findall(1, and(functor(U3, V3, W3), struct('amounts:upto', W3, X3), arg(X3, U3, Y3), functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), Z3, A4), struct('amounts:upto', A4, B4), arg(B4, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), C4), identical(Y3, C4)), [])), [])`
- `univ('all', ['all'])`
- `findall(D4, and(functor('all', E4, F4), struct('amounts:upto', F4, G4), arg(G4, 'all', D4), once(or(eq(G4, 1), and(is(H4, sub(G4, 1)), arg(H4, 'all', I4), not_identical(D4, I4))))), [])`
- `univ('set', ['set'])`
- `findall(T3, or(and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), J4, K4), struct('amounts:upto', K4, S3), arg(S3, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), T3)), and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), L4, M4), struct('amounts:upto', M4, S3), arg(S3, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), T3))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `findall_sorted(N4, and(functor('set', O4, P4), struct('amounts:upto', P4, S3), arg(S3, 'set', P3), univ(U3, ['c', ...P3]), functor(U3, Q4, R4), struct('amounts:upto', R4, X3), arg(X3, U3, Y3), once(or(unify(Y3, never(N4)), and(not_unify(Y3, never(S4)), unify(N4, never(Y3))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), T4, U4), struct('amounts:upto', U4, V4), arg(V4, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), W4), identical(W4, N4)), [])), [])`
- `univ('all', ['all'])`
- `findall(X4, and(functor('all', Y4, Z4), struct('amounts:upto', Z4, A5), arg(A5, 'all', X4), once(or(eq(A5, 1), and(is(B5, sub(A5, 1)), arg(B5, 'all', C5), not_identical(X4, C5))))), [])`
- cases:further("\[\]", \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], "\[\]", "\[\]")

### cases:shown(\[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\], \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\])

Clause 55:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\] | \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\] | `old(never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle')))` | ?D5 | ?E5 | ?F5 | ?G5 | ?H5 | ?I5 | ?J5 | ?K5 | ?L5 | ?M5 | ?N5 | ?O5 | ?P5 | ?Q5 | ?R5 | ?S5 | ?T5 | ?U5 | ?V5 | ?W5 | ?X5 | ?Y5 | ?Z5 | ?A6 | ?B6 | ?C6 | "\[\]" | all | ?D6 | ?E6 | ?F6 | ?G6 | ?H6 | ?I6 | "\[\]" |

- `univ(old(never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), ['old', never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))])`
- `findall_sorted(D5, and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), E5, F5), struct('amounts:upto', F5, G5), arg(G5, old(never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), H5), once(or(unify(H5, never(I5)), and(not_unify(H5, never(J5)), unify(I5, never(H5))))), struct('cases:clause', I5, K5), univ(L5, ['c', ...K5]), functor(L5, M5, N5), struct('amounts:upto', N5, O5), arg(O5, L5, D5), findall(1, and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), P5, Q5), struct('amounts:upto', Q5, R5), arg(R5, old(never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), S5), identical(S5, D5)), []), findall(1, and(functor(L5, T5, U5), struct('amounts:upto', U5, V5), arg(V5, L5, W5), not_identical(W5, D5), once(or(unify(W5, never(X5)), and(not_unify(W5, never(Y5)), unify(X5, never(W5))))), findall(1, and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), Z5, A6), struct('amounts:upto', A6, B6), arg(B6, old(never(struct('$md:inspect', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), C6), identical(C6, X5)), []), not(struct('cases:settled', X5))), [])), [])`
- `univ('all', ['all'])`
- `findall(D6, and(functor('all', E6, F6), struct('amounts:upto', F6, G6), arg(G6, 'all', D6), once(or(eq(G6, 1), and(is(H6, sub(G6, 1)), arg(H6, 'all', I6), not_identical(D6, I6))))), [])`
- cases:completed("\[\]", \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\], \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\])

## Derived facts

### question 1(?J6)

No answers.

### cases:possible(?J6)

| ?J6 |
| --- |
| green(beetle) |
| blue(beetle) |
| matte(beetle) |
| glossy(beetle) |
| inspect(beetle) |

### cases:clause(?J6, ?K6)

| ?J6 | ?K6 |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| matte(beetle) | \[matte(beetle), glossy(beetle)\] |
| glossy(beetle) | \[matte(beetle), glossy(beetle)\] |
| inspect(beetle) | \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| never green(beetle) | \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| never matte(beetle) | \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| inspect(beetle) | \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| never green(beetle) | \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| never glossy(beetle) | \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| inspect(beetle) | \[inspect(beetle), never blue(beetle), never matte(beetle)\] |
| never blue(beetle) | \[inspect(beetle), never blue(beetle), never matte(beetle)\] |
| never matte(beetle) | \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### inspect(?J6)

No answers.

### cases:denial(?J6)

No answers.

### question 2(?J6, ?K6)

| ?J6 | ?K6 |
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

### cases:relevant(inspect(beetle), ?D)

| ?D |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], ?E)

| ?E |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### amounts:upto(1, ?F)

| ?F |
| --- |
| 1 |

### cases:helps(inspect(beetle), ?G)

| ?G |
| --- |
| \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:settled(inspect(beetle))

No.

### cases:clause(inspect(beetle), \[inspect(beetle)\])

No.

### cases:clause(inspect(beetle), ?H)

| ?H |
| --- |
| \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### amounts:upto(3, ?I)

| ?I |
| --- |
| 1 |
| 2 |
| 3 |

### amounts:upto(2, ?J)

| ?J |
| --- |
| 1 |
| 2 |

### cases:settled(never green(beetle))

No.

### cases:clause(never green(beetle), \[never green(beetle)\])

No.

### cases:clause(green(beetle), ?_10)

| ?_10 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(never matte(beetle))

No.

### cases:clause(never matte(beetle), \[never matte(beetle)\])

No.

### cases:clause(matte(beetle), ?_10)

| ?_10 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:settled(never glossy(beetle))

No.

### cases:clause(never glossy(beetle), \[never glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?_10)

| ?_10 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_10)

| ?_10 |
| --- |
| \[green(beetle), blue(beetle)\] |

### amounts:upto(6, ?L)

| ?L |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |

### amounts:upto(5, ?M)

| ?M |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |

### amounts:upto(4, ?N)

| ?N |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |

### cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\]\], ?O)

| ?O |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never inspect(beetle), inspect(beetle)\], ?P)

| ?P |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:helps(blue(beetle), ?Q)

| ?Q |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(blue(beetle))

No.

### cases:clause(blue(beetle), \[blue(beetle)\])

No.

### cases:clause(blue(beetle), ?R)

| ?R |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(green(beetle))

No.

### cases:clause(green(beetle), \[green(beetle)\])

No.

### cases:clause(never green(beetle), ?_18)

| ?_18 |
| --- |
| \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:helps(glossy(beetle), ?Q)

| ?Q |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:settled(glossy(beetle))

No.

### cases:clause(glossy(beetle), \[glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?T)

| ?T |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:settled(matte(beetle))

No.

### cases:clause(matte(beetle), \[matte(beetle)\])

No.

### cases:clause(never matte(beetle), ?_20)

| ?_20 |
| --- |
| \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:helps(green(beetle), ?Q)

| ?Q |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:clause(green(beetle), ?V)

| ?V |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:clause(never blue(beetle), ?_22)

| ?_22 |
| --- |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:helps(matte(beetle), ?Q)

| ?Q |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:clause(matte(beetle), ?X)

| ?X |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:clause(never glossy(beetle), ?_24)

| ?_24 |
| --- |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?Z)

| ?Z |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], ?A1)

| ?A1 |
| --- |
| "\[\]" |

### cases:helps(never blue(beetle), ?B1)

No answers.

### cases:clause(never blue(beetle), ?C1)

| ?C1 |
| --- |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:clause(never inspect(beetle), ?_29)

No answers.

### cases:helps(never glossy(beetle), ?B1)

No answers.

### cases:clause(never glossy(beetle), ?E1)

| ?E1 |
| --- |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:helps(never green(beetle), ?B1)

No answers.

### cases:clause(never green(beetle), ?F1)

| ?F1 |
| --- |
| \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:helps(never matte(beetle), ?B1)

No answers.

### cases:clause(never matte(beetle), ?G1)

| ?G1 |
| --- |
| \[inspect(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### amounts:upto(0, ?H1)

No answers.

### cases:further("\[\]", \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], "\[\]", ?I1)

| ?I1 |
| --- |
| "\[\]" |

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:step(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:clash(\[never inspect(beetle)\])

No.

### cases:branch(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?J1)

| ?J1 |
| --- |
| cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]) |

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?K1)

| ?K1 |
| --- |
| cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]) |

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?L1)

| ?L1 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?M1)

| ?M1 |
| --- |
| none |

### cases:step(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?N1)

| ?N1 |
| --- |
| none |

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?O1)

| ?O1 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?P1)

| ?P1 |
| --- |
| none |

### cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?Q1)

| ?Q1 |
| --- |
| none |

### cases:clash(\[never glossy(beetle), never matte(beetle)\])

No.

### cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?R1)

| ?R1 |
| --- |
| none |

### cases:search(`set('c')`, ?S1)

| ?S1 |
| --- |
| none |

### cases:step("\[\]", `set('c')`, ?T1)

| ?T1 |
| --- |
| none |

### cases:record(none, \[never glossy(beetle), never matte(beetle)\], ?U1)

| ?U1 |
| --- |
| none |

### cases:record(none, \[green(beetle)\], ?V1)

| ?V1 |
| --- |
| none |

### cases:record(none, \[never blue(beetle)\], ?W1)

| ?W1 |
| --- |
| none |

### cases:otherwise(none, never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?X1)

| ?X1 |
| --- |
| cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]) |

### cases:branch(\[blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?Y1)

| ?Y1 |
| --- |
| cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]) |

### cases:search(`set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?Z1)

| ?Z1 |
| --- |
| cases:open(\[never matte(beetle), glossy(beetle), never green(beetle)\]) |

### cases:step(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?A2)

| ?A2 |
| --- |
| cases:open(\[never matte(beetle), glossy(beetle), never green(beetle)\]) |

### cases:clash(\[never matte(beetle)\])

No.

### cases:branch(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?B2)

| ?B2 |
| --- |
| cases:open(\[never matte(beetle), glossy(beetle), never green(beetle)\]) |

### cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle')))`, ?C2)

| ?C2 |
| --- |
| cases:open(\[glossy(beetle), never green(beetle)\]) |

### cases:step(\[glossy(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle')))`, ?D2)

| ?D2 |
| --- |
| cases:open(\[glossy(beetle), never green(beetle)\]) |

### cases:clash(\[glossy(beetle)\])

No.

### cases:branch(\[glossy(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle')))`, ?E2)

| ?E2 |
| --- |
| cases:open(\[glossy(beetle), never green(beetle)\]) |

### cases:search(`set(c(never(struct('$md:green', 'beetle'))))`, ?F2)

| ?F2 |
| --- |
| cases:open(\[never green(beetle)\]) |

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))))`, ?G2)

| ?G2 |
| --- |
| cases:open(\[never green(beetle)\]) |

### cases:clash(\[never green(beetle)\])

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))))`, ?H2)

| ?H2 |
| --- |
| cases:open(\[never green(beetle)\]) |

### cases:search(set, ?I2)

| ?I2 |
| --- |
| cases:open("\[\]") |

### cases:step("\[\]", set, ?J2)

| ?J2 |
| --- |
| cases:open("\[\]") |

### cases:record(cases:open("\[\]"), \[never green(beetle)\], ?K2)

| ?K2 |
| --- |
| cases:open(\[never green(beetle)\]) |

### cases:record(cases:open(\[never green(beetle)\]), \[glossy(beetle)\], ?L2)

| ?L2 |
| --- |
| cases:open(\[glossy(beetle), never green(beetle)\]) |

### cases:record(cases:open(\[glossy(beetle), never green(beetle)\]), \[never matte(beetle)\], ?M2)

| ?M2 |
| --- |
| cases:open(\[never matte(beetle), glossy(beetle), never green(beetle)\]) |

### cases:record(cases:open(\[never matte(beetle), glossy(beetle), never green(beetle)\]), \[blue(beetle)\], ?N2)

| ?N2 |
| --- |
| cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]) |

### cases:record(cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]), \[never inspect(beetle)\], none)

No.

### cases:possible(green(?O2))

| ?O2 |
| --- |
| beetle |

### cases:possible(matte(beetle))

Yes.

### cases:possible(glossy(beetle))

Yes.

### cases:possible(blue(?P2))

| ?P2 |
| --- |
| beetle |

### inspect(?Q2)

No answers.

### question 2(?R2, ?S2)

| ?R2 | ?S2 |
| --- | --- |
| beetle | \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\] |

### `open_case(struct('$md:inspect', T2), U2)`

| ?T2 | ?U2 |
| --- | --- |
| beetle | \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\] |

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(?V2))

| ?V2 |
| --- |
| \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\] |

### cases:search(`set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(?W2))

| ?W2 |
| --- |
| \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\] |

### cases:step(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(?X2))

| ?X2 |
| --- |
| \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\] |

### cases:branch(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(?Y2))

| ?Y2 |
| --- |
| \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\] |

### cases:record(cases:open(\[blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\]), \[never inspect(beetle)\], cases:open(?Z2))

| ?Z2 |
| --- |
| \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\] |

### cases:shown(\[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\], ?A3)

| ?A3 |
| --- |
| \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\] |

### cases:completed("\[\]", \[never inspect(beetle), blue(beetle), never matte(beetle), glossy(beetle), never green(beetle)\], ?B3)

| ?B3 |
| --- |
| \[blue(beetle), glossy(beetle), never green(beetle), never inspect(beetle), never matte(beetle)\] |

### `open_case(struct('$md:inspect', 'beetle'), _80)`

| ?_80 |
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

### cases:relevant(green(beetle), ?D3)

| ?D3 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?E3)

| ?E3 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?F3)

| ?F3 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], ?G3)

| ?G3 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]", ?H3)

| ?H3 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:search(`set(c(struct('$md:blue', 'beetle')))`, ?I3)

| ?I3 |
| --- |
| cases:open(\[blue(beetle)\]) |

### cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?J3)

| ?J3 |
| --- |
| cases:open(\[blue(beetle)\]) |

### cases:clash(\[blue(beetle)\])

No.

### cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?K3)

| ?K3 |
| --- |
| cases:open(\[blue(beetle)\]) |

### cases:record(cases:open("\[\]"), \[blue(beetle)\], ?L3)

| ?L3 |
| --- |
| cases:open(\[blue(beetle)\]) |

### cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], none)

No.

### certain matte(beetle)

No.

### cases:relevant(matte(beetle), ?M3)

| ?M3 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:gather(\[matte(beetle)\], \[never matte(beetle)\], ?N3)

| ?N3 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:further(\[never glossy(beetle)\], \[never matte(beetle), matte(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], ?O3)

| ?O3 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:gather(\[never glossy(beetle)\], \[never matte(beetle), matte(beetle)\], ?P3)

| ?P3 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never matte(beetle), matte(beetle), never glossy(beetle)\], "\[\]", ?Q3)

| ?Q3 |
| --- |
| "\[\]" |

### cases:solve(\[\[never matte(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:step(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:branch(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:search(`set(c(struct('$md:glossy', 'beetle')))`, ?R3)

| ?R3 |
| --- |
| cases:open(\[glossy(beetle)\]) |

### cases:step(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, ?S3)

| ?S3 |
| --- |
| cases:open(\[glossy(beetle)\]) |

### cases:branch(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, ?T3)

| ?T3 |
| --- |
| cases:open(\[glossy(beetle)\]) |

### cases:record(cases:open("\[\]"), \[glossy(beetle)\], ?U3)

| ?U3 |
| --- |
| cases:open(\[glossy(beetle)\]) |

### cases:record(cases:open(\[glossy(beetle)\]), \[never matte(beetle)\], none)

No.
