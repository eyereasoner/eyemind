# Proof in Logic Markdown

## Answers

### certain inspect(?vehicle)

| vehicle |
| --- |
| beetle |
| van |
| truck |

### open coating\_test(?vehicle)

| vehicle | open case |
| --- | --- |
| beetle | green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle) |
| van | green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van) |

## Steps

### question 1(beetle)

Clause 26, line 152:

| ?vehicle |
| --- |
| beetle |

- certain inspect(beetle)

### certain inspect(beetle)

Clause 103:

| `A` | `Cs` |
| --- | --- |
| inspect(beetle) | \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] |

- cases:possible(inspect(beetle))
- cases:relevant(inspect(beetle), \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])
- cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], none)

### cases:possible(inspect(beetle))

Clause 45, line 96:

| ?vehicle |
| --- |
| beetle |

- cases:possible(paint\_test(beetle))

### cases:possible(paint\_test(beetle))

Clause 37, line 44:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:possible(green(beetle))

Clause 4, line 24:

| ?vehicle | ?kind |
| --- | --- |
| beetle | compact |

- kind(beetle, compact)

### cases:possible(matte(beetle))

Clause 6, line 34:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(green(beetle))

### cases:relevant(inspect(beetle), \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

Clause 87:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| inspect(beetle) | \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] | never inspect(beetle) | ?A |

- `once(or(unify(struct('$md:inspect', 'beetle'), never(never(struct('$md:inspect', 'beetle')))), and(not_unify(struct('$md:inspect', 'beetle'), never(A)), unify(never(struct('$md:inspect', 'beetle')), never(struct('$md:inspect', 'beetle'))))))`
- cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[inspect(beetle)\] | \[never inspect(beetle)\] | \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] | `all(struct('$md:inspect', 'beetle'))` | `old(never(struct('$md:inspect', 'beetle')))` | ?B | ?C | ?D | ?E | ?F | ?G | ?H | ?I | ?J | ?K | ?L | ?M | ?N | ?O | \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\] | `all([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))])` | ?P | ?Q | ?R | ?S | ?T | ?U | \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\] | `set([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))])` | ?V | ?W | ?X | ?Y | \[never inspect(beetle), inspect(beetle)\] | `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))` | ?Z | ?A1 | ?B1 | ?C1 | ?D1 | ?E1 | ?F1 | ?G1 | ?H1 | ?I1 | \[coating\_test(beetle), paint\_test(beetle)\] | `all(struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'))` | ?J1 | ?K1 | ?L1 | ?M1 | ?N1 | ?O1 | \[coating\_test(beetle), paint\_test(beetle)\] |

- `univ(all(struct('$md:inspect', 'beetle')), ['all', struct('$md:inspect', 'beetle')])`
- `univ(old(never(struct('$md:inspect', 'beetle'))), ['old', never(struct('$md:inspect', 'beetle'))])`
- `findall_sorted(B, and(functor(all(struct('$md:inspect', 'beetle')), C, D), struct('amounts:upto', D, E), arg(E, all(struct('$md:inspect', 'beetle')), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(never(struct('$md:inspect', 'beetle'))), L, M), struct('amounts:upto', M, N), arg(N, old(never(struct('$md:inspect', 'beetle'))), O), identical(K, O)), [])), [[struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]])`
- `univ(all([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), ['all', [struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]])`
- `findall(P, and(functor(all([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), Q, R), struct('amounts:upto', R, S), arg(S, all([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), U), not_identical(P, U))))), [[struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]])`
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]])`
- `findall(F, or(and(functor(old(never(struct('$md:inspect', 'beetle'))), V, W), struct('amounts:upto', W, E), arg(E, old(never(struct('$md:inspect', 'beetle'))), F)), and(functor(all(struct('$md:inspect', 'beetle')), X, Y), struct('amounts:upto', Y, E), arg(E, all(struct('$md:inspect', 'beetle')), F))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `findall_sorted(Z, and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), I1), identical(I1, Z)), [])), [struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `univ(all(struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), ['all', struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `findall(J1, and(functor(all(struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), K1, L1), struct('amounts:upto', L1, M1), arg(M1, all(struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, all(struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), O1), not_identical(J1, O1))))), [struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')])`
- cases:further(\[coating\_test(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:further(\[coating\_test(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

Clause 90:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| coating\_test(beetle) | \[paint\_test(beetle)\] | \[never inspect(beetle), inspect(beetle)\] | \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\] | \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] | \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] | `set([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))])` | `more([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?P1 | ?Q1 | ?R1 | ?S1 | ?T1 | ?U1 |

- cases:gather(\[coating\_test(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]])`
- `univ(more([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['more', [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(P1, or(and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), P1)), and(functor(more([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), P1))), [[struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`

### cases:gather(\[coating\_test(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[coating\_test(beetle), paint\_test(beetle)\] | \[never inspect(beetle), inspect(beetle)\] | \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] | `all(struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'))` | `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))` | ?V1 | ?W1 | ?X1 | ?Y1 | ?Z1 | ?A2 | ?B2 | ?C2 | ?D2 | ?E2 | ?F2 | ?G2 | ?H2 | ?I2 | \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | `all([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | ?J2 | ?K2 | ?L2 | ?M2 | ?N2 | ?O2 | \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | `set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | ?P2 | ?Q2 | ?R2 | ?S2 | \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\] | `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'))` | ?T2 | ?U2 | ?V2 | ?W2 | ?X2 | ?Y2 | ?Z2 | ?A3 | ?B3 | ?C3 | \[blue(beetle), blue(beetle), glossy(beetle), green(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never coating\_test(beetle), never paint\_test(beetle), never paint\_test(beetle)\] | `all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle')))` | ?D3 | ?E3 | ?F3 | ?G3 | ?H3 | ?I3 | \[blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\] |

- `univ(all(struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), ['all', struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `univ(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), ['old', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `findall_sorted(V1, and(functor(all(struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), W1, X1), struct('amounts:upto', X1, Y1), arg(Y1, all(struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), Z1), struct('cases:helps', Z1, V1), univ(A2, ['c', ...V1]), findall(1, and(functor(A2, B2, C2), struct('amounts:upto', C2, D2), arg(D2, A2, E2), functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), F2, G2), struct('amounts:upto', G2, H2), arg(H2, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), I2), identical(E2, I2)), [])), [[struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(all([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['all', [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(J2, and(functor(all([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), K2, L2), struct('amounts:upto', L2, M2), arg(M2, all([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), J2), once(or(eq(M2, 1), and(is(N2, sub(M2, 1)), arg(N2, all([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), O2), not_identical(J2, O2))))), [[struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(Z1, or(and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), P2, Q2), struct('amounts:upto', Q2, Y1), arg(Y1, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), Z1)), and(functor(all(struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), R2, S2), struct('amounts:upto', S2, Y1), arg(Y1, all(struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), Z1))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `findall_sorted(T2, and(functor(set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), U2, V2), struct('amounts:upto', V2, Y1), arg(Y1, set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), V1), univ(A2, ['c', ...V1]), functor(A2, W2, X2), struct('amounts:upto', X2, D2), arg(D2, A2, E2), once(or(unify(E2, never(T2)), and(not_unify(E2, never(Y2)), unify(T2, never(E2))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), Z2, A3), struct('amounts:upto', A3, B3), arg(B3, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), C3), identical(C3, T2)), [])), [struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- `univ(all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), ['all', struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- `findall(D3, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), E3, F3), struct('amounts:upto', F3, G3), arg(G3, all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), D3), once(or(eq(G3, 1), and(is(H3, sub(G3, 1)), arg(H3, all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), I3), not_identical(D3, I3))))), [struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

Clause 90:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\] | \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\] | \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] | `set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?J3 | ?K3 | ?L3 | ?M3 | ?N3 | ?O3 |

- cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])
- `univ(set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(J3, or(and(functor(set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), J3)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), N3, O3), struct('amounts:upto', O3, M3), arg(M3, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), J3))), [[struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\] | \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] | `all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')))` | `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'))` | ?P3 | ?Q3 | ?R3 | ?S3 | ?T3 | ?U3 | ?V3 | ?W3 | ?X3 | ?Y3 | ?Z3 | ?A4 | ?B4 | ?C4 | \[\[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?D4 | ?E4 | ?F4 | ?G4 | ?H4 | ?I4 | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?J4 | ?K4 | ?L4 | ?M4 | \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\] | `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')))` | ?N4 | ?O4 | ?P4 | ?Q4 | ?R4 | ?S4 | ?T4 | ?U4 | ?V4 | ?W4 | \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')))` | ?X4 | ?Y4 | ?Z4 | ?A5 | ?B5 | ?C5 | \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\] |

- `univ(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), ['all', struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- `univ(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), ['old', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `findall_sorted(P3, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), Q3, R3), struct('amounts:upto', R3, S3), arg(S3, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), T3), struct('cases:helps', T3, P3), univ(U3, ['c', ...P3]), findall(1, and(functor(U3, V3, W3), struct('amounts:upto', W3, X3), arg(X3, U3, Y3), functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), Z3, A4), struct('amounts:upto', A4, B4), arg(B4, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), C4), identical(Y3, C4)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(D4, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), E4, F4), struct('amounts:upto', F4, G4), arg(G4, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), D4), once(or(eq(G4, 1), and(is(H4, sub(G4, 1)), arg(H4, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), I4), not_identical(D4, I4))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(T3, or(and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), J4, K4), struct('amounts:upto', K4, S3), arg(S3, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle')), T3)), and(functor(all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), L4, M4), struct('amounts:upto', M4, S3), arg(S3, all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), T3))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- `findall_sorted(N4, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), O4, P4), struct('amounts:upto', P4, S3), arg(S3, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), P3), univ(U3, ['c', ...P3]), functor(U3, Q4, R4), struct('amounts:upto', R4, X3), arg(X3, U3, Y3), once(or(unify(Y3, never(N4)), and(not_unify(Y3, never(S4)), unify(N4, never(Y3))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), T4, U4), struct('amounts:upto', U4, V4), arg(V4, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), W4), identical(W4, N4)), [])), [never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))])`
- `findall(X4, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), Y4, Z4), struct('amounts:upto', Z4, A5), arg(A5, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), X4), once(or(eq(A5, 1), and(is(B5, sub(A5, 1)), arg(B5, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), C5), not_identical(X4, C5))))), [never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))])`
- cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

Clause 90:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | \[never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\] | \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] | "\[\]" | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))])` | more | ?D5 | ?E5 | ?F5 | ?G5 | ?H5 | ?I5 |

- cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(D5, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), E5, F5), struct('amounts:upto', F5, G5), arg(G5, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), D5)), and(functor('more', H5, I5), struct('amounts:upto', I5, G5), arg(G5, 'more', D5))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], "\[\]")

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\] | \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\] | "\[\]" | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')))` | `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')))` | ?J5 | ?K5 | ?L5 | ?M5 | ?N5 | ?O5 | ?P5 | ?Q5 | ?R5 | ?S5 | ?T5 | ?U5 | ?V5 | ?W5 | "\[\]" | all | ?X5 | ?Y5 | ?Z5 | ?A6 | ?B6 | ?C6 | "\[\]" | set | ?D6 | ?E6 | ?F6 | ?G6 | \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\] | `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')))` | ?H6 | ?I6 | ?J6 | ?K6 | ?L6 | ?M6 | ?N6 | ?O6 | ?P6 | ?Q6 | "\[\]" | all | ?R6 | ?S6 | ?T6 | ?U6 | ?V6 | ?W6 | "\[\]" |

- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))])`
- `univ(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), ['old', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- `findall_sorted(J5, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), K5, L5), struct('amounts:upto', L5, M5), arg(M5, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), N5), struct('cases:helps', N5, J5), univ(O5, ['c', ...J5]), findall(1, and(functor(O5, P5, Q5), struct('amounts:upto', Q5, R5), arg(R5, O5, S5), functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), T5, U5), struct('amounts:upto', U5, V5), arg(V5, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), W5), identical(S5, W5)), [])), [])`
- `univ('all', ['all'])`
- `findall(X5, and(functor('all', Y5, Z5), struct('amounts:upto', Z5, A6), arg(A6, 'all', X5), once(or(eq(A6, 1), and(is(B6, sub(A6, 1)), arg(B6, 'all', C6), not_identical(X5, C6))))), [])`
- `univ('set', ['set'])`
- `findall(N5, or(and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), D6, E6), struct('amounts:upto', E6, M5), arg(M5, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), N5)), and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), F6, G6), struct('amounts:upto', G6, M5), arg(M5, all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), N5))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))])`
- `findall_sorted(H6, and(functor('set', I6, J6), struct('amounts:upto', J6, M5), arg(M5, 'set', J5), univ(O5, ['c', ...J5]), functor(O5, K6, L6), struct('amounts:upto', L6, R5), arg(R5, O5, S5), once(or(unify(S5, never(H6)), and(not_unify(S5, never(M6)), unify(H6, never(S5))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), N6, O6), struct('amounts:upto', O6, P6), arg(P6, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), Q6), identical(Q6, H6)), [])), [])`
- `univ('all', ['all'])`
- `findall(R6, and(functor('all', S6, T6), struct('amounts:upto', T6, U6), arg(U6, 'all', R6), once(or(eq(U6, 1), and(is(V6, sub(U6, 1)), arg(V6, 'all', W6), not_identical(R6, W6))))), [])`
- cases:further("\[\]", \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], "\[\]", "\[\]")

### question 1(van)

Clause 26, line 152:

| ?vehicle |
| --- |
| van |

- certain inspect(van)

### certain inspect(van)

Clause 103:

| `A` | `Cs` |
| --- | --- |
| inspect(van) | \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\] |

- cases:possible(inspect(van))
- cases:relevant(inspect(van), \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])
- cases:solve(\[\[never inspect(van)\], \[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\], none)

### cases:possible(inspect(van))

Clause 45, line 96:

| ?vehicle |
| --- |
| van |

- cases:possible(paint\_test(van))

### cases:possible(paint\_test(van))

Clause 41, line 70:

| ?vehicle |
| --- |
| van |

- kind(van, van)
- cases:possible(green(van))
- cases:possible(matte(van))

### cases:possible(green(van))

Clause 4, line 24:

| ?vehicle | ?kind |
| --- | --- |
| van | van |

- kind(van, van)

### cases:possible(matte(van))

Clause 5, line 28:

| ?vehicle |
| --- |
| van |

- kind(van, van)

### cases:relevant(inspect(van), \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

Clause 87:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| inspect(van) | \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\] | never inspect(van) | ?X6 |

- `once(or(unify(struct('$md:inspect', 'van'), never(never(struct('$md:inspect', 'van')))), and(not_unify(struct('$md:inspect', 'van'), never(X6)), unify(never(struct('$md:inspect', 'van')), never(struct('$md:inspect', 'van'))))))`
- cases:gather(\[inspect(van)\], \[never inspect(van)\], \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

### cases:gather(\[inspect(van)\], \[never inspect(van)\], \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[inspect(van)\] | \[never inspect(van)\] | \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\] | `all(struct('$md:inspect', 'van'))` | `old(never(struct('$md:inspect', 'van')))` | ?Y6 | ?Z6 | ?A7 | ?B7 | ?C7 | ?D7 | ?E7 | ?F7 | ?G7 | ?H7 | ?I7 | ?J7 | ?K7 | ?L7 | \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\]\] | `all([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))])` | ?M7 | ?N7 | ?O7 | ?P7 | ?Q7 | ?R7 | \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\]\] | `set([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))])` | ?S7 | ?T7 | ?U7 | ?V7 | \[never inspect(van), inspect(van)\] | `met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'))` | ?W7 | ?X7 | ?Y7 | ?Z7 | ?A8 | ?B8 | ?C8 | ?D8 | ?E8 | ?F8 | \[coating\_test(van), paint\_test(van)\] | `all(struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'))` | ?G8 | ?H8 | ?I8 | ?J8 | ?K8 | ?L8 | \[coating\_test(van), paint\_test(van)\] |

- `univ(all(struct('$md:inspect', 'van')), ['all', struct('$md:inspect', 'van')])`
- `univ(old(never(struct('$md:inspect', 'van'))), ['old', never(struct('$md:inspect', 'van'))])`
- `findall_sorted(Y6, and(functor(all(struct('$md:inspect', 'van')), Z6, A7), struct('amounts:upto', A7, B7), arg(B7, all(struct('$md:inspect', 'van')), C7), struct('cases:helps', C7, Y6), univ(D7, ['c', ...Y6]), findall(1, and(functor(D7, E7, F7), struct('amounts:upto', F7, G7), arg(G7, D7, H7), functor(old(never(struct('$md:inspect', 'van'))), I7, J7), struct('amounts:upto', J7, K7), arg(K7, old(never(struct('$md:inspect', 'van'))), L7), identical(H7, L7)), [])), [[struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]])`
- `univ(all([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]), ['all', [struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]])`
- `findall(M7, and(functor(all([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]), N7, O7), struct('amounts:upto', O7, P7), arg(P7, all([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]), M7), once(or(eq(P7, 1), and(is(Q7, sub(P7, 1)), arg(Q7, all([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]), R7), not_identical(M7, R7))))), [[struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]])`
- `univ(set([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]), ['set', [struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]])`
- `findall(C7, or(and(functor(old(never(struct('$md:inspect', 'van'))), S7, T7), struct('amounts:upto', T7, B7), arg(B7, old(never(struct('$md:inspect', 'van'))), C7)), and(functor(all(struct('$md:inspect', 'van')), U7, V7), struct('amounts:upto', V7, B7), arg(B7, all(struct('$md:inspect', 'van')), C7))), [never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van')])`
- `univ(met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van')), ['met', never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van')])`
- `findall_sorted(W7, and(functor(set([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]), X7, Y7), struct('amounts:upto', Y7, B7), arg(B7, set([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]), Y6), univ(D7, ['c', ...Y6]), functor(D7, Z7, A8), struct('amounts:upto', A8, G7), arg(G7, D7, H7), once(or(unify(H7, never(W7)), and(not_unify(H7, never(B8)), unify(W7, never(H7))))), findall(1, and(functor(met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van')), C8, D8), struct('amounts:upto', D8, E8), arg(E8, met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van')), F8), identical(F8, W7)), [])), [struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')])`
- `univ(all(struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), ['all', struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')])`
- `findall(G8, and(functor(all(struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), H8, I8), struct('amounts:upto', I8, J8), arg(J8, all(struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), G8), once(or(eq(J8, 1), and(is(K8, sub(J8, 1)), arg(K8, all(struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), L8), not_identical(G8, L8))))), [struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')])`
- cases:further(\[coating\_test(van), paint\_test(van)\], \[never inspect(van), inspect(van)\], \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\]\], \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

### cases:further(\[coating\_test(van), paint\_test(van)\], \[never inspect(van), inspect(van)\], \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\]\], \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

Clause 90:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| coating\_test(van) | \[paint\_test(van)\] | \[never inspect(van), inspect(van)\] | \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\]\] | \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\] | \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\] | `set([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))])` | `more([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')])` | ?M8 | ?N8 | ?O8 | ?P8 | ?Q8 | ?R8 |

- cases:gather(\[coating\_test(van), paint\_test(van)\], \[never inspect(van), inspect(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])
- `univ(set([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]), ['set', [struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]])`
- `univ(more([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), ['more', [struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`
- `findall(M8, or(and(functor(set([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]), N8, O8), struct('amounts:upto', O8, P8), arg(P8, set([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]), M8)), and(functor(more([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), Q8, R8), struct('amounts:upto', R8, P8), arg(P8, more([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), M8))), [[struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`

### cases:gather(\[coating\_test(van), paint\_test(van)\], \[never inspect(van), inspect(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[coating\_test(van), paint\_test(van)\] | \[never inspect(van), inspect(van)\] | \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\] | `all(struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'))` | `old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'))` | ?S8 | ?T8 | ?U8 | ?V8 | ?W8 | ?X8 | ?Y8 | ?Z8 | ?A9 | ?B9 | ?C9 | ?D9 | ?E9 | ?F9 | \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] | `all([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])` | ?G9 | ?H9 | ?I9 | ?J9 | ?K9 | ?L9 | \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] | `set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])` | ?M9 | ?N9 | ?O9 | ?P9 | \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\] | `met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'))` | ?Q9 | ?R9 | ?S9 | ?T9 | ?U9 | ?V9 | ?W9 | ?X9 | ?Y9 | ?Z9 | \[blue(van), blue(van), glossy(van), glossy(van), green(van), green(van), matte(van), matte(van), never coating\_test(van), never coating\_test(van), never paint\_test(van), never paint\_test(van)\] | `all(struct('$md:blue', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')), never(struct('$md:paint_test', 'van')))` | ?A10 | ?B10 | ?C10 | ?D10 | ?E10 | ?F10 | \[blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\] |

- `univ(all(struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), ['all', struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')])`
- `univ(old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van')), ['old', never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van')])`
- `findall_sorted(S8, and(functor(all(struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), T8, U8), struct('amounts:upto', U8, V8), arg(V8, all(struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), W8), struct('cases:helps', W8, S8), univ(X8, ['c', ...S8]), findall(1, and(functor(X8, Y8, Z8), struct('amounts:upto', Z8, A9), arg(A9, X8, B9), functor(old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van')), C9, D9), struct('amounts:upto', D9, E9), arg(E9, old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van')), F9), identical(B9, F9)), [])), [[struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`
- `univ(all([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), ['all', [struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`
- `findall(G9, and(functor(all([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), H9, I9), struct('amounts:upto', I9, J9), arg(J9, all([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), G9), once(or(eq(J9, 1), and(is(K9, sub(J9, 1)), arg(K9, all([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), L9), not_identical(G9, L9))))), [[struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`
- `univ(set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), ['set', [struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`
- `findall(W8, or(and(functor(old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van')), M9, N9), struct('amounts:upto', N9, V8), arg(V8, old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van')), W8)), and(functor(all(struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), O9, P9), struct('amounts:upto', P9, V8), arg(V8, all(struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), W8))), [never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')])`
- `univ(met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), ['met', never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')])`
- `findall_sorted(Q9, and(functor(set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), R9, S9), struct('amounts:upto', S9, V8), arg(V8, set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), S8), univ(X8, ['c', ...S8]), functor(X8, T9, U9), struct('amounts:upto', U9, A9), arg(A9, X8, B9), once(or(unify(B9, never(Q9)), and(not_unify(B9, never(V9)), unify(Q9, never(B9))))), findall(1, and(functor(met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), W9, X9), struct('amounts:upto', X9, Y9), arg(Y9, met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), Z9), identical(Z9, Q9)), [])), [struct('$md:blue', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')), never(struct('$md:paint_test', 'van'))])`
- `univ(all(struct('$md:blue', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')), never(struct('$md:paint_test', 'van'))), ['all', struct('$md:blue', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')), never(struct('$md:paint_test', 'van'))])`
- `findall(A10, and(functor(all(struct('$md:blue', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')), never(struct('$md:paint_test', 'van'))), B10, C10), struct('amounts:upto', C10, D10), arg(D10, all(struct('$md:blue', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')), never(struct('$md:paint_test', 'van'))), A10), once(or(eq(D10, 1), and(is(E10, sub(D10, 1)), arg(E10, all(struct('$md:blue', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')), never(struct('$md:paint_test', 'van'))), F10), not_identical(A10, F10))))), [struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))])`
- cases:further(\[blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

### cases:further(\[blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

Clause 90:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(van) | \[glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\] | \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\] | \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] | \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\] | \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\] | `set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])` | `more([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')])` | ?G10 | ?H10 | ?I10 | ?J10 | ?K10 | ?L10 |

