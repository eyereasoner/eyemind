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

Clause 73:

| `A` | `Cs` |
| --- | --- |
| inspect(beetle) | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] |

- cases:possible(inspect(beetle))
- cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])
- cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], none)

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

### cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 57:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| inspect(beetle) | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | never inspect(beetle) | ?A |

- `once(or(unify(struct('$md:inspect', 'beetle'), never(never(struct('$md:inspect', 'beetle')))), and(not_unify(struct('$md:inspect', 'beetle'), never(A)), unify(never(struct('$md:inspect', 'beetle')), never(struct('$md:inspect', 'beetle'))))))`
- cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 58:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[inspect(beetle)\] | \[never inspect(beetle)\] | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | `all(struct('$md:inspect', 'beetle'))` | `old(never(struct('$md:inspect', 'beetle')))` | ?B | ?C | ?D | ?E | ?F | ?G | ?H | ?I | ?J | ?K | ?L | ?M | ?N | ?O | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\] | `all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))])` | ?P | ?Q | ?R | ?S | ?T | ?U | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\] | `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))])` | ?V | ?W | ?X | ?Y | \[never inspect(beetle), inspect(beetle)\] | `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))` | ?Z | ?A1 | ?B1 | ?C1 | ?D1 | ?E1 | ?F1 | ?G1 | ?H1 | ?I1 | \[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] | `all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'))` | ?J1 | ?K1 | ?L1 | ?M1 | ?N1 | ?O1 | \[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] |

- `univ(all(struct('$md:inspect', 'beetle')), ['all', struct('$md:inspect', 'beetle')])`
- `univ(old(never(struct('$md:inspect', 'beetle'))), ['old', never(struct('$md:inspect', 'beetle'))])`
- `findall_sorted(B, and(functor(all(struct('$md:inspect', 'beetle')), C, D), struct('amounts:upto', D, E), arg(E, all(struct('$md:inspect', 'beetle')), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(never(struct('$md:inspect', 'beetle'))), L, M), struct('amounts:upto', M, N), arg(N, old(never(struct('$md:inspect', 'beetle'))), O), identical(K, O)), [])), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]])`
- `univ(all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), ['all', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]])`
- `findall(P, and(functor(all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), Q, R), struct('amounts:upto', R, S), arg(S, all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), U), not_identical(P, U))))), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]])`
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]])`
- `findall(F, or(and(functor(old(never(struct('$md:inspect', 'beetle'))), V, W), struct('amounts:upto', W, E), arg(E, old(never(struct('$md:inspect', 'beetle'))), F)), and(functor(all(struct('$md:inspect', 'beetle')), X, Y), struct('amounts:upto', Y, E), arg(E, all(struct('$md:inspect', 'beetle')), F))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `findall_sorted(Z, and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), I1), identical(I1, Z)), [])), [struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `univ(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `findall(J1, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), K1, L1), struct('amounts:upto', L1, M1), arg(M1, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), O1), not_identical(J1, O1))))), [struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')])`
- cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 60:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] | \[never inspect(beetle), inspect(beetle)\] | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\] | \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))])` | `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | ?P1 | ?Q1 | ?R1 | ?S1 | ?T1 | ?U1 |

- cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(P1, or(and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), P1)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), P1))), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 58:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] | \[never inspect(beetle), inspect(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | `all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'))` | `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))` | ?V1 | ?W1 | ?X1 | ?Y1 | ?Z1 | ?A2 | ?B2 | ?C2 | ?D2 | ?E2 | ?F2 | ?G2 | ?H2 | ?I2 | \[\[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | ?J2 | ?K2 | ?L2 | ?M2 | ?N2 | ?O2 | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | ?P2 | ?Q2 | ?R2 | ?S2 | \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] | `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'))` | ?T2 | ?U2 | ?V2 | ?W2 | ?X2 | ?Y2 | ?Z2 | ?A3 | ?B3 | ?C3 | \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle), never paint\_test(beetle)\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle')))` | ?D3 | ?E3 | ?F3 | ?G3 | ?H3 | ?I3 | \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\] |

- `univ(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `univ(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), ['old', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `findall_sorted(V1, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), W1, X1), struct('amounts:upto', X1, Y1), arg(Y1, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), Z1), struct('cases:helps', Z1, V1), univ(A2, ['c', ...V1]), findall(1, and(functor(A2, B2, C2), struct('amounts:upto', C2, D2), arg(D2, A2, E2), functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), F2, G2), struct('amounts:upto', G2, H2), arg(H2, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), I2), identical(E2, I2)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(J2, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), K2, L2), struct('amounts:upto', L2, M2), arg(M2, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), J2), once(or(eq(M2, 1), and(is(N2, sub(M2, 1)), arg(N2, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), O2), not_identical(J2, O2))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(Z1, or(and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), P2, Q2), struct('amounts:upto', Q2, Y1), arg(Y1, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), Z1)), and(functor(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), R2, S2), struct('amounts:upto', S2, Y1), arg(Y1, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), Z1))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `findall_sorted(T2, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), U2, V2), struct('amounts:upto', V2, Y1), arg(Y1, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), V1), univ(A2, ['c', ...V1]), functor(A2, W2, X2), struct('amounts:upto', X2, D2), arg(D2, A2, E2), once(or(unify(E2, never(T2)), and(not_unify(E2, never(Y2)), unify(T2, never(E2))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), Z2, A3), struct('amounts:upto', A3, B3), arg(B3, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), C3), identical(C3, T2)), [])), [never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- `findall(D3, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), E3, F3), struct('amounts:upto', F3, G3), arg(G3, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), D3), once(or(eq(G3, 1), and(is(H3, sub(G3, 1)), arg(H3, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), I3), not_identical(D3, I3))))), [never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 60:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | \[never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\] | \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | "\[\]" | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | more | ?J3 | ?K3 | ?L3 | ?M3 | ?N3 | ?O3 |

- cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(J3, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), J3)), and(functor('more', N3, O3), struct('amounts:upto', O3, M3), arg(M3, 'more', J3))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], "\[\]")

Clause 58:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\] | \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] | "\[\]" | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')))` | `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'))` | ?P3 | ?Q3 | ?R3 | ?S3 | ?T3 | ?U3 | ?V3 | ?W3 | ?X3 | ?Y3 | ?Z3 | ?A4 | ?B4 | ?C4 | "\[\]" | all | ?D4 | ?E4 | ?F4 | ?G4 | ?H4 | ?I4 | "\[\]" | set | ?J4 | ?K4 | ?L4 | ?M4 | \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\] | `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')))` | ?N4 | ?O4 | ?P4 | ?Q4 | ?R4 | ?S4 | ?T4 | ?U4 | ?V4 | ?W4 | "\[\]" | all | ?X4 | ?Y4 | ?Z4 | ?A5 | ?B5 | ?C5 | "\[\]" |

- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- `univ(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), ['old', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `findall_sorted(P3, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))), Q3, R3), struct('amounts:upto', R3, S3), arg(S3, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))), T3), struct('cases:helps', T3, P3), univ(U3, ['c', ...P3]), findall(1, and(functor(U3, V3, W3), struct('amounts:upto', W3, X3), arg(X3, U3, Y3), functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), Z3, A4), struct('amounts:upto', A4, B4), arg(B4, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), C4), identical(Y3, C4)), [])), [])`
- `univ('all', ['all'])`
- `findall(D4, and(functor('all', E4, F4), struct('amounts:upto', F4, G4), arg(G4, 'all', D4), once(or(eq(G4, 1), and(is(H4, sub(G4, 1)), arg(H4, 'all', I4), not_identical(D4, I4))))), [])`
- `univ('set', ['set'])`
- `findall(T3, or(and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), J4, K4), struct('amounts:upto', K4, S3), arg(S3, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), T3)), and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))), L4, M4), struct('amounts:upto', M4, S3), arg(S3, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))), T3))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- `findall_sorted(N4, and(functor('set', O4, P4), struct('amounts:upto', P4, S3), arg(S3, 'set', P3), univ(U3, ['c', ...P3]), functor(U3, Q4, R4), struct('amounts:upto', R4, X3), arg(X3, U3, Y3), once(or(unify(Y3, never(N4)), and(not_unify(Y3, never(S4)), unify(N4, never(Y3))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))), T4, U4), struct('amounts:upto', U4, V4), arg(V4, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))), W4), identical(W4, N4)), [])), [])`
- `univ('all', ['all'])`
- `findall(X4, and(functor('all', Y4, Z4), struct('amounts:upto', Z4, A5), arg(A5, 'all', X4), once(or(eq(A5, 1), and(is(B5, sub(A5, 1)), arg(B5, 'all', C5), not_identical(X4, C5))))), [])`
- cases:further("\[\]", \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], "\[\]", "\[\]")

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

### cases:clause(never green(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