- cases:gather(\[blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\])
- `univ(set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), ['set', [struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`
- `univ(more([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), ['more', [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`
- `findall(G10, or(and(functor(set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), H10, I10), struct('amounts:upto', I10, J10), arg(J10, set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), G10)), and(functor(more([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), K10, L10), struct('amounts:upto', L10, J10), arg(J10, more([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), G10))), [[struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`

### cases:gather(\[blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\] | \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\] | \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\] | `all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')))` | `old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'))` | ?M10 | ?N10 | ?O10 | ?P10 | ?Q10 | ?R10 | ?S10 | ?T10 | ?U10 | ?V10 | ?W10 | ?X10 | ?Y10 | ?Z10 | \[\[green(van), blue(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[matte(van), glossy(van)\]\] | `all([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')])` | ?A11 | ?B11 | ?C11 | ?D11 | ?E11 | ?F11 | \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\] | `set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')])` | ?G11 | ?H11 | ?I11 | ?J11 | \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\] | `met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')))` | ?K11 | ?L11 | ?M11 | ?N11 | ?O11 | ?P11 | ?Q11 | ?R11 | ?S11 | ?T11 | \[never blue(van), never glossy(van), never green(van), never matte(van)\] | `all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')))` | ?U11 | ?V11 | ?W11 | ?X11 | ?Y11 | ?Z11 | \[never blue(van), never glossy(van), never green(van), never matte(van)\] |

- `univ(all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))), ['all', struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))])`
- `univ(old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), ['old', never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')])`
- `findall_sorted(M10, and(functor(all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))), N10, O10), struct('amounts:upto', O10, P10), arg(P10, all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))), Q10), struct('cases:helps', Q10, M10), univ(R10, ['c', ...M10]), findall(1, and(functor(R10, S10, T10), struct('amounts:upto', T10, U10), arg(U10, R10, V10), functor(old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), W10, X10), struct('amounts:upto', X10, Y10), arg(Y10, old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), Z10), identical(V10, Z10)), [])), [[struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`
- `univ(all([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), ['all', [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`
- `findall(A11, and(functor(all([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), B11, C11), struct('amounts:upto', C11, D11), arg(D11, all([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), A11), once(or(eq(D11, 1), and(is(E11, sub(D11, 1)), arg(E11, all([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), F11), not_identical(A11, F11))))), [[struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`
- `univ(set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), ['set', [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`
- `findall(Q10, or(and(functor(old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), G11, H11), struct('amounts:upto', H11, P10), arg(P10, old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van')), Q10)), and(functor(all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))), I11, J11), struct('amounts:upto', J11, P10), arg(P10, all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))), Q10))), [never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))])`
- `univ(met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))), ['met', never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))])`
- `findall_sorted(K11, and(functor(set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), L11, M11), struct('amounts:upto', M11, P10), arg(P10, set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), M10), univ(R10, ['c', ...M10]), functor(R10, N11, O11), struct('amounts:upto', O11, U10), arg(U10, R10, V10), once(or(unify(V10, never(K11)), and(not_unify(V10, never(P11)), unify(K11, never(V10))))), findall(1, and(functor(met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))), Q11, R11), struct('amounts:upto', R11, S11), arg(S11, met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))), T11), identical(T11, K11)), [])), [never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`
- `univ(all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), ['all', never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`
- `findall(U11, and(functor(all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), V11, W11), struct('amounts:upto', W11, X11), arg(X11, all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), U11), once(or(eq(X11, 1), and(is(Y11, sub(X11, 1)), arg(Y11, all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), Z11), not_identical(U11, Z11))))), [never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`
- cases:further(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

### cases:further(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

Clause 90:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(van) | \[never glossy(van), never green(van), never matte(van)\] | \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\] | \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\] | \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\] | "\[\]" | `set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')])` | more | ?A12 | ?B12 | ?C12 | ?D12 | ?E12 | ?F12 |

- cases:gather(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], "\[\]")
- `univ(set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), ['set', [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`
- `univ('more', ['more'])`
- `findall(A12, or(and(functor(set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), B12, C12), struct('amounts:upto', C12, D12), arg(D12, set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), A12)), and(functor('more', E12, F12), struct('amounts:upto', F12, D12), arg(D12, 'more', A12))), [[struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`

### cases:gather(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], "\[\]")

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(van), never glossy(van), never green(van), never matte(van)\] | \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\] | "\[\]" | `all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')))` | `old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')))` | ?G12 | ?H12 | ?I12 | ?J12 | ?K12 | ?L12 | ?M12 | ?N12 | ?O12 | ?P12 | ?Q12 | ?R12 | ?S12 | ?T12 | "\[\]" | all | ?U12 | ?V12 | ?W12 | ?X12 | ?Y12 | ?Z12 | "\[\]" | set | ?A13 | ?B13 | ?C13 | ?D13 | \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van), never blue(van), never glossy(van), never green(van), never matte(van)\] | `met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')))` | ?E13 | ?F13 | ?G13 | ?H13 | ?I13 | ?J13 | ?K13 | ?L13 | ?M13 | ?N13 | "\[\]" | all | ?O13 | ?P13 | ?Q13 | ?R13 | ?S13 | ?T13 | "\[\]" |

- `univ(all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), ['all', never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`
- `univ(old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))), ['old', never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))])`
- `findall_sorted(G12, and(functor(all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), H12, I12), struct('amounts:upto', I12, J12), arg(J12, all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), K12), struct('cases:helps', K12, G12), univ(L12, ['c', ...G12]), findall(1, and(functor(L12, M12, N12), struct('amounts:upto', N12, O12), arg(O12, L12, P12), functor(old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))), Q12, R12), struct('amounts:upto', R12, S12), arg(S12, old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))), T12), identical(P12, T12)), [])), [])`
- `univ('all', ['all'])`
- `findall(U12, and(functor('all', V12, W12), struct('amounts:upto', W12, X12), arg(X12, 'all', U12), once(or(eq(X12, 1), and(is(Y12, sub(X12, 1)), arg(Y12, 'all', Z12), not_identical(U12, Z12))))), [])`
- `univ('set', ['set'])`
- `findall(K12, or(and(functor(old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))), A13, B13), struct('amounts:upto', B13, J12), arg(J12, old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van'))), K12)), and(functor(all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), C13, D13), struct('amounts:upto', D13, J12), arg(J12, all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), K12))), [never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`
- `univ(met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), ['met', never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`
- `findall_sorted(E13, and(functor('set', F13, G13), struct('amounts:upto', G13, J12), arg(J12, 'set', G12), univ(L12, ['c', ...G12]), functor(L12, H13, I13), struct('amounts:upto', I13, O12), arg(O12, L12, P12), once(or(unify(P12, never(E13)), and(not_unify(P12, never(J13)), unify(E13, never(P12))))), findall(1, and(functor(met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), K13, L13), struct('amounts:upto', L13, M13), arg(M13, met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), N13), identical(N13, E13)), [])), [])`
- `univ('all', ['all'])`
- `findall(O13, and(functor('all', P13, Q13), struct('amounts:upto', Q13, R13), arg(R13, 'all', O13), once(or(eq(R13, 1), and(is(S13, sub(R13, 1)), arg(S13, 'all', T13), not_identical(O13, T13))))), [])`
- cases:further("\[\]", \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van), never blue(van), never glossy(van), never green(van), never matte(van)\], "\[\]", "\[\]")

### question 1(truck)

Clause 26, line 152:

| ?vehicle |
| --- |
| truck |

- certain inspect(truck)

### certain inspect(truck)

Clause 103:

| `A` | `Cs` |
| --- | --- |
| inspect(truck) | \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\] |

- cases:possible(inspect(truck))
- cases:relevant(inspect(truck), \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])
- cases:solve(\[\[never inspect(truck)\], \[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\], none)

### cases:possible(inspect(truck))

Clause 47, line 106:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(blue(truck))

### cases:possible(blue(truck))

Clause 4, line 24:

| ?vehicle | ?kind |
| --- | --- |
| truck | truck |

- kind(truck, truck)

### cases:relevant(inspect(truck), \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

Clause 87:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| inspect(truck) | \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\] | never inspect(truck) | ?U13 |

- `once(or(unify(struct('$md:inspect', 'truck'), never(never(struct('$md:inspect', 'truck')))), and(not_unify(struct('$md:inspect', 'truck'), never(U13)), unify(never(struct('$md:inspect', 'truck')), never(struct('$md:inspect', 'truck'))))))`
- cases:gather(\[inspect(truck)\], \[never inspect(truck)\], \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

### cases:gather(\[inspect(truck)\], \[never inspect(truck)\], \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[inspect(truck)\] | \[never inspect(truck)\] | \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\] | `all(struct('$md:inspect', 'truck'))` | `old(never(struct('$md:inspect', 'truck')))` | ?V13 | ?W13 | ?X13 | ?Y13 | ?Z13 | ?A14 | ?B14 | ?C14 | ?D14 | ?E14 | ?F14 | ?G14 | ?H14 | ?I14 | \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\]\] | `all([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))])` | ?J14 | ?K14 | ?L14 | ?M14 | ?N14 | ?O14 | \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\]\] | `set([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))])` | ?P14 | ?Q14 | ?R14 | ?S14 | \[never inspect(truck), inspect(truck)\] | `met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'))` | ?T14 | ?U14 | ?V14 | ?W14 | ?X14 | ?Y14 | ?Z14 | ?A15 | ?B15 | ?C15 | \[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\] | `all(struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'))` | ?D15 | ?E15 | ?F15 | ?G15 | ?H15 | ?I15 | \[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\] |

- `univ(all(struct('$md:inspect', 'truck')), ['all', struct('$md:inspect', 'truck')])`
- `univ(old(never(struct('$md:inspect', 'truck'))), ['old', never(struct('$md:inspect', 'truck'))])`
- `findall_sorted(V13, and(functor(all(struct('$md:inspect', 'truck')), W13, X13), struct('amounts:upto', X13, Y13), arg(Y13, all(struct('$md:inspect', 'truck')), Z13), struct('cases:helps', Z13, V13), univ(A14, ['c', ...V13]), findall(1, and(functor(A14, B14, C14), struct('amounts:upto', C14, D14), arg(D14, A14, E14), functor(old(never(struct('$md:inspect', 'truck'))), F14, G14), struct('amounts:upto', G14, H14), arg(H14, old(never(struct('$md:inspect', 'truck'))), I14), identical(E14, I14)), [])), [[struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]])`
- `univ(all([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]), ['all', [struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]])`
- `findall(J14, and(functor(all([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]), K14, L14), struct('amounts:upto', L14, M14), arg(M14, all([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]), J14), once(or(eq(M14, 1), and(is(N14, sub(M14, 1)), arg(N14, all([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]), O14), not_identical(J14, O14))))), [[struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]])`
- `univ(set([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]), ['set', [struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]])`
- `findall(Z13, or(and(functor(old(never(struct('$md:inspect', 'truck'))), P14, Q14), struct('amounts:upto', Q14, Y13), arg(Y13, old(never(struct('$md:inspect', 'truck'))), Z13)), and(functor(all(struct('$md:inspect', 'truck')), R14, S14), struct('amounts:upto', S14, Y13), arg(Y13, all(struct('$md:inspect', 'truck')), Z13))), [never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck')])`
- `univ(met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck')), ['met', never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck')])`
- `findall_sorted(T14, and(functor(set([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]), U14, V14), struct('amounts:upto', V14, Y13), arg(Y13, set([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]), V13), univ(A14, ['c', ...V13]), functor(A14, W14, X14), struct('amounts:upto', X14, D14), arg(D14, A14, E14), once(or(unify(E14, never(T14)), and(not_unify(E14, never(Y14)), unify(T14, never(E14))))), findall(1, and(functor(met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck')), Z14, A15), struct('amounts:upto', A15, B15), arg(B15, met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck')), C15), identical(C15, T14)), [])), [struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')])`
- `univ(all(struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), ['all', struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')])`
- `findall(D15, and(functor(all(struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), E15, F15), struct('amounts:upto', F15, G15), arg(G15, all(struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), D15), once(or(eq(G15, 1), and(is(H15, sub(G15, 1)), arg(H15, all(struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), I15), not_identical(D15, I15))))), [struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')])`
- cases:further(\[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[never inspect(truck), inspect(truck)\], \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\]\], \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

### cases:further(\[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[never inspect(truck), inspect(truck)\], \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\]\], \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

Clause 90:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| adhesion(truck) | \[blue(truck), shine(truck), texture(truck), thickness(truck)\] | \[never inspect(truck), inspect(truck)\] | \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\]\] | \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\] | \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\] | `set([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))])` | `more([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))])` | ?J15 | ?K15 | ?L15 | ?M15 | ?N15 | ?O15 |

- cases:gather(\[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[never inspect(truck), inspect(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])
- `univ(set([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]), ['set', [struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]])`
- `univ(more([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), ['more', [struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]])`
- `findall(J15, or(and(functor(set([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]), K15, L15), struct('amounts:upto', L15, M15), arg(M15, set([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]), J15)), and(functor(more([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), N15, O15), struct('amounts:upto', O15, M15), arg(M15, more([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), J15))), [[struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))], [struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]])`

### cases:gather(\[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[never inspect(truck), inspect(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\] | \[never inspect(truck), inspect(truck)\] | \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\] | `all(struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'))` | `old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'))` | ?P15 | ?Q15 | ?R15 | ?S15 | ?T15 | ?U15 | ?V15 | ?W15 | ?X15 | ?Y15 | ?Z15 | ?A16 | ?B16 | ?C16 | \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\] | `all([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))])` | ?D16 | ?E16 | ?F16 | ?G16 | ?H16 | ?I16 | \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\] | `set([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))])` | ?J16 | ?K16 | ?L16 | ?M16 | \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\] | `met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'))` | ?N16 | ?O16 | ?P16 | ?Q16 | ?R16 | ?S16 | ?T16 | ?U16 | ?V16 | ?W16 | \[glossy(truck), glossy(truck), green(truck), green(truck), green(truck), green(truck), matte(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\] | `all(struct('$md:glossy', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck')))` | ?X16 | ?Y16 | ?Z16 | ?A17 | ?B17 | ?C17 | \[glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\] |

- `univ(all(struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), ['all', struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')])`
- `univ(old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck')), ['old', never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck')])`
- `findall_sorted(P15, and(functor(all(struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), Q15, R15), struct('amounts:upto', R15, S15), arg(S15, all(struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), T15), struct('cases:helps', T15, P15), univ(U15, ['c', ...P15]), findall(1, and(functor(U15, V15, W15), struct('amounts:upto', W15, X15), arg(X15, U15, Y15), functor(old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck')), Z15, A16), struct('amounts:upto', A16, B16), arg(B16, old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck')), C16), identical(Y15, C16)), [])), [[struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]])`
- `univ(all([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]), ['all', [struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]])`
- `findall(D16, and(functor(all([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]), E16, F16), struct('amounts:upto', F16, G16), arg(G16, all([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]), D16), once(or(eq(G16, 1), and(is(H16, sub(G16, 1)), arg(H16, all([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]), I16), not_identical(D16, I16))))), [[struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]])`
- `univ(set([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]), ['set', [struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]])`
- `findall(T15, or(and(functor(old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck')), J16, K16), struct('amounts:upto', K16, S15), arg(S15, old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck')), T15)), and(functor(all(struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), L16, M16), struct('amounts:upto', M16, S15), arg(S15, all(struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), T15))), [never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')])`
- `univ(met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), ['met', never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')])`
- `findall_sorted(N16, and(functor(set([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]), O16, P16), struct('amounts:upto', P16, S15), arg(S15, set([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]), P15), univ(U15, ['c', ...P15]), functor(U15, Q16, R16), struct('amounts:upto', R16, X15), arg(X15, U15, Y15), once(or(unify(Y15, never(N16)), and(not_unify(Y15, never(S16)), unify(N16, never(Y15))))), findall(1, and(functor(met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), T16, U16), struct('amounts:upto', U16, V16), arg(V16, met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), W16), identical(W16, N16)), [])), [struct('$md:glossy', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))])`
- `univ(all(struct('$md:glossy', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), ['all', struct('$md:glossy', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))])`
- `findall(X16, and(functor(all(struct('$md:glossy', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), Y16, Z16), struct('amounts:upto', Z16, A17), arg(A17, all(struct('$md:glossy', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), X16), once(or(eq(A17, 1), and(is(B17, sub(A17, 1)), arg(B17, all(struct('$md:glossy', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), C17), not_identical(X16, C17))))), [struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))])`
- cases:further(\[glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

### cases:further(\[glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

Clause 90:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| glossy(truck) | \[green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\] | \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\] | \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\] | \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\] | \[\[matte(truck), glossy(truck), never green(truck)\]\] | `set([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))])` | `more([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))])` | ?D17 | ?E17 | ?F17 | ?G17 | ?H17 | ?I17 |

- cases:gather(\[glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[\[matte(truck), glossy(truck), never green(truck)\]\])
- `univ(set([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]), ['set', [struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]])`
- `univ(more([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), ['more', [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]])`
- `findall(D17, or(and(functor(set([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]), E17, F17), struct('amounts:upto', F17, G17), arg(G17, set([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]), D17)), and(functor(more([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), H17, I17), struct('amounts:upto', I17, G17), arg(G17, more([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), D17))), [[struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]])`

### cases:gather(\[glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[\[matte(truck), glossy(truck), never green(truck)\]\])

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\] | \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\] | \[\[matte(truck), glossy(truck), never green(truck)\]\] | `all(struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck')))` | `old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'))` | ?J17 | ?K17 | ?L17 | ?M17 | ?N17 | ?O17 | ?P17 | ?Q17 | ?R17 | ?S17 | ?T17 | ?U17 | ?V17 | ?W17 | \[\[matte(truck), glossy(truck), never green(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\] | `all([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))])` | ?X17 | ?Y17 | ?Z17 | ?A18 | ?B18 | ?C18 | \[\[matte(truck), glossy(truck), never green(truck)\]\] | `set([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))])` | ?D18 | ?E18 | ?F18 | ?G18 | \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\] | `met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck')))` | ?H18 | ?I18 | ?J18 | ?K18 | ?L18 | ?M18 | ?N18 | ?O18 | ?P18 | ?Q18 | \[never glossy(truck), never matte(truck)\] | `all(never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck')))` | ?R18 | ?S18 | ?T18 | ?U18 | ?V18 | ?W18 | \[never glossy(truck), never matte(truck)\] |

- `univ(all(struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), ['all', struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))])`
- `univ(old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), ['old', never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')])`
- `findall_sorted(J17, and(functor(all(struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), K17, L17), struct('amounts:upto', L17, M17), arg(M17, all(struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), N17), struct('cases:helps', N17, J17), univ(O17, ['c', ...J17]), findall(1, and(functor(O17, P17, Q17), struct('amounts:upto', Q17, R17), arg(R17, O17, S17), functor(old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), T17, U17), struct('amounts:upto', U17, V17), arg(V17, old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), W17), identical(S17, W17)), [])), [[struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]])`
- `univ(all([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), ['all', [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]])`
- `findall(X17, and(functor(all([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), Y17, Z17), struct('amounts:upto', Z17, A18), arg(A18, all([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), X17), once(or(eq(A18, 1), and(is(B18, sub(A18, 1)), arg(B18, all([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), C18), not_identical(X17, C18))))), [[struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]])`
- `univ(set([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), ['set', [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]])`
- `findall(N17, or(and(functor(old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), D18, E18), struct('amounts:upto', E18, M17), arg(M17, old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck')), N17)), and(functor(all(struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), F18, G18), struct('amounts:upto', G18, M17), arg(M17, all(struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), N17))), [never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))])`
- `univ(met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), ['met', never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))])`
- `findall_sorted(H18, and(functor(set([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), I18, J18), struct('amounts:upto', J18, M17), arg(M17, set([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), J17), univ(O17, ['c', ...J17]), functor(O17, K18, L18), struct('amounts:upto', L18, R17), arg(R17, O17, S17), once(or(unify(S17, never(H18)), and(not_unify(S17, never(M18)), unify(H18, never(S17))))), findall(1, and(functor(met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), N18, O18), struct('amounts:upto', O18, P18), arg(P18, met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), Q18), identical(Q18, H18)), [])), [never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))])`
- `univ(all(never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))), ['all', never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))])`
- `findall(R18, and(functor(all(never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))), S18, T18), struct('amounts:upto', T18, U18), arg(U18, all(never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))), R18), once(or(eq(U18, 1), and(is(V18, sub(U18, 1)), arg(V18, all(never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))), W18), not_identical(R18, W18))))), [never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))])`
- cases:further(\[never glossy(truck), never matte(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[\[matte(truck), glossy(truck), never green(truck)\]\], \[\[matte(truck), glossy(truck), never green(truck)\]\])

### cases:further(\[never glossy(truck), never matte(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[\[matte(truck), glossy(truck), never green(truck)\]\], \[\[matte(truck), glossy(truck), never green(truck)\]\])

Clause 90:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never glossy(truck) | \[never matte(truck)\] | \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\] | \[\[matte(truck), glossy(truck), never green(truck)\]\] | \[\[matte(truck), glossy(truck), never green(truck)\]\] | "\[\]" | `set([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))])` | more | ?X18 | ?Y18 | ?Z18 | ?A19 | ?B19 | ?C19 |

- cases:gather(\[never glossy(truck), never matte(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], "\[\]")
- `univ(set([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), ['set', [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]])`
- `univ('more', ['more'])`
- `findall(X18, or(and(functor(set([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), Y18, Z18), struct('amounts:upto', Z18, A19), arg(A19, set([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), X18)), and(functor('more', B19, C19), struct('amounts:upto', C19, A19), arg(A19, 'more', X18))), [[struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]])`

### cases:gather(\[never glossy(truck), never matte(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], "\[\]")

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never glossy(truck), never matte(truck)\] | \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\] | "\[\]" | `all(never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck')))` | `old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck')))` | ?D19 | ?E19 | ?F19 | ?G19 | ?H19 | ?I19 | ?J19 | ?K19 | ?L19 | ?M19 | ?N19 | ?O19 | ?P19 | ?Q19 | "\[\]" | all | ?R19 | ?S19 | ?T19 | ?U19 | ?V19 | ?W19 | "\[\]" | set | ?X19 | ?Y19 | ?Z19 | ?A20 | \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck), never glossy(truck), never matte(truck)\] | `met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck')), never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck')))` | ?B20 | ?C20 | ?D20 | ?E20 | ?F20 | ?G20 | ?H20 | ?I20 | ?J20 | ?K20 | "\[\]" | all | ?L20 | ?M20 | ?N20 | ?O20 | ?P20 | ?Q20 | "\[\]" |

- `univ(all(never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))), ['all', never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))])`
- `univ(old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), ['old', never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))])`
- `findall_sorted(D19, and(functor(all(never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))), E19, F19), struct('amounts:upto', F19, G19), arg(G19, all(never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))), H19), struct('cases:helps', H19, D19), univ(I19, ['c', ...D19]), findall(1, and(functor(I19, J19, K19), struct('amounts:upto', K19, L19), arg(L19, I19, M19), functor(old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), N19, O19), struct('amounts:upto', O19, P19), arg(P19, old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), Q19), identical(M19, Q19)), [])), [])`
- `univ('all', ['all'])`
- `findall(R19, and(functor('all', S19, T19), struct('amounts:upto', T19, U19), arg(U19, 'all', R19), once(or(eq(U19, 1), and(is(V19, sub(U19, 1)), arg(V19, 'all', W19), not_identical(R19, W19))))), [])`
- `univ('set', ['set'])`
- `findall(H19, or(and(functor(old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), X19, Y19), struct('amounts:upto', Y19, G19), arg(G19, old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), H19)), and(functor(all(never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))), Z19, A20), struct('amounts:upto', A20, G19), arg(G19, all(never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))), H19))), [never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck')), never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))])`
- `univ(met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck')), never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))), ['met', never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck')), never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))])`
- `findall_sorted(B20, and(functor('set', C20, D20), struct('amounts:upto', D20, G19), arg(G19, 'set', D19), univ(I19, ['c', ...D19]), functor(I19, E20, F20), struct('amounts:upto', F20, L19), arg(L19, I19, M19), once(or(unify(M19, never(B20)), and(not_unify(M19, never(G20)), unify(B20, never(M19))))), findall(1, and(functor(met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck')), never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))), H20, I20), struct('amounts:upto', I20, J20), arg(J20, met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck')), never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck'))), K20), identical(K20, B20)), [])), [])`
- `univ('all', ['all'])`
- `findall(L20, and(functor('all', M20, N20), struct('amounts:upto', N20, O20), arg(O20, 'all', L20), once(or(eq(O20, 1), and(is(P20, sub(O20, 1)), arg(P20, 'all', Q20), not_identical(L20, Q20))))), [])`
- cases:further("\[\]", \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck), never glossy(truck), never matte(truck)\], "\[\]", "\[\]")

### cases:possible(blue(beetle))

Clause 4, line 24:

| ?vehicle | ?kind |
| --- | --- |
| beetle | compact |

- kind(beetle, compact)

### cases:possible(blue(van))

Clause 4, line 24:

| ?vehicle | ?kind |
| --- | --- |
| van | van |

- kind(van, van)

### cases:possible(green(truck))

Clause 4, line 24:

| ?vehicle | ?kind |
| --- | --- |
| truck | truck |

- kind(truck, truck)

### cases:possible(glossy(van))

Clause 5, line 28:

| ?vehicle |
| --- |
| van |

- kind(van, van)

### cases:possible(glossy(beetle))

Clause 6, line 34:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(green(beetle))

### cases:possible(metallic(beetle))

Clause 7, line 39:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(blue(beetle))

### cases:possible(pearl(beetle))

Clause 7, line 39:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(blue(beetle))

### cases:possible(matte(truck))

Clause 19, line 111:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))

### cases:possible(glossy(truck))

Clause 19, line 111:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))

### cases:possible(coating\_test(beetle))

Clause 39, line 56:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(blue(beetle))
- cases:possible(metallic(beetle))

### cases:possible(coating\_test(van))

Clause 42, line 76:

| ?vehicle |
| --- |
| van |

- kind(van, van)
- cases:possible(green(van))
- cases:possible(glossy(van))

### cases:possible(texture(truck))

Clause 48, line 116:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(matte(truck))

### cases:possible(thickness(truck))

Clause 49, line 122:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(matte(truck))

### cases:possible(shine(truck))

Clause 51, line 133:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(glossy(truck))

### cases:possible(adhesion(truck))

Clause 52, line 139:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(glossy(truck))

### cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

Clause 4, line 24:

| ?vehicle | ?kind |
| --- | --- |
| beetle | compact |

- kind(beetle, compact)

### cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

Clause 4, line 24:

| ?vehicle | ?kind |
| --- | --- |
| beetle | compact |

- kind(beetle, compact)

### cases:clause(green(van), \[green(van), blue(van)\])

Clause 4, line 24:

| ?vehicle | ?kind |
| --- | --- |
| van | van |

- kind(van, van)

### cases:clause(blue(van), \[green(van), blue(van)\])

Clause 4, line 24:

| ?vehicle | ?kind |
| --- | --- |
| van | van |

- kind(van, van)

### cases:clause(green(truck), \[green(truck), blue(truck)\])

Clause 4, line 24:

| ?vehicle | ?kind |
| --- | --- |
| truck | truck |

- kind(truck, truck)

### cases:clause(blue(truck), \[green(truck), blue(truck)\])

Clause 4, line 24:

| ?vehicle | ?kind |
| --- | --- |
| truck | truck |

- kind(truck, truck)

### cases:clause(matte(van), \[matte(van), glossy(van)\])

Clause 5, line 28:

| ?vehicle |
| --- |
| van |

- kind(van, van)

### cases:clause(glossy(van), \[matte(van), glossy(van)\])

Clause 5, line 28:

| ?vehicle |
| --- |
| van |

- kind(van, van)

### cases:clause(matte(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])

Clause 6, line 34:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(green(beetle))

### cases:clause(glossy(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])

Clause 6, line 34:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])

Clause 6, line 34:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(green(beetle))

### cases:clause(metallic(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])

Clause 7, line 39:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(blue(beetle))

### cases:clause(pearl(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])

Clause 7, line 39:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(blue(beetle))

### cases:clause(never blue(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])

Clause 7, line 39:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(blue(beetle))

### cases:clause(matte(truck), \[matte(truck), glossy(truck), never green(truck)\])

Clause 19, line 111:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))

### cases:clause(glossy(truck), \[matte(truck), glossy(truck), never green(truck)\])

Clause 19, line 111:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))

### cases:clause(never green(truck), \[matte(truck), glossy(truck), never green(truck)\])

Clause 19, line 111:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))

### cases:clause(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

Clause 37, line 44:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(never green(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

Clause 37, line 44:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(never matte(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

Clause 37, line 44:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])

Clause 38, line 50:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never green(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])

Clause 38, line 50:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never glossy(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])

Clause 38, line 50:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(coating\_test(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])

Clause 39, line 56:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(blue(beetle))
- cases:possible(metallic(beetle))

### cases:clause(never blue(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])

Clause 39, line 56:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(blue(beetle))
- cases:possible(metallic(beetle))

### cases:clause(never metallic(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])

Clause 39, line 56:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(blue(beetle))
- cases:possible(metallic(beetle))

### cases:clause(coating\_test(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])

Clause 40, line 62:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(blue(beetle))
- cases:possible(pearl(beetle))

### cases:clause(never blue(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])

Clause 40, line 62:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(blue(beetle))
- cases:possible(pearl(beetle))

### cases:clause(never pearl(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])

Clause 40, line 62:

| ?vehicle |
| --- |
| beetle |

- kind(beetle, compact)
- cases:possible(blue(beetle))
- cases:possible(pearl(beetle))

### cases:clause(paint\_test(van), \[paint\_test(van), never green(van), never matte(van)\])

Clause 41, line 70:

| ?vehicle |
| --- |
| van |

- kind(van, van)
- cases:possible(green(van))
- cases:possible(matte(van))

### cases:clause(never green(van), \[paint\_test(van), never green(van), never matte(van)\])

Clause 41, line 70:

| ?vehicle |
| --- |
| van |

- kind(van, van)
- cases:possible(green(van))
- cases:possible(matte(van))

### cases:clause(never matte(van), \[paint\_test(van), never green(van), never matte(van)\])

Clause 41, line 70:

| ?vehicle |
| --- |
| van |

- kind(van, van)
- cases:possible(green(van))
- cases:possible(matte(van))

### cases:clause(coating\_test(van), \[coating\_test(van), never green(van), never glossy(van)\])

Clause 42, line 76:

| ?vehicle |
| --- |
| van |

- kind(van, van)
- cases:possible(green(van))
- cases:possible(glossy(van))

### cases:clause(never green(van), \[coating\_test(van), never green(van), never glossy(van)\])

Clause 42, line 76:

| ?vehicle |
| --- |
| van |

- kind(van, van)
- cases:possible(green(van))
- cases:possible(glossy(van))

### cases:clause(never glossy(van), \[coating\_test(van), never green(van), never glossy(van)\])

Clause 42, line 76:

| ?vehicle |
| --- |
| van |

- kind(van, van)
- cases:possible(green(van))
- cases:possible(glossy(van))

### cases:clause(coating\_test(van), \[coating\_test(van), never blue(van), never matte(van)\])

Clause 43, line 82:

| ?vehicle |
| --- |
| van |

- kind(van, van)
- cases:possible(blue(van))
- cases:possible(matte(van))

### cases:clause(never blue(van), \[coating\_test(van), never blue(van), never matte(van)\])

Clause 43, line 82:

| ?vehicle |
| --- |
| van |

- kind(van, van)
- cases:possible(blue(van))
- cases:possible(matte(van))

### cases:clause(never matte(van), \[coating\_test(van), never blue(van), never matte(van)\])

Clause 43, line 82:

| ?vehicle |
| --- |
| van |

- kind(van, van)
- cases:possible(blue(van))
- cases:possible(matte(van))

### cases:clause(paint\_test(van), \[paint\_test(van), never blue(van), never glossy(van)\])

Clause 44, line 88:

| ?vehicle |
| --- |
| van |

- kind(van, van)
- cases:possible(blue(van))
- cases:possible(glossy(van))

### cases:clause(never blue(van), \[paint\_test(van), never blue(van), never glossy(van)\])

Clause 44, line 88:

| ?vehicle |
| --- |
| van |

- kind(van, van)
- cases:possible(blue(van))
- cases:possible(glossy(van))

### cases:clause(never glossy(van), \[paint\_test(van), never blue(van), never glossy(van)\])

Clause 44, line 88:

| ?vehicle |
| --- |
| van |

- kind(van, van)
- cases:possible(blue(van))
- cases:possible(glossy(van))

### cases:clause(inspect(beetle), \[inspect(beetle), never paint\_test(beetle)\])

Clause 45, line 96:

| ?vehicle |
| --- |
| beetle |

- cases:possible(paint\_test(beetle))

### cases:clause(never paint\_test(beetle), \[inspect(beetle), never paint\_test(beetle)\])

Clause 45, line 96:

| ?vehicle |
| --- |
| beetle |

- cases:possible(paint\_test(beetle))

### cases:clause(inspect(van), \[inspect(van), never paint\_test(van)\])

Clause 45, line 96:

| ?vehicle |
| --- |
| van |

- cases:possible(paint\_test(van))

### cases:clause(never paint\_test(van), \[inspect(van), never paint\_test(van)\])

Clause 45, line 96:

| ?vehicle |
| --- |
| van |

- cases:possible(paint\_test(van))

### cases:clause(inspect(beetle), \[inspect(beetle), never coating\_test(beetle)\])

Clause 46, line 100:

| ?vehicle |
| --- |
| beetle |

- cases:possible(coating\_test(beetle))

### cases:clause(never coating\_test(beetle), \[inspect(beetle), never coating\_test(beetle)\])

Clause 46, line 100:

| ?vehicle |
| --- |
| beetle |

- cases:possible(coating\_test(beetle))

### cases:clause(inspect(van), \[inspect(van), never coating\_test(van)\])

Clause 46, line 100:

| ?vehicle |
| --- |
| van |

- cases:possible(coating\_test(van))

### cases:clause(never coating\_test(van), \[inspect(van), never coating\_test(van)\])

Clause 46, line 100:

| ?vehicle |
| --- |
| van |

- cases:possible(coating\_test(van))

### cases:clause(inspect(truck), \[inspect(truck), never blue(truck)\])

Clause 47, line 106:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(blue(truck))

### cases:clause(never blue(truck), \[inspect(truck), never blue(truck)\])

Clause 47, line 106:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(blue(truck))

### cases:clause(texture(truck), \[texture(truck), never green(truck), never matte(truck)\])

Clause 48, line 116:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(matte(truck))

### cases:clause(never green(truck), \[texture(truck), never green(truck), never matte(truck)\])

Clause 48, line 116:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(matte(truck))

### cases:clause(never matte(truck), \[texture(truck), never green(truck), never matte(truck)\])

Clause 48, line 116:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(matte(truck))

### cases:clause(thickness(truck), \[thickness(truck), never green(truck), never matte(truck)\])

Clause 49, line 122:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(matte(truck))

### cases:clause(never green(truck), \[thickness(truck), never green(truck), never matte(truck)\])

Clause 49, line 122:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(matte(truck))

### cases:clause(never matte(truck), \[thickness(truck), never green(truck), never matte(truck)\])

Clause 49, line 122:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(matte(truck))

### cases:clause(inspect(truck), \[inspect(truck), never texture(truck), never thickness(truck)\])

Clause 50, line 128:

| ?vehicle |
| --- |
| truck |

- cases:possible(texture(truck))
- cases:possible(thickness(truck))

### cases:clause(never texture(truck), \[inspect(truck), never texture(truck), never thickness(truck)\])

Clause 50, line 128:

| ?vehicle |
| --- |
| truck |

- cases:possible(texture(truck))
- cases:possible(thickness(truck))

### cases:clause(never thickness(truck), \[inspect(truck), never texture(truck), never thickness(truck)\])

Clause 50, line 128:

| ?vehicle |
| --- |
| truck |

- cases:possible(texture(truck))
- cases:possible(thickness(truck))

### cases:clause(shine(truck), \[shine(truck), never green(truck), never glossy(truck)\])

Clause 51, line 133:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(glossy(truck))

### cases:clause(never green(truck), \[shine(truck), never green(truck), never glossy(truck)\])

Clause 51, line 133:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(glossy(truck))

### cases:clause(never glossy(truck), \[shine(truck), never green(truck), never glossy(truck)\])

Clause 51, line 133:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(glossy(truck))

### cases:clause(adhesion(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])

Clause 52, line 139:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(glossy(truck))

### cases:clause(never green(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])

Clause 52, line 139:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(glossy(truck))

### cases:clause(never glossy(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])

Clause 52, line 139:

| ?vehicle |
| --- |
| truck |

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(glossy(truck))

### cases:clause(inspect(truck), \[inspect(truck), never shine(truck), never adhesion(truck)\])

Clause 53, line 145:

| ?vehicle |
| --- |
| truck |

- cases:possible(shine(truck))
- cases:possible(adhesion(truck))

### cases:clause(never shine(truck), \[inspect(truck), never shine(truck), never adhesion(truck)\])

Clause 53, line 145:

| ?vehicle |
| --- |
| truck |

- cases:possible(shine(truck))
- cases:possible(adhesion(truck))

### cases:clause(never adhesion(truck), \[inspect(truck), never shine(truck), never adhesion(truck)\])

Clause 53, line 145:

| ?vehicle |
| --- |
| truck |

- cases:possible(shine(truck))
- cases:possible(adhesion(truck))

### question 2(beetle, \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

Clause 28, line 153:

| ?vehicle | `V1` |
| --- | --- |
| beetle | \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\] |

- open coating\_test(beetle)

### open coating\_test(beetle)

Clause 105:

| `A` | `Case` | `Cs` | `Ls` |
| --- | --- | --- | --- |
| coating\_test(beetle) | \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\] | \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] |