Clause 26, line 32:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(never matte(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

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

### cases:clause(never blue(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

Clause 27, line 37:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never glossy(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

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

### cases:clause(never paint\_test(beetle), \[inspect(beetle), never paint\_test(beetle)\])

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

### cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 29, line 46:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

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

### cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 30, line 51:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(never matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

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

### cases:clause(never old(beetle), \[rusty(beetle), never old(beetle)\])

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

### cases:denial(rusty(beetle))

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

Clause 73:

| `A` | `Cs` |
| --- | --- |
| new(beetle) | \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

- cases:possible(new(beetle))
- cases:relevant(new(beetle), \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])
- cases:solve(\[\[never new(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], none)

### cases:relevant(new(beetle), \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 57:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| new(beetle) | \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] | never new(beetle) | ?D5 |

- `once(or(unify(struct('$md:new', 'beetle'), never(never(struct('$md:new', 'beetle')))), and(not_unify(struct('$md:new', 'beetle'), never(D5)), unify(never(struct('$md:new', 'beetle')), never(struct('$md:new', 'beetle'))))))`
- cases:gather(\[new(beetle)\], \[never new(beetle)\], \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:gather(\[new(beetle)\], \[never new(beetle)\], \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 58:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[new(beetle)\] | \[never new(beetle)\] | \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] | `all(struct('$md:new', 'beetle'))` | `old(never(struct('$md:new', 'beetle')))` | ?E5 | ?F5 | ?G5 | ?H5 | ?I5 | ?J5 | ?K5 | ?L5 | ?M5 | ?N5 | ?O5 | ?P5 | ?Q5 | ?R5 | \[\[old(beetle), new(beetle)\]\] | `all([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')])` | ?S5 | ?T5 | ?U5 | ?V5 | ?W5 | ?X5 | \[\[old(beetle), new(beetle)\]\] | `set([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')])` | ?Y5 | ?Z5 | ?A6 | ?B6 | \[never new(beetle), new(beetle)\] | `met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'))` | ?C6 | ?D6 | ?E6 | ?F6 | ?G6 | ?H6 | ?I6 | ?J6 | ?K6 | ?L6 | \[never old(beetle)\] | `all(never(struct('$md:old', 'beetle')))` | ?M6 | ?N6 | ?O6 | ?P6 | ?Q6 | ?R6 | \[never old(beetle)\] |

- `univ(all(struct('$md:new', 'beetle')), ['all', struct('$md:new', 'beetle')])`
- `univ(old(never(struct('$md:new', 'beetle'))), ['old', never(struct('$md:new', 'beetle'))])`
- `findall_sorted(E5, and(functor(all(struct('$md:new', 'beetle')), F5, G5), struct('amounts:upto', G5, H5), arg(H5, all(struct('$md:new', 'beetle')), I5), struct('cases:helps', I5, E5), univ(J5, ['c', ...E5]), findall(1, and(functor(J5, K5, L5), struct('amounts:upto', L5, M5), arg(M5, J5, N5), functor(old(never(struct('$md:new', 'beetle'))), O5, P5), struct('amounts:upto', P5, Q5), arg(Q5, old(never(struct('$md:new', 'beetle'))), R5), identical(N5, R5)), [])), [[struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]])`
- `univ(all([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]), ['all', [struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]])`
- `findall(S5, and(functor(all([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]), T5, U5), struct('amounts:upto', U5, V5), arg(V5, all([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]), S5), once(or(eq(V5, 1), and(is(W5, sub(V5, 1)), arg(W5, all([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]), X5), not_identical(S5, X5))))), [[struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]])`
- `univ(set([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]), ['set', [struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]])`
- `findall(I5, or(and(functor(old(never(struct('$md:new', 'beetle'))), Y5, Z5), struct('amounts:upto', Z5, H5), arg(H5, old(never(struct('$md:new', 'beetle'))), I5)), and(functor(all(struct('$md:new', 'beetle')), A6, B6), struct('amounts:upto', B6, H5), arg(H5, all(struct('$md:new', 'beetle')), I5))), [never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle')])`
- `univ(met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle')), ['met', never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle')])`
- `findall_sorted(C6, and(functor(set([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]), D6, E6), struct('amounts:upto', E6, H5), arg(H5, set([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]), E5), univ(J5, ['c', ...E5]), functor(J5, F6, G6), struct('amounts:upto', G6, M5), arg(M5, J5, N5), once(or(unify(N5, never(C6)), and(not_unify(N5, never(H6)), unify(C6, never(N5))))), findall(1, and(functor(met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle')), I6, J6), struct('amounts:upto', J6, K6), arg(K6, met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle')), L6), identical(L6, C6)), [])), [never(struct('$md:old', 'beetle'))])`
- `univ(all(never(struct('$md:old', 'beetle'))), ['all', never(struct('$md:old', 'beetle'))])`
- `findall(M6, and(functor(all(never(struct('$md:old', 'beetle'))), N6, O6), struct('amounts:upto', O6, P6), arg(P6, all(never(struct('$md:old', 'beetle'))), M6), once(or(eq(P6, 1), and(is(Q6, sub(P6, 1)), arg(Q6, all(never(struct('$md:old', 'beetle'))), R6), not_identical(M6, R6))))), [never(struct('$md:old', 'beetle'))])`
- cases:further(\[never old(beetle)\], \[never new(beetle), new(beetle)\], \[\[old(beetle), new(beetle)\]\], \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:further(\[never old(beetle)\], \[never new(beetle), new(beetle)\], \[\[old(beetle), new(beetle)\]\], \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 60:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never old(beetle) | "\[\]" | \[never new(beetle), new(beetle)\] | \[\[old(beetle), new(beetle)\]\] | \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] | \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] | `set([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')])` | `more([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))])` | ?S6 | ?T6 | ?U6 | ?V6 | ?W6 | ?X6 |

- cases:gather(\[never old(beetle)\], \[never new(beetle), new(beetle)\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])
- `univ(set([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]), ['set', [struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]])`
- `univ(more([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))]), ['more', [struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))]])`
- `findall(S6, or(and(functor(set([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]), T6, U6), struct('amounts:upto', U6, V6), arg(V6, set([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]), S6)), and(functor(more([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))]), W6, X6), struct('amounts:upto', X6, V6), arg(V6, more([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))]), S6))), [[struct('$md:old', 'beetle'), struct('$md:new', 'beetle')], [struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))]])`

### cases:gather(\[never old(beetle)\], \[never new(beetle), new(beetle)\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 58:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never old(beetle)\] | \[never new(beetle), new(beetle)\] | \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] | `all(never(struct('$md:old', 'beetle')))` | `old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'))` | ?Y6 | ?Z6 | ?A7 | ?B7 | ?C7 | ?D7 | ?E7 | ?F7 | ?G7 | ?H7 | ?I7 | ?J7 | ?K7 | ?L7 | \[\[rusty(beetle), never old(beetle)\]\] | `all([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))])` | ?M7 | ?N7 | ?O7 | ?P7 | ?Q7 | ?R7 | \[\[rusty(beetle), never old(beetle)\]\] | `set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))])` | ?S7 | ?T7 | ?U7 | ?V7 | \[never new(beetle), new(beetle), never old(beetle)\] | `met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')))` | ?W7 | ?X7 | ?Y7 | ?Z7 | ?A8 | ?B8 | ?C8 | ?D8 | ?E8 | ?F8 | \[old(beetle), never rusty(beetle)\] | `all(struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle')))` | ?G8 | ?H8 | ?I8 | ?J8 | ?K8 | ?L8 | \[old(beetle), never rusty(beetle)\] |

- `univ(all(never(struct('$md:old', 'beetle'))), ['all', never(struct('$md:old', 'beetle'))])`
- `univ(old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle')), ['old', never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle')])`
- `findall_sorted(Y6, and(functor(all(never(struct('$md:old', 'beetle'))), Z6, A7), struct('amounts:upto', A7, B7), arg(B7, all(never(struct('$md:old', 'beetle'))), C7), struct('cases:helps', C7, Y6), univ(D7, ['c', ...Y6]), findall(1, and(functor(D7, E7, F7), struct('amounts:upto', F7, G7), arg(G7, D7, H7), functor(old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle')), I7, J7), struct('amounts:upto', J7, K7), arg(K7, old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle')), L7), identical(H7, L7)), [])), [[struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]])`
- `univ(all([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), ['all', [struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]])`
- `findall(M7, and(functor(all([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), N7, O7), struct('amounts:upto', O7, P7), arg(P7, all([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), M7), once(or(eq(P7, 1), and(is(Q7, sub(P7, 1)), arg(Q7, all([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), R7), not_identical(M7, R7))))), [[struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]])`
- `univ(set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), ['set', [struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]])`
- `findall(C7, or(and(functor(old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle')), S7, T7), struct('amounts:upto', T7, B7), arg(B7, old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle')), C7)), and(functor(all(never(struct('$md:old', 'beetle'))), U7, V7), struct('amounts:upto', V7, B7), arg(B7, all(never(struct('$md:old', 'beetle'))), C7))), [never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle'))])`
- `univ(met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle'))), ['met', never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle'))])`
- `findall_sorted(W7, and(functor(set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), X7, Y7), struct('amounts:upto', Y7, B7), arg(B7, set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), Y6), univ(D7, ['c', ...Y6]), functor(D7, Z7, A8), struct('amounts:upto', A8, G7), arg(G7, D7, H7), once(or(unify(H7, never(W7)), and(not_unify(H7, never(B8)), unify(W7, never(H7))))), findall(1, and(functor(met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle'))), C8, D8), struct('amounts:upto', D8, E8), arg(E8, met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle'))), F8), identical(F8, W7)), [])), [struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))])`
- `univ(all(struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), ['all', struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))])`
- `findall(G8, and(functor(all(struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), H8, I8), struct('amounts:upto', I8, J8), arg(J8, all(struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), G8), once(or(eq(J8, 1), and(is(K8, sub(J8, 1)), arg(K8, all(struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), L8), not_identical(G8, L8))))), [struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))])`
- cases:further(\[old(beetle), never rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle)\], \[\[rusty(beetle), never old(beetle)\]\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:further(\[old(beetle), never rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle)\], \[\[rusty(beetle), never old(beetle)\]\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 60:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| old(beetle) | \[never rusty(beetle)\] | \[never new(beetle), new(beetle), never old(beetle)\] | \[\[rusty(beetle), never old(beetle)\]\] | \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] | \[\[never rusty(beetle)\]\] | `set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))])` | `more([never(struct('$md:rusty', 'beetle'))])` | ?M8 | ?N8 | ?O8 | ?P8 | ?Q8 | ?R8 |

- cases:gather(\[old(beetle), never rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle)\], \[\[never rusty(beetle)\]\])
- `univ(set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), ['set', [struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]])`
- `univ(more([never(struct('$md:rusty', 'beetle'))]), ['more', [never(struct('$md:rusty', 'beetle'))]])`
- `findall(M8, or(and(functor(set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), N8, O8), struct('amounts:upto', O8, P8), arg(P8, set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), M8)), and(functor(more([never(struct('$md:rusty', 'beetle'))]), Q8, R8), struct('amounts:upto', R8, P8), arg(P8, more([never(struct('$md:rusty', 'beetle'))]), M8))), [[struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))]])`

### cases:gather(\[old(beetle), never rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle)\], \[\[never rusty(beetle)\]\])

Clause 58:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[old(beetle), never rusty(beetle)\] | \[never new(beetle), new(beetle), never old(beetle)\] | \[\[never rusty(beetle)\]\] | `all(struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle')))` | `old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')))` | ?S8 | ?T8 | ?U8 | ?V8 | ?W8 | ?X8 | ?Y8 | ?Z8 | ?A9 | ?B9 | ?C9 | ?D9 | ?E9 | ?F9 | \[\[never rusty(beetle)\]\] | `all([never(struct('$md:rusty', 'beetle'))])` | ?G9 | ?H9 | ?I9 | ?J9 | ?K9 | ?L9 | \[\[never rusty(beetle)\]\] | `set([never(struct('$md:rusty', 'beetle'))])` | ?M9 | ?N9 | ?O9 | ?P9 | \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\] | `met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle')))` | ?Q9 | ?R9 | ?S9 | ?T9 | ?U9 | ?V9 | ?W9 | ?X9 | ?Y9 | ?Z9 | \[rusty(beetle)\] | `all(struct('$md:rusty', 'beetle'))` | ?A10 | ?B10 | ?C10 | ?D10 | ?E10 | ?F10 | \[rusty(beetle)\] |

- `univ(all(struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), ['all', struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))])`
- `univ(old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle'))), ['old', never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle'))])`
- `findall_sorted(S8, and(functor(all(struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), T8, U8), struct('amounts:upto', U8, V8), arg(V8, all(struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), W8), struct('cases:helps', W8, S8), univ(X8, ['c', ...S8]), findall(1, and(functor(X8, Y8, Z8), struct('amounts:upto', Z8, A9), arg(A9, X8, B9), functor(old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle'))), C9, D9), struct('amounts:upto', D9, E9), arg(E9, old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle'))), F9), identical(B9, F9)), [])), [[never(struct('$md:rusty', 'beetle'))]])`
- `univ(all([never(struct('$md:rusty', 'beetle'))]), ['all', [never(struct('$md:rusty', 'beetle'))]])`
- `findall(G9, and(functor(all([never(struct('$md:rusty', 'beetle'))]), H9, I9), struct('amounts:upto', I9, J9), arg(J9, all([never(struct('$md:rusty', 'beetle'))]), G9), once(or(eq(J9, 1), and(is(K9, sub(J9, 1)), arg(K9, all([never(struct('$md:rusty', 'beetle'))]), L9), not_identical(G9, L9))))), [[never(struct('$md:rusty', 'beetle'))]])`
- `univ(set([never(struct('$md:rusty', 'beetle'))]), ['set', [never(struct('$md:rusty', 'beetle'))]])`
- `findall(W8, or(and(functor(old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle'))), M9, N9), struct('amounts:upto', N9, V8), arg(V8, old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle'))), W8)), and(functor(all(struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), O9, P9), struct('amounts:upto', P9, V8), arg(V8, all(struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), W8))), [never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))])`
- `univ(met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), ['met', never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))])`
- `findall_sorted(Q9, and(functor(set([never(struct('$md:rusty', 'beetle'))]), R9, S9), struct('amounts:upto', S9, V8), arg(V8, set([never(struct('$md:rusty', 'beetle'))]), S8), univ(X8, ['c', ...S8]), functor(X8, T9, U9), struct('amounts:upto', U9, A9), arg(A9, X8, B9), once(or(unify(B9, never(Q9)), and(not_unify(B9, never(V9)), unify(Q9, never(B9))))), findall(1, and(functor(met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), W9, X9), struct('amounts:upto', X9, Y9), arg(Y9, met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), Z9), identical(Z9, Q9)), [])), [struct('$md:rusty', 'beetle')])`
- `univ(all(struct('$md:rusty', 'beetle')), ['all', struct('$md:rusty', 'beetle')])`
- `findall(A10, and(functor(all(struct('$md:rusty', 'beetle')), B10, C10), struct('amounts:upto', C10, D10), arg(D10, all(struct('$md:rusty', 'beetle')), A10), once(or(eq(D10, 1), and(is(E10, sub(D10, 1)), arg(E10, all(struct('$md:rusty', 'beetle')), F10), not_identical(A10, F10))))), [struct('$md:rusty', 'beetle')])`
- cases:further(\[rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\], \[\[never rusty(beetle)\]\], \[\[never rusty(beetle)\]\])

### cases:further(\[rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\], \[\[never rusty(beetle)\]\], \[\[never rusty(beetle)\]\])

Clause 60:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| rusty(beetle) | "\[\]" | \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\] | \[\[never rusty(beetle)\]\] | \[\[never rusty(beetle)\]\] | "\[\]" | `set([never(struct('$md:rusty', 'beetle'))])` | more | ?G10 | ?H10 | ?I10 | ?J10 | ?K10 | ?L10 |

- cases:gather(\[rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\], "\[\]")
- `univ(set([never(struct('$md:rusty', 'beetle'))]), ['set', [never(struct('$md:rusty', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(G10, or(and(functor(set([never(struct('$md:rusty', 'beetle'))]), H10, I10), struct('amounts:upto', I10, J10), arg(J10, set([never(struct('$md:rusty', 'beetle'))]), G10)), and(functor('more', K10, L10), struct('amounts:upto', L10, J10), arg(J10, 'more', G10))), [[never(struct('$md:rusty', 'beetle'))]])`

### cases:gather(\[rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\], "\[\]")

Clause 58:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[rusty(beetle)\] | \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\] | "\[\]" | `all(struct('$md:rusty', 'beetle'))` | `old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle')))` | ?M10 | ?N10 | ?O10 | ?P10 | ?Q10 | ?R10 | ?S10 | ?T10 | ?U10 | ?V10 | ?W10 | ?X10 | ?Y10 | ?Z10 | "\[\]" | all | ?A11 | ?B11 | ?C11 | ?D11 | ?E11 | ?F11 | "\[\]" | set | ?G11 | ?H11 | ?I11 | ?J11 | \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle), rusty(beetle)\] | `met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle')), struct('$md:rusty', 'beetle'))` | ?K11 | ?L11 | ?M11 | ?N11 | ?O11 | ?P11 | ?Q11 | ?R11 | ?S11 | ?T11 | "\[\]" | all | ?U11 | ?V11 | ?W11 | ?X11 | ?Y11 | ?Z11 | "\[\]" |