- cases:possible(coating\_test(beetle))
- cases:relevant(coating\_test(beetle), \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])
- cases:solve(\[\[never coating\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], cases:open(\[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]))
- cases:shown(\[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

### cases:relevant(coating\_test(beetle), \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 87:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| coating\_test(beetle) | \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | never coating\_test(beetle) | ?R20 |

- `once(or(unify(struct('$md:coating_test', 'beetle'), never(never(struct('$md:coating_test', 'beetle')))), and(not_unify(struct('$md:coating_test', 'beetle'), never(R20)), unify(never(struct('$md:coating_test', 'beetle')), never(struct('$md:coating_test', 'beetle'))))))`
- cases:gather(\[coating\_test(beetle)\], \[never coating\_test(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:gather(\[coating\_test(beetle)\], \[never coating\_test(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[coating\_test(beetle)\] | \[never coating\_test(beetle)\] | \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | `all(struct('$md:coating_test', 'beetle'))` | `old(never(struct('$md:coating_test', 'beetle')))` | ?S20 | ?T20 | ?U20 | ?V20 | ?W20 | ?X20 | ?Y20 | ?Z20 | ?A21 | ?B21 | ?C21 | ?D21 | ?E21 | ?F21 | \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\]\] | `all([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))])` | ?G21 | ?H21 | ?I21 | ?J21 | ?K21 | ?L21 | \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\]\] | `set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))])` | ?M21 | ?N21 | ?O21 | ?P21 | \[never coating\_test(beetle), coating\_test(beetle)\] | `met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'))` | ?Q21 | ?R21 | ?S21 | ?T21 | ?U21 | ?V21 | ?W21 | ?X21 | ?Y21 | ?Z21 | \[blue(beetle), blue(beetle), metallic(beetle), pearl(beetle)\] | `all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'))` | ?A22 | ?B22 | ?C22 | ?D22 | ?E22 | ?F22 | \[blue(beetle), metallic(beetle), pearl(beetle)\] |

- `univ(all(struct('$md:coating_test', 'beetle')), ['all', struct('$md:coating_test', 'beetle')])`
- `univ(old(never(struct('$md:coating_test', 'beetle'))), ['old', never(struct('$md:coating_test', 'beetle'))])`
- `findall_sorted(S20, and(functor(all(struct('$md:coating_test', 'beetle')), T20, U20), struct('amounts:upto', U20, V20), arg(V20, all(struct('$md:coating_test', 'beetle')), W20), struct('cases:helps', W20, S20), univ(X20, ['c', ...S20]), findall(1, and(functor(X20, Y20, Z20), struct('amounts:upto', Z20, A21), arg(A21, X20, B21), functor(old(never(struct('$md:coating_test', 'beetle'))), C21, D21), struct('amounts:upto', D21, E21), arg(E21, old(never(struct('$md:coating_test', 'beetle'))), F21), identical(B21, F21)), [])), [[struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]])`
- `univ(all([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]), ['all', [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]])`
- `findall(G21, and(functor(all([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]), H21, I21), struct('amounts:upto', I21, J21), arg(J21, all([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]), G21), once(or(eq(J21, 1), and(is(K21, sub(J21, 1)), arg(K21, all([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]), L21), not_identical(G21, L21))))), [[struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]])`
- `univ(set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]), ['set', [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]])`
- `findall(W20, or(and(functor(old(never(struct('$md:coating_test', 'beetle'))), M21, N21), struct('amounts:upto', N21, V20), arg(V20, old(never(struct('$md:coating_test', 'beetle'))), W20)), and(functor(all(struct('$md:coating_test', 'beetle')), O21, P21), struct('amounts:upto', P21, V20), arg(V20, all(struct('$md:coating_test', 'beetle')), W20))), [never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle')])`
- `univ(met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle')), ['met', never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle')])`
- `findall_sorted(Q21, and(functor(set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]), R21, S21), struct('amounts:upto', S21, V20), arg(V20, set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]), S20), univ(X20, ['c', ...S20]), functor(X20, T21, U21), struct('amounts:upto', U21, A21), arg(A21, X20, B21), once(or(unify(B21, never(Q21)), and(not_unify(B21, never(V21)), unify(Q21, never(B21))))), findall(1, and(functor(met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle')), W21, X21), struct('amounts:upto', X21, Y21), arg(Y21, met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle')), Z21), identical(Z21, Q21)), [])), [struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')])`
- `univ(all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')])`
- `findall(A22, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), B22, C22), struct('amounts:upto', C22, D22), arg(D22, all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), A22), once(or(eq(D22, 1), and(is(E22, sub(D22, 1)), arg(E22, all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), F22), not_identical(A22, F22))))), [struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')])`
- cases:further(\[blue(beetle), metallic(beetle), pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\]\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:further(\[blue(beetle), metallic(beetle), pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\]\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 90:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[metallic(beetle), pearl(beetle)\] | \[never coating\_test(beetle), coating\_test(beetle)\] | \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\]\] | \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | `set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))])` | `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | ?G22 | ?H22 | ?I22 | ?J22 | ?K22 | ?L22 |

- cases:gather(\[blue(beetle), metallic(beetle), pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])
- `univ(set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]), ['set', [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(G22, or(and(functor(set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]), H22, I22), struct('amounts:upto', I22, J22), arg(J22, set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]), G22)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), K22, L22), struct('amounts:upto', L22, J22), arg(J22, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), G22))), [[struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`

### cases:gather(\[blue(beetle), metallic(beetle), pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle), metallic(beetle), pearl(beetle)\] | \[never coating\_test(beetle), coating\_test(beetle)\] | \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | `all(struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'))` | `old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'))` | ?M22 | ?N22 | ?O22 | ?P22 | ?Q22 | ?R22 | ?S22 | ?T22 | ?U22 | ?V22 | ?W22 | ?X22 | ?Y22 | ?Z22 | \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?A23 | ?B23 | ?C23 | ?D23 | ?E23 | ?F23 | \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?G23 | ?H23 | ?I23 | ?J23 | \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\] | `met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'))` | ?K23 | ?L23 | ?M23 | ?N23 | ?O23 | ?P23 | ?Q23 | ?R23 | ?S23 | ?T23 | \[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')))` | ?U23 | ?V23 | ?W23 | ?X23 | ?Y23 | ?Z23 | \[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\] |

- `univ(all(struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')])`
- `univ(old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle')), ['old', never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle')])`
- `findall_sorted(M22, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), N22, O22), struct('amounts:upto', O22, P22), arg(P22, all(struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), Q22), struct('cases:helps', Q22, M22), univ(R22, ['c', ...M22]), findall(1, and(functor(R22, S22, T22), struct('amounts:upto', T22, U22), arg(U22, R22, V22), functor(old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle')), W22, X22), struct('amounts:upto', X22, Y22), arg(Y22, old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle')), Z22), identical(V22, Z22)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(A23, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), B23, C23), struct('amounts:upto', C23, D23), arg(D23, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), A23), once(or(eq(D23, 1), and(is(E23, sub(D23, 1)), arg(E23, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), F23), not_identical(A23, F23))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(Q22, or(and(functor(old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle')), G23, H23), struct('amounts:upto', H23, P22), arg(P22, old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle')), Q22)), and(functor(all(struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), I23, J23), struct('amounts:upto', J23, P22), arg(P22, all(struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), Q22))), [never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')])`
- `univ(met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), ['met', never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')])`
- `findall_sorted(K23, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), L23, M23), struct('amounts:upto', M23, P22), arg(P22, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), M22), univ(R22, ['c', ...M22]), functor(R22, N23, O23), struct('amounts:upto', O23, U22), arg(U22, R22, V22), once(or(unify(V22, never(K23)), and(not_unify(V22, never(P23)), unify(K23, never(V22))))), findall(1, and(functor(met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), Q23, R23), struct('amounts:upto', R23, S23), arg(S23, met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), T23), identical(T23, K23)), [])), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))])`
- `findall(U23, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), V23, W23), struct('amounts:upto', W23, X23), arg(X23, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), U23), once(or(eq(X23, 1), and(is(Y23, sub(X23, 1)), arg(Y23, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), Z23), not_identical(U23, Z23))))), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))])`
- cases:further(\[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\], \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\], \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 90:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | \[never green(beetle), never metallic(beetle), never pearl(beetle)\] | \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\] | \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))])` | `more([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | ?A24 | ?B24 | ?C24 | ?D24 | ?E24 | ?F24 |

- cases:gather(\[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(more([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['more', [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(A24, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), B24, C24), struct('amounts:upto', C24, D24), arg(D24, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), A24)), and(functor(more([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), E24, F24), struct('amounts:upto', F24, D24), arg(D24, more([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), A24))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`

### cases:gather(\[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\] | \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\] | \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')))` | `old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'))` | ?G24 | ?H24 | ?I24 | ?J24 | ?K24 | ?L24 | ?M24 | ?N24 | ?O24 | ?P24 | ?Q24 | ?R24 | ?S24 | ?T24 | \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | `all([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | ?U24 | ?V24 | ?W24 | ?X24 | ?Y24 | ?Z24 | \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | `set([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | ?A25 | ?B25 | ?C25 | ?D25 | \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\] | `met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')))` | ?E25 | ?F25 | ?G25 | ?H25 | ?I25 | ?J25 | ?K25 | ?L25 | ?M25 | ?N25 | \[glossy(beetle), green(beetle), green(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle), never paint\_test(beetle)\] | `all(struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle')))` | ?O25 | ?P25 | ?Q25 | ?R25 | ?S25 | ?T25 | \[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\] |

- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))])`
- `univ(old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), ['old', never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')])`
- `findall_sorted(G24, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), H24, I24), struct('amounts:upto', I24, J24), arg(J24, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), K24), struct('cases:helps', K24, G24), univ(L24, ['c', ...G24]), findall(1, and(functor(L24, M24, N24), struct('amounts:upto', N24, O24), arg(O24, L24, P24), functor(old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), Q24, R24), struct('amounts:upto', R24, S24), arg(S24, old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), T24), identical(P24, T24)), [])), [[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(all([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['all', [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(U24, and(functor(all([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), V24, W24), struct('amounts:upto', W24, X24), arg(X24, all([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), U24), once(or(eq(X24, 1), and(is(Y24, sub(X24, 1)), arg(Y24, all([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), Z24), not_identical(U24, Z24))))), [[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(set([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(K24, or(and(functor(old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), A25, B25), struct('amounts:upto', B25, J24), arg(J24, old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')), K24)), and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), C25, D25), struct('amounts:upto', D25, J24), arg(J24, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), K24))), [never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))])`
- `univ(met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), ['met', never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))])`
- `findall_sorted(E25, and(functor(set([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), F25, G25), struct('amounts:upto', G25, J24), arg(J24, set([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), G24), univ(L24, ['c', ...G24]), functor(L24, H25, I25), struct('amounts:upto', I25, O24), arg(O24, L24, P24), once(or(unify(P24, never(E25)), and(not_unify(P24, never(J25)), unify(E25, never(P24))))), findall(1, and(functor(met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), K25, L25), struct('amounts:upto', L25, M25), arg(M25, met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), N25), identical(N25, E25)), [])), [struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- `univ(all(struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), ['all', struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- `findall(O25, and(functor(all(struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), P25, Q25), struct('amounts:upto', Q25, R25), arg(R25, all(struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), O25), once(or(eq(R25, 1), and(is(S25, sub(R25, 1)), arg(S25, all(struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))), T25), not_identical(O25, T25))))), [struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- cases:further(\[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:further(\[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 90:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| glossy(beetle) | \[green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\] | \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\] | \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] | "\[\]" | `set([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])` | more | ?U25 | ?V25 | ?W25 | ?X25 | ?Y25 | ?Z25 |

- cases:gather(\[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], "\[\]")
- `univ(set([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(U25, or(and(functor(set([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), V25, W25), struct('amounts:upto', W25, X25), arg(X25, set([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), U25)), and(functor('more', Y25, Z25), struct('amounts:upto', Z25, X25), arg(X25, 'more', U25))), [[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`

### cases:gather(\[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], "\[\]")

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\] | \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\] | "\[\]" | `all(struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')))` | `old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')))` | ?A26 | ?B26 | ?C26 | ?D26 | ?E26 | ?F26 | ?G26 | ?H26 | ?I26 | ?J26 | ?K26 | ?L26 | ?M26 | ?N26 | "\[\]" | all | ?O26 | ?P26 | ?Q26 | ?R26 | ?S26 | ?T26 | "\[\]" | set | ?U26 | ?V26 | ?W26 | ?X26 | \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle), glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\] | `met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')))` | ?Y26 | ?Z26 | ?A27 | ?B27 | ?C27 | ?D27 | ?E27 | ?F27 | ?G27 | ?H27 | "\[\]" | all | ?I27 | ?J27 | ?K27 | ?L27 | ?M27 | ?N27 | "\[\]" |

- `univ(all(struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))), ['all', struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- `univ(old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), ['old', never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))])`
- `findall_sorted(A26, and(functor(all(struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))), B26, C26), struct('amounts:upto', C26, D26), arg(D26, all(struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))), E26), struct('cases:helps', E26, A26), univ(F26, ['c', ...A26]), findall(1, and(functor(F26, G26, H26), struct('amounts:upto', H26, I26), arg(I26, F26, J26), functor(old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), K26, L26), struct('amounts:upto', L26, M26), arg(M26, old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), N26), identical(J26, N26)), [])), [])`
- `univ('all', ['all'])`
- `findall(O26, and(functor('all', P26, Q26), struct('amounts:upto', Q26, R26), arg(R26, 'all', O26), once(or(eq(R26, 1), and(is(S26, sub(R26, 1)), arg(S26, 'all', T26), not_identical(O26, T26))))), [])`
- `univ('set', ['set'])`
- `findall(E26, or(and(functor(old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), U26, V26), struct('amounts:upto', V26, D26), arg(D26, old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle'))), E26)), and(functor(all(struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))), W26, X26), struct('amounts:upto', X26, D26), arg(D26, all(struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))), E26))), [never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- `univ(met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))), ['met', never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`
- `findall_sorted(Y26, and(functor('set', Z26, A27), struct('amounts:upto', A27, D26), arg(D26, 'set', A26), univ(F26, ['c', ...A26]), functor(F26, B27, C27), struct('amounts:upto', C27, I26), arg(I26, F26, J26), once(or(unify(J26, never(Y26)), and(not_unify(J26, never(D27)), unify(Y26, never(J26))))), findall(1, and(functor(met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))), E27, F27), struct('amounts:upto', F27, G27), arg(G27, met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))), H27), identical(H27, Y26)), [])), [])`
- `univ('all', ['all'])`
- `findall(I27, and(functor('all', J27, K27), struct('amounts:upto', K27, L27), arg(L27, 'all', I27), once(or(eq(L27, 1), and(is(M27, sub(L27, 1)), arg(M27, 'all', N27), not_identical(I27, N27))))), [])`
- cases:further("\[\]", \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle), glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], "\[\]", "\[\]")

### cases:shown(\[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

Clause 107:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] | \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\] | `old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'))` | ?O27 | ?P27 | ?Q27 | ?R27 | ?S27 | ?T27 | ?U27 | ?V27 | ?W27 | ?X27 | ?Y27 | ?Z27 | ?A28 | ?B28 | ?C28 | ?D28 | ?E28 | ?F28 | ?G28 | ?H28 | ?I28 | ?J28 | ?K28 | ?L28 | ?M28 | ?N28 | \[inspect(beetle)\] | `all(struct('$md:inspect', 'beetle'))` | ?O28 | ?P28 | ?Q28 | ?R28 | ?S28 | ?T28 | \[inspect(beetle)\] |

- `univ(old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), ['old', never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `findall_sorted(O27, and(functor(old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), P27, Q27), struct('amounts:upto', Q27, R27), arg(R27, old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), S27), once(or(unify(S27, never(T27)), and(not_unify(S27, never(U27)), unify(T27, never(S27))))), struct('cases:clause', T27, V27), univ(W27, ['c', ...V27]), functor(W27, X27, Y27), struct('amounts:upto', Y27, Z27), arg(Z27, W27, O27), findall(1, and(functor(old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), A28, B28), struct('amounts:upto', B28, C28), arg(C28, old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), D28), identical(D28, O27)), []), findall(1, and(functor(W27, E28, F28), struct('amounts:upto', F28, G28), arg(G28, W27, H28), not_identical(H28, O27), once(or(unify(H28, never(I28)), and(not_unify(H28, never(J28)), unify(I28, never(H28))))), findall(1, and(functor(old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), K28, L28), struct('amounts:upto', L28, M28), arg(M28, old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), N28), identical(N28, I28)), []), not(struct('cases:settled', I28))), [])), [struct('$md:inspect', 'beetle')])`
- `univ(all(struct('$md:inspect', 'beetle')), ['all', struct('$md:inspect', 'beetle')])`
- `findall(O28, and(functor(all(struct('$md:inspect', 'beetle')), P28, Q28), struct('amounts:upto', Q28, R28), arg(R28, all(struct('$md:inspect', 'beetle')), O28), once(or(eq(R28, 1), and(is(S28, sub(R28, 1)), arg(S28, all(struct('$md:inspect', 'beetle')), T28), not_identical(O28, T28))))), [struct('$md:inspect', 'beetle')])`
- cases:completed(\[inspect(beetle)\], \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

### cases:completed(\[inspect(beetle)\], \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

Clause 109:

| `K` | `Ks` | `Ls` | `Case` | `New` | `Old` | `L` | `_#0` | `Arity150` | `I` | `_#1` | `Arity151` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| inspect(beetle) | "\[\]" | \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] | \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\] | `struct('new', struct('$md:inspect', 'beetle'))` | `old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'))` | ?U28 | ?V28 | ?W28 | ?X28 | ?Y28 | ?Z28 | \[inspect(beetle), never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] |

- `univ(struct('new', struct('$md:inspect', 'beetle')), ['new', struct('$md:inspect', 'beetle')])`
- `univ(old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), ['old', never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `findall(U28, or(and(functor(struct('new', struct('$md:inspect', 'beetle')), V28, W28), struct('amounts:upto', W28, X28), arg(X28, struct('new', struct('$md:inspect', 'beetle')), U28)), and(functor(old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), Y28, Z28), struct('amounts:upto', Z28, X28), arg(X28, old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), U28))), [struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')])`
- cases:shown(\[inspect(beetle), never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

### cases:shown(\[inspect(beetle), never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

Clause 107:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[inspect(beetle), never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] | \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\] | `old(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'))` | ?A29 | ?B29 | ?C29 | ?D29 | ?E29 | ?F29 | ?G29 | ?H29 | ?I29 | ?J29 | ?K29 | ?L29 | ?M29 | ?N29 | ?O29 | ?P29 | ?Q29 | ?R29 | ?S29 | ?T29 | ?U29 | ?V29 | ?W29 | ?X29 | ?Y29 | ?Z29 | "\[\]" | all | ?A30 | ?B30 | ?C30 | ?D30 | ?E30 | ?F30 | "\[\]" |

- `univ(old(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), ['old', struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `findall_sorted(A29, and(functor(old(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), B29, C29), struct('amounts:upto', C29, D29), arg(D29, old(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), E29), once(or(unify(E29, never(F29)), and(not_unify(E29, never(G29)), unify(F29, never(E29))))), struct('cases:clause', F29, H29), univ(I29, ['c', ...H29]), functor(I29, J29, K29), struct('amounts:upto', K29, L29), arg(L29, I29, A29), findall(1, and(functor(old(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), M29, N29), struct('amounts:upto', N29, O29), arg(O29, old(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), P29), identical(P29, A29)), []), findall(1, and(functor(I29, Q29, R29), struct('amounts:upto', R29, S29), arg(S29, I29, T29), not_identical(T29, A29), once(or(unify(T29, never(U29)), and(not_unify(T29, never(V29)), unify(U29, never(T29))))), findall(1, and(functor(old(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), W29, X29), struct('amounts:upto', X29, Y29), arg(Y29, old(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), Z29), identical(Z29, U29)), []), not(struct('cases:settled', U29))), [])), [])`
- `univ('all', ['all'])`
- `findall(A30, and(functor('all', B30, C30), struct('amounts:upto', C30, D30), arg(D30, 'all', A30), once(or(eq(D30, 1), and(is(E30, sub(D30, 1)), arg(E30, 'all', F30), not_identical(A30, F30))))), [])`
- cases:completed("\[\]", \[inspect(beetle), never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

### question 2(van, \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

Clause 28, line 153:

| ?vehicle | `V1` |
| --- | --- |
| van | \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\] |

- open coating\_test(van)

### open coating\_test(van)

Clause 105:

| `A` | `Case` | `Cs` | `Ls` |
| --- | --- | --- | --- |
| coating\_test(van) | \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\] | \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] | \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\] |

- cases:possible(coating\_test(van))
- cases:relevant(coating\_test(van), \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])
- cases:solve(\[\[never coating\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], cases:open(\[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]))
- cases:shown(\[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

### cases:relevant(coating\_test(van), \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

Clause 87:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| coating\_test(van) | \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] | never coating\_test(van) | ?G30 |

- `once(or(unify(struct('$md:coating_test', 'van'), never(never(struct('$md:coating_test', 'van')))), and(not_unify(struct('$md:coating_test', 'van'), never(G30)), unify(never(struct('$md:coating_test', 'van')), never(struct('$md:coating_test', 'van'))))))`
- cases:gather(\[coating\_test(van)\], \[never coating\_test(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

### cases:gather(\[coating\_test(van)\], \[never coating\_test(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[coating\_test(van)\] | \[never coating\_test(van)\] | \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] | `all(struct('$md:coating_test', 'van'))` | `old(never(struct('$md:coating_test', 'van')))` | ?H30 | ?I30 | ?J30 | ?K30 | ?L30 | ?M30 | ?N30 | ?O30 | ?P30 | ?Q30 | ?R30 | ?S30 | ?T30 | ?U30 | \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\]\] | `all([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))])` | ?V30 | ?W30 | ?X30 | ?Y30 | ?Z30 | ?A31 | \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\]\] | `set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))])` | ?B31 | ?C31 | ?D31 | ?E31 | \[never coating\_test(van), coating\_test(van)\] | `met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'))` | ?F31 | ?G31 | ?H31 | ?I31 | ?J31 | ?K31 | ?L31 | ?M31 | ?N31 | ?O31 | \[blue(van), glossy(van), green(van), matte(van)\] | `all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'))` | ?P31 | ?Q31 | ?R31 | ?S31 | ?T31 | ?U31 | \[blue(van), glossy(van), green(van), matte(van)\] |

- `univ(all(struct('$md:coating_test', 'van')), ['all', struct('$md:coating_test', 'van')])`
- `univ(old(never(struct('$md:coating_test', 'van'))), ['old', never(struct('$md:coating_test', 'van'))])`
- `findall_sorted(H30, and(functor(all(struct('$md:coating_test', 'van')), I30, J30), struct('amounts:upto', J30, K30), arg(K30, all(struct('$md:coating_test', 'van')), L30), struct('cases:helps', L30, H30), univ(M30, ['c', ...H30]), findall(1, and(functor(M30, N30, O30), struct('amounts:upto', O30, P30), arg(P30, M30, Q30), functor(old(never(struct('$md:coating_test', 'van'))), R30, S30), struct('amounts:upto', S30, T30), arg(T30, old(never(struct('$md:coating_test', 'van'))), U30), identical(Q30, U30)), [])), [[struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]])`
- `univ(all([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]), ['all', [struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]])`
- `findall(V30, and(functor(all([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]), W30, X30), struct('amounts:upto', X30, Y30), arg(Y30, all([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]), V30), once(or(eq(Y30, 1), and(is(Z30, sub(Y30, 1)), arg(Z30, all([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]), A31), not_identical(V30, A31))))), [[struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]])`
- `univ(set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]), ['set', [struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]])`
- `findall(L30, or(and(functor(old(never(struct('$md:coating_test', 'van'))), B31, C31), struct('amounts:upto', C31, K30), arg(K30, old(never(struct('$md:coating_test', 'van'))), L30)), and(functor(all(struct('$md:coating_test', 'van')), D31, E31), struct('amounts:upto', E31, K30), arg(K30, all(struct('$md:coating_test', 'van')), L30))), [never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van')])`
- `univ(met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van')), ['met', never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van')])`
- `findall_sorted(F31, and(functor(set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]), G31, H31), struct('amounts:upto', H31, K30), arg(K30, set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]), H30), univ(M30, ['c', ...H30]), functor(M30, I31, J31), struct('amounts:upto', J31, P30), arg(P30, M30, Q30), once(or(unify(Q30, never(F31)), and(not_unify(Q30, never(K31)), unify(F31, never(Q30))))), findall(1, and(functor(met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van')), L31, M31), struct('amounts:upto', M31, N31), arg(N31, met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van')), O31), identical(O31, F31)), [])), [struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')])`
- `univ(all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), ['all', struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')])`
- `findall(P31, and(functor(all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), Q31, R31), struct('amounts:upto', R31, S31), arg(S31, all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), P31), once(or(eq(S31, 1), and(is(T31, sub(S31, 1)), arg(T31, all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), U31), not_identical(P31, U31))))), [struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')])`
- cases:further(\[blue(van), glossy(van), green(van), matte(van)\], \[never coating\_test(van), coating\_test(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\]\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

### cases:further(\[blue(van), glossy(van), green(van), matte(van)\], \[never coating\_test(van), coating\_test(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\]\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

Clause 90:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(van) | \[glossy(van), green(van), matte(van)\] | \[never coating\_test(van), coating\_test(van)\] | \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\]\] | \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] | \[\[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] | `set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))])` | `more([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])` | ?V31 | ?W31 | ?X31 | ?Y31 | ?Z31 | ?A32 |

- cases:gather(\[blue(van), glossy(van), green(van), matte(van)\], \[never coating\_test(van), coating\_test(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])
- `univ(set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]), ['set', [struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]])`
- `univ(more([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), ['more', [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`
- `findall(V31, or(and(functor(set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]), W31, X31), struct('amounts:upto', X31, Y31), arg(Y31, set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]), V31)), and(functor(more([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), Z31, A32), struct('amounts:upto', A32, Y31), arg(Y31, more([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), V31))), [[struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`

### cases:gather(\[blue(van), glossy(van), green(van), matte(van)\], \[never coating\_test(van), coating\_test(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(van), glossy(van), green(van), matte(van)\] | \[never coating\_test(van), coating\_test(van)\] | \[\[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] | `all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'))` | `old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'))` | ?B32 | ?C32 | ?D32 | ?E32 | ?F32 | ?G32 | ?H32 | ?I32 | ?J32 | ?K32 | ?L32 | ?M32 | ?N32 | ?O32 | \[\[green(van), blue(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[matte(van), glossy(van)\]\] | `all([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')])` | ?P32 | ?Q32 | ?R32 | ?S32 | ?T32 | ?U32 | \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\] | `set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')])` | ?V32 | ?W32 | ?X32 | ?Y32 | \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\] | `met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'))` | ?Z32 | ?A33 | ?B33 | ?C33 | ?D33 | ?E33 | ?F33 | ?G33 | ?H33 | ?I33 | \[never blue(van), never glossy(van), never green(van), never matte(van)\] | `all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')))` | ?J33 | ?K33 | ?L33 | ?M33 | ?N33 | ?O33 | \[never blue(van), never glossy(van), never green(van), never matte(van)\] |

- `univ(all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), ['all', struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')])`
- `univ(old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van')), ['old', never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van')])`
- `findall_sorted(B32, and(functor(all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), C32, D32), struct('amounts:upto', D32, E32), arg(E32, all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), F32), struct('cases:helps', F32, B32), univ(G32, ['c', ...B32]), findall(1, and(functor(G32, H32, I32), struct('amounts:upto', I32, J32), arg(J32, G32, K32), functor(old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van')), L32, M32), struct('amounts:upto', M32, N32), arg(N32, old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van')), O32), identical(K32, O32)), [])), [[struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`
- `univ(all([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), ['all', [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`
- `findall(P32, and(functor(all([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), Q32, R32), struct('amounts:upto', R32, S32), arg(S32, all([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), P32), once(or(eq(S32, 1), and(is(T32, sub(S32, 1)), arg(T32, all([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), U32), not_identical(P32, U32))))), [[struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`
- `univ(set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), ['set', [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`
- `findall(F32, or(and(functor(old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van')), V32, W32), struct('amounts:upto', W32, E32), arg(E32, old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van')), F32)), and(functor(all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), X32, Y32), struct('amounts:upto', Y32, E32), arg(E32, all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), F32))), [never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')])`
- `univ(met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), ['met', never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')])`
- `findall_sorted(Z32, and(functor(set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), A33, B33), struct('amounts:upto', B33, E32), arg(E32, set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), B32), univ(G32, ['c', ...B32]), functor(G32, C33, D33), struct('amounts:upto', D33, J32), arg(J32, G32, K32), once(or(unify(K32, never(Z32)), and(not_unify(K32, never(E33)), unify(Z32, never(K32))))), findall(1, and(functor(met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), F33, G33), struct('amounts:upto', G33, H33), arg(H33, met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), I33), identical(I33, Z32)), [])), [never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`
- `univ(all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), ['all', never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`
- `findall(J33, and(functor(all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), K33, L33), struct('amounts:upto', L33, M33), arg(M33, all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), J33), once(or(eq(M33, 1), and(is(N33, sub(M33, 1)), arg(N33, all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), O33), not_identical(J33, O33))))), [never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`
- cases:further(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

### cases:further(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

Clause 90:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(van) | \[never glossy(van), never green(van), never matte(van)\] | \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\] | \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\] | \[\[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] | \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] | `set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')])` | `more([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])` | ?P33 | ?Q33 | ?R33 | ?S33 | ?T33 | ?U33 |

- cases:gather(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\], \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])
- `univ(set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), ['set', [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`
- `univ(more([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), ['more', [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`
- `findall(P33, or(and(functor(set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), Q33, R33), struct('amounts:upto', R33, S33), arg(S33, set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), P33)), and(functor(more([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), T33, U33), struct('amounts:upto', U33, S33), arg(S33, more([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), P33))), [[struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`

### cases:gather(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\], \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(van), never glossy(van), never green(van), never matte(van)\] | \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\] | \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] | `all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')))` | `old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'))` | ?V33 | ?W33 | ?X33 | ?Y33 | ?Z33 | ?A34 | ?B34 | ?C34 | ?D34 | ?E34 | ?F34 | ?G34 | ?H34 | ?I34 | \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] | `all([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])` | ?J34 | ?K34 | ?L34 | ?M34 | ?N34 | ?O34 | \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] | `set([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])` | ?P34 | ?Q34 | ?R34 | ?S34 | \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\] | `met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')))` | ?T34 | ?U34 | ?V34 | ?W34 | ?X34 | ?Y34 | ?Z34 | ?A35 | ?B35 | ?C35 | \[never paint\_test(van), never paint\_test(van)\] | `all(never(struct('$md:paint_test', 'van')), never(struct('$md:paint_test', 'van')))` | ?D35 | ?E35 | ?F35 | ?G35 | ?H35 | ?I35 | \[never paint\_test(van)\] |

- `univ(all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), ['all', never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`
- `univ(old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), ['old', never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')])`
- `findall_sorted(V33, and(functor(all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), W33, X33), struct('amounts:upto', X33, Y33), arg(Y33, all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), Z33), struct('cases:helps', Z33, V33), univ(A34, ['c', ...V33]), findall(1, and(functor(A34, B34, C34), struct('amounts:upto', C34, D34), arg(D34, A34, E34), functor(old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), F34, G34), struct('amounts:upto', G34, H34), arg(H34, old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), I34), identical(E34, I34)), [])), [[struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`
- `univ(all([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), ['all', [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`
- `findall(J34, and(functor(all([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), K34, L34), struct('amounts:upto', L34, M34), arg(M34, all([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), J34), once(or(eq(M34, 1), and(is(N34, sub(M34, 1)), arg(N34, all([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), O34), not_identical(J34, O34))))), [[struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`
- `univ(set([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), ['set', [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`
- `findall(Z33, or(and(functor(old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), P34, Q34), struct('amounts:upto', Q34, Y33), arg(Y33, old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van')), Z33)), and(functor(all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), R34, S34), struct('amounts:upto', S34, Y33), arg(Y33, all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), Z33))), [never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`
- `univ(met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), ['met', never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`
- `findall_sorted(T34, and(functor(set([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), U34, V34), struct('amounts:upto', V34, Y33), arg(Y33, set([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), V33), univ(A34, ['c', ...V33]), functor(A34, W34, X34), struct('amounts:upto', X34, D34), arg(D34, A34, E34), once(or(unify(E34, never(T34)), and(not_unify(E34, never(Y34)), unify(T34, never(E34))))), findall(1, and(functor(met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), Z34, A35), struct('amounts:upto', A35, B35), arg(B35, met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), C35), identical(C35, T34)), [])), [never(struct('$md:paint_test', 'van')), never(struct('$md:paint_test', 'van'))])`
- `univ(all(never(struct('$md:paint_test', 'van')), never(struct('$md:paint_test', 'van'))), ['all', never(struct('$md:paint_test', 'van')), never(struct('$md:paint_test', 'van'))])`
- `findall(D35, and(functor(all(never(struct('$md:paint_test', 'van')), never(struct('$md:paint_test', 'van'))), E35, F35), struct('amounts:upto', F35, G35), arg(G35, all(never(struct('$md:paint_test', 'van')), never(struct('$md:paint_test', 'van'))), D35), once(or(eq(G35, 1), and(is(H35, sub(G35, 1)), arg(H35, all(never(struct('$md:paint_test', 'van')), never(struct('$md:paint_test', 'van'))), I35), not_identical(D35, I35))))), [never(struct('$md:paint_test', 'van'))])`
- cases:further(\[never paint\_test(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\], \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

### cases:further(\[never paint\_test(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\], \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

Clause 90:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never paint\_test(van) | "\[\]" | \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\] | \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] | \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] | "\[\]" | `set([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])` | more | ?J35 | ?K35 | ?L35 | ?M35 | ?N35 | ?O35 |

- cases:gather(\[never paint\_test(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\], "\[\]")
- `univ(set([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), ['set', [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`
- `univ('more', ['more'])`
- `findall(J35, or(and(functor(set([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), K35, L35), struct('amounts:upto', L35, M35), arg(M35, set([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), J35)), and(functor('more', N35, O35), struct('amounts:upto', O35, M35), arg(M35, 'more', J35))), [[struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`

### cases:gather(\[never paint\_test(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\], "\[\]")

Clause 88:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never paint\_test(van)\] | \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\] | "\[\]" | `all(never(struct('$md:paint_test', 'van')))` | `old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')))` | ?P35 | ?Q35 | ?R35 | ?S35 | ?T35 | ?U35 | ?V35 | ?W35 | ?X35 | ?Y35 | ?Z35 | ?A36 | ?B36 | ?C36 | "\[\]" | all | ?D36 | ?E36 | ?F36 | ?G36 | ?H36 | ?I36 | "\[\]" | set | ?J36 | ?K36 | ?L36 | ?M36 | \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van), never paint\_test(van)\] | `met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')), never(struct('$md:paint_test', 'van')))` | ?N36 | ?O36 | ?P36 | ?Q36 | ?R36 | ?S36 | ?T36 | ?U36 | ?V36 | ?W36 | "\[\]" | all | ?X36 | ?Y36 | ?Z36 | ?A37 | ?B37 | ?C37 | "\[\]" |

- `univ(all(never(struct('$md:paint_test', 'van'))), ['all', never(struct('$md:paint_test', 'van'))])`
- `univ(old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), ['old', never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`
- `findall_sorted(P35, and(functor(all(never(struct('$md:paint_test', 'van'))), Q35, R35), struct('amounts:upto', R35, S35), arg(S35, all(never(struct('$md:paint_test', 'van'))), T35), struct('cases:helps', T35, P35), univ(U35, ['c', ...P35]), findall(1, and(functor(U35, V35, W35), struct('amounts:upto', W35, X35), arg(X35, U35, Y35), functor(old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), Z35, A36), struct('amounts:upto', A36, B36), arg(B36, old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), C36), identical(Y35, C36)), [])), [])`
- `univ('all', ['all'])`
- `findall(D36, and(functor('all', E36, F36), struct('amounts:upto', F36, G36), arg(G36, 'all', D36), once(or(eq(G36, 1), and(is(H36, sub(G36, 1)), arg(H36, 'all', I36), not_identical(D36, I36))))), [])`
- `univ('set', ['set'])`
- `findall(T35, or(and(functor(old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), J36, K36), struct('amounts:upto', K36, S35), arg(S35, old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), T35)), and(functor(all(never(struct('$md:paint_test', 'van'))), L36, M36), struct('amounts:upto', M36, S35), arg(S35, all(never(struct('$md:paint_test', 'van'))), T35))), [never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')), never(struct('$md:paint_test', 'van'))])`
- `univ(met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')), never(struct('$md:paint_test', 'van'))), ['met', never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')), never(struct('$md:paint_test', 'van'))])`
- `findall_sorted(N36, and(functor('set', O36, P36), struct('amounts:upto', P36, S35), arg(S35, 'set', P35), univ(U35, ['c', ...P35]), functor(U35, Q36, R36), struct('amounts:upto', R36, X35), arg(X35, U35, Y35), once(or(unify(Y35, never(N36)), and(not_unify(Y35, never(S36)), unify(N36, never(Y35))))), findall(1, and(functor(met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')), never(struct('$md:paint_test', 'van'))), T36, U36), struct('amounts:upto', U36, V36), arg(V36, met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')), never(struct('$md:paint_test', 'van'))), W36), identical(W36, N36)), [])), [])`
- `univ('all', ['all'])`
- `findall(X36, and(functor('all', Y36, Z36), struct('amounts:upto', Z36, A37), arg(A37, 'all', X36), once(or(eq(A37, 1), and(is(B37, sub(A37, 1)), arg(B37, 'all', C37), not_identical(X36, C37))))), [])`
- cases:further("\[\]", \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van), never paint\_test(van)\], "\[\]", "\[\]")

### cases:shown(\[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

Clause 107:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\] | \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\] | `old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van'))` | ?D37 | ?E37 | ?F37 | ?G37 | ?H37 | ?I37 | ?J37 | ?K37 | ?L37 | ?M37 | ?N37 | ?O37 | ?P37 | ?Q37 | ?R37 | ?S37 | ?T37 | ?U37 | ?V37 | ?W37 | ?X37 | ?Y37 | ?Z37 | ?A38 | ?B38 | ?C38 | \[inspect(van)\] | `all(struct('$md:inspect', 'van'))` | ?D38 | ?E38 | ?F38 | ?G38 | ?H38 | ?I38 | \[inspect(van)\] |

- `univ(old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), ['old', never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')])`
- `findall_sorted(D37, and(functor(old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), E37, F37), struct('amounts:upto', F37, G37), arg(G37, old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), H37), once(or(unify(H37, never(I37)), and(not_unify(H37, never(J37)), unify(I37, never(H37))))), struct('cases:clause', I37, K37), univ(L37, ['c', ...K37]), functor(L37, M37, N37), struct('amounts:upto', N37, O37), arg(O37, L37, D37), findall(1, and(functor(old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), P37, Q37), struct('amounts:upto', Q37, R37), arg(R37, old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), S37), identical(S37, D37)), []), findall(1, and(functor(L37, T37, U37), struct('amounts:upto', U37, V37), arg(V37, L37, W37), not_identical(W37, D37), once(or(unify(W37, never(X37)), and(not_unify(W37, never(Y37)), unify(X37, never(W37))))), findall(1, and(functor(old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), Z37, A38), struct('amounts:upto', A38, B38), arg(B38, old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), C38), identical(C38, X37)), []), not(struct('cases:settled', X37))), [])), [struct('$md:inspect', 'van')])`
- `univ(all(struct('$md:inspect', 'van')), ['all', struct('$md:inspect', 'van')])`
- `findall(D38, and(functor(all(struct('$md:inspect', 'van')), E38, F38), struct('amounts:upto', F38, G38), arg(G38, all(struct('$md:inspect', 'van')), D38), once(or(eq(G38, 1), and(is(H38, sub(G38, 1)), arg(H38, all(struct('$md:inspect', 'van')), I38), not_identical(D38, I38))))), [struct('$md:inspect', 'van')])`
- cases:completed(\[inspect(van)\], \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

### cases:completed(\[inspect(van)\], \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

Clause 109:

| `K` | `Ks` | `Ls` | `Case` | `New` | `Old` | `L` | `_#0` | `Arity150` | `I` | `_#1` | `Arity151` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| inspect(van) | "\[\]" | \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\] | \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\] | `struct('new', struct('$md:inspect', 'van'))` | `old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van'))` | ?J38 | ?K38 | ?L38 | ?M38 | ?N38 | ?O38 | \[inspect(van), never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\] |

- `univ(struct('new', struct('$md:inspect', 'van')), ['new', struct('$md:inspect', 'van')])`
- `univ(old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), ['old', never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')])`
- `findall(J38, or(and(functor(struct('new', struct('$md:inspect', 'van')), K38, L38), struct('amounts:upto', L38, M38), arg(M38, struct('new', struct('$md:inspect', 'van')), J38)), and(functor(old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), N38, O38), struct('amounts:upto', O38, M38), arg(M38, old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), J38))), [struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')])`
- cases:shown(\[inspect(van), never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

### cases:shown(\[inspect(van), never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

Clause 107:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[inspect(van), never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\] | \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\] | `old(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van'))` | ?P38 | ?Q38 | ?R38 | ?S38 | ?T38 | ?U38 | ?V38 | ?W38 | ?X38 | ?Y38 | ?Z38 | ?A39 | ?B39 | ?C39 | ?D39 | ?E39 | ?F39 | ?G39 | ?H39 | ?I39 | ?J39 | ?K39 | ?L39 | ?M39 | ?N39 | ?O39 | "\[\]" | all | ?P39 | ?Q39 | ?R39 | ?S39 | ?T39 | ?U39 | "\[\]" |

- `univ(old(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), ['old', struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')])`
- `findall_sorted(P38, and(functor(old(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), Q38, R38), struct('amounts:upto', R38, S38), arg(S38, old(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), T38), once(or(unify(T38, never(U38)), and(not_unify(T38, never(V38)), unify(U38, never(T38))))), struct('cases:clause', U38, W38), univ(X38, ['c', ...W38]), functor(X38, Y38, Z38), struct('amounts:upto', Z38, A39), arg(A39, X38, P38), findall(1, and(functor(old(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), B39, C39), struct('amounts:upto', C39, D39), arg(D39, old(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), E39), identical(E39, P38)), []), findall(1, and(functor(X38, F39, G39), struct('amounts:upto', G39, H39), arg(H39, X38, I39), not_identical(I39, P38), once(or(unify(I39, never(J39)), and(not_unify(I39, never(K39)), unify(J39, never(I39))))), findall(1, and(functor(old(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), L39, M39), struct('amounts:upto', M39, N39), arg(N39, old(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), O39), identical(O39, J39)), []), not(struct('cases:settled', J39))), [])), [])`
- `univ('all', ['all'])`
- `findall(P39, and(functor('all', Q39, R39), struct('amounts:upto', R39, S39), arg(S39, 'all', P39), once(or(eq(S39, 1), and(is(T39, sub(S39, 1)), arg(T39, 'all', U39), not_identical(P39, U39))))), [])`
- cases:completed("\[\]", \[inspect(van), never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

## Derived facts

### question 1(?V39)

| ?V39 |
| --- |
| beetle |
| van |
| truck |

### cases:possible(?V39)

| ?V39 |
| --- |
| green(beetle) |
| blue(beetle) |
| green(van) |
| blue(van) |
| green(truck) |
| blue(truck) |
| matte(van) |
| glossy(van) |
| matte(beetle) |
| glossy(beetle) |
| metallic(beetle) |
| pearl(beetle) |
| matte(truck) |
| glossy(truck) |
| paint\_test(beetle) |
| coating\_test(beetle) |
| paint\_test(van) |
| coating\_test(van) |
| inspect(beetle) |
| inspect(van) |
| inspect(truck) |
| texture(truck) |
| thickness(truck) |
| shine(truck) |
| adhesion(truck) |

### cases:clause(?V39, ?W39)

| ?V39 | ?W39 |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| green(van) | \[green(van), blue(van)\] |
| blue(van) | \[green(van), blue(van)\] |
| green(truck) | \[green(truck), blue(truck)\] |
| blue(truck) | \[green(truck), blue(truck)\] |
| matte(van) | \[matte(van), glossy(van)\] |
| glossy(van) | \[matte(van), glossy(van)\] |
| matte(beetle) | \[matte(beetle), glossy(beetle), never green(beetle)\] |
| glossy(beetle) | \[matte(beetle), glossy(beetle), never green(beetle)\] |
| never green(beetle) | \[matte(beetle), glossy(beetle), never green(beetle)\] |
| metallic(beetle) | \[metallic(beetle), pearl(beetle), never blue(beetle)\] |
| pearl(beetle) | \[metallic(beetle), pearl(beetle), never blue(beetle)\] |
| never blue(beetle) | \[metallic(beetle), pearl(beetle), never blue(beetle)\] |
| matte(truck) | \[matte(truck), glossy(truck), never green(truck)\] |
| glossy(truck) | \[matte(truck), glossy(truck), never green(truck)\] |
| never green(truck) | \[matte(truck), glossy(truck), never green(truck)\] |
| paint\_test(beetle) | \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| never green(beetle) | \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| never matte(beetle) | \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| paint\_test(beetle) | \[paint\_test(beetle), never green(beetle), never glossy(beetle)\] |
| never green(beetle) | \[paint\_test(beetle), never green(beetle), never glossy(beetle)\] |
| never glossy(beetle) | \[paint\_test(beetle), never green(beetle), never glossy(beetle)\] |
| coating\_test(beetle) | \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\] |
| never blue(beetle) | \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\] |
| never metallic(beetle) | \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\] |
| coating\_test(beetle) | \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\] |
| never blue(beetle) | \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\] |
| never pearl(beetle) | \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\] |
| paint\_test(van) | \[paint\_test(van), never green(van), never matte(van)\] |
| never green(van) | \[paint\_test(van), never green(van), never matte(van)\] |
| never matte(van) | \[paint\_test(van), never green(van), never matte(van)\] |
| coating\_test(van) | \[coating\_test(van), never green(van), never glossy(van)\] |
| never green(van) | \[coating\_test(van), never green(van), never glossy(van)\] |
| never glossy(van) | \[coating\_test(van), never green(van), never glossy(van)\] |
| coating\_test(van) | \[coating\_test(van), never blue(van), never matte(van)\] |
| never blue(van) | \[coating\_test(van), never blue(van), never matte(van)\] |
| never matte(van) | \[coating\_test(van), never blue(van), never matte(van)\] |
| paint\_test(van) | \[paint\_test(van), never blue(van), never glossy(van)\] |
| never blue(van) | \[paint\_test(van), never blue(van), never glossy(van)\] |
| never glossy(van) | \[paint\_test(van), never blue(van), never glossy(van)\] |
| inspect(beetle) | \[inspect(beetle), never paint\_test(beetle)\] |
| never paint\_test(beetle) | \[inspect(beetle), never paint\_test(beetle)\] |
| inspect(van) | \[inspect(van), never paint\_test(van)\] |
| never paint\_test(van) | \[inspect(van), never paint\_test(van)\] |
| inspect(beetle) | \[inspect(beetle), never coating\_test(beetle)\] |
| never coating\_test(beetle) | \[inspect(beetle), never coating\_test(beetle)\] |
| inspect(van) | \[inspect(van), never coating\_test(van)\] |
| never coating\_test(van) | \[inspect(van), never coating\_test(van)\] |
| inspect(truck) | \[inspect(truck), never blue(truck)\] |
| never blue(truck) | \[inspect(truck), never blue(truck)\] |
| texture(truck) | \[texture(truck), never green(truck), never matte(truck)\] |
| never green(truck) | \[texture(truck), never green(truck), never matte(truck)\] |
| never matte(truck) | \[texture(truck), never green(truck), never matte(truck)\] |
| thickness(truck) | \[thickness(truck), never green(truck), never matte(truck)\] |
| never green(truck) | \[thickness(truck), never green(truck), never matte(truck)\] |
| never matte(truck) | \[thickness(truck), never green(truck), never matte(truck)\] |
| inspect(truck) | \[inspect(truck), never texture(truck), never thickness(truck)\] |
| never texture(truck) | \[inspect(truck), never texture(truck), never thickness(truck)\] |
| never thickness(truck) | \[inspect(truck), never texture(truck), never thickness(truck)\] |
| shine(truck) | \[shine(truck), never green(truck), never glossy(truck)\] |
| never green(truck) | \[shine(truck), never green(truck), never glossy(truck)\] |
| never glossy(truck) | \[shine(truck), never green(truck), never glossy(truck)\] |
| adhesion(truck) | \[adhesion(truck), never green(truck), never glossy(truck)\] |
| never green(truck) | \[adhesion(truck), never green(truck), never glossy(truck)\] |
| never glossy(truck) | \[adhesion(truck), never green(truck), never glossy(truck)\] |
| inspect(truck) | \[inspect(truck), never shine(truck), never adhesion(truck)\] |
| never shine(truck) | \[inspect(truck), never shine(truck), never adhesion(truck)\] |
| never adhesion(truck) | \[inspect(truck), never shine(truck), never adhesion(truck)\] |