- `univ(all(struct('$md:rusty', 'beetle')), ['all', struct('$md:rusty', 'beetle')])`
- `univ(old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), ['old', never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))])`
- `findall_sorted(M10, and(functor(all(struct('$md:rusty', 'beetle')), N10, O10), struct('amounts:upto', O10, P10), arg(P10, all(struct('$md:rusty', 'beetle')), Q10), struct('cases:helps', Q10, M10), univ(R10, ['c', ...M10]), findall(1, and(functor(R10, S10, T10), struct('amounts:upto', T10, U10), arg(U10, R10, V10), functor(old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), W10, X10), struct('amounts:upto', X10, Y10), arg(Y10, old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), Z10), identical(V10, Z10)), [])), [])`
- `univ('all', ['all'])`
- `findall(A11, and(functor('all', B11, C11), struct('amounts:upto', C11, D11), arg(D11, 'all', A11), once(or(eq(D11, 1), and(is(E11, sub(D11, 1)), arg(E11, 'all', F11), not_identical(A11, F11))))), [])`
- `univ('set', ['set'])`
- `findall(Q10, or(and(functor(old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), G11, H11), struct('amounts:upto', H11, P10), arg(P10, old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle'))), Q10)), and(functor(all(struct('$md:rusty', 'beetle')), I11, J11), struct('amounts:upto', J11, P10), arg(P10, all(struct('$md:rusty', 'beetle')), Q10))), [never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle')), struct('$md:rusty', 'beetle')])`
- `univ(met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle')), struct('$md:rusty', 'beetle')), ['met', never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle')), struct('$md:rusty', 'beetle')])`
- `findall_sorted(K11, and(functor('set', L11, M11), struct('amounts:upto', M11, P10), arg(P10, 'set', M10), univ(R10, ['c', ...M10]), functor(R10, N11, O11), struct('amounts:upto', O11, U10), arg(U10, R10, V10), once(or(unify(V10, never(K11)), and(not_unify(V10, never(P11)), unify(K11, never(V10))))), findall(1, and(functor(met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle')), struct('$md:rusty', 'beetle')), Q11, R11), struct('amounts:upto', R11, S11), arg(S11, met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle')), struct('$md:rusty', 'beetle')), T11), identical(T11, K11)), [])), [])`
- `univ('all', ['all'])`
- `findall(U11, and(functor('all', V11, W11), struct('amounts:upto', W11, X11), arg(X11, 'all', U11), once(or(eq(X11, 1), and(is(Y11, sub(X11, 1)), arg(Y11, 'all', Z11), not_identical(U11, Z11))))), [])`
- cases:further("\[\]", \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle), rusty(beetle)\], "\[\]", "\[\]")

### question 3(beetle)

Clause 16, line 72:

| ?car |
| --- |
| beetle |

- certain never old(beetle)

### certain never old(beetle)

Clause 74:

| `A` | `Cs` |
| --- | --- |
| old(beetle) | \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