### adhesion(?V39)

No answers.

### coating\_test(?V39)

No answers.

### inspect(?V39)

No answers.

### paint\_test(?V39)

No answers.

### shine(?V39)

No answers.

### texture(?V39)

No answers.

### thickness(?V39)

No answers.

### cases:denial(?V39)

No answers.

### question 2(?V39, ?W39)

| ?V39 | ?W39 |
| --- | --- |
| beetle | \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\] |
| van | \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\] |

## Calls

### question 1(?A)

| ?A |
| --- |
| beetle |
| van |
| truck |

### certain inspect(?B)

| ?B |
| --- |
| beetle |
| van |
| truck |

### cases:possible(inspect(?C))

| ?C |
| --- |
| beetle |
| van |
| truck |

### cases:relevant(inspect(beetle), ?D)

| ?D |
| --- |
| \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] |

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], ?E)

| ?E |
| --- |
| \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] |

### amounts:upto(1, ?F)

| ?F |
| --- |
| 1 |

### cases:helps(inspect(beetle), ?G)

| ?G |
| --- |
| \[inspect(beetle), never paint\_test(beetle)\] |
| \[inspect(beetle), never coating\_test(beetle)\] |

### cases:settled(inspect(beetle))

No.

### cases:clause(inspect(beetle), \[inspect(beetle)\])

No.

### cases:clause(inspect(beetle), ?H)

| ?H |
| --- |
| \[inspect(beetle), never paint\_test(beetle)\] |
| \[inspect(beetle), never coating\_test(beetle)\] |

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
| \[paint\_test(beetle), never green(beetle), never glossy(beetle)\] |

### cases:settled(never coating\_test(beetle))

No.

### cases:clause(never coating\_test(beetle), \[never coating\_test(beetle)\])

No.

### cases:clause(coating\_test(beetle), ?_9)

| ?_9 |
| --- |
| \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\] |
| \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\] |

### cases:further(\[coating\_test(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], ?K)

| ?K |
| --- |
| \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] |

### cases:gather(\[coating\_test(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], ?L)

| ?L |
| --- |
| \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] |

### cases:helps(coating\_test(beetle), ?M)

| ?M |
| --- |
| \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\] |
| \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\] |

### cases:settled(coating\_test(beetle))

No.

### cases:clause(coating\_test(beetle), \[coating\_test(beetle)\])

No.

### cases:clause(coating\_test(beetle), ?N)

| ?N |
| --- |
| \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\] |
| \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\] |

### amounts:upto(3, ?O)

| ?O |
| --- |
| 1 |
| 2 |
| 3 |

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_15)

| ?_15 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(never metallic(beetle))

No.

### cases:clause(never metallic(beetle), \[never metallic(beetle)\])

No.

### cases:clause(metallic(beetle), ?_15)

| ?_15 |
| --- |
| \[metallic(beetle), pearl(beetle), never blue(beetle)\] |

### cases:settled(never pearl(beetle))

No.

### cases:clause(never pearl(beetle), \[never pearl(beetle)\])

No.

### cases:clause(pearl(beetle), ?_15)

| ?_15 |
| --- |
| \[metallic(beetle), pearl(beetle), never blue(beetle)\] |

### cases:helps(paint\_test(beetle), ?M)

| ?M |
| --- |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| \[paint\_test(beetle), never green(beetle), never glossy(beetle)\] |

### cases:settled(paint\_test(beetle))

No.

### cases:clause(paint\_test(beetle), \[paint\_test(beetle)\])

No.

### cases:clause(paint\_test(beetle), ?Q)

| ?Q |
| --- |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| \[paint\_test(beetle), never green(beetle), never glossy(beetle)\] |

### cases:settled(never green(beetle))

No.

### cases:clause(never green(beetle), \[never green(beetle)\])

No.

### cases:clause(green(beetle), ?_17)

| ?_17 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(never matte(beetle))

No.

### cases:clause(never matte(beetle), \[never matte(beetle)\])

No.

### cases:clause(matte(beetle), ?_17)

| ?_17 |
| --- |
| \[matte(beetle), glossy(beetle), never green(beetle)\] |

### cases:settled(never glossy(beetle))

No.

### cases:clause(never glossy(beetle), \[never glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?_17)

| ?_17 |
| --- |
| \[matte(beetle), glossy(beetle), never green(beetle)\] |

### amounts:upto(4, ?S)

| ?S |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |

### amounts:upto(12, ?T)

| ?T |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |

### amounts:upto(11, ?U)

| ?U |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |

### amounts:upto(10, ?V)

| ?V |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |

### amounts:upto(9, ?W)

| ?W |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |

### amounts:upto(8, ?X)

| ?X |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |

### amounts:upto(7, ?Y)

| ?Y |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |

### amounts:upto(6, ?Z)

| ?Z |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |

### amounts:upto(5, ?A1)

| ?A1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |

### cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], ?B1)

| ?B1 |
| --- |
| \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] |

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\], ?C1)

| ?C1 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] |

### cases:helps(blue(beetle), ?D1)

| ?D1 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(blue(beetle))

No.

### cases:clause(blue(beetle), \[blue(beetle)\])

No.

### cases:clause(blue(beetle), ?E1)

| ?E1 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(green(beetle))

No.

### cases:clause(green(beetle), \[green(beetle)\])

No.

### cases:clause(never green(beetle), ?_31)

| ?_31 |
| --- |
| \[matte(beetle), glossy(beetle), never green(beetle)\] |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| \[paint\_test(beetle), never green(beetle), never glossy(beetle)\] |

### cases:helps(glossy(beetle), ?D1)

| ?D1 |
| --- |
| \[matte(beetle), glossy(beetle), never green(beetle)\] |

### cases:settled(glossy(beetle))

No.

### cases:clause(glossy(beetle), \[glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?G1)

| ?G1 |
| --- |
| \[matte(beetle), glossy(beetle), never green(beetle)\] |

### cases:settled(matte(beetle))

No.

### cases:clause(matte(beetle), \[matte(beetle)\])

No.

### cases:clause(never matte(beetle), ?_33)

| ?_33 |
| --- |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |

### cases:helps(green(beetle), ?D1)

| ?D1 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:clause(green(beetle), ?I1)

| ?I1 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:clause(never blue(beetle), ?_35)

| ?_35 |
| --- |
| \[metallic(beetle), pearl(beetle), never blue(beetle)\] |
| \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\] |
| \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\] |

### cases:helps(matte(beetle), ?D1)

| ?D1 |
| --- |
| \[matte(beetle), glossy(beetle), never green(beetle)\] |

### cases:clause(matte(beetle), ?K1)

| ?K1 |
| --- |
| \[matte(beetle), glossy(beetle), never green(beetle)\] |

### cases:clause(never glossy(beetle), ?_37)

| ?_37 |
| --- |
| \[paint\_test(beetle), never green(beetle), never glossy(beetle)\] |

### cases:helps(metallic(beetle), ?D1)

| ?D1 |
| --- |
| \[metallic(beetle), pearl(beetle), never blue(beetle)\] |

### cases:settled(metallic(beetle))

No.

### cases:clause(metallic(beetle), \[metallic(beetle)\])

No.

### cases:clause(metallic(beetle), ?M1)

| ?M1 |
| --- |
| \[metallic(beetle), pearl(beetle), never blue(beetle)\] |

### cases:settled(pearl(beetle))

No.

### cases:clause(pearl(beetle), \[pearl(beetle)\])

No.

### cases:clause(never pearl(beetle), ?_39)

| ?_39 |
| --- |
| \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\] |

### cases:helps(pearl(beetle), ?D1)

| ?D1 |
| --- |
| \[metallic(beetle), pearl(beetle), never blue(beetle)\] |

### cases:clause(pearl(beetle), ?O1)

| ?O1 |
| --- |
| \[metallic(beetle), pearl(beetle), never blue(beetle)\] |

### cases:clause(never metallic(beetle), ?_41)

| ?_41 |
| --- |
| \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\] |

### cases:helps(never coating\_test(beetle), ?D1)

No answers.

### cases:clause(never coating\_test(beetle), ?Q1)

| ?Q1 |
| --- |
| \[inspect(beetle), never coating\_test(beetle)\] |

### cases:clause(never inspect(beetle), ?_43)

No answers.

### cases:helps(never paint\_test(beetle), ?D1)

No answers.

### cases:clause(never paint\_test(beetle), ?S1)

| ?S1 |
| --- |
| \[inspect(beetle), never paint\_test(beetle)\] |

### cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], ?T1)

| ?T1 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] |

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], ?U1)

| ?U1 |
| --- |
| "\[\]" |

### cases:helps(never blue(beetle), ?V1)

| ?V1 |
| --- |
| \[metallic(beetle), pearl(beetle), never blue(beetle)\] |
| \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\] |
| \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\] |

### cases:clause(never blue(beetle), ?W1)

| ?W1 |
| --- |
| \[metallic(beetle), pearl(beetle), never blue(beetle)\] |
| \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\] |
| \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\] |

### cases:clause(never coating\_test(beetle), ?_49)

| ?_49 |
| --- |
| \[inspect(beetle), never coating\_test(beetle)\] |

### cases:helps(never glossy(beetle), ?V1)

| ?V1 |
| --- |
| \[paint\_test(beetle), never green(beetle), never glossy(beetle)\] |

### cases:clause(never glossy(beetle), ?Y1)

| ?Y1 |
| --- |
| \[paint\_test(beetle), never green(beetle), never glossy(beetle)\] |

### cases:clause(never paint\_test(beetle), ?_51)

| ?_51 |
| --- |
| \[inspect(beetle), never paint\_test(beetle)\] |

### cases:helps(never green(beetle), ?V1)

| ?V1 |
| --- |
| \[matte(beetle), glossy(beetle), never green(beetle)\] |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| \[paint\_test(beetle), never green(beetle), never glossy(beetle)\] |

### cases:clause(never green(beetle), ?A2)

| ?A2 |
| --- |
| \[matte(beetle), glossy(beetle), never green(beetle)\] |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |
| \[paint\_test(beetle), never green(beetle), never glossy(beetle)\] |

### cases:helps(never matte(beetle), ?V1)

| ?V1 |
| --- |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |

### cases:clause(never matte(beetle), ?B2)

| ?B2 |
| --- |
| \[paint\_test(beetle), never green(beetle), never matte(beetle)\] |

### cases:helps(never metallic(beetle), ?V1)

| ?V1 |
| --- |
| \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\] |

### cases:clause(never metallic(beetle), ?C2)

| ?C2 |
| --- |
| \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\] |

### cases:helps(never pearl(beetle), ?V1)

| ?V1 |
| --- |
| \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\] |

### cases:clause(never pearl(beetle), ?D2)

| ?D2 |
| --- |
| \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\] |

### amounts:upto(0, ?E2)

No answers.

### cases:further("\[\]", \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], "\[\]", ?F2)

| ?F2 |
| --- |
| "\[\]" |

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

Yes.

### cases:step(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

Yes.

### cases:clash(\[never inspect(beetle)\])

No.

### cases:branch(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:coating_test', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?G2)

| ?G2 |
| --- |
| none |

### cases:step(\[never coating\_test(beetle), never paint\_test(beetle)\], `set(c(never(struct('$md:coating_test', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?H2)

| ?H2 |
| --- |
| none |

### cases:clash(\[never coating\_test(beetle), never paint\_test(beetle)\])

No.

### cases:branch(\[never coating\_test(beetle), never paint\_test(beetle)\], `set(c(never(struct('$md:coating_test', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?I2)

| ?I2 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?J2)

| ?J2 |
| --- |
| none |

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?K2)

| ?K2 |
| --- |
| none |

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?L2)

| ?L2 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?M2)

| ?M2 |
| --- |
| none |

### cases:step(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?N2)

| ?N2 |
| --- |
| none |

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?O2)

| ?O2 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?P2)

| ?P2 |
| --- |
| none |

### cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?Q2)

| ?Q2 |
| --- |
| none |

### cases:clash(\[never glossy(beetle), never matte(beetle)\])

No.

### cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?R2)

| ?R2 |
| --- |
| none |

### cases:search(`set('c')`, ?S2)

| ?S2 |
| --- |
| none |

### cases:step("\[\]", `set('c')`, ?T2)

| ?T2 |
| --- |
| none |

### cases:record(none, \[never glossy(beetle), never matte(beetle)\], ?U2)

| ?U2 |
| --- |
| none |

### cases:record(none, \[green(beetle)\], ?V2)

| ?V2 |
| --- |
| none |

### cases:record(none, \[never blue(beetle)\], ?W2)

| ?W2 |
| --- |
| none |

### cases:otherwise(none, never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?X2)

| ?X2 |
| --- |
| none |

### cases:branch(\[blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?Y2)

| ?Y2 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?Z2)

| ?Z2 |
| --- |
| none |

### cases:step(\[never metallic(beetle), never pearl(beetle)\], `set(c(never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?A3)

| ?A3 |
| --- |
| none |

### cases:clash(\[never metallic(beetle), never pearl(beetle)\])

No.

### cases:branch(\[never metallic(beetle), never pearl(beetle)\], `set(c(never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?B3)

| ?B3 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), 'c')`, ?C3)

| ?C3 |
| --- |
| none |

### cases:step("\[\]", `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), 'c')`, ?D3)

| ?D3 |
| --- |
| none |

### cases:record(none, \[never metallic(beetle), never pearl(beetle)\], ?E3)

| ?E3 |
| --- |
| none |

### cases:record(none, \[blue(beetle)\], ?F3)

| ?F3 |
| --- |
| none |

### cases:record(none, \[never coating\_test(beetle), never paint\_test(beetle)\], ?G3)

| ?G3 |
| --- |
| none |

### cases:record(none, \[never inspect(beetle)\], none)

Yes.

### cases:relevant(inspect(van), ?D)

| ?D |
| --- |
| \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\] |

### cases:gather(\[inspect(van)\], \[never inspect(van)\], ?H3)

| ?H3 |
| --- |
| \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\] |

### cases:helps(inspect(van), ?I3)

| ?I3 |
| --- |
| \[inspect(van), never paint\_test(van)\] |
| \[inspect(van), never coating\_test(van)\] |

### cases:settled(inspect(van))

No.

### cases:clause(inspect(van), \[inspect(van)\])

No.

### cases:clause(inspect(van), ?J3)

| ?J3 |
| --- |
| \[inspect(van), never paint\_test(van)\] |
| \[inspect(van), never coating\_test(van)\] |

### cases:settled(never paint\_test(van))

No.

### cases:clause(never paint\_test(van), \[never paint\_test(van)\])

No.

### cases:clause(paint\_test(van), ?_88)

| ?_88 |
| --- |
| \[paint\_test(van), never green(van), never matte(van)\] |
| \[paint\_test(van), never blue(van), never glossy(van)\] |

### cases:settled(never coating\_test(van))

No.

### cases:clause(never coating\_test(van), \[never coating\_test(van)\])

No.

### cases:clause(coating\_test(van), ?_88)

| ?_88 |
| --- |
| \[coating\_test(van), never green(van), never glossy(van)\] |
| \[coating\_test(van), never blue(van), never matte(van)\] |

### cases:further(\[coating\_test(van), paint\_test(van)\], \[never inspect(van), inspect(van)\], \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\]\], ?L3)

| ?L3 |
| --- |
| \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\] |

### cases:gather(\[coating\_test(van), paint\_test(van)\], \[never inspect(van), inspect(van)\], ?M3)

| ?M3 |
| --- |
| \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\] |

### cases:helps(coating\_test(van), ?N3)

| ?N3 |
| --- |
| \[coating\_test(van), never green(van), never glossy(van)\] |
| \[coating\_test(van), never blue(van), never matte(van)\] |

### cases:settled(coating\_test(van))

No.

### cases:clause(coating\_test(van), \[coating\_test(van)\])

No.

### cases:clause(coating\_test(van), ?O3)

| ?O3 |
| --- |
| \[coating\_test(van), never green(van), never glossy(van)\] |
| \[coating\_test(van), never blue(van), never matte(van)\] |

### cases:settled(never green(van))

No.

### cases:clause(never green(van), \[never green(van)\])

No.

### cases:clause(green(van), ?_93)

| ?_93 |
| --- |
| \[green(van), blue(van)\] |

### cases:settled(never glossy(van))

No.

### cases:clause(never glossy(van), \[never glossy(van)\])

No.

### cases:clause(glossy(van), ?_93)

| ?_93 |
| --- |
| \[matte(van), glossy(van)\] |

### cases:settled(never blue(van))

No.

### cases:clause(never blue(van), \[never blue(van)\])

No.

### cases:clause(blue(van), ?_93)

| ?_93 |
| --- |
| \[green(van), blue(van)\] |

### cases:settled(never matte(van))

No.

### cases:clause(never matte(van), \[never matte(van)\])

No.

### cases:clause(matte(van), ?_93)

| ?_93 |
| --- |
| \[matte(van), glossy(van)\] |

### cases:helps(paint\_test(van), ?N3)

| ?N3 |
| --- |
| \[paint\_test(van), never green(van), never matte(van)\] |
| \[paint\_test(van), never blue(van), never glossy(van)\] |

### cases:settled(paint\_test(van))

No.

### cases:clause(paint\_test(van), \[paint\_test(van)\])

No.

### cases:clause(paint\_test(van), ?Q3)

| ?Q3 |
| --- |
| \[paint\_test(van), never green(van), never matte(van)\] |
| \[paint\_test(van), never blue(van), never glossy(van)\] |

### cases:further(\[blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], ?R3)

| ?R3 |
| --- |
| \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\] |

### cases:gather(\[blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\], ?S3)

| ?S3 |
| --- |
| \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\] |

### cases:helps(blue(van), ?T3)

| ?T3 |
| --- |
| \[green(van), blue(van)\] |

### cases:settled(blue(van))

No.

### cases:clause(blue(van), \[blue(van)\])

No.

### cases:clause(blue(van), ?U3)

| ?U3 |
| --- |
| \[green(van), blue(van)\] |

### cases:settled(green(van))

No.

### cases:clause(green(van), \[green(van)\])

No.

### cases:clause(never green(van), ?_99)

| ?_99 |
| --- |
| \[paint\_test(van), never green(van), never matte(van)\] |
| \[coating\_test(van), never green(van), never glossy(van)\] |

### cases:helps(glossy(van), ?T3)

| ?T3 |
| --- |
| \[matte(van), glossy(van)\] |

### cases:settled(glossy(van))

No.

### cases:clause(glossy(van), \[glossy(van)\])

No.

### cases:clause(glossy(van), ?W3)

| ?W3 |
| --- |
| \[matte(van), glossy(van)\] |

### cases:settled(matte(van))

No.

### cases:clause(matte(van), \[matte(van)\])

No.

### cases:clause(never matte(van), ?_101)

| ?_101 |
| --- |
| \[paint\_test(van), never green(van), never matte(van)\] |
| \[coating\_test(van), never blue(van), never matte(van)\] |

### cases:helps(green(van), ?T3)

| ?T3 |
| --- |
| \[green(van), blue(van)\] |

### cases:clause(green(van), ?Y3)

| ?Y3 |
| --- |
| \[green(van), blue(van)\] |

### cases:clause(never blue(van), ?_103)

| ?_103 |
| --- |
| \[coating\_test(van), never blue(van), never matte(van)\] |
| \[paint\_test(van), never blue(van), never glossy(van)\] |

### cases:helps(matte(van), ?T3)

| ?T3 |
| --- |
| \[matte(van), glossy(van)\] |

### cases:clause(matte(van), ?A4)

| ?A4 |
| --- |
| \[matte(van), glossy(van)\] |

### cases:clause(never glossy(van), ?_105)

| ?_105 |
| --- |
| \[coating\_test(van), never green(van), never glossy(van)\] |
| \[paint\_test(van), never blue(van), never glossy(van)\] |

### cases:helps(never coating\_test(van), ?T3)

No answers.

### cases:clause(never coating\_test(van), ?C4)

| ?C4 |
| --- |
| \[inspect(van), never coating\_test(van)\] |

### cases:clause(never inspect(van), ?_107)

No answers.

### cases:helps(never paint\_test(van), ?T3)

No answers.

### cases:clause(never paint\_test(van), ?E4)

| ?E4 |
| --- |
| \[inspect(van), never paint\_test(van)\] |

### cases:further(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], ?F4)

| ?F4 |
| --- |
| \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\] |

### cases:gather(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], ?G4)

| ?G4 |
| --- |
| "\[\]" |

### cases:helps(never blue(van), ?H4)

| ?H4 |
| --- |
| \[coating\_test(van), never blue(van), never matte(van)\] |
| \[paint\_test(van), never blue(van), never glossy(van)\] |

### cases:clause(never blue(van), ?I4)

| ?I4 |
| --- |
| \[coating\_test(van), never blue(van), never matte(van)\] |
| \[paint\_test(van), never blue(van), never glossy(van)\] |

### cases:clause(never coating\_test(van), ?_113)

| ?_113 |
| --- |
| \[inspect(van), never coating\_test(van)\] |

### cases:clause(never paint\_test(van), ?_113)

| ?_113 |
| --- |
| \[inspect(van), never paint\_test(van)\] |

### cases:helps(never glossy(van), ?H4)

| ?H4 |
| --- |
| \[coating\_test(van), never green(van), never glossy(van)\] |
| \[paint\_test(van), never blue(van), never glossy(van)\] |

### cases:clause(never glossy(van), ?K4)

| ?K4 |
| --- |
| \[coating\_test(van), never green(van), never glossy(van)\] |
| \[paint\_test(van), never blue(van), never glossy(van)\] |

### cases:helps(never green(van), ?H4)

| ?H4 |
| --- |
| \[paint\_test(van), never green(van), never matte(van)\] |
| \[coating\_test(van), never green(van), never glossy(van)\] |

### cases:clause(never green(van), ?L4)

| ?L4 |
| --- |
| \[paint\_test(van), never green(van), never matte(van)\] |
| \[coating\_test(van), never green(van), never glossy(van)\] |

### cases:helps(never matte(van), ?H4)

| ?H4 |
| --- |
| \[paint\_test(van), never green(van), never matte(van)\] |
| \[coating\_test(van), never blue(van), never matte(van)\] |

### cases:clause(never matte(van), ?M4)

| ?M4 |
| --- |
| \[paint\_test(van), never green(van), never matte(van)\] |
| \[coating\_test(van), never blue(van), never matte(van)\] |

### cases:further("\[\]", \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van), never blue(van), never glossy(van), never green(van), never matte(van)\], "\[\]", ?N4)

| ?N4 |
| --- |
| "\[\]" |

### cases:solve(\[\[never inspect(van)\], \[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:inspect', 'van'))), c(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))), c(struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

Yes.

### cases:step(\[never inspect(van)\], `set(c(never(struct('$md:inspect', 'van'))), c(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))), c(struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

Yes.

### cases:clash(\[never inspect(van)\])

No.

### cases:branch(\[never inspect(van)\], `set(c(never(struct('$md:inspect', 'van'))), c(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))), c(struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:coating_test', 'van'))), c(never(struct('$md:paint_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?O4)

| ?O4 |
| --- |
| none |

### cases:step(\[never coating\_test(van), never paint\_test(van)\], `set(c(never(struct('$md:coating_test', 'van'))), c(never(struct('$md:paint_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?P4)

| ?P4 |
| --- |
| none |

### cases:clash(\[never coating\_test(van), never paint\_test(van)\])

No.

### cases:branch(\[never coating\_test(van), never paint\_test(van)\], `set(c(never(struct('$md:coating_test', 'van'))), c(never(struct('$md:paint_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?Q4)

| ?Q4 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?R4)

| ?R4 |
| --- |
| none |

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?S4)

| ?S4 |
| --- |
| none |

### cases:branch(\[never blue(van)\], `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?T4)

| ?T4 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?U4)

| ?U4 |
| --- |
| none |

### cases:step(\[green(van)\], `set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?V4)

| ?V4 |
| --- |
| none |

### cases:clash(\[green(van)\])

No.

### cases:branch(\[green(van)\], `set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?W4)

| ?W4 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?X4)

| ?X4 |
| --- |
| none |

### cases:step(\[never glossy(van), never matte(van)\], `set(c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?Y4)

| ?Y4 |
| --- |
| none |

### cases:clash(\[never glossy(van), never matte(van)\])

No.

### cases:branch(\[never glossy(van), never matte(van)\], `set(c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?Z4)

| ?Z4 |
| --- |
| none |

### cases:record(none, \[never glossy(van), never matte(van)\], ?A5)

| ?A5 |
| --- |
| none |

### cases:record(none, \[green(van)\], ?B5)

| ?B5 |
| --- |
| none |

### cases:record(none, \[never blue(van)\], ?C5)

| ?C5 |
| --- |
| none |

### cases:otherwise(none, never blue(van), `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?D5)

| ?D5 |
| --- |
| none |

### cases:branch(\[blue(van)\], `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?E5)

| ?E5 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?F5)

| ?F5 |
| --- |
| none |

### cases:step(\[never glossy(van), never matte(van)\], `set(c(never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?G5)

| ?G5 |
| --- |
| none |

### cases:branch(\[never glossy(van), never matte(van)\], `set(c(never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?H5)

| ?H5 |
| --- |
| none |

### cases:record(none, \[blue(van)\], ?I5)

| ?I5 |
| --- |
| none |

### cases:record(none, \[never coating\_test(van), never paint\_test(van)\], ?J5)

| ?J5 |
| --- |
| none |

### cases:record(none, \[never inspect(van)\], none)

Yes.

### cases:relevant(inspect(truck), ?D)

| ?D |
| --- |
| \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\] |

### cases:gather(\[inspect(truck)\], \[never inspect(truck)\], ?K5)

| ?K5 |
| --- |
| \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\] |

### cases:helps(inspect(truck), ?L5)

| ?L5 |
| --- |
| \[inspect(truck), never blue(truck)\] |
| \[inspect(truck), never texture(truck), never thickness(truck)\] |
| \[inspect(truck), never shine(truck), never adhesion(truck)\] |

### cases:settled(inspect(truck))

No.

### cases:clause(inspect(truck), \[inspect(truck)\])

No.

### cases:clause(inspect(truck), ?M5)

| ?M5 |
| --- |
| \[inspect(truck), never blue(truck)\] |
| \[inspect(truck), never texture(truck), never thickness(truck)\] |
| \[inspect(truck), never shine(truck), never adhesion(truck)\] |

### cases:settled(never blue(truck))

No.

### cases:clause(never blue(truck), \[never blue(truck)\])

No.

### cases:clause(blue(truck), ?_143)

| ?_143 |
| --- |
| \[green(truck), blue(truck)\] |

### cases:settled(never texture(truck))

No.

### cases:clause(never texture(truck), \[never texture(truck)\])

No.

### cases:clause(texture(truck), ?_143)

| ?_143 |
| --- |
| \[texture(truck), never green(truck), never matte(truck)\] |

### cases:settled(never thickness(truck))

No.

### cases:clause(never thickness(truck), \[never thickness(truck)\])

No.

### cases:clause(thickness(truck), ?_143)

| ?_143 |
| --- |
| \[thickness(truck), never green(truck), never matte(truck)\] |

### cases:settled(never shine(truck))

No.

### cases:clause(never shine(truck), \[never shine(truck)\])

No.

### cases:clause(shine(truck), ?_143)

| ?_143 |
| --- |
| \[shine(truck), never green(truck), never glossy(truck)\] |

### cases:settled(never adhesion(truck))

No.

### cases:clause(never adhesion(truck), \[never adhesion(truck)\])

No.

### cases:clause(adhesion(truck), ?_143)

| ?_143 |
| --- |
| \[adhesion(truck), never green(truck), never glossy(truck)\] |

### cases:further(\[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[never inspect(truck), inspect(truck)\], \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\]\], ?O5)

| ?O5 |
| --- |
| \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\] |

### cases:gather(\[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[never inspect(truck), inspect(truck)\], ?P5)

| ?P5 |
| --- |
| \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\] |

### cases:helps(adhesion(truck), ?Q5)

| ?Q5 |
| --- |
| \[adhesion(truck), never green(truck), never glossy(truck)\] |

### cases:settled(adhesion(truck))

No.

### cases:clause(adhesion(truck), \[adhesion(truck)\])

No.

### cases:clause(adhesion(truck), ?R5)

| ?R5 |
| --- |
| \[adhesion(truck), never green(truck), never glossy(truck)\] |

### cases:settled(never green(truck))

No.

### cases:clause(never green(truck), \[never green(truck)\])

No.

### cases:clause(green(truck), ?_148)

| ?_148 |
| --- |
| \[green(truck), blue(truck)\] |

### cases:settled(never glossy(truck))

No.

### cases:clause(never glossy(truck), \[never glossy(truck)\])

No.

### cases:clause(glossy(truck), ?_148)

| ?_148 |
| --- |
| \[matte(truck), glossy(truck), never green(truck)\] |

### cases:helps(blue(truck), ?Q5)

| ?Q5 |
| --- |
| \[green(truck), blue(truck)\] |

### cases:settled(blue(truck))

No.

### cases:clause(blue(truck), \[blue(truck)\])

No.

### cases:clause(blue(truck), ?T5)

| ?T5 |
| --- |
| \[green(truck), blue(truck)\] |

### cases:settled(green(truck))

No.

### cases:clause(green(truck), \[green(truck)\])

No.

### cases:clause(never green(truck), ?_150)

| ?_150 |
| --- |
| \[matte(truck), glossy(truck), never green(truck)\] |
| \[texture(truck), never green(truck), never matte(truck)\] |
| \[thickness(truck), never green(truck), never matte(truck)\] |
| \[shine(truck), never green(truck), never glossy(truck)\] |
| \[adhesion(truck), never green(truck), never glossy(truck)\] |

### cases:helps(shine(truck), ?Q5)

| ?Q5 |
| --- |
| \[shine(truck), never green(truck), never glossy(truck)\] |

### cases:settled(shine(truck))

No.

### cases:clause(shine(truck), \[shine(truck)\])

No.

### cases:clause(shine(truck), ?V5)

| ?V5 |
| --- |
| \[shine(truck), never green(truck), never glossy(truck)\] |

### cases:helps(texture(truck), ?Q5)

| ?Q5 |
| --- |
| \[texture(truck), never green(truck), never matte(truck)\] |

### cases:settled(texture(truck))

No.

### cases:clause(texture(truck), \[texture(truck)\])

No.

### cases:clause(texture(truck), ?W5)

| ?W5 |
| --- |
| \[texture(truck), never green(truck), never matte(truck)\] |

### cases:settled(never matte(truck))

No.

### cases:clause(never matte(truck), \[never matte(truck)\])

No.

### cases:clause(matte(truck), ?_153)

| ?_153 |
| --- |
| \[matte(truck), glossy(truck), never green(truck)\] |

### cases:helps(thickness(truck), ?Q5)

| ?Q5 |
| --- |
| \[thickness(truck), never green(truck), never matte(truck)\] |

### cases:settled(thickness(truck))

No.

### cases:clause(thickness(truck), \[thickness(truck)\])

No.

### cases:clause(thickness(truck), ?Y5)

| ?Y5 |
| --- |
| \[thickness(truck), never green(truck), never matte(truck)\] |

### amounts:upto(14, ?Z5)

| ?Z5 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |

### amounts:upto(13, ?A6)

| ?A6 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |

### cases:further(\[glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\], ?B6)

| ?B6 |
| --- |
| \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\] |

### cases:gather(\[glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], ?C6)

| ?C6 |
| --- |
| \[\[matte(truck), glossy(truck), never green(truck)\]\] |

### cases:helps(glossy(truck), ?D6)

| ?D6 |
| --- |
| \[matte(truck), glossy(truck), never green(truck)\] |

### cases:settled(glossy(truck))

No.

### cases:clause(glossy(truck), \[glossy(truck)\])

No.

### cases:clause(glossy(truck), ?E6)

| ?E6 |
| --- |
| \[matte(truck), glossy(truck), never green(truck)\] |

### cases:settled(matte(truck))

No.

### cases:clause(matte(truck), \[matte(truck)\])

No.

### cases:clause(never matte(truck), ?_161)

| ?_161 |
| --- |
| \[texture(truck), never green(truck), never matte(truck)\] |
| \[thickness(truck), never green(truck), never matte(truck)\] |

### cases:helps(green(truck), ?D6)

| ?D6 |
| --- |
| \[green(truck), blue(truck)\] |

### cases:clause(green(truck), ?G6)

| ?G6 |
| --- |
| \[green(truck), blue(truck)\] |

### cases:clause(never blue(truck), ?_163)

| ?_163 |
| --- |
| \[inspect(truck), never blue(truck)\] |

### cases:helps(matte(truck), ?D6)

| ?D6 |
| --- |
| \[matte(truck), glossy(truck), never green(truck)\] |

### cases:clause(matte(truck), ?I6)

| ?I6 |
| --- |
| \[matte(truck), glossy(truck), never green(truck)\] |

### cases:clause(never glossy(truck), ?_165)

| ?_165 |
| --- |
| \[shine(truck), never green(truck), never glossy(truck)\] |
| \[adhesion(truck), never green(truck), never glossy(truck)\] |

### cases:helps(never adhesion(truck), ?D6)

No answers.

### cases:clause(never adhesion(truck), ?K6)

| ?K6 |
| --- |
| \[inspect(truck), never shine(truck), never adhesion(truck)\] |

### cases:clause(never inspect(truck), ?_167)

No answers.

### cases:helps(never blue(truck), ?D6)

No answers.

### cases:clause(never blue(truck), ?M6)

| ?M6 |
| --- |
| \[inspect(truck), never blue(truck)\] |

### cases:helps(never green(truck), ?D6)

| ?D6 |
| --- |
| \[matte(truck), glossy(truck), never green(truck)\] |
| \[texture(truck), never green(truck), never matte(truck)\] |
| \[thickness(truck), never green(truck), never matte(truck)\] |
| \[shine(truck), never green(truck), never glossy(truck)\] |
| \[adhesion(truck), never green(truck), never glossy(truck)\] |

### cases:clause(never green(truck), ?N6)

| ?N6 |
| --- |
| \[matte(truck), glossy(truck), never green(truck)\] |
| \[texture(truck), never green(truck), never matte(truck)\] |
| \[thickness(truck), never green(truck), never matte(truck)\] |
| \[shine(truck), never green(truck), never glossy(truck)\] |
| \[adhesion(truck), never green(truck), never glossy(truck)\] |

### cases:clause(never texture(truck), ?_170)

| ?_170 |
| --- |
| \[inspect(truck), never texture(truck), never thickness(truck)\] |

### cases:clause(never thickness(truck), ?_170)

| ?_170 |
| --- |
| \[inspect(truck), never texture(truck), never thickness(truck)\] |

### cases:clause(never shine(truck), ?_170)

| ?_170 |
| --- |
| \[inspect(truck), never shine(truck), never adhesion(truck)\] |

### cases:clause(never adhesion(truck), ?_170)

| ?_170 |
| --- |
| \[inspect(truck), never shine(truck), never adhesion(truck)\] |

### cases:helps(never shine(truck), ?D6)

No answers.

### cases:clause(never shine(truck), ?P6)

| ?P6 |
| --- |
| \[inspect(truck), never shine(truck), never adhesion(truck)\] |

### cases:helps(never texture(truck), ?D6)

No answers.

### cases:clause(never texture(truck), ?Q6)

| ?Q6 |
| --- |
| \[inspect(truck), never texture(truck), never thickness(truck)\] |

### cases:helps(never thickness(truck), ?D6)

No answers.

### cases:clause(never thickness(truck), ?R6)

| ?R6 |
| --- |
| \[inspect(truck), never texture(truck), never thickness(truck)\] |

### amounts:upto(16, ?S6)

| ?S6 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |

### amounts:upto(15, ?T6)

| ?T6 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |

### cases:further(\[never glossy(truck), never matte(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[\[matte(truck), glossy(truck), never green(truck)\]\], ?U6)

| ?U6 |
| --- |
| \[\[matte(truck), glossy(truck), never green(truck)\]\] |

### cases:gather(\[never glossy(truck), never matte(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], ?V6)

| ?V6 |
| --- |
| "\[\]" |

### cases:helps(never glossy(truck), ?W6)

| ?W6 |
| --- |
| \[shine(truck), never green(truck), never glossy(truck)\] |
| \[adhesion(truck), never green(truck), never glossy(truck)\] |

### cases:clause(never glossy(truck), ?X6)

| ?X6 |
| --- |
| \[shine(truck), never green(truck), never glossy(truck)\] |
| \[adhesion(truck), never green(truck), never glossy(truck)\] |

### cases:helps(never matte(truck), ?W6)

| ?W6 |
| --- |
| \[texture(truck), never green(truck), never matte(truck)\] |
| \[thickness(truck), never green(truck), never matte(truck)\] |

### cases:clause(never matte(truck), ?Y6)

| ?Y6 |
| --- |
| \[texture(truck), never green(truck), never matte(truck)\] |
| \[thickness(truck), never green(truck), never matte(truck)\] |

### cases:further("\[\]", \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck), never glossy(truck), never matte(truck)\], "\[\]", ?Z6)

| ?Z6 |
| --- |
| "\[\]" |

### cases:solve(\[\[never inspect(truck)\], \[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:inspect', 'truck'))), c(struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))), c(struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, none)

Yes.

### cases:step(\[never inspect(truck)\], `set(c(never(struct('$md:inspect', 'truck'))), c(struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))), c(struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, none)

Yes.

### cases:clash(\[never inspect(truck)\])

No.

### cases:branch(\[never inspect(truck)\], `set(c(never(struct('$md:inspect', 'truck'))), c(struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))), c(struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:blue', 'truck'))), c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, ?A7)

| ?A7 |
| --- |
| none |

### cases:step(\[never blue(truck)\], `set(c(never(struct('$md:blue', 'truck'))), c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, ?B7)

| ?B7 |
| --- |
| none |

### cases:clash(\[never blue(truck)\])

No.

### cases:branch(\[never blue(truck)\], `set(c(never(struct('$md:blue', 'truck'))), c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, ?C7)

| ?C7 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, ?D7)

| ?D7 |
| --- |
| none |

### cases:step(\[green(truck)\], `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, ?E7)

| ?E7 |
| --- |
| none |

### cases:clash(\[green(truck)\])

No.

### cases:branch(\[green(truck)\], `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, ?F7)

| ?F7 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?G7)

| ?G7 |
| --- |
| none |

### cases:step("\[\]", `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?H7)

| ?H7 |
| --- |
| none |

### cases:branch(\[never shine(truck)\], `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?I7)

| ?I7 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?J7)

| ?J7 |
| --- |
| none |

### cases:step(\[never glossy(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?K7)

| ?K7 |
| --- |
| none |

### cases:clash(\[never glossy(truck)\])

No.

### cases:branch(\[never glossy(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?L7)

| ?L7 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck')))`, ?M7)

| ?M7 |
| --- |
| none |

### cases:step(\[matte(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck')))`, ?N7)

| ?N7 |
| --- |
| none |

### cases:clash(\[matte(truck)\])

No.

### cases:branch(\[matte(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck')))`, ?O7)

| ?O7 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck')), c(struct('$md:thickness', 'truck')))`, ?P7)

| ?P7 |
| --- |
| none |

### cases:step(\[texture(truck), thickness(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck')), c(struct('$md:thickness', 'truck')))`, ?Q7)

| ?Q7 |
| --- |
| none |

### cases:clash(\[texture(truck), thickness(truck)\])

No.

### cases:branch(\[texture(truck), thickness(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck')), c(struct('$md:thickness', 'truck')))`, ?R7)

| ?R7 |
| --- |
| none |

### cases:record(none, \[texture(truck), thickness(truck)\], ?S7)

| ?S7 |
| --- |
| none |

### cases:record(none, \[matte(truck)\], ?T7)

| ?T7 |
| --- |
| none |

### cases:record(none, \[never glossy(truck)\], ?U7)

| ?U7 |
| --- |
| none |

### cases:record(none, \[never shine(truck)\], ?V7)

| ?V7 |
| --- |
| none |

### cases:otherwise(none, never shine(truck), `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?W7)

| ?W7 |
| --- |
| none |

### cases:branch(\[shine(truck)\], `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?X7)

| ?X7 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?Y7)

| ?Y7 |
| --- |
| none |

### cases:step(\[never adhesion(truck)\], `set(c(never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?Z7)

| ?Z7 |
| --- |
| none |

### cases:clash(\[never adhesion(truck)\])

No.

### cases:branch(\[never adhesion(truck)\], `set(c(never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?A8)

| ?A8 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?B8)

| ?B8 |
| --- |
| none |

### cases:step(\[never glossy(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?C8)

| ?C8 |
| --- |
| none |

### cases:branch(\[never glossy(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?D8)

| ?D8 |
| --- |
| none |

### cases:record(none, \[never adhesion(truck)\], ?E8)

| ?E8 |
| --- |
| none |

### cases:record(none, \[shine(truck)\], ?F8)

| ?F8 |
| --- |
| none |

### cases:record(none, \[green(truck)\], ?G8)

| ?G8 |
| --- |
| none |

### cases:record(none, \[never blue(truck)\], ?H8)

| ?H8 |
| --- |
| none |

### cases:record(none, \[never inspect(truck)\], none)

Yes.

### cases:possible(green(beetle))

Yes.

### cases:possible(blue(beetle))

Yes.

### cases:possible(green(truck))

Yes.

### cases:possible(matte(beetle))

Yes.

### cases:possible(glossy(beetle))

Yes.

### cases:possible(metallic(beetle))

Yes.

### cases:possible(pearl(beetle))

Yes.

### cases:possible(green(van))

Yes.

### cases:possible(matte(van))

Yes.

### cases:possible(glossy(van))

Yes.

### cases:possible(blue(van))

Yes.

### cases:possible(paint\_test(?I8))

| ?I8 |
| --- |
| beetle |
| van |

### cases:possible(coating\_test(?J8))

| ?J8 |
| --- |
| beetle |
| van |

### cases:possible(blue(truck))

Yes.

### cases:possible(matte(truck))

Yes.

### cases:possible(texture(?K8))

| ?K8 |
| --- |
| truck |

### cases:possible(thickness(truck))

Yes.

### cases:possible(glossy(truck))

Yes.

### cases:possible(shine(?L8))

| ?L8 |
| --- |
| truck |

### cases:possible(adhesion(truck))

Yes.

### adhesion(?M8)

No answers.

### coating\_test(?N8)

No answers.

### inspect(?O8)

No answers.

### paint\_test(?P8)

No answers.

### shine(?Q8)

No answers.

### texture(?R8)

No answers.

### thickness(?S8)

No answers.

### question 2(?T8, ?U8)

| ?T8 | ?U8 |
| --- | --- |
| beetle | \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\] |
| van | \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\] |

### `open_case(struct('$md:coating_test', V8), W8)`

| ?V8 | ?W8 |
| --- | --- |
| beetle | \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\] |
| van | \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\] |

### cases:relevant(coating\_test(beetle), ?X8)