- cases:possible(old(beetle))
- cases:relevant(never old(beetle), \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])
- cases:solve(\[\[old(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], none)

### cases:relevant(never old(beetle), \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 57:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| never old(beetle) | \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] | old(beetle) | ?A12 |

- `once(or(unify(never(struct('$md:old', 'beetle')), never(struct('$md:old', 'beetle'))), and(not_unify(never(struct('$md:old', 'beetle')), never(A12)), unify(struct('$md:old', 'beetle'), never(never(struct('$md:old', 'beetle')))))))`
- cases:gather(\[never old(beetle)\], \[old(beetle)\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:gather(\[never old(beetle)\], \[old(beetle)\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 58:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never old(beetle)\] | \[old(beetle)\] | \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] | `all(never(struct('$md:old', 'beetle')))` | `old(struct('$md:old', 'beetle'))` | ?B12 | ?C12 | ?D12 | ?E12 | ?F12 | ?G12 | ?H12 | ?I12 | ?J12 | ?K12 | ?L12 | ?M12 | ?N12 | ?O12 | \[\[rusty(beetle), never old(beetle)\]\] | `all([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))])` | ?P12 | ?Q12 | ?R12 | ?S12 | ?T12 | ?U12 | \[\[rusty(beetle), never old(beetle)\]\] | `set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))])` | ?V12 | ?W12 | ?X12 | ?Y12 | \[old(beetle), never old(beetle)\] | `met(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')))` | ?Z12 | ?A13 | ?B13 | ?C13 | ?D13 | ?E13 | ?F13 | ?G13 | ?H13 | ?I13 | \[never rusty(beetle)\] | `all(never(struct('$md:rusty', 'beetle')))` | ?J13 | ?K13 | ?L13 | ?M13 | ?N13 | ?O13 | \[never rusty(beetle)\] |

- `univ(all(never(struct('$md:old', 'beetle'))), ['all', never(struct('$md:old', 'beetle'))])`
- `univ(old(struct('$md:old', 'beetle')), ['old', struct('$md:old', 'beetle')])`
- `findall_sorted(B12, and(functor(all(never(struct('$md:old', 'beetle'))), C12, D12), struct('amounts:upto', D12, E12), arg(E12, all(never(struct('$md:old', 'beetle'))), F12), struct('cases:helps', F12, B12), univ(G12, ['c', ...B12]), findall(1, and(functor(G12, H12, I12), struct('amounts:upto', I12, J12), arg(J12, G12, K12), functor(old(struct('$md:old', 'beetle')), L12, M12), struct('amounts:upto', M12, N12), arg(N12, old(struct('$md:old', 'beetle')), O12), identical(K12, O12)), [])), [[struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]])`
- `univ(all([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), ['all', [struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]])`
- `findall(P12, and(functor(all([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), Q12, R12), struct('amounts:upto', R12, S12), arg(S12, all([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), P12), once(or(eq(S12, 1), and(is(T12, sub(S12, 1)), arg(T12, all([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), U12), not_identical(P12, U12))))), [[struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]])`
- `univ(set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), ['set', [struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]])`
- `findall(F12, or(and(functor(old(struct('$md:old', 'beetle')), V12, W12), struct('amounts:upto', W12, E12), arg(E12, old(struct('$md:old', 'beetle')), F12)), and(functor(all(never(struct('$md:old', 'beetle'))), X12, Y12), struct('amounts:upto', Y12, E12), arg(E12, all(never(struct('$md:old', 'beetle'))), F12))), [struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle'))])`
- `univ(met(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle'))), ['met', struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle'))])`
- `findall_sorted(Z12, and(functor(set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), A13, B13), struct('amounts:upto', B13, E12), arg(E12, set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), B12), univ(G12, ['c', ...B12]), functor(G12, C13, D13), struct('amounts:upto', D13, J12), arg(J12, G12, K12), once(or(unify(K12, never(Z12)), and(not_unify(K12, never(E13)), unify(Z12, never(K12))))), findall(1, and(functor(met(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle'))), F13, G13), struct('amounts:upto', G13, H13), arg(H13, met(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle'))), I13), identical(I13, Z12)), [])), [never(struct('$md:rusty', 'beetle'))])`
- `univ(all(never(struct('$md:rusty', 'beetle'))), ['all', never(struct('$md:rusty', 'beetle'))])`
- `findall(J13, and(functor(all(never(struct('$md:rusty', 'beetle'))), K13, L13), struct('amounts:upto', L13, M13), arg(M13, all(never(struct('$md:rusty', 'beetle'))), J13), once(or(eq(M13, 1), and(is(N13, sub(M13, 1)), arg(N13, all(never(struct('$md:rusty', 'beetle'))), O13), not_identical(J13, O13))))), [never(struct('$md:rusty', 'beetle'))])`
- cases:further(\[never rusty(beetle)\], \[old(beetle), never old(beetle)\], \[\[rusty(beetle), never old(beetle)\]\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:further(\[never rusty(beetle)\], \[old(beetle), never old(beetle)\], \[\[rusty(beetle), never old(beetle)\]\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 60:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never rusty(beetle) | "\[\]" | \[old(beetle), never old(beetle)\] | \[\[rusty(beetle), never old(beetle)\]\] | \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] | \[\[never rusty(beetle)\]\] | `set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))])` | `more([never(struct('$md:rusty', 'beetle'))])` | ?P13 | ?Q13 | ?R13 | ?S13 | ?T13 | ?U13 |

- cases:gather(\[never rusty(beetle)\], \[old(beetle), never old(beetle)\], \[\[never rusty(beetle)\]\])
- `univ(set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), ['set', [struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]])`
- `univ(more([never(struct('$md:rusty', 'beetle'))]), ['more', [never(struct('$md:rusty', 'beetle'))]])`
- `findall(P13, or(and(functor(set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), Q13, R13), struct('amounts:upto', R13, S13), arg(S13, set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), P13)), and(functor(more([never(struct('$md:rusty', 'beetle'))]), T13, U13), struct('amounts:upto', U13, S13), arg(S13, more([never(struct('$md:rusty', 'beetle'))]), P13))), [[struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))]])`

### cases:gather(\[never rusty(beetle)\], \[old(beetle), never old(beetle)\], \[\[never rusty(beetle)\]\])

Clause 58:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never rusty(beetle)\] | \[old(beetle), never old(beetle)\] | \[\[never rusty(beetle)\]\] | `all(never(struct('$md:rusty', 'beetle')))` | `old(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')))` | ?V13 | ?W13 | ?X13 | ?Y13 | ?Z13 | ?A14 | ?B14 | ?C14 | ?D14 | ?E14 | ?F14 | ?G14 | ?H14 | ?I14 | \[\[never rusty(beetle)\]\] | `all([never(struct('$md:rusty', 'beetle'))])` | ?J14 | ?K14 | ?L14 | ?M14 | ?N14 | ?O14 | \[\[never rusty(beetle)\]\] | `set([never(struct('$md:rusty', 'beetle'))])` | ?P14 | ?Q14 | ?R14 | ?S14 | \[old(beetle), never old(beetle), never rusty(beetle)\] | `met(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle')))` | ?T14 | ?U14 | ?V14 | ?W14 | ?X14 | ?Y14 | ?Z14 | ?A15 | ?B15 | ?C15 | \[rusty(beetle)\] | `all(struct('$md:rusty', 'beetle'))` | ?D15 | ?E15 | ?F15 | ?G15 | ?H15 | ?I15 | \[rusty(beetle)\] |

- `univ(all(never(struct('$md:rusty', 'beetle'))), ['all', never(struct('$md:rusty', 'beetle'))])`
- `univ(old(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle'))), ['old', struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle'))])`
- `findall_sorted(V13, and(functor(all(never(struct('$md:rusty', 'beetle'))), W13, X13), struct('amounts:upto', X13, Y13), arg(Y13, all(never(struct('$md:rusty', 'beetle'))), Z13), struct('cases:helps', Z13, V13), univ(A14, ['c', ...V13]), findall(1, and(functor(A14, B14, C14), struct('amounts:upto', C14, D14), arg(D14, A14, E14), functor(old(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle'))), F14, G14), struct('amounts:upto', G14, H14), arg(H14, old(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle'))), I14), identical(E14, I14)), [])), [[never(struct('$md:rusty', 'beetle'))]])`
- `univ(all([never(struct('$md:rusty', 'beetle'))]), ['all', [never(struct('$md:rusty', 'beetle'))]])`
- `findall(J14, and(functor(all([never(struct('$md:rusty', 'beetle'))]), K14, L14), struct('amounts:upto', L14, M14), arg(M14, all([never(struct('$md:rusty', 'beetle'))]), J14), once(or(eq(M14, 1), and(is(N14, sub(M14, 1)), arg(N14, all([never(struct('$md:rusty', 'beetle'))]), O14), not_identical(J14, O14))))), [[never(struct('$md:rusty', 'beetle'))]])`
- `univ(set([never(struct('$md:rusty', 'beetle'))]), ['set', [never(struct('$md:rusty', 'beetle'))]])`
- `findall(Z13, or(and(functor(old(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle'))), P14, Q14), struct('amounts:upto', Q14, Y13), arg(Y13, old(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle'))), Z13)), and(functor(all(never(struct('$md:rusty', 'beetle'))), R14, S14), struct('amounts:upto', S14, Y13), arg(Y13, all(never(struct('$md:rusty', 'beetle'))), Z13))), [struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle'))])`
- `univ(met(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle'))), ['met', struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle'))])`
- `findall_sorted(T14, and(functor(set([never(struct('$md:rusty', 'beetle'))]), U14, V14), struct('amounts:upto', V14, Y13), arg(Y13, set([never(struct('$md:rusty', 'beetle'))]), V13), univ(A14, ['c', ...V13]), functor(A14, W14, X14), struct('amounts:upto', X14, D14), arg(D14, A14, E14), once(or(unify(E14, never(T14)), and(not_unify(E14, never(Y14)), unify(T14, never(E14))))), findall(1, and(functor(met(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle'))), Z14, A15), struct('amounts:upto', A15, B15), arg(B15, met(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle'))), C15), identical(C15, T14)), [])), [struct('$md:rusty', 'beetle')])`
- `univ(all(struct('$md:rusty', 'beetle')), ['all', struct('$md:rusty', 'beetle')])`
- `findall(D15, and(functor(all(struct('$md:rusty', 'beetle')), E15, F15), struct('amounts:upto', F15, G15), arg(G15, all(struct('$md:rusty', 'beetle')), D15), once(or(eq(G15, 1), and(is(H15, sub(G15, 1)), arg(H15, all(struct('$md:rusty', 'beetle')), I15), not_identical(D15, I15))))), [struct('$md:rusty', 'beetle')])`
- cases:further(\[rusty(beetle)\], \[old(beetle), never old(beetle), never rusty(beetle)\], \[\[never rusty(beetle)\]\], \[\[never rusty(beetle)\]\])

### cases:further(\[rusty(beetle)\], \[old(beetle), never old(beetle), never rusty(beetle)\], \[\[never rusty(beetle)\]\], \[\[never rusty(beetle)\]\])

Clause 60:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| rusty(beetle) | "\[\]" | \[old(beetle), never old(beetle), never rusty(beetle)\] | \[\[never rusty(beetle)\]\] | \[\[never rusty(beetle)\]\] | "\[\]" | `set([never(struct('$md:rusty', 'beetle'))])` | more | ?J15 | ?K15 | ?L15 | ?M15 | ?N15 | ?O15 |

- cases:gather(\[rusty(beetle)\], \[old(beetle), never old(beetle), never rusty(beetle)\], "\[\]")
- `univ(set([never(struct('$md:rusty', 'beetle'))]), ['set', [never(struct('$md:rusty', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(J15, or(and(functor(set([never(struct('$md:rusty', 'beetle'))]), K15, L15), struct('amounts:upto', L15, M15), arg(M15, set([never(struct('$md:rusty', 'beetle'))]), J15)), and(functor('more', N15, O15), struct('amounts:upto', O15, M15), arg(M15, 'more', J15))), [[never(struct('$md:rusty', 'beetle'))]])`

### cases:gather(\[rusty(beetle)\], \[old(beetle), never old(beetle), never rusty(beetle)\], "\[\]")

Clause 58:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[rusty(beetle)\] | \[old(beetle), never old(beetle), never rusty(beetle)\] | "\[\]" | `all(struct('$md:rusty', 'beetle'))` | `old(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle')))` | ?P15 | ?Q15 | ?R15 | ?S15 | ?T15 | ?U15 | ?V15 | ?W15 | ?X15 | ?Y15 | ?Z15 | ?A16 | ?B16 | ?C16 | "\[\]" | all | ?D16 | ?E16 | ?F16 | ?G16 | ?H16 | ?I16 | "\[\]" | set | ?J16 | ?K16 | ?L16 | ?M16 | \[old(beetle), never old(beetle), never rusty(beetle), rusty(beetle)\] | `met(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle')), struct('$md:rusty', 'beetle'))` | ?N16 | ?O16 | ?P16 | ?Q16 | ?R16 | ?S16 | ?T16 | ?U16 | ?V16 | ?W16 | "\[\]" | all | ?X16 | ?Y16 | ?Z16 | ?A17 | ?B17 | ?C17 | "\[\]" |

- `univ(all(struct('$md:rusty', 'beetle')), ['all', struct('$md:rusty', 'beetle')])`
- `univ(old(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle'))), ['old', struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle'))])`
- `findall_sorted(P15, and(functor(all(struct('$md:rusty', 'beetle')), Q15, R15), struct('amounts:upto', R15, S15), arg(S15, all(struct('$md:rusty', 'beetle')), T15), struct('cases:helps', T15, P15), univ(U15, ['c', ...P15]), findall(1, and(functor(U15, V15, W15), struct('amounts:upto', W15, X15), arg(X15, U15, Y15), functor(old(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle'))), Z15, A16), struct('amounts:upto', A16, B16), arg(B16, old(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle'))), C16), identical(Y15, C16)), [])), [])`
- `univ('all', ['all'])`
- `findall(D16, and(functor('all', E16, F16), struct('amounts:upto', F16, G16), arg(G16, 'all', D16), once(or(eq(G16, 1), and(is(H16, sub(G16, 1)), arg(H16, 'all', I16), not_identical(D16, I16))))), [])`
- `univ('set', ['set'])`
- `findall(T15, or(and(functor(old(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle'))), J16, K16), struct('amounts:upto', K16, S15), arg(S15, old(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle'))), T15)), and(functor(all(struct('$md:rusty', 'beetle')), L16, M16), struct('amounts:upto', M16, S15), arg(S15, all(struct('$md:rusty', 'beetle')), T15))), [struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle')), struct('$md:rusty', 'beetle')])`
- `univ(met(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle')), struct('$md:rusty', 'beetle')), ['met', struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle')), struct('$md:rusty', 'beetle')])`
- `findall_sorted(N16, and(functor('set', O16, P16), struct('amounts:upto', P16, S15), arg(S15, 'set', P15), univ(U15, ['c', ...P15]), functor(U15, Q16, R16), struct('amounts:upto', R16, X15), arg(X15, U15, Y15), once(or(unify(Y15, never(N16)), and(not_unify(Y15, never(S16)), unify(N16, never(Y15))))), findall(1, and(functor(met(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle')), struct('$md:rusty', 'beetle')), T16, U16), struct('amounts:upto', U16, V16), arg(V16, met(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle')), struct('$md:rusty', 'beetle')), W16), identical(W16, N16)), [])), [])`
- `univ('all', ['all'])`
- `findall(X16, and(functor('all', Y16, Z16), struct('amounts:upto', Z16, A17), arg(A17, 'all', X16), once(or(eq(A17, 1), and(is(B17, sub(A17, 1)), arg(B17, 'all', C17), not_identical(X16, C17))))), [])`
- cases:further("\[\]", \[old(beetle), never old(beetle), never rusty(beetle), rusty(beetle)\], "\[\]", "\[\]")

### question 4(beetle, \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

Clause 18, line 73:

| ?car | `V1` |
| --- | --- |
| beetle | \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] |

- open paint\_test(beetle)

### open paint\_test(beetle)

Clause 75:

| `A` | `Case` | `Cs` | `Ls` |
| --- | --- | --- | --- |
| paint\_test(beetle) | \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] | \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\] |

- cases:possible(paint\_test(beetle))
- cases:relevant(paint\_test(beetle), \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:solve(\[\[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(\[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]))
- cases:shown(\[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

### cases:relevant(paint\_test(beetle), \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 57:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| paint\_test(beetle) | \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | never paint\_test(beetle) | ?D17 |

- `once(or(unify(struct('$md:paint_test', 'beetle'), never(never(struct('$md:paint_test', 'beetle')))), and(not_unify(struct('$md:paint_test', 'beetle'), never(D17)), unify(never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))))))`
- cases:gather(\[paint\_test(beetle)\], \[never paint\_test(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[paint\_test(beetle)\], \[never paint\_test(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 58:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[paint\_test(beetle)\] | \[never paint\_test(beetle)\] | \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | `all(struct('$md:paint_test', 'beetle'))` | `old(never(struct('$md:paint_test', 'beetle')))` | ?E17 | ?F17 | ?G17 | ?H17 | ?I17 | ?J17 | ?K17 | ?L17 | ?M17 | ?N17 | ?O17 | ?P17 | ?Q17 | ?R17 | \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | `all([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | ?S17 | ?T17 | ?U17 | ?V17 | ?W17 | ?X17 | \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | `set([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | ?Y17 | ?Z17 | ?A18 | ?B18 | \[never paint\_test(beetle), paint\_test(beetle)\] | `met(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'))` | ?C18 | ?D18 | ?E18 | ?F18 | ?G18 | ?H18 | ?I18 | ?J18 | ?K18 | ?L18 | \[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\] | `all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))` | ?M18 | ?N18 | ?O18 | ?P18 | ?Q18 | ?R18 | \[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\] |

- `univ(all(struct('$md:paint_test', 'beetle')), ['all', struct('$md:paint_test', 'beetle')])`
- `univ(old(never(struct('$md:paint_test', 'beetle'))), ['old', never(struct('$md:paint_test', 'beetle'))])`
- `findall_sorted(E17, and(functor(all(struct('$md:paint_test', 'beetle')), F17, G17), struct('amounts:upto', G17, H17), arg(H17, all(struct('$md:paint_test', 'beetle')), I17), struct('cases:helps', I17, E17), univ(J17, ['c', ...E17]), findall(1, and(functor(J17, K17, L17), struct('amounts:upto', L17, M17), arg(M17, J17, N17), functor(old(never(struct('$md:paint_test', 'beetle'))), O17, P17), struct('amounts:upto', P17, Q17), arg(Q17, old(never(struct('$md:paint_test', 'beetle'))), R17), identical(N17, R17)), [])), [[struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(all([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['all', [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(S17, and(functor(all([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), T17, U17), struct('amounts:upto', U17, V17), arg(V17, all([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), S17), once(or(eq(V17, 1), and(is(W17, sub(V17, 1)), arg(W17, all([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), X17), not_identical(S17, X17))))), [[struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(set([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(I17, or(and(functor(old(never(struct('$md:paint_test', 'beetle'))), Y17, Z17), struct('amounts:upto', Z17, H17), arg(H17, old(never(struct('$md:paint_test', 'beetle'))), I17)), and(functor(all(struct('$md:paint_test', 'beetle')), A18, B18), struct('amounts:upto', B18, H17), arg(H17, all(struct('$md:paint_test', 'beetle')), I17))), [never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle')])`
- `univ(met(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle')), ['met', never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle')])`
- `findall_sorted(C18, and(functor(set([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), D18, E18), struct('amounts:upto', E18, H17), arg(H17, set([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), E17), univ(J17, ['c', ...E17]), functor(J17, F18, G18), struct('amounts:upto', G18, M17), arg(M17, J17, N17), once(or(unify(N17, never(C18)), and(not_unify(N17, never(H18)), unify(C18, never(N17))))), findall(1, and(functor(met(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle')), I18, J18), struct('amounts:upto', J18, K18), arg(K18, met(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle')), L18), identical(L18, C18)), [])), [struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `univ(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall(M18, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), N18, O18), struct('amounts:upto', O18, P18), arg(P18, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), M18), once(or(eq(P18, 1), and(is(Q18, sub(P18, 1)), arg(Q18, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), R18), not_identical(M18, R18))))), [struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 60:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[glossy(beetle), green(beetle), matte(beetle)\] | \[never paint\_test(beetle), paint\_test(beetle)\] | \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | `set([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])` | ?S18 | ?T18 | ?U18 | ?V18 | ?W18 | ?X18 |

- cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- `univ(set([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `findall(S18, or(and(functor(set([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), T18, U18), struct('amounts:upto', U18, V18), arg(V18, set([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), S18)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), W18, X18), struct('amounts:upto', X18, V18), arg(V18, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), S18))), [[struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 58:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\] | \[never paint\_test(beetle), paint\_test(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | `all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))` | `old(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'))` | ?Y18 | ?Z18 | ?A19 | ?B19 | ?C19 | ?D19 | ?E19 | ?F19 | ?G19 | ?H19 | ?I19 | ?J19 | ?K19 | ?L19 | \[\[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])` | ?M19 | ?N19 | ?O19 | ?P19 | ?Q19 | ?R19 | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])` | ?S19 | ?T19 | ?U19 | ?V19 | \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\] | `met(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))` | ?W19 | ?X19 | ?Y19 | ?Z19 | ?A20 | ?B20 | ?C20 | ?D20 | ?E20 | ?F20 | \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')))` | ?G20 | ?H20 | ?I20 | ?J20 | ?K20 | ?L20 | \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\] |

- `univ(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `univ(old(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle')), ['old', never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle')])`
- `findall_sorted(Y18, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), Z18, A19), struct('amounts:upto', A19, B19), arg(B19, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), C19), struct('cases:helps', C19, Y18), univ(D19, ['c', ...Y18]), findall(1, and(functor(D19, E19, F19), struct('amounts:upto', F19, G19), arg(G19, D19, H19), functor(old(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle')), I19, J19), struct('amounts:upto', J19, K19), arg(K19, old(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle')), L19), identical(H19, L19)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `findall(M19, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), N19, O19), struct('amounts:upto', O19, P19), arg(P19, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), M19), once(or(eq(P19, 1), and(is(Q19, sub(P19, 1)), arg(Q19, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), R19), not_identical(M19, R19))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `findall(C19, or(and(functor(old(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle')), S19, T19), struct('amounts:upto', T19, B19), arg(B19, old(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle')), C19)), and(functor(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), U19, V19), struct('amounts:upto', V19, B19), arg(B19, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), C19))), [never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `univ(met(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), ['met', never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall_sorted(W19, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), X19, Y19), struct('amounts:upto', Y19, B19), arg(B19, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), Y18), univ(D19, ['c', ...Y18]), functor(D19, Z19, A20), struct('amounts:upto', A20, G19), arg(G19, D19, H19), once(or(unify(H19, never(W19)), and(not_unify(H19, never(B20)), unify(W19, never(H19))))), findall(1, and(functor(met(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), C20, D20), struct('amounts:upto', D20, E20), arg(E20, met(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), F20), identical(F20, W19)), [])), [never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `findall(G20, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), H20, I20), struct('amounts:upto', I20, J20), arg(J20, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), G20), once(or(eq(J20, 1), and(is(K20, sub(J20, 1)), arg(K20, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), L20), not_identical(G20, L20))))), [never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 60:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | \[never glossy(beetle), never green(beetle), never matte(beetle)\] | \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] | "\[\]" | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])` | more | ?M20 | ?N20 | ?O20 | ?P20 | ?Q20 | ?R20 |

- cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(M20, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), N20, O20), struct('amounts:upto', O20, P20), arg(P20, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), M20)), and(functor('more', Q20, R20), struct('amounts:upto', R20, P20), arg(P20, 'more', M20))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], "\[\]")

Clause 58:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\] | \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\] | "\[\]" | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')))` | `old(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))` | ?S20 | ?T20 | ?U20 | ?V20 | ?W20 | ?X20 | ?Y20 | ?Z20 | ?A21 | ?B21 | ?C21 | ?D21 | ?E21 | ?F21 | "\[\]" | all | ?G21 | ?H21 | ?I21 | ?J21 | ?K21 | ?L21 | "\[\]" | set | ?M21 | ?N21 | ?O21 | ?P21 | \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\] | `met(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')))` | ?Q21 | ?R21 | ?S21 | ?T21 | ?U21 | ?V21 | ?W21 | ?X21 | ?Y21 | ?Z21 | "\[\]" | all | ?A22 | ?B22 | ?C22 | ?D22 | ?E22 | ?F22 | "\[\]" |

- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `univ(old(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), ['old', never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall_sorted(S20, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), T20, U20), struct('amounts:upto', U20, V20), arg(V20, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), W20), struct('cases:helps', W20, S20), univ(X20, ['c', ...S20]), findall(1, and(functor(X20, Y20, Z20), struct('amounts:upto', Z20, A21), arg(A21, X20, B21), functor(old(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), C21, D21), struct('amounts:upto', D21, E21), arg(E21, old(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), F21), identical(B21, F21)), [])), [])`
- `univ('all', ['all'])`
- `findall(G21, and(functor('all', H21, I21), struct('amounts:upto', I21, J21), arg(J21, 'all', G21), once(or(eq(J21, 1), and(is(K21, sub(J21, 1)), arg(K21, 'all', L21), not_identical(G21, L21))))), [])`
- `univ('set', ['set'])`
- `findall(W20, or(and(functor(old(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), M21, N21), struct('amounts:upto', N21, V20), arg(V20, old(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), W20)), and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), O21, P21), struct('amounts:upto', P21, V20), arg(V20, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), W20))), [never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `univ(met(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), ['met', never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `findall_sorted(Q21, and(functor('set', R21, S21), struct('amounts:upto', S21, V20), arg(V20, 'set', S20), univ(X20, ['c', ...S20]), functor(X20, T21, U21), struct('amounts:upto', U21, A21), arg(A21, X20, B21), once(or(unify(B21, never(Q21)), and(not_unify(B21, never(V21)), unify(Q21, never(B21))))), findall(1, and(functor(met(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), W21, X21), struct('amounts:upto', X21, Y21), arg(Y21, met(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), Z21), identical(Z21, Q21)), [])), [])`
- `univ('all', ['all'])`
- `findall(A22, and(functor('all', B22, C22), struct('amounts:upto', C22, D22), arg(D22, 'all', A22), once(or(eq(D22, 1), and(is(E22, sub(D22, 1)), arg(E22, 'all', F22), not_identical(A22, F22))))), [])`
- cases:further("\[\]", \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], "\[\]", "\[\]")

### cases:shown(\[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

Clause 77:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\] | \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] | `old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'))` | ?G22 | ?H22 | ?I22 | ?J22 | ?K22 | ?L22 | ?M22 | ?N22 | ?O22 | ?P22 | ?Q22 | ?R22 | ?S22 | ?T22 | ?U22 | ?V22 | ?W22 | ?X22 | ?Y22 | ?Z22 | ?A23 | ?B23 | ?C23 | ?D23 | ?E23 | ?F23 | \[inspect(beetle), inspect(beetle)\] | `all(struct('$md:inspect', 'beetle'), struct('$md:inspect', 'beetle'))` | ?G23 | ?H23 | ?I23 | ?J23 | ?K23 | ?L23 | \[inspect(beetle)\] |

- `univ(old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), ['old', never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')])`
- `findall_sorted(G22, and(functor(old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), H22, I22), struct('amounts:upto', I22, J22), arg(J22, old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), K22), once(or(unify(K22, never(L22)), and(not_unify(K22, never(M22)), unify(L22, never(K22))))), struct('cases:clause', L22, N22), univ(O22, ['c', ...N22]), functor(O22, P22, Q22), struct('amounts:upto', Q22, R22), arg(R22, O22, G22), findall(1, and(functor(old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), S22, T22), struct('amounts:upto', T22, U22), arg(U22, old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), V22), identical(V22, G22)), []), findall(1, and(functor(O22, W22, X22), struct('amounts:upto', X22, Y22), arg(Y22, O22, Z22), not_identical(Z22, G22), once(or(unify(Z22, never(A23)), and(not_unify(Z22, never(B23)), unify(A23, never(Z22))))), findall(1, and(functor(old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), C23, D23), struct('amounts:upto', D23, E23), arg(E23, old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), F23), identical(F23, A23)), []), not(struct('cases:settled', A23))), [])), [struct('$md:inspect', 'beetle'), struct('$md:inspect', 'beetle')])`
- `univ(all(struct('$md:inspect', 'beetle'), struct('$md:inspect', 'beetle')), ['all', struct('$md:inspect', 'beetle'), struct('$md:inspect', 'beetle')])`
- `findall(G23, and(functor(all(struct('$md:inspect', 'beetle'), struct('$md:inspect', 'beetle')), H23, I23), struct('amounts:upto', I23, J23), arg(J23, all(struct('$md:inspect', 'beetle'), struct('$md:inspect', 'beetle')), G23), once(or(eq(J23, 1), and(is(K23, sub(J23, 1)), arg(K23, all(struct('$md:inspect', 'beetle'), struct('$md:inspect', 'beetle')), L23), not_identical(G23, L23))))), [struct('$md:inspect', 'beetle')])`
- cases:completed(\[inspect(beetle)\], \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

### cases:completed(\[inspect(beetle)\], \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

Clause 79:

| `K` | `Ks` | `Ls` | `Case` | `New` | `Old` | `L` | `_#0` | `Arity150` | `I` | `_#1` | `Arity151` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| inspect(beetle) | "\[\]" | \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\] | \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] | `struct('new', struct('$md:inspect', 'beetle'))` | `old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'))` | ?M23 | ?N23 | ?O23 | ?P23 | ?Q23 | ?R23 | \[inspect(beetle), never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\] |

- `univ(struct('new', struct('$md:inspect', 'beetle')), ['new', struct('$md:inspect', 'beetle')])`
- `univ(old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), ['old', never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')])`
- `findall(M23, or(and(functor(struct('new', struct('$md:inspect', 'beetle')), N23, O23), struct('amounts:upto', O23, P23), arg(P23, struct('new', struct('$md:inspect', 'beetle')), M23)), and(functor(old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), Q23, R23), struct('amounts:upto', R23, P23), arg(P23, old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), M23))), [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')])`
- cases:shown(\[inspect(beetle), never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

### cases:shown(\[inspect(beetle), never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

Clause 77:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[inspect(beetle), never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\] | \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] | `old(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'))` | ?S23 | ?T23 | ?U23 | ?V23 | ?W23 | ?X23 | ?Y23 | ?Z23 | ?A24 | ?B24 | ?C24 | ?D24 | ?E24 | ?F24 | ?G24 | ?H24 | ?I24 | ?J24 | ?K24 | ?L24 | ?M24 | ?N24 | ?O24 | ?P24 | ?Q24 | ?R24 | "\[\]" | all | ?S24 | ?T24 | ?U24 | ?V24 | ?W24 | ?X24 | "\[\]" |

- `univ(old(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), ['old', struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')])`
- `findall_sorted(S23, and(functor(old(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), T23, U23), struct('amounts:upto', U23, V23), arg(V23, old(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), W23), once(or(unify(W23, never(X23)), and(not_unify(W23, never(Y23)), unify(X23, never(W23))))), struct('cases:clause', X23, Z23), univ(A24, ['c', ...Z23]), functor(A24, B24, C24), struct('amounts:upto', C24, D24), arg(D24, A24, S23), findall(1, and(functor(old(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), E24, F24), struct('amounts:upto', F24, G24), arg(G24, old(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), H24), identical(H24, S23)), []), findall(1, and(functor(A24, I24, J24), struct('amounts:upto', J24, K24), arg(K24, A24, L24), not_identical(L24, S23), once(or(unify(L24, never(M24)), and(not_unify(L24, never(N24)), unify(M24, never(L24))))), findall(1, and(functor(old(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), O24, P24), struct('amounts:upto', P24, Q24), arg(Q24, old(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), R24), identical(R24, M24)), []), not(struct('cases:settled', M24))), [])), [])`
- `univ('all', ['all'])`
- `findall(S24, and(functor('all', T24, U24), struct('amounts:upto', U24, V24), arg(V24, 'all', S24), once(or(eq(V24, 1), and(is(W24, sub(V24, 1)), arg(W24, 'all', X24), not_identical(S24, X24))))), [])`
- cases:completed("\[\]", \[inspect(beetle), never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

## Derived facts

### question 1(?Y24)

| ?Y24 |
| --- |
| beetle |

### cases:possible(?Y24)

| ?Y24 |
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

### cases:clause(?Y24, ?Z24)

| ?Y24 | ?Z24 |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| matte(beetle) | \[matte(beetle), glossy(beetle)\] |
| glossy(beetle) | \[matte(beetle), glossy(beetle)\] |
| old(beetle) | \[old(beetle), new(beetle)\] |
| new(beetle) | \[old(beetle), new(beetle)\] |
| paint\_test(beetle) | \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| never green(beetle) | \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| never matte(beetle) | \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| paint\_test(beetle) | \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |
| never blue(beetle) | \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |
| never glossy(beetle) | \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |
| inspect(beetle) | \[inspect(beetle), never paint\_test(beetle)\] |
| never paint\_test(beetle) | \[inspect(beetle), never paint\_test(beetle)\] |
| inspect(beetle) | \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| never green(beetle) | \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| never glossy(beetle) | \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| inspect(beetle) | \[inspect(beetle), never blue(beetle), never matte(beetle)\] |
| never blue(beetle) | \[inspect(beetle), never blue(beetle), never matte(beetle)\] |
| never matte(beetle) | \[inspect(beetle), never blue(beetle), never matte(beetle)\] |
| rusty(beetle) | \[rusty(beetle), never old(beetle)\] |
| never old(beetle) | \[rusty(beetle), never old(beetle)\] |
| never rusty(beetle) | \[never rusty(beetle)\] |

### inspect(?Y24)

No answers.

### paint\_test(?Y24)

No answers.

### rusty(?Y24)

No answers.

### cases:denial(?Y24)

| ?Y24 |
| --- |
| rusty(beetle) |

### question 2(?Y24)

| ?Y24 |
| --- |
| beetle |

### question 3(?Y24)

| ?Y24 |
| --- |
| beetle |

### question 4(?Y24, ?Z24)

| ?Y24 | ?Z24 |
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

### cases:relevant(inspect(beetle), ?D)

| ?D |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] |

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], ?E)

| ?E |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] |

### amounts:upto(1, ?F)

| ?F |
| --- |
| 1 |

### cases:helps(inspect(beetle), ?G)

| ?G |
| --- |
| \[inspect(beetle), never paint\_test(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:settled(inspect(beetle))

No.

### cases:clause(inspect(beetle), \[inspect(beetle)\])

No.

### cases:clause(inspect(beetle), ?H)

| ?H |
| --- |
| \[inspect(beetle), never paint\_test(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### amounts:upto(2, ?I)

| ?I |
| --- |
| 1 |
| 2 |

### cases:settled(never paint\_test(beetle))

No.

### cases:clause(never paint\_test(beetle), \[never paint\_test(beetle)\])

No.

### cases:clause(paint\_test(beetle), ?_9)

| ?_9 |
| --- |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |

### amounts:upto(3, ?I)

| ?I |
| --- |
| 1 |
| 2 |
| 3 |

### cases:settled(never green(beetle))

No.

### cases:clause(never green(beetle), \[never green(beetle)\])

No.

### cases:clause(green(beetle), ?_9)

| ?_9 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(never glossy(beetle))

No.

### cases:clause(never glossy(beetle), \[never glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?_9)

| ?_9 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_9)

| ?_9 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(never matte(beetle))

No.

### cases:clause(never matte(beetle), \[never matte(beetle)\])

No.

### cases:clause(matte(beetle), ?_9)

| ?_9 |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### amounts:upto(5, ?K)

| ?K |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |

### amounts:upto(4, ?L)

| ?L |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |

### cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], ?M)

| ?M |
| --- |
| \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] |

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], ?N)

| ?N |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] |

### cases:helps(blue(beetle), ?O)

| ?O |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(blue(beetle))

No.

### cases:clause(blue(beetle), \[blue(beetle)\])

No.

### cases:clause(blue(beetle), ?P)

| ?P |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(green(beetle))

No.

### cases:clause(green(beetle), \[green(beetle)\])

No.

### cases:clause(never green(beetle), ?_16)

| ?_16 |
| --- |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:helps(glossy(beetle), ?O)

| ?O |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:settled(glossy(beetle))

No.

### cases:clause(glossy(beetle), \[glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?R)

| ?R |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:settled(matte(beetle))

No.

### cases:clause(matte(beetle), \[matte(beetle)\])

No.

### cases:clause(never matte(beetle), ?_18)

| ?_18 |
| --- |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:helps(green(beetle), ?O)

| ?O |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:clause(green(beetle), ?T)

| ?T |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:clause(never blue(beetle), ?_20)

| ?_20 |
| --- |
| \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:helps(matte(beetle), ?O)

| ?O |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:clause(matte(beetle), ?V)

| ?V |
| --- |
| \[matte(beetle), glossy(beetle)\] |

### cases:clause(never glossy(beetle), ?_22)

| ?_22 |
| --- |
| \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:helps(paint\_test(beetle), ?O)

| ?O |
| --- |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |

### cases:settled(paint\_test(beetle))

No.

### cases:clause(paint\_test(beetle), \[paint\_test(beetle)\])

No.

### cases:clause(paint\_test(beetle), ?X)

| ?X |
| --- |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |

### amounts:upto(6, ?Y)

| ?Y |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |

### amounts:upto(7, ?Z)

| ?Z |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |

### cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], ?A1)

| ?A1 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] |

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], ?B1)