| ?X8 |
| --- |
| \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] |

### cases:gather(\[coating\_test(beetle)\], \[never coating\_test(beetle)\], ?Y8)

| ?Y8 |
| --- |
| \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] |

### cases:further(\[blue(beetle), metallic(beetle), pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\]\], ?Z8)

| ?Z8 |
| --- |
| \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] |

### cases:gather(\[blue(beetle), metallic(beetle), pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle)\], ?A9)

| ?A9 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] |

### cases:further(\[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\], \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], ?B9)

| ?B9 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] |

### cases:gather(\[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\], ?C9)

| ?C9 |
| --- |
| \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] |

### cases:further(\[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], ?D9)

| ?D9 |
| --- |
| \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\] |

### cases:gather(\[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], ?E9)

| ?E9 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle), glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], "\[\]", ?F9)

| ?F9 |
| --- |
| "\[\]" |

### cases:solve(\[\[never coating\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], cases:open(?G9))

| ?G9 |
| --- |
| \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] |

### cases:search(`set(c(never(struct('$md:coating_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, cases:open(?H9))

| ?H9 |
| --- |
| \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] |

### cases:step(\[never coating\_test(beetle)\], `set(c(never(struct('$md:coating_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, cases:open(?I9))

| ?I9 |
| --- |
| \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] |

### cases:clash(\[never coating\_test(beetle)\])

No.

### cases:branch(\[never coating\_test(beetle)\], `set(c(never(struct('$md:coating_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, cases:open(?J9))

| ?J9 |
| --- |
| \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] |

### cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?K9)

| ?K9 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]) |

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?L9)

| ?L9 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]) |

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?M9)

| ?M9 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]) |

### cases:search(`set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?N9)

| ?N9 |
| --- |
| cases:open(\[green(beetle), matte(beetle), paint\_test(beetle)\]) |

### cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?O9)

| ?O9 |
| --- |
| cases:open(\[green(beetle), matte(beetle), paint\_test(beetle)\]) |

### cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?P9)

| ?P9 |
| --- |
| cases:open(\[green(beetle), matte(beetle), paint\_test(beetle)\]) |

### cases:search(`set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:matte', 'beetle'))))`, ?Q9)

| ?Q9 |
| --- |
| cases:open(\[matte(beetle), paint\_test(beetle)\]) |

### cases:step("\[\]", `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:matte', 'beetle'))))`, ?R9)

| ?R9 |
| --- |
| cases:open(\[matte(beetle), paint\_test(beetle)\]) |

### cases:branch(\[matte(beetle)\], `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:matte', 'beetle'))))`, ?S9)

| ?S9 |
| --- |
| cases:open(\[matte(beetle), paint\_test(beetle)\]) |

### cases:search(`set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle')))`, ?T9)

| ?T9 |
| --- |
| cases:open(\[paint\_test(beetle)\]) |

### cases:step(\[paint\_test(beetle)\], `set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle')))`, ?U9)

| ?U9 |
| --- |
| cases:open(\[paint\_test(beetle)\]) |

### cases:clash(\[paint\_test(beetle)\])

No.

### cases:branch(\[paint\_test(beetle)\], `set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle')))`, ?V9)

| ?V9 |
| --- |
| cases:open(\[paint\_test(beetle)\]) |

### cases:search(set, ?W9)

| ?W9 |
| --- |
| cases:open("\[\]") |

### cases:step("\[\]", set, ?X9)

| ?X9 |
| --- |
| cases:open("\[\]") |

### cases:record(cases:open("\[\]"), \[paint\_test(beetle)\], ?Y9)

| ?Y9 |
| --- |
| cases:open(\[paint\_test(beetle)\]) |

### cases:record(cases:open(\[paint\_test(beetle)\]), \[matte(beetle)\], ?Z9)

| ?Z9 |
| --- |
| cases:open(\[matte(beetle), paint\_test(beetle)\]) |

### cases:otherwise(cases:open(\[matte(beetle), paint\_test(beetle)\]), matte(beetle), `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:matte', 'beetle'))))`, ?A10)

| ?A10 |
| --- |
| cases:open(\[matte(beetle), paint\_test(beetle)\]) |

### cases:record(cases:open(\[matte(beetle), paint\_test(beetle)\]), \[green(beetle)\], ?B10)

| ?B10 |
| --- |
| cases:open(\[green(beetle), matte(beetle), paint\_test(beetle)\]) |

### cases:record(cases:open(\[green(beetle), matte(beetle), paint\_test(beetle)\]), \[never blue(beetle)\], ?C10)

| ?C10 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]) |

### cases:otherwise(cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]), never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?D10)

| ?D10 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]) |

### cases:record(cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]), \[never coating\_test(beetle)\], cases:open(?E10))

| ?E10 |
| --- |
| \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\] |

### cases:shown(\[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], ?F10)

| ?F10 |
| --- |
| \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\] |

### cases:settled(never inspect(beetle))

No.

### cases:clause(never inspect(beetle), \[never inspect(beetle)\])

No.

### cases:completed(\[inspect(beetle)\], \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], ?G10)

| ?G10 |
| --- |
| \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\] |

### cases:shown(\[inspect(beetle), never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], ?H10)

| ?H10 |
| --- |
| \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\] |

### cases:clause(never inspect(beetle), ?I10)

No answers.

### cases:completed("\[\]", \[inspect(beetle), never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], ?J10)

| ?J10 |
| --- |
| \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\] |

### cases:relevant(coating\_test(van), ?X8)

| ?X8 |
| --- |
| \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] |

### cases:gather(\[coating\_test(van)\], \[never coating\_test(van)\], ?K10)

| ?K10 |
| --- |
| \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] |

### cases:further(\[blue(van), glossy(van), green(van), matte(van)\], \[never coating\_test(van), coating\_test(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\]\], ?L10)

| ?L10 |
| --- |
| \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] |

### cases:gather(\[blue(van), glossy(van), green(van), matte(van)\], \[never coating\_test(van), coating\_test(van)\], ?M10)

| ?M10 |
| --- |
| \[\[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] |

### cases:further(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], ?N10)

| ?N10 |
| --- |
| \[\[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] |

### cases:gather(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\], ?O10)

| ?O10 |
| --- |
| \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] |

### cases:further(\[never paint\_test(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\], \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], ?P10)

| ?P10 |
| --- |
| \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\] |

### cases:gather(\[never paint\_test(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\], ?Q10)

| ?Q10 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van), never paint\_test(van)\], "\[\]", ?R10)

| ?R10 |
| --- |
| "\[\]" |

### cases:solve(\[\[never coating\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], cases:open(?G9))

| ?G9 |
| --- |
| \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\] |

### cases:search(`set(c(never(struct('$md:coating_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, cases:open(?S10))

| ?S10 |
| --- |
| \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\] |

### cases:step(\[never coating\_test(van)\], `set(c(never(struct('$md:coating_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, cases:open(?T10))

| ?T10 |
| --- |
| \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\] |

### cases:clash(\[never coating\_test(van)\])

No.

### cases:branch(\[never coating\_test(van)\], `set(c(never(struct('$md:coating_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, cases:open(?U10))

| ?U10 |
| --- |
| \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\] |

### cases:search(`set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, ?V10)

| ?V10 |
| --- |
| cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]) |

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, ?W10)

| ?W10 |
| --- |
| cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]) |

### cases:branch(\[never blue(van)\], `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, ?X10)

| ?X10 |
| --- |
| cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]) |

### cases:search(`set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, ?Y10)

| ?Y10 |
| --- |
| cases:open(\[green(van), never glossy(van), matte(van), paint\_test(van)\]) |

### cases:step(\[green(van)\], `set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, ?Z10)

| ?Z10 |
| --- |
| cases:open(\[green(van), never glossy(van), matte(van), paint\_test(van)\]) |

### cases:branch(\[green(van)\], `set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, ?A11)

| ?A11 |
| --- |
| cases:open(\[green(van), never glossy(van), matte(van), paint\_test(van)\]) |

### cases:search(`set(c(never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, ?B11)

| ?B11 |
| --- |
| cases:open(\[never glossy(van), matte(van), paint\_test(van)\]) |

### cases:step(\[never glossy(van)\], `set(c(never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, ?C11)

| ?C11 |
| --- |
| cases:open(\[never glossy(van), matte(van), paint\_test(van)\]) |

### cases:clash(\[never glossy(van)\])

No.

### cases:branch(\[never glossy(van)\], `set(c(never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, ?D11)

| ?D11 |
| --- |
| cases:open(\[never glossy(van), matte(van), paint\_test(van)\]) |

### cases:search(`set(c(struct('$md:matte', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, ?E11)

| ?E11 |
| --- |
| cases:open(\[matte(van), paint\_test(van)\]) |

### cases:step(\[matte(van)\], `set(c(struct('$md:matte', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, ?F11)

| ?F11 |
| --- |
| cases:open(\[matte(van), paint\_test(van)\]) |

### cases:clash(\[matte(van)\])

No.

### cases:branch(\[matte(van)\], `set(c(struct('$md:matte', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, ?G11)

| ?G11 |
| --- |
| cases:open(\[matte(van), paint\_test(van)\]) |

### cases:search(`set(c(struct('$md:paint_test', 'van')))`, ?H11)

| ?H11 |
| --- |
| cases:open(\[paint\_test(van)\]) |

### cases:step(\[paint\_test(van)\], `set(c(struct('$md:paint_test', 'van')))`, ?I11)

| ?I11 |
| --- |
| cases:open(\[paint\_test(van)\]) |

### cases:clash(\[paint\_test(van)\])

No.

### cases:branch(\[paint\_test(van)\], `set(c(struct('$md:paint_test', 'van')))`, ?J11)

| ?J11 |
| --- |
| cases:open(\[paint\_test(van)\]) |

### cases:record(cases:open("\[\]"), \[paint\_test(van)\], ?K11)

| ?K11 |
| --- |
| cases:open(\[paint\_test(van)\]) |

### cases:record(cases:open(\[paint\_test(van)\]), \[matte(van)\], ?L11)

| ?L11 |
| --- |
| cases:open(\[matte(van), paint\_test(van)\]) |

### cases:record(cases:open(\[matte(van), paint\_test(van)\]), \[never glossy(van)\], ?M11)

| ?M11 |
| --- |
| cases:open(\[never glossy(van), matte(van), paint\_test(van)\]) |

### cases:record(cases:open(\[never glossy(van), matte(van), paint\_test(van)\]), \[green(van)\], ?N11)

| ?N11 |
| --- |
| cases:open(\[green(van), never glossy(van), matte(van), paint\_test(van)\]) |

### cases:record(cases:open(\[green(van), never glossy(van), matte(van), paint\_test(van)\]), \[never blue(van)\], ?O11)

| ?O11 |
| --- |
| cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]) |

### cases:otherwise(cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]), never blue(van), `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, ?P11)

| ?P11 |
| --- |
| cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]) |

### cases:record(cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]), \[never coating\_test(van)\], cases:open(?Q11))

| ?Q11 |
| --- |
| \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\] |

### cases:shown(\[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], ?F10)

| ?F10 |
| --- |
| \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\] |

### cases:settled(never inspect(van))

No.

### cases:clause(never inspect(van), \[never inspect(van)\])

No.

### cases:completed(\[inspect(van)\], \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], ?R11)

| ?R11 |
| --- |
| \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\] |

### cases:shown(\[inspect(van), never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], ?S11)

| ?S11 |
| --- |
| \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\] |

### cases:clause(never inspect(van), ?T11)

No answers.

### cases:completed("\[\]", \[inspect(van), never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], ?U11)

| ?U11 |
| --- |
| \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\] |

### certain inspect(beetle)

Yes.

### cases:possible(inspect(beetle))

Yes.

### certain inspect(van)

Yes.

### cases:possible(inspect(van))

Yes.

### certain inspect(truck)

Yes.

### cases:possible(inspect(truck))

Yes.

### certain paint\_test(beetle)

No.

### cases:possible(paint\_test(beetle))

Yes.

### cases:relevant(paint\_test(beetle), ?V11)

| ?V11 |
| --- |
| \[\[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] |

### cases:gather(\[paint\_test(beetle)\], \[never paint\_test(beetle)\], ?W11)

| ?W11 |
| --- |
| \[\[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] |

### cases:further(\[glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], \[\[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], ?X11)

| ?X11 |
| --- |
| \[\[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] |

### cases:gather(\[glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], ?Y11)

| ?Y11 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] |

### cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\]\], ?Z11)

| ?Z11 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] |

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), glossy(beetle), green(beetle), matte(beetle)\], ?A12)

| ?A12 |
| --- |
| \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] |

### cases:further(\[blue(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never metallic(beetle), never pearl(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], ?B12)

| ?B12 |
| --- |
| \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\] |

### cases:gather(\[blue(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never metallic(beetle), never pearl(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], ?C12)

| ?C12 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never paint\_test(beetle), paint\_test(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), blue(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never metallic(beetle), never pearl(beetle)\], "\[\]", ?D12)

| ?D12 |
| --- |
| "\[\]" |

### cases:solve(\[\[never paint\_test(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

No.

### cases:step(\[never paint\_test(beetle)\], `set(c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

No.

### cases:clash(\[never paint\_test(beetle)\])

No.

### cases:branch(\[never paint\_test(beetle)\], `set(c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

No.

### cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?E12)

| ?E12 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), coating\_test(beetle), metallic(beetle)\]) |

### cases:step("\[\]", `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?F12)

| ?F12 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), coating\_test(beetle), metallic(beetle)\]) |

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?G12)

| ?G12 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), coating\_test(beetle), metallic(beetle)\]) |

### cases:search(`set(c(struct('$md:blue', 'beetle')), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?H12)

| ?H12 |
| --- |
| cases:open(\[blue(beetle), coating\_test(beetle), metallic(beetle)\]) |

### cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?I12)

| ?I12 |
| --- |
| cases:open(\[blue(beetle), coating\_test(beetle), metallic(beetle)\]) |

### cases:clash(\[blue(beetle)\])

No.

### cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?J12)

| ?J12 |
| --- |
| cases:open(\[blue(beetle), coating\_test(beetle), metallic(beetle)\]) |

### cases:search(`set(c(struct('$md:coating_test', 'beetle'), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?K12)

| ?K12 |
| --- |
| cases:open(\[coating\_test(beetle), metallic(beetle)\]) |

### cases:step("\[\]", `set(c(struct('$md:coating_test', 'beetle'), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?L12)

| ?L12 |
| --- |
| cases:open(\[coating\_test(beetle), metallic(beetle)\]) |

### cases:branch(\[coating\_test(beetle)\], `set(c(struct('$md:coating_test', 'beetle'), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?M12)

| ?M12 |
| --- |
| cases:open(\[coating\_test(beetle), metallic(beetle)\]) |

### cases:search(`set(c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?N12)

| ?N12 |
| --- |
| cases:open(\[metallic(beetle)\]) |

### cases:step("\[\]", `set(c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?O12)

| ?O12 |
| --- |
| cases:open(\[metallic(beetle)\]) |

### cases:branch(\[metallic(beetle)\], `set(c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?P12)

| ?P12 |
| --- |
| cases:open(\[metallic(beetle)\]) |

### cases:record(cases:open("\[\]"), \[metallic(beetle)\], ?Q12)

| ?Q12 |
| --- |
| cases:open(\[metallic(beetle)\]) |

### cases:otherwise(cases:open(\[metallic(beetle)\]), metallic(beetle), `set(c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?R12)

| ?R12 |
| --- |
| cases:open(\[metallic(beetle)\]) |

### cases:record(cases:open(\[metallic(beetle)\]), \[coating\_test(beetle)\], ?S12)

| ?S12 |
| --- |
| cases:open(\[coating\_test(beetle), metallic(beetle)\]) |

### cases:otherwise(cases:open(\[coating\_test(beetle), metallic(beetle)\]), coating\_test(beetle), `set(c(struct('$md:coating_test', 'beetle'), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?T12)

| ?T12 |
| --- |
| cases:open(\[coating\_test(beetle), metallic(beetle)\]) |

### cases:record(cases:open(\[coating\_test(beetle), metallic(beetle)\]), \[blue(beetle)\], ?U12)

| ?U12 |
| --- |
| cases:open(\[blue(beetle), coating\_test(beetle), metallic(beetle)\]) |

### cases:record(cases:open(\[blue(beetle), coating\_test(beetle), metallic(beetle)\]), \[never green(beetle)\], ?V12)

| ?V12 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), coating\_test(beetle), metallic(beetle)\]) |

### cases:otherwise(cases:open(\[never green(beetle), blue(beetle), coating\_test(beetle), metallic(beetle)\]), never green(beetle), `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?W12)

| ?W12 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), coating\_test(beetle), metallic(beetle)\]) |

### cases:record(cases:open(\[never green(beetle), blue(beetle), coating\_test(beetle), metallic(beetle)\]), \[never paint\_test(beetle)\], none)

No.

### certain coating\_test(beetle)

No.

### cases:possible(coating\_test(beetle))

Yes.

### cases:solve(\[\[never coating\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:coating_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

No.

### cases:step(\[never coating\_test(beetle)\], `set(c(never(struct('$md:coating_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

No.

### cases:branch(\[never coating\_test(beetle)\], `set(c(never(struct('$md:coating_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

No.

### cases:record(cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]), \[never coating\_test(beetle)\], none)

No.

### certain texture(truck)

No.

### cases:possible(texture(truck))

Yes.

### cases:relevant(texture(truck), ?X12)

| ?X12 |
| --- |
| \[\[texture(truck), never green(truck), never matte(truck)\], \[green(truck), blue(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\] |

### cases:gather(\[texture(truck)\], \[never texture(truck)\], ?Y12)

| ?Y12 |
| --- |
| \[\[texture(truck), never green(truck), never matte(truck)\], \[green(truck), blue(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\] |

### cases:further(\[green(truck), matte(truck)\], \[never texture(truck), texture(truck)\], \[\[texture(truck), never green(truck), never matte(truck)\]\], ?Z12)

| ?Z12 |
| --- |
| \[\[texture(truck), never green(truck), never matte(truck)\], \[green(truck), blue(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\] |

### cases:gather(\[green(truck), matte(truck)\], \[never texture(truck), texture(truck)\], ?A13)

| ?A13 |
| --- |
| \[\[green(truck), blue(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\] |

### cases:further(\[never blue(truck), never glossy(truck), never green(truck), never matte(truck)\], \[never texture(truck), texture(truck), green(truck), matte(truck)\], \[\[green(truck), blue(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\], ?B13)

| ?B13 |
| --- |
| \[\[green(truck), blue(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\] |

### cases:gather(\[never blue(truck), never glossy(truck), never green(truck), never matte(truck)\], \[never texture(truck), texture(truck), green(truck), matte(truck)\], ?C13)

| ?C13 |
| --- |
| \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\] |

### cases:further(\[glossy(truck), never adhesion(truck), never shine(truck), never thickness(truck)\], \[never texture(truck), texture(truck), green(truck), matte(truck), never blue(truck), never glossy(truck), never green(truck), never matte(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\], ?D13)

| ?D13 |
| --- |
| \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\] |

### cases:gather(\[glossy(truck), never adhesion(truck), never shine(truck), never thickness(truck)\], \[never texture(truck), texture(truck), green(truck), matte(truck), never blue(truck), never glossy(truck), never green(truck), never matte(truck)\], ?E13)

| ?E13 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never texture(truck), texture(truck), green(truck), matte(truck), never blue(truck), never glossy(truck), never green(truck), never matte(truck), glossy(truck), never adhesion(truck), never shine(truck), never thickness(truck)\], "\[\]", ?F13)

| ?F13 |
| --- |
| "\[\]" |

### cases:solve(\[\[never texture(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[green(truck), blue(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:texture', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, none)

No.

### cases:step(\[never texture(truck)\], `set(c(never(struct('$md:texture', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, none)

No.

### cases:clash(\[never texture(truck)\])

No.

### cases:branch(\[never texture(truck)\], `set(c(never(struct('$md:texture', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, none)

No.

### cases:search(`set(c(never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, ?G13)

| ?G13 |
| --- |
| cases:open(\[never green(truck), blue(truck)\]) |

### cases:step("\[\]", `set(c(never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, ?H13)

| ?H13 |
| --- |
| cases:open(\[never green(truck), blue(truck)\]) |

### cases:branch(\[never green(truck)\], `set(c(never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, ?I13)

| ?I13 |
| --- |
| cases:open(\[never green(truck), blue(truck)\]) |

### cases:search(`set(c(struct('$md:blue', 'truck')))`, ?J13)

| ?J13 |
| --- |
| cases:open(\[blue(truck)\]) |

### cases:step(\[blue(truck)\], `set(c(struct('$md:blue', 'truck')))`, ?K13)

| ?K13 |
| --- |
| cases:open(\[blue(truck)\]) |

### cases:clash(\[blue(truck)\])

No.

### cases:branch(\[blue(truck)\], `set(c(struct('$md:blue', 'truck')))`, ?L13)

| ?L13 |
| --- |
| cases:open(\[blue(truck)\]) |

### cases:record(cases:open("\[\]"), \[blue(truck)\], ?M13)

| ?M13 |
| --- |
| cases:open(\[blue(truck)\]) |

### cases:record(cases:open(\[blue(truck)\]), \[never green(truck)\], ?N13)

| ?N13 |
| --- |
| cases:open(\[never green(truck), blue(truck)\]) |

### cases:otherwise(cases:open(\[never green(truck), blue(truck)\]), never green(truck), `set(c(never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, ?O13)

| ?O13 |
| --- |
| cases:open(\[never green(truck), blue(truck)\]) |

### cases:record(cases:open(\[never green(truck), blue(truck)\]), \[never texture(truck)\], none)

No.

### certain coating\_test(van)

No.

### cases:possible(coating\_test(van))

Yes.

### cases:solve(\[\[never coating\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:coating_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, none)

No.

### cases:step(\[never coating\_test(van)\], `set(c(never(struct('$md:coating_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, none)

No.

### cases:branch(\[never coating\_test(van)\], `set(c(never(struct('$md:coating_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, none)

No.

### cases:record(cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]), \[never coating\_test(van)\], none)

No.