| ?B1 |
| --- |
| "\[\]" |

### cases:helps(never blue(beetle), ?C1)

| ?C1 |
| --- |
| \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |

### cases:clause(never blue(beetle), ?D1)

| ?D1 |
| --- |
| \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:clause(never paint\_test(beetle), ?_30)

| ?_30 |
| --- |
| \[inspect(beetle), never paint\_test(beetle)\] |

### cases:clause(never inspect(beetle), ?_30)

No answers.

### cases:helps(never glossy(beetle), ?C1)

| ?C1 |
| --- |
| \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |

### cases:clause(never glossy(beetle), ?F1)

| ?F1 |
| --- |
| \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:helps(never green(beetle), ?C1)

| ?C1 |
| --- |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |

### cases:clause(never green(beetle), ?G1)

| ?G1 |
| --- |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never green(beetle), never glossy(beetle)\] |

### cases:helps(never matte(beetle), ?C1)

| ?C1 |
| --- |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |

### cases:clause(never matte(beetle), ?H1)

| ?H1 |
| --- |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| \[inspect(beetle), never blue(beetle), never matte(beetle)\] |

### cases:helps(never paint\_test(beetle), ?C1)

No answers.

### cases:clause(never paint\_test(beetle), ?I1)

| ?I1 |
| --- |
| \[inspect(beetle), never paint\_test(beetle)\] |

### amounts:upto(0, ?J1)

No answers.

### cases:further("\[\]", \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], "\[\]", ?K1)

| ?K1 |
| --- |
| "\[\]" |

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], none)

Yes.

### amounts:upto(8, ?L1)

| ?L1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |

### cases:search(`set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

Yes.

### cases:step(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

Yes.

### cases:clash(\[never inspect(beetle)\])

No.

### cases:branch(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?M1)

| ?M1 |
| --- |
| none |

### cases:step(\[never paint\_test(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?N1)

| ?N1 |
| --- |
| none |

### cases:clash(\[never paint\_test(beetle)\])

No.

### cases:branch(\[never paint\_test(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?O1)

| ?O1 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?P1)

| ?P1 |
| --- |
| none |

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?Q1)

| ?Q1 |
| --- |
| none |

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?R1)

| ?R1 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?S1)

| ?S1 |
| --- |
| none |

### cases:step(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?T1)

| ?T1 |
| --- |
| none |

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?U1)

| ?U1 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:matte', 'beetle'))))`, ?V1)

| ?V1 |
| --- |
| none |

### cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:matte', 'beetle'))))`, ?W1)

| ?W1 |
| --- |
| none |

### cases:clash(\[never glossy(beetle), never matte(beetle)\])

No.

### cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:matte', 'beetle'))))`, ?X1)

| ?X1 |
| --- |
| none |

### cases:search(`set('c')`, ?Y1)

| ?Y1 |
| --- |
| none |

### cases:step("\[\]", `set('c')`, ?Z1)

| ?Z1 |
| --- |
| none |

### cases:record(none, \[never glossy(beetle), never matte(beetle)\], ?A2)

| ?A2 |
| --- |
| none |

### cases:record(none, \[green(beetle)\], ?B2)

| ?B2 |
| --- |
| none |

### cases:record(none, \[never blue(beetle)\], ?C2)

| ?C2 |
| --- |
| none |

### cases:otherwise(none, never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?D2)

| ?D2 |
| --- |
| none |

### cases:branch(\[blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?E2)

| ?E2 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?F2)

| ?F2 |
| --- |
| none |

### cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?G2)

| ?G2 |
| --- |
| none |

### cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?H2)

| ?H2 |
| --- |
| none |

### cases:record(none, \[blue(beetle)\], ?I2)

| ?I2 |
| --- |
| none |

### cases:record(none, \[never paint\_test(beetle)\], ?J2)

| ?J2 |
| --- |
| none |

### cases:record(none, \[never inspect(beetle)\], none)

Yes.

### cases:possible(green(?K2))

| ?K2 |
| --- |
| beetle |

### cases:possible(matte(beetle))

Yes.

### cases:possible(blue(?L2))

| ?L2 |
| --- |
| beetle |

### cases:possible(glossy(beetle))

Yes.

### cases:possible(paint\_test(?M2))

| ?M2 |
| --- |
| beetle |

### cases:possible(old(?N2))

| ?N2 |
| --- |
| beetle |

### inspect(?O2)

No answers.

### paint\_test(?P2)

No answers.

### rusty(?Q2)

No answers.

### question 2(?R2)

| ?R2 |
| --- |
| beetle |

### certain new(?S2)

| ?S2 |
| --- |
| beetle |

### cases:possible(new(?T2))

| ?T2 |
| --- |
| beetle |

### cases:relevant(new(beetle), ?U2)

| ?U2 |
| --- |
| \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

### cases:gather(\[new(beetle)\], \[never new(beetle)\], ?V2)

| ?V2 |
| --- |
| \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

### cases:helps(new(beetle), ?W2)

| ?W2 |
| --- |
| \[old(beetle), new(beetle)\] |

### cases:settled(new(beetle))

No.

### cases:clause(new(beetle), \[new(beetle)\])

No.

### cases:clause(new(beetle), ?X2)

| ?X2 |
| --- |
| \[old(beetle), new(beetle)\] |

### cases:settled(old(beetle))

No.

### cases:clause(old(beetle), \[old(beetle)\])

No.

### cases:clause(never old(beetle), ?_76)

| ?_76 |
| --- |
| \[rusty(beetle), never old(beetle)\] |

### cases:further(\[never old(beetle)\], \[never new(beetle), new(beetle)\], \[\[old(beetle), new(beetle)\]\], ?Z2)

| ?Z2 |
| --- |
| \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

### cases:gather(\[never old(beetle)\], \[never new(beetle), new(beetle)\], ?A3)

| ?A3 |
| --- |
| \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

### cases:helps(never old(beetle), ?B3)

| ?B3 |
| --- |
| \[rusty(beetle), never old(beetle)\] |

### cases:settled(never old(beetle))

No.

### cases:clause(never old(beetle), \[never old(beetle)\])

No.

### cases:clause(never old(beetle), ?C3)

| ?C3 |
| --- |
| \[rusty(beetle), never old(beetle)\] |

### cases:settled(rusty(beetle))

No.

### cases:clause(rusty(beetle), \[rusty(beetle)\])

No.

### cases:clause(never rusty(beetle), ?_81)

| ?_81 |
| --- |
| \[never rusty(beetle)\] |

### cases:further(\[old(beetle), never rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle)\], \[\[rusty(beetle), never old(beetle)\]\], ?E3)

| ?E3 |
| --- |
| \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

### cases:gather(\[old(beetle), never rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle)\], ?F3)

| ?F3 |
| --- |
| \[\[never rusty(beetle)\]\] |

### cases:helps(old(beetle), ?G3)

No answers.

### cases:clause(old(beetle), ?H3)

| ?H3 |
| --- |
| \[old(beetle), new(beetle)\] |

### cases:clause(never new(beetle), ?_86)

No answers.

### cases:helps(never rusty(beetle), ?G3)

| ?G3 |
| --- |
| \[never rusty(beetle)\] |

### cases:settled(never rusty(beetle))

Yes.

### cases:clause(never rusty(beetle), \[never rusty(beetle)\])

Yes.

### cases:further(\[rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\], \[\[never rusty(beetle)\]\], ?J3)

| ?J3 |
| --- |
| \[\[never rusty(beetle)\]\] |

### cases:gather(\[rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\], ?K3)

| ?K3 |
| --- |
| "\[\]" |

### cases:helps(rusty(beetle), ?L3)

| ?L3 |
| --- |
| \[rusty(beetle), never old(beetle)\] |

### cases:clause(rusty(beetle), ?M3)

| ?M3 |
| --- |
| \[rusty(beetle), never old(beetle)\] |

### cases:clause(old(beetle), ?_91)

| ?_91 |
| --- |
| \[old(beetle), new(beetle)\] |

### cases:further("\[\]", \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle), rusty(beetle)\], "\[\]", ?O3)

| ?O3 |
| --- |
| "\[\]" |

### cases:solve(\[\[never new(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:new', 'beetle'))), c(struct('$md:old', 'beetle'), struct('$md:new', 'beetle')), c(struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))), c(never(struct('$md:rusty', 'beetle'))))`, none)

Yes.

### cases:step(\[never new(beetle), never rusty(beetle)\], `set(c(never(struct('$md:new', 'beetle'))), c(struct('$md:old', 'beetle'), struct('$md:new', 'beetle')), c(struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))), c(never(struct('$md:rusty', 'beetle'))))`, none)

Yes.

### cases:clash(\[never new(beetle), never rusty(beetle)\])

No.

### cases:branch(\[never new(beetle), never rusty(beetle)\], `set(c(never(struct('$md:new', 'beetle'))), c(struct('$md:old', 'beetle'), struct('$md:new', 'beetle')), c(struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))), c(never(struct('$md:rusty', 'beetle'))))`, none)

Yes.

### cases:search(`set(c(struct('$md:old', 'beetle')), c(never(struct('$md:old', 'beetle'))))`, ?P3)

| ?P3 |
| --- |
| none |

### cases:step(\[old(beetle), never old(beetle)\], `set(c(struct('$md:old', 'beetle')), c(never(struct('$md:old', 'beetle'))))`, ?Q3)

| ?Q3 |
| --- |
| none |

### cases:clash(\[old(beetle), never old(beetle)\])

Yes.

### cases:record(none, \[never new(beetle), never rusty(beetle)\], none)

Yes.

### question 3(?R3)

| ?R3 |
| --- |
| beetle |

### certain never old(?S3)

| ?S3 |
| --- |
| beetle |

### cases:possible(never old(?T3))

No answers.

### cases:relevant(never old(beetle), ?U3)

| ?U3 |
| --- |
| \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

### cases:gather(\[never old(beetle)\], \[old(beetle)\], ?V3)

| ?V3 |
| --- |
| \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

### cases:further(\[never rusty(beetle)\], \[old(beetle), never old(beetle)\], \[\[rusty(beetle), never old(beetle)\]\], ?W3)

| ?W3 |
| --- |
| \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\] |

### cases:gather(\[never rusty(beetle)\], \[old(beetle), never old(beetle)\], ?X3)

| ?X3 |
| --- |
| \[\[never rusty(beetle)\]\] |

### cases:further(\[rusty(beetle)\], \[old(beetle), never old(beetle), never rusty(beetle)\], \[\[never rusty(beetle)\]\], ?Y3)

| ?Y3 |
| --- |
| \[\[never rusty(beetle)\]\] |

### cases:gather(\[rusty(beetle)\], \[old(beetle), never old(beetle), never rusty(beetle)\], ?Z3)

| ?Z3 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[old(beetle), never old(beetle), never rusty(beetle), rusty(beetle)\], "\[\]", ?A4)

| ?A4 |
| --- |
| "\[\]" |

### cases:solve(\[\[old(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], none)

Yes.

### cases:search(`set(c(struct('$md:old', 'beetle')), c(struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))), c(never(struct('$md:rusty', 'beetle'))))`, none)

Yes.

### cases:step(\[old(beetle), never rusty(beetle)\], `set(c(struct('$md:old', 'beetle')), c(struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))), c(never(struct('$md:rusty', 'beetle'))))`, none)

Yes.

### cases:clash(\[old(beetle), never rusty(beetle)\])

No.

### cases:branch(\[old(beetle), never rusty(beetle)\], `set(c(struct('$md:old', 'beetle')), c(struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))), c(never(struct('$md:rusty', 'beetle'))))`, none)

Yes.

### cases:record(none, \[old(beetle), never rusty(beetle)\], none)

Yes.

### question 4(?B4, ?C4)

| ?B4 | ?C4 |
| --- | --- |
| beetle | \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] |

### `open_case(struct('$md:paint_test', D4), E4)`

| ?D4 | ?E4 |
| --- | --- |
| beetle | \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] |

### cases:relevant(paint\_test(beetle), ?F4)

| ?F4 |
| --- |
| \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:gather(\[paint\_test(beetle)\], \[never paint\_test(beetle)\], ?G4)

| ?G4 |
| --- |
| \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], ?H4)

| ?H4 |
| --- |
| \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], ?I4)

| ?I4 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?J4)

| ?J4 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], ?K4)

| ?K4 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], "\[\]", ?L4)

| ?L4 |
| --- |
| "\[\]" |

### cases:solve(\[\[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(?M4))

| ?M4 |
| --- |
| \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\] |

### cases:search(`set(c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(?N4))

| ?N4 |
| --- |
| \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\] |

### cases:step(\[never paint\_test(beetle)\], `set(c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(?O4))

| ?O4 |
| --- |
| \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\] |

### cases:branch(\[never paint\_test(beetle)\], `set(c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(?P4))

| ?P4 |
| --- |
| \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\] |

### cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?Q4)

| ?Q4 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]) |

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?R4)

| ?R4 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]) |

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?S4)

| ?S4 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]) |

### cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?T4)

| ?T4 |
| --- |
| cases:open(\[green(beetle), never matte(beetle), glossy(beetle)\]) |

### cases:step(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?U4)

| ?U4 |
| --- |
| cases:open(\[green(beetle), never matte(beetle), glossy(beetle)\]) |

### cases:branch(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?V4)

| ?V4 |
| --- |
| cases:open(\[green(beetle), never matte(beetle), glossy(beetle)\]) |

### cases:search(`set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?W4)

| ?W4 |
| --- |
| cases:open(\[never matte(beetle), glossy(beetle)\]) |

### cases:step(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?X4)

| ?X4 |
| --- |
| cases:open(\[never matte(beetle), glossy(beetle)\]) |

### cases:clash(\[never matte(beetle)\])

No.

### cases:branch(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?Y4)

| ?Y4 |
| --- |
| cases:open(\[never matte(beetle), glossy(beetle)\]) |

### cases:search(`set(c(struct('$md:glossy', 'beetle')))`, ?Z4)

| ?Z4 |
| --- |
| cases:open(\[glossy(beetle)\]) |

### cases:step(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, ?A5)

| ?A5 |
| --- |
| cases:open(\[glossy(beetle)\]) |

### cases:clash(\[glossy(beetle)\])

No.

### cases:branch(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, ?B5)

| ?B5 |
| --- |
| cases:open(\[glossy(beetle)\]) |

### cases:search(set, ?C5)

| ?C5 |
| --- |
| cases:open("\[\]") |

### cases:step("\[\]", set, ?D5)

| ?D5 |
| --- |
| cases:open("\[\]") |

### cases:record(cases:open("\[\]"), \[glossy(beetle)\], ?E5)

| ?E5 |
| --- |
| cases:open(\[glossy(beetle)\]) |

### cases:record(cases:open(\[glossy(beetle)\]), \[never matte(beetle)\], ?F5)

| ?F5 |
| --- |
| cases:open(\[never matte(beetle), glossy(beetle)\]) |

### cases:record(cases:open(\[never matte(beetle), glossy(beetle)\]), \[green(beetle)\], ?G5)

| ?G5 |
| --- |
| cases:open(\[green(beetle), never matte(beetle), glossy(beetle)\]) |

### cases:record(cases:open(\[green(beetle), never matte(beetle), glossy(beetle)\]), \[never blue(beetle)\], ?H5)

| ?H5 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]) |

### cases:otherwise(cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]), never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?I5)

| ?I5 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]) |

### cases:record(cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]), \[never paint\_test(beetle)\], cases:open(?J5))

| ?J5 |
| --- |
| \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\] |

### cases:shown(\[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], ?K5)

| ?K5 |
| --- |
| \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] |

### cases:settled(never inspect(beetle))

No.

### cases:clause(never inspect(beetle), \[never inspect(beetle)\])

No.

### cases:completed(\[inspect(beetle)\], \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], ?L5)

| ?L5 |
| --- |
| \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] |

### cases:shown(\[inspect(beetle), never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], ?M5)

| ?M5 |
| --- |
| \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] |

### cases:clause(never inspect(beetle), ?N5)

No answers.

### cases:completed("\[\]", \[inspect(beetle), never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], ?O5)

| ?O5 |
| --- |
| \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] |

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

### `open_case(struct('$md:paint_test', 'beetle'), _145)`

| ?_145 |
| --- |
| \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\] |

### cases:possible(paint\_test(beetle))

Yes.

### certain paint\_test(beetle)

No.

### cases:solve(\[\[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:step(\[never paint\_test(beetle)\], `set(c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:branch(\[never paint\_test(beetle)\], `set(c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:record(cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]), \[never paint\_test(beetle)\], none)

No.

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:relevant(green(beetle), ?Q5)

| ?Q5 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?R5)

| ?R5 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?S5)

| ?S5 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], ?T5)

| ?T5 |
| --- |
| \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:further(\[blue(beetle), glossy(beetle), never paint\_test(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], ?U5)

| ?U5 |
| --- |
| \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\] |

### cases:gather(\[blue(beetle), glossy(beetle), never paint\_test(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], ?V5)

| ?V5 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:further(\[never glossy(beetle), never matte(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), glossy(beetle), never paint\_test(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], ?W5)

| ?W5 |
| --- |
| \[\[matte(beetle), glossy(beetle)\]\] |

### cases:gather(\[never glossy(beetle), never matte(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), glossy(beetle), never paint\_test(beetle)\], ?X5)

| ?X5 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), glossy(beetle), never paint\_test(beetle), never glossy(beetle), never matte(beetle)\], "\[\]", ?Y5)

| ?Y5 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:clash(\[never green(beetle)\])

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

No.

### cases:search(`set(c(struct('$md:blue', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?Z5)

| ?Z5 |
| --- |
| cases:open(\[blue(beetle), paint\_test(beetle), matte(beetle)\]) |

### cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?A6)

| ?A6 |
| --- |
| cases:open(\[blue(beetle), paint\_test(beetle), matte(beetle)\]) |

### cases:clash(\[blue(beetle)\])

No.

### cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?B6)

| ?B6 |
| --- |
| cases:open(\[blue(beetle), paint\_test(beetle), matte(beetle)\]) |

### cases:search(`set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?C6)

| ?C6 |
| --- |
| cases:open(\[paint\_test(beetle), matte(beetle)\]) |

### cases:step("\[\]", `set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?D6)

| ?D6 |
| --- |
| cases:open(\[paint\_test(beetle), matte(beetle)\]) |

### cases:branch(\[paint\_test(beetle)\], `set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?E6)

| ?E6 |
| --- |
| cases:open(\[paint\_test(beetle), matte(beetle)\]) |

### cases:search(`set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?F6)

| ?F6 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:step("\[\]", `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?G6)

| ?G6 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:branch(\[matte(beetle)\], `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?H6)

| ?H6 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:record(cases:open("\[\]"), \[matte(beetle)\], ?I6)

| ?I6 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:otherwise(cases:open(\[matte(beetle)\]), matte(beetle), `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?J6)

| ?J6 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:record(cases:open(\[matte(beetle)\]), \[paint\_test(beetle)\], ?K6)

| ?K6 |
| --- |
| cases:open(\[paint\_test(beetle), matte(beetle)\]) |

### cases:otherwise(cases:open(\[paint\_test(beetle), matte(beetle)\]), paint\_test(beetle), `set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?L6)

| ?L6 |
| --- |
| cases:open(\[paint\_test(beetle), matte(beetle)\]) |

### cases:record(cases:open(\[paint\_test(beetle), matte(beetle)\]), \[blue(beetle)\], ?M6)

| ?M6 |
| --- |
| cases:open(\[blue(beetle), paint\_test(beetle), matte(beetle)\]) |

### cases:record(cases:open(\[blue(beetle), paint\_test(beetle), matte(beetle)\]), \[never green(beetle)\], none)

No.
