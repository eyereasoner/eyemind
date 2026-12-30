# Proof in Logic Markdown

## Answers

### certain inspect(?vehicle)

- certain inspect(beetle)
- certain inspect(van)
- certain inspect(truck)

### open coating\_test(?vehicle)

- open coating\_test(beetle): green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)
- open coating\_test(van): green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)

## Check results

### kind(?vehicle, ?kind)

- [x] kind(beetle, compact)
- [x] kind(van, van)
- [x] kind(truck, truck)

## Steps

### question 1(beetle)

Clause 26, line 148:

?vehicle = beetle

- certain inspect(beetle)

### certain inspect(beetle)

Clause 108:

`A` = inspect(beetle), `Cs` = \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\]

- cases:possible(inspect(beetle))
- cases:relevant(inspect(beetle), \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])
- cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], none)

### cases:possible(inspect(beetle))

Clause 50, line 92:

?vehicle = beetle

- cases:possible(paint\_test(beetle))

### cases:possible(paint\_test(beetle))

Clause 42, line 40:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:possible(green(beetle))

Clause 4, line 20:

?vehicle = beetle, ?kind = compact

- kind(beetle, compact)

### cases:possible(matte(beetle))

Clause 6, line 30:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(green(beetle))

### cases:relevant(inspect(beetle), \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

Clause 92:

`L` = inspect(beetle), `Cs` = \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], `M` = never inspect(beetle), `_#0` = ?A

- `once(or(unify(struct('$md:inspect', 'beetle'), never(never(struct('$md:inspect', 'beetle')))), and(not_unify(struct('$md:inspect', 'beetle'), never(A)), unify(never(struct('$md:inspect', 'beetle')), never(struct('$md:inspect', 'beetle'))))))`
- cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

Clause 93:

`Ls` = \[inspect(beetle)\], `Seen` = \[never inspect(beetle)\], `Cs` = \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], `All` = `all(struct('$md:inspect', 'beetle'))`, `Old` = `old(never(struct('$md:inspect', 'beetle')))`, `C` = ?B, `_#0` = ?C, `Arity90` = ?D, `I` = ?E, `L` = ?F, `D` = ?G, `_#1` = ?H, `Arity91` = ?I, `J` = ?J, `K` = ?K, `_#2` = ?L, `Arity92` = ?M, `H` = ?N, `S` = ?O, `Cs0` = \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], `All93` = `all([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))])`, `Item96` = ?P, `_#3` = ?Q, `Arity98` = ?R, `I94` = ?S, `H95` = ?T, `Before97` = ?U, `New` = \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], `Set` = `set([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))])`, `_#4` = ?V, `Arity99` = ?W, `_#5` = ?X, `Arity100` = ?Y, `Next` = \[never inspect(beetle), inspect(beetle)\], `Met` = `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))`, `M` = ?Z, `_#6` = ?A1, `Arity101` = ?B1, `_#7` = ?C1, `Arity102` = ?D1, `_#8` = ?E1, `_#9` = ?F1, `Arity104` = ?G1, `I103` = ?H1, `Item103` = ?I1, `Ms0` = \[coating\_test(beetle), paint\_test(beetle)\], `All105` = `all(struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'))`, `Item108` = ?J1, `_#10` = ?K1, `Arity110` = ?L1, `I106` = ?M1, `H107` = ?N1, `Before109` = ?O1, `Ms` = \[coating\_test(beetle), paint\_test(beetle)\]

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

Clause 95:

`L` = coating\_test(beetle), `Ls` = \[paint\_test(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle)\], `New` = \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], `Cs` = \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], `Rest` = \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], `Set` = `set([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))])`, `More` = `more([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `C` = ?P1, `_#0` = ?Q1, `Arity111` = ?R1, `I` = ?S1, `_#1` = ?T1, `Arity112` = ?U1

- cases:gather(\[coating\_test(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]])`
- `univ(more([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['more', [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(P1, or(and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), P1)), and(functor(more([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), P1))), [[struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`

### cases:gather(\[coating\_test(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

Clause 93:

`Ls` = \[coating\_test(beetle), paint\_test(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle)\], `Cs` = \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], `All` = `all(struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'))`, `Old` = `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))`, `C` = ?V1, `_#0` = ?W1, `Arity90` = ?X1, `I` = ?Y1, `L` = ?Z1, `D` = ?A2, `_#1` = ?B2, `Arity91` = ?C2, `J` = ?D2, `K` = ?E2, `_#2` = ?F2, `Arity92` = ?G2, `H` = ?H2, `S` = ?I2, `Cs0` = \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `All93` = `all([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `Item96` = ?J2, `_#3` = ?K2, `Arity98` = ?L2, `I94` = ?M2, `H95` = ?N2, `Before97` = ?O2, `New` = \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Set` = `set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `_#4` = ?P2, `Arity99` = ?Q2, `_#5` = ?R2, `Arity100` = ?S2, `Next` = \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\], `Met` = `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'))`, `M` = ?T2, `_#6` = ?U2, `Arity101` = ?V2, `_#7` = ?W2, `Arity102` = ?X2, `_#8` = ?Y2, `_#9` = ?Z2, `Arity104` = ?A3, `I103` = ?B3, `Item103` = ?C3, `Ms0` = \[blue(beetle), blue(beetle), glossy(beetle), green(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never coating\_test(beetle), never paint\_test(beetle), never paint\_test(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle')))`, `Item108` = ?D3, `_#10` = ?E3, `Arity110` = ?F3, `I106` = ?G3, `H107` = ?H3, `Before109` = ?I3, `Ms` = \[blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\]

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

Clause 95:

`L` = blue(beetle), `Ls` = \[glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\], `New` = \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Cs` = \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], `Set` = `set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `C` = ?J3, `_#0` = ?K3, `Arity111` = ?L3, `I` = ?M3, `_#1` = ?N3, `Arity112` = ?O3

- cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])
- `univ(set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(J3, or(and(functor(set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), J3)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), N3, O3), struct('amounts:upto', O3, M3), arg(M3, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), J3))), [[struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

Clause 93:

`Ls` = \[blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], `All` = `all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')))`, `Old` = `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'))`, `C` = ?P3, `_#0` = ?Q3, `Arity90` = ?R3, `I` = ?S3, `L` = ?T3, `D` = ?U3, `_#1` = ?V3, `Arity91` = ?W3, `J` = ?X3, `K` = ?Y3, `_#2` = ?Z3, `Arity92` = ?A4, `H` = ?B4, `S` = ?C4, `Cs0` = \[\[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `Item96` = ?D4, `_#3` = ?E4, `Arity98` = ?F4, `I94` = ?G4, `H95` = ?H4, `Before97` = ?I4, `New` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `_#4` = ?J4, `Arity99` = ?K4, `_#5` = ?L4, `Arity100` = ?M4, `Next` = \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], `Met` = `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')))`, `M` = ?N4, `_#6` = ?O4, `Arity101` = ?P4, `_#7` = ?Q4, `Arity102` = ?R4, `_#8` = ?S4, `_#9` = ?T4, `Arity104` = ?U4, `I103` = ?V4, `Item103` = ?W4, `Ms0` = \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')))`, `Item108` = ?X4, `_#10` = ?Y4, `Arity110` = ?Z4, `I106` = ?A5, `H107` = ?B5, `Before109` = ?C5, `Ms` = \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\]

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

Clause 95:

`L` = never blue(beetle), `Ls` = \[never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], `New` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `More` = more, `C` = ?D5, `_#0` = ?E5, `Arity111` = ?F5, `I` = ?G5, `_#1` = ?H5, `Arity112` = ?I5

- cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(D5, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), E5, F5), struct('amounts:upto', F5, G5), arg(G5, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), D5)), and(functor('more', H5, I5), struct('amounts:upto', I5, G5), arg(G5, 'more', D5))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], "\[\]")

Clause 93:

`Ls` = \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')))`, `Old` = `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')))`, `C` = ?J5, `_#0` = ?K5, `Arity90` = ?L5, `I` = ?M5, `L` = ?N5, `D` = ?O5, `_#1` = ?P5, `Arity91` = ?Q5, `J` = ?R5, `K` = ?S5, `_#2` = ?T5, `Arity92` = ?U5, `H` = ?V5, `S` = ?W5, `Cs0` = "\[\]", `All93` = all, `Item96` = ?X5, `_#3` = ?Y5, `Arity98` = ?Z5, `I94` = ?A6, `H95` = ?B6, `Before97` = ?C6, `New` = "\[\]", `Set` = set, `_#4` = ?D6, `Arity99` = ?E6, `_#5` = ?F6, `Arity100` = ?G6, `Next` = \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], `Met` = `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:coating_test', 'beetle'), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')))`, `M` = ?H6, `_#6` = ?I6, `Arity101` = ?J6, `_#7` = ?K6, `Arity102` = ?L6, `_#8` = ?M6, `_#9` = ?N6, `Arity104` = ?O6, `I103` = ?P6, `Item103` = ?Q6, `Ms0` = "\[\]", `All105` = all, `Item108` = ?R6, `_#10` = ?S6, `Arity110` = ?T6, `I106` = ?U6, `H107` = ?V6, `Before109` = ?W6, `Ms` = "\[\]"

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

Clause 26, line 148:

?vehicle = van

- certain inspect(van)

### certain inspect(van)

Clause 108:

`A` = inspect(van), `Cs` = \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\]

- cases:possible(inspect(van))
- cases:relevant(inspect(van), \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])
- cases:solve(\[\[never inspect(van)\], \[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\], none)

### cases:possible(inspect(van))

Clause 50, line 92:

?vehicle = van

- cases:possible(paint\_test(van))

### cases:possible(paint\_test(van))

Clause 46, line 66:

?vehicle = van

- kind(van, van)
- cases:possible(green(van))
- cases:possible(matte(van))

### cases:possible(green(van))

Clause 4, line 20:

?vehicle = van, ?kind = van

- kind(van, van)

### cases:possible(matte(van))

Clause 5, line 24:

?vehicle = van

- kind(van, van)

### cases:relevant(inspect(van), \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

Clause 92:

`L` = inspect(van), `Cs` = \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\], `M` = never inspect(van), `_#0` = ?X6

- `once(or(unify(struct('$md:inspect', 'van'), never(never(struct('$md:inspect', 'van')))), and(not_unify(struct('$md:inspect', 'van'), never(X6)), unify(never(struct('$md:inspect', 'van')), never(struct('$md:inspect', 'van'))))))`
- cases:gather(\[inspect(van)\], \[never inspect(van)\], \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

### cases:gather(\[inspect(van)\], \[never inspect(van)\], \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

Clause 93:

`Ls` = \[inspect(van)\], `Seen` = \[never inspect(van)\], `Cs` = \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\], `All` = `all(struct('$md:inspect', 'van'))`, `Old` = `old(never(struct('$md:inspect', 'van')))`, `C` = ?Y6, `_#0` = ?Z6, `Arity90` = ?A7, `I` = ?B7, `L` = ?C7, `D` = ?D7, `_#1` = ?E7, `Arity91` = ?F7, `J` = ?G7, `K` = ?H7, `_#2` = ?I7, `Arity92` = ?J7, `H` = ?K7, `S` = ?L7, `Cs0` = \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\]\], `All93` = `all([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))])`, `Item96` = ?M7, `_#3` = ?N7, `Arity98` = ?O7, `I94` = ?P7, `H95` = ?Q7, `Before97` = ?R7, `New` = \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\]\], `Set` = `set([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))])`, `_#4` = ?S7, `Arity99` = ?T7, `_#5` = ?U7, `Arity100` = ?V7, `Next` = \[never inspect(van), inspect(van)\], `Met` = `met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'))`, `M` = ?W7, `_#6` = ?X7, `Arity101` = ?Y7, `_#7` = ?Z7, `Arity102` = ?A8, `_#8` = ?B8, `_#9` = ?C8, `Arity104` = ?D8, `I103` = ?E8, `Item103` = ?F8, `Ms0` = \[coating\_test(van), paint\_test(van)\], `All105` = `all(struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'))`, `Item108` = ?G8, `_#10` = ?H8, `Arity110` = ?I8, `I106` = ?J8, `H107` = ?K8, `Before109` = ?L8, `Ms` = \[coating\_test(van), paint\_test(van)\]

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

Clause 95:

`L` = coating\_test(van), `Ls` = \[paint\_test(van)\], `Seen` = \[never inspect(van), inspect(van)\], `New` = \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\]\], `Cs` = \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\], `Rest` = \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\], `Set` = `set([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))])`, `More` = `more([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')])`, `C` = ?M8, `_#0` = ?N8, `Arity111` = ?O8, `I` = ?P8, `_#1` = ?Q8, `Arity112` = ?R8

- cases:gather(\[coating\_test(van), paint\_test(van)\], \[never inspect(van), inspect(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])
- `univ(set([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]), ['set', [struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]])`
- `univ(more([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), ['more', [struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`
- `findall(M8, or(and(functor(set([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]), N8, O8), struct('amounts:upto', O8, P8), arg(P8, set([struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))]), M8)), and(functor(more([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), Q8, R8), struct('amounts:upto', R8, P8), arg(P8, more([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), M8))), [[struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van'))], [struct('$md:inspect', 'van'), never(struct('$md:paint_test', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`

### cases:gather(\[coating\_test(van), paint\_test(van)\], \[never inspect(van), inspect(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

Clause 93:

`Ls` = \[coating\_test(van), paint\_test(van)\], `Seen` = \[never inspect(van), inspect(van)\], `Cs` = \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\], `All` = `all(struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'))`, `Old` = `old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'))`, `C` = ?S8, `_#0` = ?T8, `Arity90` = ?U8, `I` = ?V8, `L` = ?W8, `D` = ?X8, `_#1` = ?Y8, `Arity91` = ?Z8, `J` = ?A9, `K` = ?B9, `_#2` = ?C9, `Arity92` = ?D9, `H` = ?E9, `S` = ?F9, `Cs0` = \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], `All93` = `all([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`, `Item96` = ?G9, `_#3` = ?H9, `Arity98` = ?I9, `I94` = ?J9, `H95` = ?K9, `Before97` = ?L9, `New` = \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], `Set` = `set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`, `_#4` = ?M9, `Arity99` = ?N9, `_#5` = ?O9, `Arity100` = ?P9, `Next` = \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\], `Met` = `met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'))`, `M` = ?Q9, `_#6` = ?R9, `Arity101` = ?S9, `_#7` = ?T9, `Arity102` = ?U9, `_#8` = ?V9, `_#9` = ?W9, `Arity104` = ?X9, `I103` = ?Y9, `Item103` = ?Z9, `Ms0` = \[blue(van), blue(van), glossy(van), glossy(van), green(van), green(van), matte(van), matte(van), never coating\_test(van), never coating\_test(van), never paint\_test(van), never paint\_test(van)\], `All105` = `all(struct('$md:blue', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')), never(struct('$md:paint_test', 'van')))`, `Item108` = ?A10, `_#10` = ?B10, `Arity110` = ?C10, `I106` = ?D10, `H107` = ?E10, `Before109` = ?F10, `Ms` = \[blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\]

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

Clause 95:

`L` = blue(van), `Ls` = \[glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], `Seen` = \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\], `New` = \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], `Cs` = \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\], `Rest` = \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], `Set` = `set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`, `More` = `more([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')])`, `C` = ?G10, `_#0` = ?H10, `Arity111` = ?I10, `I` = ?J10, `_#1` = ?K10, `Arity112` = ?L10

- cases:gather(\[blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\])
- `univ(set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), ['set', [struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`
- `univ(more([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), ['more', [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`
- `findall(G10, or(and(functor(set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), H10, I10), struct('amounts:upto', I10, J10), arg(J10, set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), G10)), and(functor(more([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), K10, L10), struct('amounts:upto', L10, J10), arg(J10, more([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), G10))), [[struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`

### cases:gather(\[blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

Clause 93:

`Ls` = \[blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], `Seen` = \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\], `Cs` = \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], `All` = `all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')))`, `Old` = `old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'))`, `C` = ?M10, `_#0` = ?N10, `Arity90` = ?O10, `I` = ?P10, `L` = ?Q10, `D` = ?R10, `_#1` = ?S10, `Arity91` = ?T10, `J` = ?U10, `K` = ?V10, `_#2` = ?W10, `Arity92` = ?X10, `H` = ?Y10, `S` = ?Z10, `Cs0` = \[\[green(van), blue(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[matte(van), glossy(van)\]\], `All93` = `all([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')])`, `Item96` = ?A11, `_#3` = ?B11, `Arity98` = ?C11, `I94` = ?D11, `H95` = ?E11, `Before97` = ?F11, `New` = \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], `Set` = `set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')])`, `_#4` = ?G11, `Arity99` = ?H11, `_#5` = ?I11, `Arity100` = ?J11, `Next` = \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], `Met` = `met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')))`, `M` = ?K11, `_#6` = ?L11, `Arity101` = ?M11, `_#7` = ?N11, `Arity102` = ?O11, `_#8` = ?P11, `_#9` = ?Q11, `Arity104` = ?R11, `I103` = ?S11, `Item103` = ?T11, `Ms0` = \[never blue(van), never glossy(van), never green(van), never matte(van)\], `All105` = `all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')))`, `Item108` = ?U11, `_#10` = ?V11, `Arity110` = ?W11, `I106` = ?X11, `H107` = ?Y11, `Before109` = ?Z11, `Ms` = \[never blue(van), never glossy(van), never green(van), never matte(van)\]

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

Clause 95:

`L` = never blue(van), `Ls` = \[never glossy(van), never green(van), never matte(van)\], `Seen` = \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], `New` = \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], `Cs` = \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')])`, `More` = more, `C` = ?A12, `_#0` = ?B12, `Arity111` = ?C12, `I` = ?D12, `_#1` = ?E12, `Arity112` = ?F12

- cases:gather(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], "\[\]")
- `univ(set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), ['set', [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`
- `univ('more', ['more'])`
- `findall(A12, or(and(functor(set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), B12, C12), struct('amounts:upto', C12, D12), arg(D12, set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), A12)), and(functor('more', E12, F12), struct('amounts:upto', F12, D12), arg(D12, 'more', A12))), [[struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`

### cases:gather(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], "\[\]")

Clause 93:

`Ls` = \[never blue(van), never glossy(van), never green(van), never matte(van)\], `Seen` = \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')))`, `Old` = `old(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')))`, `C` = ?G12, `_#0` = ?H12, `Arity90` = ?I12, `I` = ?J12, `L` = ?K12, `D` = ?L12, `_#1` = ?M12, `Arity91` = ?N12, `J` = ?O12, `K` = ?P12, `_#2` = ?Q12, `Arity92` = ?R12, `H` = ?S12, `S` = ?T12, `Cs0` = "\[\]", `All93` = all, `Item96` = ?U12, `_#3` = ?V12, `Arity98` = ?W12, `I94` = ?X12, `H95` = ?Y12, `Before97` = ?Z12, `New` = "\[\]", `Set` = set, `_#4` = ?A13, `Arity99` = ?B13, `_#5` = ?C13, `Arity100` = ?D13, `Next` = \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van), never blue(van), never glossy(van), never green(van), never matte(van)\], `Met` = `met(never(struct('$md:inspect', 'van')), struct('$md:inspect', 'van'), struct('$md:coating_test', 'van'), struct('$md:paint_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:paint_test', 'van')), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')))`, `M` = ?E13, `_#6` = ?F13, `Arity101` = ?G13, `_#7` = ?H13, `Arity102` = ?I13, `_#8` = ?J13, `_#9` = ?K13, `Arity104` = ?L13, `I103` = ?M13, `Item103` = ?N13, `Ms0` = "\[\]", `All105` = all, `Item108` = ?O13, `_#10` = ?P13, `Arity110` = ?Q13, `I106` = ?R13, `H107` = ?S13, `Before109` = ?T13, `Ms` = "\[\]"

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

Clause 26, line 148:

?vehicle = truck

- certain inspect(truck)

### certain inspect(truck)

Clause 108:

`A` = inspect(truck), `Cs` = \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\]

- cases:possible(inspect(truck))
- cases:relevant(inspect(truck), \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])
- cases:solve(\[\[never inspect(truck)\], \[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\], none)

### cases:possible(inspect(truck))

Clause 52, line 102:

?vehicle = truck

- kind(truck, truck)
- cases:possible(blue(truck))

### cases:possible(blue(truck))

Clause 4, line 20:

?vehicle = truck, ?kind = truck

- kind(truck, truck)

### cases:relevant(inspect(truck), \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

Clause 92:

`L` = inspect(truck), `Cs` = \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\], `M` = never inspect(truck), `_#0` = ?U13

- `once(or(unify(struct('$md:inspect', 'truck'), never(never(struct('$md:inspect', 'truck')))), and(not_unify(struct('$md:inspect', 'truck'), never(U13)), unify(never(struct('$md:inspect', 'truck')), never(struct('$md:inspect', 'truck'))))))`
- cases:gather(\[inspect(truck)\], \[never inspect(truck)\], \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

### cases:gather(\[inspect(truck)\], \[never inspect(truck)\], \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

Clause 93:

`Ls` = \[inspect(truck)\], `Seen` = \[never inspect(truck)\], `Cs` = \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\], `All` = `all(struct('$md:inspect', 'truck'))`, `Old` = `old(never(struct('$md:inspect', 'truck')))`, `C` = ?V13, `_#0` = ?W13, `Arity90` = ?X13, `I` = ?Y13, `L` = ?Z13, `D` = ?A14, `_#1` = ?B14, `Arity91` = ?C14, `J` = ?D14, `K` = ?E14, `_#2` = ?F14, `Arity92` = ?G14, `H` = ?H14, `S` = ?I14, `Cs0` = \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\]\], `All93` = `all([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))])`, `Item96` = ?J14, `_#3` = ?K14, `Arity98` = ?L14, `I94` = ?M14, `H95` = ?N14, `Before97` = ?O14, `New` = \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\]\], `Set` = `set([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))])`, `_#4` = ?P14, `Arity99` = ?Q14, `_#5` = ?R14, `Arity100` = ?S14, `Next` = \[never inspect(truck), inspect(truck)\], `Met` = `met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'))`, `M` = ?T14, `_#6` = ?U14, `Arity101` = ?V14, `_#7` = ?W14, `Arity102` = ?X14, `_#8` = ?Y14, `_#9` = ?Z14, `Arity104` = ?A15, `I103` = ?B15, `Item103` = ?C15, `Ms0` = \[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], `All105` = `all(struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'))`, `Item108` = ?D15, `_#10` = ?E15, `Arity110` = ?F15, `I106` = ?G15, `H107` = ?H15, `Before109` = ?I15, `Ms` = \[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\]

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

Clause 95:

`L` = adhesion(truck), `Ls` = \[blue(truck), shine(truck), texture(truck), thickness(truck)\], `Seen` = \[never inspect(truck), inspect(truck)\], `New` = \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\]\], `Cs` = \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\], `Rest` = \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\], `Set` = `set([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))])`, `More` = `more([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))])`, `C` = ?J15, `_#0` = ?K15, `Arity111` = ?L15, `I` = ?M15, `_#1` = ?N15, `Arity112` = ?O15

- cases:gather(\[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[never inspect(truck), inspect(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])
- `univ(set([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]), ['set', [struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]])`
- `univ(more([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), ['more', [struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]])`
- `findall(J15, or(and(functor(set([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]), K15, L15), struct('amounts:upto', L15, M15), arg(M15, set([struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))]), J15)), and(functor(more([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), N15, O15), struct('amounts:upto', O15, M15), arg(M15, more([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), J15))), [[struct('$md:inspect', 'truck'), never(struct('$md:blue', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))], [struct('$md:inspect', 'truck'), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))], [struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]])`

### cases:gather(\[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[never inspect(truck), inspect(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

Clause 93:

`Ls` = \[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], `Seen` = \[never inspect(truck), inspect(truck)\], `Cs` = \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\], `All` = `all(struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'))`, `Old` = `old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'))`, `C` = ?P15, `_#0` = ?Q15, `Arity90` = ?R15, `I` = ?S15, `L` = ?T15, `D` = ?U15, `_#1` = ?V15, `Arity91` = ?W15, `J` = ?X15, `K` = ?Y15, `_#2` = ?Z15, `Arity92` = ?A16, `H` = ?B16, `S` = ?C16, `Cs0` = \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\], `All93` = `all([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))])`, `Item96` = ?D16, `_#3` = ?E16, `Arity98` = ?F16, `I94` = ?G16, `H95` = ?H16, `Before97` = ?I16, `New` = \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\], `Set` = `set([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))])`, `_#4` = ?J16, `Arity99` = ?K16, `_#5` = ?L16, `Arity100` = ?M16, `Next` = \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], `Met` = `met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'))`, `M` = ?N16, `_#6` = ?O16, `Arity101` = ?P16, `_#7` = ?Q16, `Arity102` = ?R16, `_#8` = ?S16, `_#9` = ?T16, `Arity104` = ?U16, `I103` = ?V16, `Item103` = ?W16, `Ms0` = \[glossy(truck), glossy(truck), green(truck), green(truck), green(truck), green(truck), matte(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], `All105` = `all(struct('$md:glossy', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck')))`, `Item108` = ?X16, `_#10` = ?Y16, `Arity110` = ?Z16, `I106` = ?A17, `H107` = ?B17, `Before109` = ?C17, `Ms` = \[glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\]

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

Clause 95:

`L` = glossy(truck), `Ls` = \[green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], `Seen` = \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], `New` = \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\], `Cs` = \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\], `Rest` = \[\[matte(truck), glossy(truck), never green(truck)\]\], `Set` = `set([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))])`, `More` = `more([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))])`, `C` = ?D17, `_#0` = ?E17, `Arity111` = ?F17, `I` = ?G17, `_#1` = ?H17, `Arity112` = ?I17

- cases:gather(\[glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[\[matte(truck), glossy(truck), never green(truck)\]\])
- `univ(set([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]), ['set', [struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]])`
- `univ(more([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), ['more', [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]])`
- `findall(D17, or(and(functor(set([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]), E17, F17), struct('amounts:upto', F17, G17), arg(G17, set([struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))]), D17)), and(functor(more([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), H17, I17), struct('amounts:upto', I17, G17), arg(G17, more([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), D17))), [[struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:green', 'truck'), struct('$md:blue', 'truck')], [struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))], [struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]])`

### cases:gather(\[glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[\[matte(truck), glossy(truck), never green(truck)\]\])

Clause 93:

`Ls` = \[glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], `Seen` = \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], `Cs` = \[\[matte(truck), glossy(truck), never green(truck)\]\], `All` = `all(struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck')))`, `Old` = `old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'))`, `C` = ?J17, `_#0` = ?K17, `Arity90` = ?L17, `I` = ?M17, `L` = ?N17, `D` = ?O17, `_#1` = ?P17, `Arity91` = ?Q17, `J` = ?R17, `K` = ?S17, `_#2` = ?T17, `Arity92` = ?U17, `H` = ?V17, `S` = ?W17, `Cs0` = \[\[matte(truck), glossy(truck), never green(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\], `All93` = `all([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))], [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))])`, `Item96` = ?X17, `_#3` = ?Y17, `Arity98` = ?Z17, `I94` = ?A18, `H95` = ?B18, `Before97` = ?C18, `New` = \[\[matte(truck), glossy(truck), never green(truck)\]\], `Set` = `set([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))])`, `_#4` = ?D18, `Arity99` = ?E18, `_#5` = ?F18, `Arity100` = ?G18, `Next` = \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], `Met` = `met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck')))`, `M` = ?H18, `_#6` = ?I18, `Arity101` = ?J18, `_#7` = ?K18, `Arity102` = ?L18, `_#8` = ?M18, `_#9` = ?N18, `Arity104` = ?O18, `I103` = ?P18, `Item103` = ?Q18, `Ms0` = \[never glossy(truck), never matte(truck)\], `All105` = `all(never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck')))`, `Item108` = ?R18, `_#10` = ?S18, `Arity110` = ?T18, `I106` = ?U18, `H107` = ?V18, `Before109` = ?W18, `Ms` = \[never glossy(truck), never matte(truck)\]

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

Clause 95:

`L` = never glossy(truck), `Ls` = \[never matte(truck)\], `Seen` = \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], `New` = \[\[matte(truck), glossy(truck), never green(truck)\]\], `Cs` = \[\[matte(truck), glossy(truck), never green(truck)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))])`, `More` = more, `C` = ?X18, `_#0` = ?Y18, `Arity111` = ?Z18, `I` = ?A19, `_#1` = ?B19, `Arity112` = ?C19

- cases:gather(\[never glossy(truck), never matte(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], "\[\]")
- `univ(set([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), ['set', [struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]])`
- `univ('more', ['more'])`
- `findall(X18, or(and(functor(set([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), Y18, Z18), struct('amounts:upto', Z18, A19), arg(A19, set([struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]), X18)), and(functor('more', B19, C19), struct('amounts:upto', C19, A19), arg(A19, 'more', X18))), [[struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))]])`

### cases:gather(\[never glossy(truck), never matte(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], "\[\]")

Clause 93:

`Ls` = \[never glossy(truck), never matte(truck)\], `Seen` = \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck')))`, `Old` = `old(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck')))`, `C` = ?D19, `_#0` = ?E19, `Arity90` = ?F19, `I` = ?G19, `L` = ?H19, `D` = ?I19, `_#1` = ?J19, `Arity91` = ?K19, `J` = ?L19, `K` = ?M19, `_#2` = ?N19, `Arity92` = ?O19, `H` = ?P19, `S` = ?Q19, `Cs0` = "\[\]", `All93` = all, `Item96` = ?R19, `_#3` = ?S19, `Arity98` = ?T19, `I94` = ?U19, `H95` = ?V19, `Before97` = ?W19, `New` = "\[\]", `Set` = set, `_#4` = ?X19, `Arity99` = ?Y19, `_#5` = ?Z19, `Arity100` = ?A20, `Next` = \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck), never glossy(truck), never matte(truck)\], `Met` = `met(never(struct('$md:inspect', 'truck')), struct('$md:inspect', 'truck'), struct('$md:adhesion', 'truck'), struct('$md:blue', 'truck'), struct('$md:shine', 'truck'), struct('$md:texture', 'truck'), struct('$md:thickness', 'truck'), struct('$md:glossy', 'truck'), struct('$md:green', 'truck'), struct('$md:matte', 'truck'), never(struct('$md:adhesion', 'truck')), never(struct('$md:blue', 'truck')), never(struct('$md:green', 'truck')), never(struct('$md:shine', 'truck')), never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck')), never(struct('$md:glossy', 'truck')), never(struct('$md:matte', 'truck')))`, `M` = ?B20, `_#6` = ?C20, `Arity101` = ?D20, `_#7` = ?E20, `Arity102` = ?F20, `_#8` = ?G20, `_#9` = ?H20, `Arity104` = ?I20, `I103` = ?J20, `Item103` = ?K20, `Ms0` = "\[\]", `All105` = all, `Item108` = ?L20, `_#10` = ?M20, `Arity110` = ?N20, `I106` = ?O20, `H107` = ?P20, `Before109` = ?Q20, `Ms` = "\[\]"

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

Clause 4, line 20:

?vehicle = beetle, ?kind = compact

- kind(beetle, compact)

### cases:possible(blue(van))

Clause 4, line 20:

?vehicle = van, ?kind = van

- kind(van, van)

### cases:possible(green(truck))

Clause 4, line 20:

?vehicle = truck, ?kind = truck

- kind(truck, truck)

### cases:possible(glossy(van))

Clause 5, line 24:

?vehicle = van

- kind(van, van)

### cases:possible(glossy(beetle))

Clause 6, line 30:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(green(beetle))

### cases:possible(metallic(beetle))

Clause 7, line 35:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(blue(beetle))

### cases:possible(pearl(beetle))

Clause 7, line 35:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(blue(beetle))

### cases:possible(matte(truck))

Clause 19, line 107:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))

### cases:possible(glossy(truck))

Clause 19, line 107:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))

### cases:possible(coating\_test(beetle))

Clause 44, line 52:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(blue(beetle))
- cases:possible(metallic(beetle))

### cases:possible(coating\_test(van))

Clause 47, line 72:

?vehicle = van

- kind(van, van)
- cases:possible(green(van))
- cases:possible(glossy(van))

### cases:possible(texture(truck))

Clause 53, line 112:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(matte(truck))

### cases:possible(thickness(truck))

Clause 54, line 118:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(matte(truck))

### cases:possible(shine(truck))

Clause 56, line 129:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(glossy(truck))

### cases:possible(adhesion(truck))

Clause 57, line 135:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(glossy(truck))

### cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

Clause 4, line 20:

?vehicle = beetle, ?kind = compact

- kind(beetle, compact)

### cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

Clause 4, line 20:

?vehicle = beetle, ?kind = compact

- kind(beetle, compact)

### cases:clause(green(van), \[green(van), blue(van)\])

Clause 4, line 20:

?vehicle = van, ?kind = van

- kind(van, van)

### cases:clause(blue(van), \[green(van), blue(van)\])

Clause 4, line 20:

?vehicle = van, ?kind = van

- kind(van, van)

### cases:clause(green(truck), \[green(truck), blue(truck)\])

Clause 4, line 20:

?vehicle = truck, ?kind = truck

- kind(truck, truck)

### cases:clause(blue(truck), \[green(truck), blue(truck)\])

Clause 4, line 20:

?vehicle = truck, ?kind = truck

- kind(truck, truck)

### cases:clause(matte(van), \[matte(van), glossy(van)\])

Clause 5, line 24:

?vehicle = van

- kind(van, van)

### cases:clause(glossy(van), \[matte(van), glossy(van)\])

Clause 5, line 24:

?vehicle = van

- kind(van, van)

### cases:clause(matte(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])

Clause 6, line 30:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(green(beetle))

### cases:clause(glossy(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])

Clause 6, line 30:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])

Clause 6, line 30:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(green(beetle))

### cases:clause(metallic(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])

Clause 7, line 35:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(blue(beetle))

### cases:clause(pearl(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])

Clause 7, line 35:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(blue(beetle))

### cases:clause(never blue(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])

Clause 7, line 35:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(blue(beetle))

### cases:clause(matte(truck), \[matte(truck), glossy(truck), never green(truck)\])

Clause 19, line 107:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))

### cases:clause(glossy(truck), \[matte(truck), glossy(truck), never green(truck)\])

Clause 19, line 107:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))

### cases:clause(never green(truck), \[matte(truck), glossy(truck), never green(truck)\])

Clause 19, line 107:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))

### cases:clause(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

Clause 42, line 40:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(never green(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

Clause 42, line 40:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(never matte(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

Clause 42, line 40:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])

Clause 43, line 46:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never green(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])

Clause 43, line 46:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never glossy(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])

Clause 43, line 46:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(coating\_test(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])

Clause 44, line 52:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(blue(beetle))
- cases:possible(metallic(beetle))

### cases:clause(never blue(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])

Clause 44, line 52:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(blue(beetle))
- cases:possible(metallic(beetle))

### cases:clause(never metallic(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])

Clause 44, line 52:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(blue(beetle))
- cases:possible(metallic(beetle))

### cases:clause(coating\_test(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])

Clause 45, line 58:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(blue(beetle))
- cases:possible(pearl(beetle))

### cases:clause(never blue(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])

Clause 45, line 58:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(blue(beetle))
- cases:possible(pearl(beetle))

### cases:clause(never pearl(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])

Clause 45, line 58:

?vehicle = beetle

- kind(beetle, compact)
- cases:possible(blue(beetle))
- cases:possible(pearl(beetle))

### cases:clause(paint\_test(van), \[paint\_test(van), never green(van), never matte(van)\])

Clause 46, line 66:

?vehicle = van

- kind(van, van)
- cases:possible(green(van))
- cases:possible(matte(van))

### cases:clause(never green(van), \[paint\_test(van), never green(van), never matte(van)\])

Clause 46, line 66:

?vehicle = van

- kind(van, van)
- cases:possible(green(van))
- cases:possible(matte(van))

### cases:clause(never matte(van), \[paint\_test(van), never green(van), never matte(van)\])

Clause 46, line 66:

?vehicle = van

- kind(van, van)
- cases:possible(green(van))
- cases:possible(matte(van))

### cases:clause(coating\_test(van), \[coating\_test(van), never green(van), never glossy(van)\])

Clause 47, line 72:

?vehicle = van

- kind(van, van)
- cases:possible(green(van))
- cases:possible(glossy(van))

### cases:clause(never green(van), \[coating\_test(van), never green(van), never glossy(van)\])

Clause 47, line 72:

?vehicle = van

- kind(van, van)
- cases:possible(green(van))
- cases:possible(glossy(van))

### cases:clause(never glossy(van), \[coating\_test(van), never green(van), never glossy(van)\])

Clause 47, line 72:

?vehicle = van

- kind(van, van)
- cases:possible(green(van))
- cases:possible(glossy(van))

### cases:clause(coating\_test(van), \[coating\_test(van), never blue(van), never matte(van)\])

Clause 48, line 78:

?vehicle = van

- kind(van, van)
- cases:possible(blue(van))
- cases:possible(matte(van))

### cases:clause(never blue(van), \[coating\_test(van), never blue(van), never matte(van)\])

Clause 48, line 78:

?vehicle = van

- kind(van, van)
- cases:possible(blue(van))
- cases:possible(matte(van))

### cases:clause(never matte(van), \[coating\_test(van), never blue(van), never matte(van)\])

Clause 48, line 78:

?vehicle = van

- kind(van, van)
- cases:possible(blue(van))
- cases:possible(matte(van))

### cases:clause(paint\_test(van), \[paint\_test(van), never blue(van), never glossy(van)\])

Clause 49, line 84:

?vehicle = van

- kind(van, van)
- cases:possible(blue(van))
- cases:possible(glossy(van))

### cases:clause(never blue(van), \[paint\_test(van), never blue(van), never glossy(van)\])

Clause 49, line 84:

?vehicle = van

- kind(van, van)
- cases:possible(blue(van))
- cases:possible(glossy(van))

### cases:clause(never glossy(van), \[paint\_test(van), never blue(van), never glossy(van)\])

Clause 49, line 84:

?vehicle = van

- kind(van, van)
- cases:possible(blue(van))
- cases:possible(glossy(van))

### cases:clause(inspect(beetle), \[inspect(beetle), never paint\_test(beetle)\])

Clause 50, line 92:

?vehicle = beetle

- cases:possible(paint\_test(beetle))

### cases:clause(never paint\_test(beetle), \[inspect(beetle), never paint\_test(beetle)\])

Clause 50, line 92:

?vehicle = beetle

- cases:possible(paint\_test(beetle))

### cases:clause(inspect(van), \[inspect(van), never paint\_test(van)\])

Clause 50, line 92:

?vehicle = van

- cases:possible(paint\_test(van))

### cases:clause(never paint\_test(van), \[inspect(van), never paint\_test(van)\])

Clause 50, line 92:

?vehicle = van

- cases:possible(paint\_test(van))

### cases:clause(inspect(beetle), \[inspect(beetle), never coating\_test(beetle)\])

Clause 51, line 96:

?vehicle = beetle

- cases:possible(coating\_test(beetle))

### cases:clause(never coating\_test(beetle), \[inspect(beetle), never coating\_test(beetle)\])

Clause 51, line 96:

?vehicle = beetle

- cases:possible(coating\_test(beetle))

### cases:clause(inspect(van), \[inspect(van), never coating\_test(van)\])

Clause 51, line 96:

?vehicle = van

- cases:possible(coating\_test(van))

### cases:clause(never coating\_test(van), \[inspect(van), never coating\_test(van)\])

Clause 51, line 96:

?vehicle = van

- cases:possible(coating\_test(van))

### cases:clause(inspect(truck), \[inspect(truck), never blue(truck)\])

Clause 52, line 102:

?vehicle = truck

- kind(truck, truck)
- cases:possible(blue(truck))

### cases:clause(never blue(truck), \[inspect(truck), never blue(truck)\])

Clause 52, line 102:

?vehicle = truck

- kind(truck, truck)
- cases:possible(blue(truck))

### cases:clause(texture(truck), \[texture(truck), never green(truck), never matte(truck)\])

Clause 53, line 112:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(matte(truck))

### cases:clause(never green(truck), \[texture(truck), never green(truck), never matte(truck)\])

Clause 53, line 112:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(matte(truck))

### cases:clause(never matte(truck), \[texture(truck), never green(truck), never matte(truck)\])

Clause 53, line 112:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(matte(truck))

### cases:clause(thickness(truck), \[thickness(truck), never green(truck), never matte(truck)\])

Clause 54, line 118:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(matte(truck))

### cases:clause(never green(truck), \[thickness(truck), never green(truck), never matte(truck)\])

Clause 54, line 118:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(matte(truck))

### cases:clause(never matte(truck), \[thickness(truck), never green(truck), never matte(truck)\])

Clause 54, line 118:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(matte(truck))

### cases:clause(inspect(truck), \[inspect(truck), never texture(truck), never thickness(truck)\])

Clause 55, line 124:

?vehicle = truck

- cases:possible(texture(truck))
- cases:possible(thickness(truck))

### cases:clause(never texture(truck), \[inspect(truck), never texture(truck), never thickness(truck)\])

Clause 55, line 124:

?vehicle = truck

- cases:possible(texture(truck))
- cases:possible(thickness(truck))

### cases:clause(never thickness(truck), \[inspect(truck), never texture(truck), never thickness(truck)\])

Clause 55, line 124:

?vehicle = truck

- cases:possible(texture(truck))
- cases:possible(thickness(truck))

### cases:clause(shine(truck), \[shine(truck), never green(truck), never glossy(truck)\])

Clause 56, line 129:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(glossy(truck))

### cases:clause(never green(truck), \[shine(truck), never green(truck), never glossy(truck)\])

Clause 56, line 129:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(glossy(truck))

### cases:clause(never glossy(truck), \[shine(truck), never green(truck), never glossy(truck)\])

Clause 56, line 129:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(glossy(truck))

### cases:clause(adhesion(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])

Clause 57, line 135:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(glossy(truck))

### cases:clause(never green(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])

Clause 57, line 135:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(glossy(truck))

### cases:clause(never glossy(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])

Clause 57, line 135:

?vehicle = truck

- kind(truck, truck)
- cases:possible(green(truck))
- cases:possible(glossy(truck))

### cases:clause(inspect(truck), \[inspect(truck), never shine(truck), never adhesion(truck)\])

Clause 58, line 141:

?vehicle = truck

- cases:possible(shine(truck))
- cases:possible(adhesion(truck))

### cases:clause(never shine(truck), \[inspect(truck), never shine(truck), never adhesion(truck)\])

Clause 58, line 141:

?vehicle = truck

- cases:possible(shine(truck))
- cases:possible(adhesion(truck))

### cases:clause(never adhesion(truck), \[inspect(truck), never shine(truck), never adhesion(truck)\])

Clause 58, line 141:

?vehicle = truck

- cases:possible(shine(truck))
- cases:possible(adhesion(truck))

### question 2(beetle, \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

Clause 28, line 149:

?vehicle = beetle, `V1` = \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\]

- open coating\_test(beetle)

### open coating\_test(beetle)

Clause 110:

`A` = coating\_test(beetle), `Case` = \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\], `Cs` = \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Ls` = \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]

- cases:possible(coating\_test(beetle))
- cases:relevant(coating\_test(beetle), \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])
- cases:solve(\[\[never coating\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], cases:open(\[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]))
- cases:shown(\[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

### cases:relevant(coating\_test(beetle), \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 92:

`L` = coating\_test(beetle), `Cs` = \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `M` = never coating\_test(beetle), `_#0` = ?R20

- `once(or(unify(struct('$md:coating_test', 'beetle'), never(never(struct('$md:coating_test', 'beetle')))), and(not_unify(struct('$md:coating_test', 'beetle'), never(R20)), unify(never(struct('$md:coating_test', 'beetle')), never(struct('$md:coating_test', 'beetle'))))))`
- cases:gather(\[coating\_test(beetle)\], \[never coating\_test(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:gather(\[coating\_test(beetle)\], \[never coating\_test(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 93:

`Ls` = \[coating\_test(beetle)\], `Seen` = \[never coating\_test(beetle)\], `Cs` = \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `All` = `all(struct('$md:coating_test', 'beetle'))`, `Old` = `old(never(struct('$md:coating_test', 'beetle')))`, `C` = ?S20, `_#0` = ?T20, `Arity90` = ?U20, `I` = ?V20, `L` = ?W20, `D` = ?X20, `_#1` = ?Y20, `Arity91` = ?Z20, `J` = ?A21, `K` = ?B21, `_#2` = ?C21, `Arity92` = ?D21, `H` = ?E21, `S` = ?F21, `Cs0` = \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\]\], `All93` = `all([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))])`, `Item96` = ?G21, `_#3` = ?H21, `Arity98` = ?I21, `I94` = ?J21, `H95` = ?K21, `Before97` = ?L21, `New` = \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\]\], `Set` = `set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))])`, `_#4` = ?M21, `Arity99` = ?N21, `_#5` = ?O21, `Arity100` = ?P21, `Next` = \[never coating\_test(beetle), coating\_test(beetle)\], `Met` = `met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'))`, `M` = ?Q21, `_#6` = ?R21, `Arity101` = ?S21, `_#7` = ?T21, `Arity102` = ?U21, `_#8` = ?V21, `_#9` = ?W21, `Arity104` = ?X21, `I103` = ?Y21, `Item103` = ?Z21, `Ms0` = \[blue(beetle), blue(beetle), metallic(beetle), pearl(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'))`, `Item108` = ?A22, `_#10` = ?B22, `Arity110` = ?C22, `I106` = ?D22, `H107` = ?E22, `Before109` = ?F22, `Ms` = \[blue(beetle), metallic(beetle), pearl(beetle)\]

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

Clause 95:

`L` = blue(beetle), `Ls` = \[metallic(beetle), pearl(beetle)\], `Seen` = \[never coating\_test(beetle), coating\_test(beetle)\], `New` = \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\]\], `Cs` = \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Set` = `set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `C` = ?G22, `_#0` = ?H22, `Arity111` = ?I22, `I` = ?J22, `_#1` = ?K22, `Arity112` = ?L22

- cases:gather(\[blue(beetle), metallic(beetle), pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])
- `univ(set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]), ['set', [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(G22, or(and(functor(set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]), H22, I22), struct('amounts:upto', I22, J22), arg(J22, set([struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))]), G22)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), K22, L22), struct('amounts:upto', L22, J22), arg(J22, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), G22))), [[struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))], [struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`

### cases:gather(\[blue(beetle), metallic(beetle), pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 93:

`Ls` = \[blue(beetle), metallic(beetle), pearl(beetle)\], `Seen` = \[never coating\_test(beetle), coating\_test(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `All` = `all(struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'))`, `Old` = `old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'))`, `C` = ?M22, `_#0` = ?N22, `Arity90` = ?O22, `I` = ?P22, `L` = ?Q22, `D` = ?R22, `_#1` = ?S22, `Arity91` = ?T22, `J` = ?U22, `K` = ?V22, `_#2` = ?W22, `Arity92` = ?X22, `H` = ?Y22, `S` = ?Z22, `Cs0` = \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `Item96` = ?A23, `_#3` = ?B23, `Arity98` = ?C23, `I94` = ?D23, `H95` = ?E23, `Before97` = ?F23, `New` = \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `_#4` = ?G23, `Arity99` = ?H23, `_#5` = ?I23, `Arity100` = ?J23, `Next` = \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\], `Met` = `met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'))`, `M` = ?K23, `_#6` = ?L23, `Arity101` = ?M23, `_#7` = ?N23, `Arity102` = ?O23, `_#8` = ?P23, `_#9` = ?Q23, `Arity104` = ?R23, `I103` = ?S23, `Item103` = ?T23, `Ms0` = \[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')))`, `Item108` = ?U23, `_#10` = ?V23, `Arity110` = ?W23, `I106` = ?X23, `H107` = ?Y23, `Before109` = ?Z23, `Ms` = \[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\]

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

Clause 95:

`L` = never blue(beetle), `Ls` = \[never green(beetle), never metallic(beetle), never pearl(beetle)\], `Seen` = \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\], `New` = \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Rest` = \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `More` = `more([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `C` = ?A24, `_#0` = ?B24, `Arity111` = ?C24, `I` = ?D24, `_#1` = ?E24, `Arity112` = ?F24

- cases:gather(\[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(more([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['more', [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(A24, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), B24, C24), struct('amounts:upto', C24, D24), arg(D24, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))]), A24)), and(functor(more([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), E24, F24), struct('amounts:upto', F24, D24), arg(D24, more([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), A24))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`

### cases:gather(\[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 93:

`Ls` = \[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], `Seen` = \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\], `Cs` = \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `All` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')))`, `Old` = `old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'))`, `C` = ?G24, `_#0` = ?H24, `Arity90` = ?I24, `I` = ?J24, `L` = ?K24, `D` = ?L24, `_#1` = ?M24, `Arity91` = ?N24, `J` = ?O24, `K` = ?P24, `_#2` = ?Q24, `Arity92` = ?R24, `H` = ?S24, `S` = ?T24, `Cs0` = \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `All93` = `all([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `Item96` = ?U24, `_#3` = ?V24, `Arity98` = ?W24, `I94` = ?X24, `H95` = ?Y24, `Before97` = ?Z24, `New` = \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Set` = `set([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `_#4` = ?A25, `Arity99` = ?B25, `_#5` = ?C25, `Arity100` = ?D25, `Next` = \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], `Met` = `met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')))`, `M` = ?E25, `_#6` = ?F25, `Arity101` = ?G25, `_#7` = ?H25, `Arity102` = ?I25, `_#8` = ?J25, `_#9` = ?K25, `Arity104` = ?L25, `I103` = ?M25, `Item103` = ?N25, `Ms0` = \[glossy(beetle), green(beetle), green(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle), never paint\_test(beetle)\], `All105` = `all(struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle')))`, `Item108` = ?O25, `_#10` = ?P25, `Arity110` = ?Q25, `I106` = ?R25, `H107` = ?S25, `Before109` = ?T25, `Ms` = \[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\]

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

Clause 95:

`L` = glossy(beetle), `Ls` = \[green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], `Seen` = \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], `New` = \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Cs` = \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `More` = more, `C` = ?U25, `_#0` = ?V25, `Arity111` = ?W25, `I` = ?X25, `_#1` = ?Y25, `Arity112` = ?Z25

- cases:gather(\[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], "\[\]")
- `univ(set([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(U25, or(and(functor(set([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), V25, W25), struct('amounts:upto', W25, X25), arg(X25, set([struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), U25)), and(functor('more', Y25, Z25), struct('amounts:upto', Z25, X25), arg(X25, 'more', U25))), [[struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`

### cases:gather(\[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], "\[\]")

Clause 93:

`Ls` = \[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], `Seen` = \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], `Cs` = "\[\]", `All` = `all(struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')))`, `Old` = `old(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')))`, `C` = ?A26, `_#0` = ?B26, `Arity90` = ?C26, `I` = ?D26, `L` = ?E26, `D` = ?F26, `_#1` = ?G26, `Arity91` = ?H26, `J` = ?I26, `K` = ?J26, `_#2` = ?K26, `Arity92` = ?L26, `H` = ?M26, `S` = ?N26, `Cs0` = "\[\]", `All93` = all, `Item96` = ?O26, `_#3` = ?P26, `Arity98` = ?Q26, `I94` = ?R26, `H95` = ?S26, `Before97` = ?T26, `New` = "\[\]", `Set` = set, `_#4` = ?U26, `Arity99` = ?V26, `_#5` = ?W26, `Arity100` = ?X26, `Next` = \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle), glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], `Met` = `met(never(struct('$md:coating_test', 'beetle')), struct('$md:coating_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:metallic', 'beetle')), never(struct('$md:pearl', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')))`, `M` = ?Y26, `_#6` = ?Z26, `Arity101` = ?A27, `_#7` = ?B27, `Arity102` = ?C27, `_#8` = ?D27, `_#9` = ?E27, `Arity104` = ?F27, `I103` = ?G27, `Item103` = ?H27, `Ms0` = "\[\]", `All105` = all, `Item108` = ?I27, `_#10` = ?J27, `Arity110` = ?K27, `I106` = ?L27, `H107` = ?M27, `Before109` = ?N27, `Ms` = "\[\]"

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

Clause 112:

`Ls` = \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], `Case` = \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\], `Old` = `old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'))`, `K` = ?O27, `_#0` = ?P27, `Arity136` = ?Q27, `I` = ?R27, `L` = ?S27, `M` = ?T27, `_#1` = ?U27, `C` = ?V27, `D` = ?W27, `_#2` = ?X27, `Arity137` = ?Y27, `J` = ?Z27, `_#3` = ?A28, `Arity139` = ?B28, `I138` = ?C28, `Item138` = ?D28, `_#4` = ?E28, `Arity140` = ?F28, `H` = ?G28, `N` = ?H28, `P` = ?I28, `_#5` = ?J28, `_#6` = ?K28, `Arity142` = ?L28, `I141` = ?M28, `Item141` = ?N28, `Ks0` = \[inspect(beetle)\], `All143` = `all(struct('$md:inspect', 'beetle'))`, `Item146` = ?O28, `_#7` = ?P28, `Arity148` = ?Q28, `I144` = ?R28, `H145` = ?S28, `Before147` = ?T28, `Ks` = \[inspect(beetle)\]

- `univ(old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), ['old', never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `findall_sorted(O27, and(functor(old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), P27, Q27), struct('amounts:upto', Q27, R27), arg(R27, old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), S27), once(or(unify(S27, never(T27)), and(not_unify(S27, never(U27)), unify(T27, never(S27))))), struct('cases:clause', T27, V27), univ(W27, ['c', ...V27]), functor(W27, X27, Y27), struct('amounts:upto', Y27, Z27), arg(Z27, W27, O27), findall(1, and(functor(old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), A28, B28), struct('amounts:upto', B28, C28), arg(C28, old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), D28), identical(D28, O27)), []), findall(1, and(functor(W27, E28, F28), struct('amounts:upto', F28, G28), arg(G28, W27, H28), not_identical(H28, O27), once(or(unify(H28, never(I28)), and(not_unify(H28, never(J28)), unify(I28, never(H28))))), findall(1, and(functor(old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), K28, L28), struct('amounts:upto', L28, M28), arg(M28, old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), N28), identical(N28, I28)), []), not(struct('cases:settled', I28))), [])), [struct('$md:inspect', 'beetle')])`
- `univ(all(struct('$md:inspect', 'beetle')), ['all', struct('$md:inspect', 'beetle')])`
- `findall(O28, and(functor(all(struct('$md:inspect', 'beetle')), P28, Q28), struct('amounts:upto', Q28, R28), arg(R28, all(struct('$md:inspect', 'beetle')), O28), once(or(eq(R28, 1), and(is(S28, sub(R28, 1)), arg(S28, all(struct('$md:inspect', 'beetle')), T28), not_identical(O28, T28))))), [struct('$md:inspect', 'beetle')])`
- cases:completed(\[inspect(beetle)\], \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

### cases:completed(\[inspect(beetle)\], \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

Clause 114:

`K` = inspect(beetle), `Ks` = "\[\]", `Ls` = \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], `Case` = \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\], `New` = `struct('new', struct('$md:inspect', 'beetle'))`, `Old` = `old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'))`, `L` = ?U28, `_#0` = ?V28, `Arity150` = ?W28, `I` = ?X28, `_#1` = ?Y28, `Arity151` = ?Z28, `Ms` = \[inspect(beetle), never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]

- `univ(struct('new', struct('$md:inspect', 'beetle')), ['new', struct('$md:inspect', 'beetle')])`
- `univ(old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), ['old', never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `findall(U28, or(and(functor(struct('new', struct('$md:inspect', 'beetle')), V28, W28), struct('amounts:upto', W28, X28), arg(X28, struct('new', struct('$md:inspect', 'beetle')), U28)), and(functor(old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), Y28, Z28), struct('amounts:upto', Z28, X28), arg(X28, old(never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), U28))), [struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')])`
- cases:shown(\[inspect(beetle), never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

### cases:shown(\[inspect(beetle), never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

Clause 112:

`Ls` = \[inspect(beetle), never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], `Case` = \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\], `Old` = `old(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'))`, `K` = ?A29, `_#0` = ?B29, `Arity136` = ?C29, `I` = ?D29, `L` = ?E29, `M` = ?F29, `_#1` = ?G29, `C` = ?H29, `D` = ?I29, `_#2` = ?J29, `Arity137` = ?K29, `J` = ?L29, `_#3` = ?M29, `Arity139` = ?N29, `I138` = ?O29, `Item138` = ?P29, `_#4` = ?Q29, `Arity140` = ?R29, `H` = ?S29, `N` = ?T29, `P` = ?U29, `_#5` = ?V29, `_#6` = ?W29, `Arity142` = ?X29, `I141` = ?Y29, `Item141` = ?Z29, `Ks0` = "\[\]", `All143` = all, `Item146` = ?A30, `_#7` = ?B30, `Arity148` = ?C30, `I144` = ?D30, `H145` = ?E30, `Before147` = ?F30, `Ks` = "\[\]"

- `univ(old(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), ['old', struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')])`
- `findall_sorted(A29, and(functor(old(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), B29, C29), struct('amounts:upto', C29, D29), arg(D29, old(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), E29), once(or(unify(E29, never(F29)), and(not_unify(E29, never(G29)), unify(F29, never(E29))))), struct('cases:clause', F29, H29), univ(I29, ['c', ...H29]), functor(I29, J29, K29), struct('amounts:upto', K29, L29), arg(L29, I29, A29), findall(1, and(functor(old(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), M29, N29), struct('amounts:upto', N29, O29), arg(O29, old(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), P29), identical(P29, A29)), []), findall(1, and(functor(I29, Q29, R29), struct('amounts:upto', R29, S29), arg(S29, I29, T29), not_identical(T29, A29), once(or(unify(T29, never(U29)), and(not_unify(T29, never(V29)), unify(U29, never(T29))))), findall(1, and(functor(old(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), W29, X29), struct('amounts:upto', X29, Y29), arg(Y29, old(struct('$md:inspect', 'beetle'), never(struct('$md:coating_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle')), Z29), identical(Z29, U29)), []), not(struct('cases:settled', U29))), [])), [])`
- `univ('all', ['all'])`
- `findall(A30, and(functor('all', B30, C30), struct('amounts:upto', C30, D30), arg(D30, 'all', A30), once(or(eq(D30, 1), and(is(E30, sub(D30, 1)), arg(E30, 'all', F30), not_identical(A30, F30))))), [])`
- cases:completed("\[\]", \[inspect(beetle), never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

### question 2(van, \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

Clause 28, line 149:

?vehicle = van, `V1` = \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\]

- open coating\_test(van)

### open coating\_test(van)

Clause 110:

`A` = coating\_test(van), `Case` = \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\], `Cs` = \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], `Ls` = \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]

- cases:possible(coating\_test(van))
- cases:relevant(coating\_test(van), \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])
- cases:solve(\[\[never coating\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], cases:open(\[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]))
- cases:shown(\[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

### cases:relevant(coating\_test(van), \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

Clause 92:

`L` = coating\_test(van), `Cs` = \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], `M` = never coating\_test(van), `_#0` = ?G30

- `once(or(unify(struct('$md:coating_test', 'van'), never(never(struct('$md:coating_test', 'van')))), and(not_unify(struct('$md:coating_test', 'van'), never(G30)), unify(never(struct('$md:coating_test', 'van')), never(struct('$md:coating_test', 'van'))))))`
- cases:gather(\[coating\_test(van)\], \[never coating\_test(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

### cases:gather(\[coating\_test(van)\], \[never coating\_test(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

Clause 93:

`Ls` = \[coating\_test(van)\], `Seen` = \[never coating\_test(van)\], `Cs` = \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], `All` = `all(struct('$md:coating_test', 'van'))`, `Old` = `old(never(struct('$md:coating_test', 'van')))`, `C` = ?H30, `_#0` = ?I30, `Arity90` = ?J30, `I` = ?K30, `L` = ?L30, `D` = ?M30, `_#1` = ?N30, `Arity91` = ?O30, `J` = ?P30, `K` = ?Q30, `_#2` = ?R30, `Arity92` = ?S30, `H` = ?T30, `S` = ?U30, `Cs0` = \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\]\], `All93` = `all([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))])`, `Item96` = ?V30, `_#3` = ?W30, `Arity98` = ?X30, `I94` = ?Y30, `H95` = ?Z30, `Before97` = ?A31, `New` = \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\]\], `Set` = `set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))])`, `_#4` = ?B31, `Arity99` = ?C31, `_#5` = ?D31, `Arity100` = ?E31, `Next` = \[never coating\_test(van), coating\_test(van)\], `Met` = `met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'))`, `M` = ?F31, `_#6` = ?G31, `Arity101` = ?H31, `_#7` = ?I31, `Arity102` = ?J31, `_#8` = ?K31, `_#9` = ?L31, `Arity104` = ?M31, `I103` = ?N31, `Item103` = ?O31, `Ms0` = \[blue(van), glossy(van), green(van), matte(van)\], `All105` = `all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'))`, `Item108` = ?P31, `_#10` = ?Q31, `Arity110` = ?R31, `I106` = ?S31, `H107` = ?T31, `Before109` = ?U31, `Ms` = \[blue(van), glossy(van), green(van), matte(van)\]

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

Clause 95:

`L` = blue(van), `Ls` = \[glossy(van), green(van), matte(van)\], `Seen` = \[never coating\_test(van), coating\_test(van)\], `New` = \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\]\], `Cs` = \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], `Rest` = \[\[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], `Set` = `set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))])`, `More` = `more([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`, `C` = ?V31, `_#0` = ?W31, `Arity111` = ?X31, `I` = ?Y31, `_#1` = ?Z31, `Arity112` = ?A32

- cases:gather(\[blue(van), glossy(van), green(van), matte(van)\], \[never coating\_test(van), coating\_test(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])
- `univ(set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]), ['set', [struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]])`
- `univ(more([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), ['more', [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`
- `findall(V31, or(and(functor(set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]), W31, X31), struct('amounts:upto', X31, Y31), arg(Y31, set([struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))]), V31)), and(functor(more([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), Z31, A32), struct('amounts:upto', A32, Y31), arg(Y31, more([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), V31))), [[struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`

### cases:gather(\[blue(van), glossy(van), green(van), matte(van)\], \[never coating\_test(van), coating\_test(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

Clause 93:

`Ls` = \[blue(van), glossy(van), green(van), matte(van)\], `Seen` = \[never coating\_test(van), coating\_test(van)\], `Cs` = \[\[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], `All` = `all(struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'))`, `Old` = `old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'))`, `C` = ?B32, `_#0` = ?C32, `Arity90` = ?D32, `I` = ?E32, `L` = ?F32, `D` = ?G32, `_#1` = ?H32, `Arity91` = ?I32, `J` = ?J32, `K` = ?K32, `_#2` = ?L32, `Arity92` = ?M32, `H` = ?N32, `S` = ?O32, `Cs0` = \[\[green(van), blue(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[matte(van), glossy(van)\]\], `All93` = `all([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')])`, `Item96` = ?P32, `_#3` = ?Q32, `Arity98` = ?R32, `I94` = ?S32, `H95` = ?T32, `Before97` = ?U32, `New` = \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], `Set` = `set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')])`, `_#4` = ?V32, `Arity99` = ?W32, `_#5` = ?X32, `Arity100` = ?Y32, `Next` = \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\], `Met` = `met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'))`, `M` = ?Z32, `_#6` = ?A33, `Arity101` = ?B33, `_#7` = ?C33, `Arity102` = ?D33, `_#8` = ?E33, `_#9` = ?F33, `Arity104` = ?G33, `I103` = ?H33, `Item103` = ?I33, `Ms0` = \[never blue(van), never glossy(van), never green(van), never matte(van)\], `All105` = `all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')))`, `Item108` = ?J33, `_#10` = ?K33, `Arity110` = ?L33, `I106` = ?M33, `H107` = ?N33, `Before109` = ?O33, `Ms` = \[never blue(van), never glossy(van), never green(van), never matte(van)\]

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

Clause 95:

`L` = never blue(van), `Ls` = \[never glossy(van), never green(van), never matte(van)\], `Seen` = \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\], `New` = \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], `Cs` = \[\[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], `Rest` = \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], `Set` = `set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')])`, `More` = `more([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`, `C` = ?P33, `_#0` = ?Q33, `Arity111` = ?R33, `I` = ?S33, `_#1` = ?T33, `Arity112` = ?U33

- cases:gather(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\], \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])
- `univ(set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), ['set', [struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]])`
- `univ(more([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), ['more', [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`
- `findall(P33, or(and(functor(set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), Q33, R33), struct('amounts:upto', R33, S33), arg(S33, set([struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')]), P33)), and(functor(more([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), T33, U33), struct('amounts:upto', U33, S33), arg(S33, more([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), P33))), [[struct('$md:green', 'van'), struct('$md:blue', 'van')], [struct('$md:matte', 'van'), struct('$md:glossy', 'van')], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`

### cases:gather(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\], \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

Clause 93:

`Ls` = \[never blue(van), never glossy(van), never green(van), never matte(van)\], `Seen` = \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\], `Cs` = \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], `All` = `all(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')))`, `Old` = `old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'))`, `C` = ?V33, `_#0` = ?W33, `Arity90` = ?X33, `I` = ?Y33, `L` = ?Z33, `D` = ?A34, `_#1` = ?B34, `Arity91` = ?C34, `J` = ?D34, `K` = ?E34, `_#2` = ?F34, `Arity92` = ?G34, `H` = ?H34, `S` = ?I34, `Cs0` = \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], `All93` = `all([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`, `Item96` = ?J34, `_#3` = ?K34, `Arity98` = ?L34, `I94` = ?M34, `H95` = ?N34, `Before97` = ?O34, `New` = \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], `Set` = `set([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`, `_#4` = ?P34, `Arity99` = ?Q34, `_#5` = ?R34, `Arity100` = ?S34, `Next` = \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\], `Met` = `met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')))`, `M` = ?T34, `_#6` = ?U34, `Arity101` = ?V34, `_#7` = ?W34, `Arity102` = ?X34, `_#8` = ?Y34, `_#9` = ?Z34, `Arity104` = ?A35, `I103` = ?B35, `Item103` = ?C35, `Ms0` = \[never paint\_test(van), never paint\_test(van)\], `All105` = `all(never(struct('$md:paint_test', 'van')), never(struct('$md:paint_test', 'van')))`, `Item108` = ?D35, `_#10` = ?E35, `Arity110` = ?F35, `I106` = ?G35, `H107` = ?H35, `Before109` = ?I35, `Ms` = \[never paint\_test(van)\]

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

Clause 95:

`L` = never paint\_test(van), `Ls` = "\[\]", `Seen` = \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\], `New` = \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], `Cs` = \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))])`, `More` = more, `C` = ?J35, `_#0` = ?K35, `Arity111` = ?L35, `I` = ?M35, `_#1` = ?N35, `Arity112` = ?O35

- cases:gather(\[never paint\_test(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\], "\[\]")
- `univ(set([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), ['set', [struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`
- `univ('more', ['more'])`
- `findall(J35, or(and(functor(set([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), K35, L35), struct('amounts:upto', L35, M35), arg(M35, set([struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]), J35)), and(functor('more', N35, O35), struct('amounts:upto', O35, M35), arg(M35, 'more', J35))), [[struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))], [struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))]])`

### cases:gather(\[never paint\_test(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\], "\[\]")

Clause 93:

`Ls` = \[never paint\_test(van)\], `Seen` = \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:paint_test', 'van')))`, `Old` = `old(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')))`, `C` = ?P35, `_#0` = ?Q35, `Arity90` = ?R35, `I` = ?S35, `L` = ?T35, `D` = ?U35, `_#1` = ?V35, `Arity91` = ?W35, `J` = ?X35, `K` = ?Y35, `_#2` = ?Z35, `Arity92` = ?A36, `H` = ?B36, `S` = ?C36, `Cs0` = "\[\]", `All93` = all, `Item96` = ?D36, `_#3` = ?E36, `Arity98` = ?F36, `I94` = ?G36, `H95` = ?H36, `Before97` = ?I36, `New` = "\[\]", `Set` = set, `_#4` = ?J36, `Arity99` = ?K36, `_#5` = ?L36, `Arity100` = ?M36, `Next` = \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van), never paint\_test(van)\], `Met` = `met(never(struct('$md:coating_test', 'van')), struct('$md:coating_test', 'van'), struct('$md:blue', 'van'), struct('$md:glossy', 'van'), struct('$md:green', 'van'), struct('$md:matte', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van')), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van')), never(struct('$md:paint_test', 'van')))`, `M` = ?N36, `_#6` = ?O36, `Arity101` = ?P36, `_#7` = ?Q36, `Arity102` = ?R36, `_#8` = ?S36, `_#9` = ?T36, `Arity104` = ?U36, `I103` = ?V36, `Item103` = ?W36, `Ms0` = "\[\]", `All105` = all, `Item108` = ?X36, `_#10` = ?Y36, `Arity110` = ?Z36, `I106` = ?A37, `H107` = ?B37, `Before109` = ?C37, `Ms` = "\[\]"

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

Clause 112:

`Ls` = \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], `Case` = \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\], `Old` = `old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van'))`, `K` = ?D37, `_#0` = ?E37, `Arity136` = ?F37, `I` = ?G37, `L` = ?H37, `M` = ?I37, `_#1` = ?J37, `C` = ?K37, `D` = ?L37, `_#2` = ?M37, `Arity137` = ?N37, `J` = ?O37, `_#3` = ?P37, `Arity139` = ?Q37, `I138` = ?R37, `Item138` = ?S37, `_#4` = ?T37, `Arity140` = ?U37, `H` = ?V37, `N` = ?W37, `P` = ?X37, `_#5` = ?Y37, `_#6` = ?Z37, `Arity142` = ?A38, `I141` = ?B38, `Item141` = ?C38, `Ks0` = \[inspect(van)\], `All143` = `all(struct('$md:inspect', 'van'))`, `Item146` = ?D38, `_#7` = ?E38, `Arity148` = ?F38, `I144` = ?G38, `H145` = ?H38, `Before147` = ?I38, `Ks` = \[inspect(van)\]

- `univ(old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), ['old', never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')])`
- `findall_sorted(D37, and(functor(old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), E37, F37), struct('amounts:upto', F37, G37), arg(G37, old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), H37), once(or(unify(H37, never(I37)), and(not_unify(H37, never(J37)), unify(I37, never(H37))))), struct('cases:clause', I37, K37), univ(L37, ['c', ...K37]), functor(L37, M37, N37), struct('amounts:upto', N37, O37), arg(O37, L37, D37), findall(1, and(functor(old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), P37, Q37), struct('amounts:upto', Q37, R37), arg(R37, old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), S37), identical(S37, D37)), []), findall(1, and(functor(L37, T37, U37), struct('amounts:upto', U37, V37), arg(V37, L37, W37), not_identical(W37, D37), once(or(unify(W37, never(X37)), and(not_unify(W37, never(Y37)), unify(X37, never(W37))))), findall(1, and(functor(old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), Z37, A38), struct('amounts:upto', A38, B38), arg(B38, old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), C38), identical(C38, X37)), []), not(struct('cases:settled', X37))), [])), [struct('$md:inspect', 'van')])`
- `univ(all(struct('$md:inspect', 'van')), ['all', struct('$md:inspect', 'van')])`
- `findall(D38, and(functor(all(struct('$md:inspect', 'van')), E38, F38), struct('amounts:upto', F38, G38), arg(G38, all(struct('$md:inspect', 'van')), D38), once(or(eq(G38, 1), and(is(H38, sub(G38, 1)), arg(H38, all(struct('$md:inspect', 'van')), I38), not_identical(D38, I38))))), [struct('$md:inspect', 'van')])`
- cases:completed(\[inspect(van)\], \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

### cases:completed(\[inspect(van)\], \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

Clause 114:

`K` = inspect(van), `Ks` = "\[\]", `Ls` = \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], `Case` = \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\], `New` = `struct('new', struct('$md:inspect', 'van'))`, `Old` = `old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van'))`, `L` = ?J38, `_#0` = ?K38, `Arity150` = ?L38, `I` = ?M38, `_#1` = ?N38, `Arity151` = ?O38, `Ms` = \[inspect(van), never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]

- `univ(struct('new', struct('$md:inspect', 'van')), ['new', struct('$md:inspect', 'van')])`
- `univ(old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), ['old', never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')])`
- `findall(J38, or(and(functor(struct('new', struct('$md:inspect', 'van')), K38, L38), struct('amounts:upto', L38, M38), arg(M38, struct('new', struct('$md:inspect', 'van')), J38)), and(functor(old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), N38, O38), struct('amounts:upto', O38, M38), arg(M38, old(never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), J38))), [struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')])`
- cases:shown(\[inspect(van), never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

### cases:shown(\[inspect(van), never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

Clause 112:

`Ls` = \[inspect(van), never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], `Case` = \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\], `Old` = `old(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van'))`, `K` = ?P38, `_#0` = ?Q38, `Arity136` = ?R38, `I` = ?S38, `L` = ?T38, `M` = ?U38, `_#1` = ?V38, `C` = ?W38, `D` = ?X38, `_#2` = ?Y38, `Arity137` = ?Z38, `J` = ?A39, `_#3` = ?B39, `Arity139` = ?C39, `I138` = ?D39, `Item138` = ?E39, `_#4` = ?F39, `Arity140` = ?G39, `H` = ?H39, `N` = ?I39, `P` = ?J39, `_#5` = ?K39, `_#6` = ?L39, `Arity142` = ?M39, `I141` = ?N39, `Item141` = ?O39, `Ks0` = "\[\]", `All143` = all, `Item146` = ?P39, `_#7` = ?Q39, `Arity148` = ?R39, `I144` = ?S39, `H145` = ?T39, `Before147` = ?U39, `Ks` = "\[\]"

- `univ(old(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), ['old', struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')])`
- `findall_sorted(P38, and(functor(old(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), Q38, R38), struct('amounts:upto', R38, S38), arg(S38, old(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), T38), once(or(unify(T38, never(U38)), and(not_unify(T38, never(V38)), unify(U38, never(T38))))), struct('cases:clause', U38, W38), univ(X38, ['c', ...W38]), functor(X38, Y38, Z38), struct('amounts:upto', Z38, A39), arg(A39, X38, P38), findall(1, and(functor(old(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), B39, C39), struct('amounts:upto', C39, D39), arg(D39, old(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), E39), identical(E39, P38)), []), findall(1, and(functor(X38, F39, G39), struct('amounts:upto', G39, H39), arg(H39, X38, I39), not_identical(I39, P38), once(or(unify(I39, never(J39)), and(not_unify(I39, never(K39)), unify(J39, never(I39))))), findall(1, and(functor(old(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), L39, M39), struct('amounts:upto', M39, N39), arg(N39, old(struct('$md:inspect', 'van'), never(struct('$md:coating_test', 'van')), never(struct('$md:blue', 'van')), struct('$md:green', 'van'), never(struct('$md:glossy', 'van')), struct('$md:matte', 'van'), struct('$md:paint_test', 'van')), O39), identical(O39, J39)), []), not(struct('cases:settled', J39))), [])), [])`
- `univ('all', ['all'])`
- `findall(P39, and(functor('all', Q39, R39), struct('amounts:upto', R39, S39), arg(S39, 'all', P39), once(or(eq(S39, 1), and(is(T39, sub(S39, 1)), arg(T39, 'all', U39), not_identical(P39, U39))))), [])`
- cases:completed("\[\]", \[inspect(van), never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

### check 1 holds(beetle, compact)

Clause 30, line 155:

?vehicle = beetle, ?kind = compact

- kind(beetle, compact)
- certain inspect(beetle)
- not certain green(beetle)
- not certain blue(beetle)

### check 1 holds(van, van)

Clause 30, line 155:

?vehicle = van, ?kind = van

- kind(van, van)
- certain inspect(van)
- not certain green(van)
- not certain blue(van)

### check 1 holds(truck, truck)

Clause 30, line 155:

?vehicle = truck, ?kind = truck

- kind(truck, truck)
- certain inspect(truck)
- not certain green(truck)
- not certain blue(truck)

## Derived facts

### question 1(?V39)

- question 1(beetle)
- question 1(van)
- question 1(truck)

### cases:possible(?V39)

- cases:possible(green(beetle))
- cases:possible(blue(beetle))
- cases:possible(green(van))
- cases:possible(blue(van))
- cases:possible(green(truck))
- cases:possible(blue(truck))
- cases:possible(matte(van))
- cases:possible(glossy(van))
- cases:possible(matte(beetle))
- cases:possible(glossy(beetle))
- cases:possible(metallic(beetle))
- cases:possible(pearl(beetle))
- cases:possible(matte(truck))
- cases:possible(glossy(truck))
- cases:possible(paint\_test(beetle))
- cases:possible(coating\_test(beetle))
- cases:possible(paint\_test(van))
- cases:possible(coating\_test(van))
- cases:possible(inspect(beetle))
- cases:possible(inspect(van))
- cases:possible(inspect(truck))
- cases:possible(texture(truck))
- cases:possible(thickness(truck))
- cases:possible(shine(truck))
- cases:possible(adhesion(truck))

### cases:clause(?V39, ?W39)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(green(van), \[green(van), blue(van)\])
- cases:clause(blue(van), \[green(van), blue(van)\])
- cases:clause(green(truck), \[green(truck), blue(truck)\])
- cases:clause(blue(truck), \[green(truck), blue(truck)\])
- cases:clause(matte(van), \[matte(van), glossy(van)\])
- cases:clause(glossy(van), \[matte(van), glossy(van)\])
- cases:clause(matte(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])
- cases:clause(glossy(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])
- cases:clause(never green(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])
- cases:clause(metallic(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])
- cases:clause(pearl(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])
- cases:clause(never blue(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])
- cases:clause(matte(truck), \[matte(truck), glossy(truck), never green(truck)\])
- cases:clause(glossy(truck), \[matte(truck), glossy(truck), never green(truck)\])
- cases:clause(never green(truck), \[matte(truck), glossy(truck), never green(truck)\])
- cases:clause(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never green(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never matte(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])
- cases:clause(never green(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])
- cases:clause(never glossy(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])
- cases:clause(coating\_test(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])
- cases:clause(never blue(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])
- cases:clause(never metallic(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])
- cases:clause(coating\_test(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])
- cases:clause(never blue(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])
- cases:clause(never pearl(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])
- cases:clause(paint\_test(van), \[paint\_test(van), never green(van), never matte(van)\])
- cases:clause(never green(van), \[paint\_test(van), never green(van), never matte(van)\])
- cases:clause(never matte(van), \[paint\_test(van), never green(van), never matte(van)\])
- cases:clause(coating\_test(van), \[coating\_test(van), never green(van), never glossy(van)\])
- cases:clause(never green(van), \[coating\_test(van), never green(van), never glossy(van)\])
- cases:clause(never glossy(van), \[coating\_test(van), never green(van), never glossy(van)\])
- cases:clause(coating\_test(van), \[coating\_test(van), never blue(van), never matte(van)\])
- cases:clause(never blue(van), \[coating\_test(van), never blue(van), never matte(van)\])
- cases:clause(never matte(van), \[coating\_test(van), never blue(van), never matte(van)\])
- cases:clause(paint\_test(van), \[paint\_test(van), never blue(van), never glossy(van)\])
- cases:clause(never blue(van), \[paint\_test(van), never blue(van), never glossy(van)\])
- cases:clause(never glossy(van), \[paint\_test(van), never blue(van), never glossy(van)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never paint\_test(beetle)\])
- cases:clause(never paint\_test(beetle), \[inspect(beetle), never paint\_test(beetle)\])
- cases:clause(inspect(van), \[inspect(van), never paint\_test(van)\])
- cases:clause(never paint\_test(van), \[inspect(van), never paint\_test(van)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never coating\_test(beetle)\])
- cases:clause(never coating\_test(beetle), \[inspect(beetle), never coating\_test(beetle)\])
- cases:clause(inspect(van), \[inspect(van), never coating\_test(van)\])
- cases:clause(never coating\_test(van), \[inspect(van), never coating\_test(van)\])
- cases:clause(inspect(truck), \[inspect(truck), never blue(truck)\])
- cases:clause(never blue(truck), \[inspect(truck), never blue(truck)\])
- cases:clause(texture(truck), \[texture(truck), never green(truck), never matte(truck)\])
- cases:clause(never green(truck), \[texture(truck), never green(truck), never matte(truck)\])
- cases:clause(never matte(truck), \[texture(truck), never green(truck), never matte(truck)\])
- cases:clause(thickness(truck), \[thickness(truck), never green(truck), never matte(truck)\])
- cases:clause(never green(truck), \[thickness(truck), never green(truck), never matte(truck)\])
- cases:clause(never matte(truck), \[thickness(truck), never green(truck), never matte(truck)\])
- cases:clause(inspect(truck), \[inspect(truck), never texture(truck), never thickness(truck)\])
- cases:clause(never texture(truck), \[inspect(truck), never texture(truck), never thickness(truck)\])
- cases:clause(never thickness(truck), \[inspect(truck), never texture(truck), never thickness(truck)\])
- cases:clause(shine(truck), \[shine(truck), never green(truck), never glossy(truck)\])
- cases:clause(never green(truck), \[shine(truck), never green(truck), never glossy(truck)\])
- cases:clause(never glossy(truck), \[shine(truck), never green(truck), never glossy(truck)\])
- cases:clause(adhesion(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])
- cases:clause(never green(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])
- cases:clause(never glossy(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])
- cases:clause(inspect(truck), \[inspect(truck), never shine(truck), never adhesion(truck)\])
- cases:clause(never shine(truck), \[inspect(truck), never shine(truck), never adhesion(truck)\])
- cases:clause(never adhesion(truck), \[inspect(truck), never shine(truck), never adhesion(truck)\])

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

- question 2(beetle, \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])
- question 2(van, \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

### check 1 holds(?V39, ?W39)

- check 1 holds(beetle, compact)
- check 1 holds(van, van)
- check 1 holds(truck, truck)

### check 1 fails(?V39, ?W39)

No answers.

## Calls

### question 1(?A)

- question 1(beetle)
- question 1(van)
- question 1(truck)

### certain inspect(?B)

- certain inspect(beetle)
- certain inspect(van)
- certain inspect(truck)

### cases:possible(inspect(?C))

- cases:possible(inspect(beetle))
- cases:possible(inspect(van))
- cases:possible(inspect(truck))

### cases:relevant(inspect(beetle), ?D)

- cases:relevant(inspect(beetle), \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], ?E)

- cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### amounts:upto(1, ?F)

- amounts:upto(1, 1)

### cases:helps(inspect(beetle), ?G)

- cases:helps(inspect(beetle), \[inspect(beetle), never paint\_test(beetle)\])
- cases:helps(inspect(beetle), \[inspect(beetle), never coating\_test(beetle)\])

### cases:settled(inspect(beetle))

No.

### cases:clause(inspect(beetle), \[inspect(beetle)\])

No.

### cases:clause(inspect(beetle), ?H)

- cases:clause(inspect(beetle), \[inspect(beetle), never paint\_test(beetle)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never coating\_test(beetle)\])

### amounts:upto(2, ?I)

- amounts:upto(2, 1)
- amounts:upto(2, 2)

### cases:settled(never paint\_test(beetle))

No.

### cases:clause(never paint\_test(beetle), \[never paint\_test(beetle)\])

No.

### cases:clause(paint\_test(beetle), ?_9)

- cases:clause(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])

### cases:settled(never coating\_test(beetle))

No.

### cases:clause(never coating\_test(beetle), \[never coating\_test(beetle)\])

No.

### cases:clause(coating\_test(beetle), ?_9)

- cases:clause(coating\_test(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])
- cases:clause(coating\_test(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])

### cases:further(\[coating\_test(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], ?K)

- cases:further(\[coating\_test(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], \[\[inspect(beetle), never coating\_test(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:gather(\[coating\_test(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], ?L)

- cases:gather(\[coating\_test(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:helps(coating\_test(beetle), ?M)

- cases:helps(coating\_test(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])
- cases:helps(coating\_test(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])

### cases:settled(coating\_test(beetle))

No.

### cases:clause(coating\_test(beetle), \[coating\_test(beetle)\])

No.

### cases:clause(coating\_test(beetle), ?N)

- cases:clause(coating\_test(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])
- cases:clause(coating\_test(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])

### amounts:upto(3, ?O)

- amounts:upto(3, 1)
- amounts:upto(3, 2)
- amounts:upto(3, 3)

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_15)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(never metallic(beetle))

No.

### cases:clause(never metallic(beetle), \[never metallic(beetle)\])

No.

### cases:clause(metallic(beetle), ?_15)

- cases:clause(metallic(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])

### cases:settled(never pearl(beetle))

No.

### cases:clause(never pearl(beetle), \[never pearl(beetle)\])

No.

### cases:clause(pearl(beetle), ?_15)

- cases:clause(pearl(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])

### cases:helps(paint\_test(beetle), ?M)

- cases:helps(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:helps(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])

### cases:settled(paint\_test(beetle))

No.

### cases:clause(paint\_test(beetle), \[paint\_test(beetle)\])

No.

### cases:clause(paint\_test(beetle), ?Q)

- cases:clause(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])

### cases:settled(never green(beetle))

No.

### cases:clause(never green(beetle), \[never green(beetle)\])

No.

### cases:clause(green(beetle), ?_17)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(never matte(beetle))

No.

### cases:clause(never matte(beetle), \[never matte(beetle)\])

No.

### cases:clause(matte(beetle), ?_17)

- cases:clause(matte(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])

### cases:settled(never glossy(beetle))

No.

### cases:clause(never glossy(beetle), \[never glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?_17)

- cases:clause(glossy(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])

### amounts:upto(4, ?S)

- amounts:upto(4, 1)
- amounts:upto(4, 2)
- amounts:upto(4, 3)
- amounts:upto(4, 4)

### amounts:upto(12, ?T)

- amounts:upto(12, 1)
- amounts:upto(12, 2)
- amounts:upto(12, 3)
- amounts:upto(12, 4)
- amounts:upto(12, 5)
- amounts:upto(12, 6)
- amounts:upto(12, 7)
- amounts:upto(12, 8)
- amounts:upto(12, 9)
- amounts:upto(12, 10)
- amounts:upto(12, 11)
- amounts:upto(12, 12)

### amounts:upto(11, ?U)

- amounts:upto(11, 1)
- amounts:upto(11, 2)
- amounts:upto(11, 3)
- amounts:upto(11, 4)
- amounts:upto(11, 5)
- amounts:upto(11, 6)
- amounts:upto(11, 7)
- amounts:upto(11, 8)
- amounts:upto(11, 9)
- amounts:upto(11, 10)
- amounts:upto(11, 11)

### amounts:upto(10, ?V)

- amounts:upto(10, 1)
- amounts:upto(10, 2)
- amounts:upto(10, 3)
- amounts:upto(10, 4)
- amounts:upto(10, 5)
- amounts:upto(10, 6)
- amounts:upto(10, 7)
- amounts:upto(10, 8)
- amounts:upto(10, 9)
- amounts:upto(10, 10)

### amounts:upto(9, ?W)

- amounts:upto(9, 1)
- amounts:upto(9, 2)
- amounts:upto(9, 3)
- amounts:upto(9, 4)
- amounts:upto(9, 5)
- amounts:upto(9, 6)
- amounts:upto(9, 7)
- amounts:upto(9, 8)
- amounts:upto(9, 9)

### amounts:upto(8, ?X)

- amounts:upto(8, 1)
- amounts:upto(8, 2)
- amounts:upto(8, 3)
- amounts:upto(8, 4)
- amounts:upto(8, 5)
- amounts:upto(8, 6)
- amounts:upto(8, 7)
- amounts:upto(8, 8)

### amounts:upto(7, ?Y)

- amounts:upto(7, 1)
- amounts:upto(7, 2)
- amounts:upto(7, 3)
- amounts:upto(7, 4)
- amounts:upto(7, 5)
- amounts:upto(7, 6)
- amounts:upto(7, 7)

### amounts:upto(6, ?Z)

- amounts:upto(6, 1)
- amounts:upto(6, 2)
- amounts:upto(6, 3)
- amounts:upto(6, 4)
- amounts:upto(6, 5)
- amounts:upto(6, 6)

### amounts:upto(5, ?A1)

- amounts:upto(5, 1)
- amounts:upto(5, 2)
- amounts:upto(5, 3)
- amounts:upto(5, 4)
- amounts:upto(5, 5)

### cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], ?B1)

- cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\], ?C1)

- cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:helps(blue(beetle), ?D1)

- cases:helps(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(blue(beetle))

No.

### cases:clause(blue(beetle), \[blue(beetle)\])

No.

### cases:clause(blue(beetle), ?E1)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(green(beetle))

No.

### cases:clause(green(beetle), \[green(beetle)\])

No.

### cases:clause(never green(beetle), ?_31)

- cases:clause(never green(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])
- cases:clause(never green(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never green(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])

### cases:helps(glossy(beetle), ?D1)

- cases:helps(glossy(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])

### cases:settled(glossy(beetle))

No.

### cases:clause(glossy(beetle), \[glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?G1)

- cases:clause(glossy(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])

### cases:settled(matte(beetle))

No.

### cases:clause(matte(beetle), \[matte(beetle)\])

No.

### cases:clause(never matte(beetle), ?_33)

- cases:clause(never matte(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

### cases:helps(green(beetle), ?D1)

- cases:helps(green(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(green(beetle), ?I1)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(never blue(beetle), ?_35)

- cases:clause(never blue(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])
- cases:clause(never blue(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])
- cases:clause(never blue(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])

### cases:helps(matte(beetle), ?D1)

- cases:helps(matte(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])

### cases:clause(matte(beetle), ?K1)

- cases:clause(matte(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])

### cases:clause(never glossy(beetle), ?_37)

- cases:clause(never glossy(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])

### cases:helps(metallic(beetle), ?D1)

- cases:helps(metallic(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])

### cases:settled(metallic(beetle))

No.

### cases:clause(metallic(beetle), \[metallic(beetle)\])

No.

### cases:clause(metallic(beetle), ?M1)

- cases:clause(metallic(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])

### cases:settled(pearl(beetle))

No.

### cases:clause(pearl(beetle), \[pearl(beetle)\])

No.

### cases:clause(never pearl(beetle), ?_39)

- cases:clause(never pearl(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])

### cases:helps(pearl(beetle), ?D1)

- cases:helps(pearl(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])

### cases:clause(pearl(beetle), ?O1)

- cases:clause(pearl(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])

### cases:clause(never metallic(beetle), ?_41)

- cases:clause(never metallic(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])

### cases:helps(never coating\_test(beetle), ?D1)

No answers.

### cases:clause(never coating\_test(beetle), ?Q1)

- cases:clause(never coating\_test(beetle), \[inspect(beetle), never coating\_test(beetle)\])

### cases:clause(never inspect(beetle), ?_43)

No answers.

### cases:helps(never paint\_test(beetle), ?D1)

No answers.

### cases:clause(never paint\_test(beetle), ?S1)

- cases:clause(never paint\_test(beetle), \[inspect(beetle), never paint\_test(beetle)\])

### cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], ?T1)

- cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], ?U1)

- cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle)\], "\[\]")

### cases:helps(never blue(beetle), ?V1)

- cases:helps(never blue(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])
- cases:helps(never blue(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])
- cases:helps(never blue(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])

### cases:clause(never blue(beetle), ?W1)

- cases:clause(never blue(beetle), \[metallic(beetle), pearl(beetle), never blue(beetle)\])
- cases:clause(never blue(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])
- cases:clause(never blue(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])

### cases:clause(never coating\_test(beetle), ?_49)

- cases:clause(never coating\_test(beetle), \[inspect(beetle), never coating\_test(beetle)\])

### cases:helps(never glossy(beetle), ?V1)

- cases:helps(never glossy(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])

### cases:clause(never glossy(beetle), ?Y1)

- cases:clause(never glossy(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])

### cases:clause(never paint\_test(beetle), ?_51)

- cases:clause(never paint\_test(beetle), \[inspect(beetle), never paint\_test(beetle)\])

### cases:helps(never green(beetle), ?V1)

- cases:helps(never green(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])
- cases:helps(never green(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:helps(never green(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])

### cases:clause(never green(beetle), ?A2)

- cases:clause(never green(beetle), \[matte(beetle), glossy(beetle), never green(beetle)\])
- cases:clause(never green(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never green(beetle), \[paint\_test(beetle), never green(beetle), never glossy(beetle)\])

### cases:helps(never matte(beetle), ?V1)

- cases:helps(never matte(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

### cases:clause(never matte(beetle), ?B2)

- cases:clause(never matte(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

### cases:helps(never metallic(beetle), ?V1)

- cases:helps(never metallic(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])

### cases:clause(never metallic(beetle), ?C2)

- cases:clause(never metallic(beetle), \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\])

### cases:helps(never pearl(beetle), ?V1)

- cases:helps(never pearl(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])

### cases:clause(never pearl(beetle), ?D2)

- cases:clause(never pearl(beetle), \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\])

### amounts:upto(0, ?E2)

No answers.

### cases:further("\[\]", \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], "\[\]", ?F2)

- cases:further("\[\]", \[never inspect(beetle), inspect(beetle), coating\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never paint\_test(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never metallic(beetle), never pearl(beetle)\], "\[\]", "\[\]")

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

- cases:search(`set(c(never(struct('$md:coating_test', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

### cases:step(\[never coating\_test(beetle), never paint\_test(beetle)\], `set(c(never(struct('$md:coating_test', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?H2)

- cases:step(\[never coating\_test(beetle), never paint\_test(beetle)\], `set(c(never(struct('$md:coating_test', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

### cases:clash(\[never coating\_test(beetle), never paint\_test(beetle)\])

No.

### cases:branch(\[never coating\_test(beetle), never paint\_test(beetle)\], `set(c(never(struct('$md:coating_test', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?I2)

- cases:branch(\[never coating\_test(beetle), never paint\_test(beetle)\], `set(c(never(struct('$md:coating_test', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

### cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?J2)

- cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?K2)

- cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?L2)

- cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

### cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?M2)

- cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

### cases:step(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?N2)

- cases:step(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?O2)

- cases:branch(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

### cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?P2)

- cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?Q2)

- cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:clash(\[never glossy(beetle), never matte(beetle)\])

No.

### cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?R2)

- cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, none)

### cases:search(`set('c')`, ?S2)

- cases:search(`set('c')`, none)

### cases:step("\[\]", `set('c')`, ?T2)

- cases:step("\[\]", `set('c')`, none)

### cases:record(none, \[never glossy(beetle), never matte(beetle)\], ?U2)

- cases:record(none, \[never glossy(beetle), never matte(beetle)\], none)

### cases:record(none, \[green(beetle)\], ?V2)

- cases:record(none, \[green(beetle)\], none)

### cases:record(none, \[never blue(beetle)\], ?W2)

- cases:record(none, \[never blue(beetle)\], none)

### cases:otherwise(none, never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?X2)

- cases:otherwise(none, never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

### cases:branch(\[blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?Y2)

- cases:branch(\[blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

### cases:search(`set(c(never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?Z2)

- cases:search(`set(c(never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, none)

### cases:step(\[never metallic(beetle), never pearl(beetle)\], `set(c(never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?A3)

- cases:step(\[never metallic(beetle), never pearl(beetle)\], `set(c(never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, none)

### cases:clash(\[never metallic(beetle), never pearl(beetle)\])

No.

### cases:branch(\[never metallic(beetle), never pearl(beetle)\], `set(c(never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?B3)

- cases:branch(\[never metallic(beetle), never pearl(beetle)\], `set(c(never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:pearl', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, none)

### cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), 'c')`, ?C3)

- cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), 'c')`, none)

### cases:step("\[\]", `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), 'c')`, ?D3)

- cases:step("\[\]", `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), 'c')`, none)

### cases:record(none, \[never metallic(beetle), never pearl(beetle)\], ?E3)

- cases:record(none, \[never metallic(beetle), never pearl(beetle)\], none)

### cases:record(none, \[blue(beetle)\], ?F3)

- cases:record(none, \[blue(beetle)\], none)

### cases:record(none, \[never coating\_test(beetle), never paint\_test(beetle)\], ?G3)

- cases:record(none, \[never coating\_test(beetle), never paint\_test(beetle)\], none)

### cases:record(none, \[never inspect(beetle)\], none)

Yes.

### cases:relevant(inspect(van), ?D)

- cases:relevant(inspect(van), \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

### cases:gather(\[inspect(van)\], \[never inspect(van)\], ?H3)

- cases:gather(\[inspect(van)\], \[never inspect(van)\], \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

### cases:helps(inspect(van), ?I3)

- cases:helps(inspect(van), \[inspect(van), never paint\_test(van)\])
- cases:helps(inspect(van), \[inspect(van), never coating\_test(van)\])

### cases:settled(inspect(van))

No.

### cases:clause(inspect(van), \[inspect(van)\])

No.

### cases:clause(inspect(van), ?J3)

- cases:clause(inspect(van), \[inspect(van), never paint\_test(van)\])
- cases:clause(inspect(van), \[inspect(van), never coating\_test(van)\])

### cases:settled(never paint\_test(van))

No.

### cases:clause(never paint\_test(van), \[never paint\_test(van)\])

No.

### cases:clause(paint\_test(van), ?_88)

- cases:clause(paint\_test(van), \[paint\_test(van), never green(van), never matte(van)\])
- cases:clause(paint\_test(van), \[paint\_test(van), never blue(van), never glossy(van)\])

### cases:settled(never coating\_test(van))

No.

### cases:clause(never coating\_test(van), \[never coating\_test(van)\])

No.

### cases:clause(coating\_test(van), ?_88)

- cases:clause(coating\_test(van), \[coating\_test(van), never green(van), never glossy(van)\])
- cases:clause(coating\_test(van), \[coating\_test(van), never blue(van), never matte(van)\])

### cases:further(\[coating\_test(van), paint\_test(van)\], \[never inspect(van), inspect(van)\], \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\]\], ?L3)

- cases:further(\[coating\_test(van), paint\_test(van)\], \[never inspect(van), inspect(van)\], \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\]\], \[\[inspect(van), never coating\_test(van)\], \[inspect(van), never paint\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

### cases:gather(\[coating\_test(van), paint\_test(van)\], \[never inspect(van), inspect(van)\], ?M3)

- cases:gather(\[coating\_test(van), paint\_test(van)\], \[never inspect(van), inspect(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

### cases:helps(coating\_test(van), ?N3)

- cases:helps(coating\_test(van), \[coating\_test(van), never green(van), never glossy(van)\])
- cases:helps(coating\_test(van), \[coating\_test(van), never blue(van), never matte(van)\])

### cases:settled(coating\_test(van))

No.

### cases:clause(coating\_test(van), \[coating\_test(van)\])

No.

### cases:clause(coating\_test(van), ?O3)

- cases:clause(coating\_test(van), \[coating\_test(van), never green(van), never glossy(van)\])
- cases:clause(coating\_test(van), \[coating\_test(van), never blue(van), never matte(van)\])

### cases:settled(never green(van))

No.

### cases:clause(never green(van), \[never green(van)\])

No.

### cases:clause(green(van), ?_93)

- cases:clause(green(van), \[green(van), blue(van)\])

### cases:settled(never glossy(van))

No.

### cases:clause(never glossy(van), \[never glossy(van)\])

No.

### cases:clause(glossy(van), ?_93)

- cases:clause(glossy(van), \[matte(van), glossy(van)\])

### cases:settled(never blue(van))

No.

### cases:clause(never blue(van), \[never blue(van)\])

No.

### cases:clause(blue(van), ?_93)

- cases:clause(blue(van), \[green(van), blue(van)\])

### cases:settled(never matte(van))

No.

### cases:clause(never matte(van), \[never matte(van)\])

No.

### cases:clause(matte(van), ?_93)

- cases:clause(matte(van), \[matte(van), glossy(van)\])

### cases:helps(paint\_test(van), ?N3)

- cases:helps(paint\_test(van), \[paint\_test(van), never green(van), never matte(van)\])
- cases:helps(paint\_test(van), \[paint\_test(van), never blue(van), never glossy(van)\])

### cases:settled(paint\_test(van))

No.

### cases:clause(paint\_test(van), \[paint\_test(van)\])

No.

### cases:clause(paint\_test(van), ?Q3)

- cases:clause(paint\_test(van), \[paint\_test(van), never green(van), never matte(van)\])
- cases:clause(paint\_test(van), \[paint\_test(van), never blue(van), never glossy(van)\])

### cases:further(\[blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], ?R3)

- cases:further(\[blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

### cases:gather(\[blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\], ?S3)

- cases:gather(\[blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

### cases:helps(blue(van), ?T3)

- cases:helps(blue(van), \[green(van), blue(van)\])

### cases:settled(blue(van))

No.

### cases:clause(blue(van), \[blue(van)\])

No.

### cases:clause(blue(van), ?U3)

- cases:clause(blue(van), \[green(van), blue(van)\])

### cases:settled(green(van))

No.

### cases:clause(green(van), \[green(van)\])

No.

### cases:clause(never green(van), ?_99)

- cases:clause(never green(van), \[paint\_test(van), never green(van), never matte(van)\])
- cases:clause(never green(van), \[coating\_test(van), never green(van), never glossy(van)\])

### cases:helps(glossy(van), ?T3)

- cases:helps(glossy(van), \[matte(van), glossy(van)\])

### cases:settled(glossy(van))

No.

### cases:clause(glossy(van), \[glossy(van)\])

No.

### cases:clause(glossy(van), ?W3)

- cases:clause(glossy(van), \[matte(van), glossy(van)\])

### cases:settled(matte(van))

No.

### cases:clause(matte(van), \[matte(van)\])

No.

### cases:clause(never matte(van), ?_101)

- cases:clause(never matte(van), \[paint\_test(van), never green(van), never matte(van)\])
- cases:clause(never matte(van), \[coating\_test(van), never blue(van), never matte(van)\])

### cases:helps(green(van), ?T3)

- cases:helps(green(van), \[green(van), blue(van)\])

### cases:clause(green(van), ?Y3)

- cases:clause(green(van), \[green(van), blue(van)\])

### cases:clause(never blue(van), ?_103)

- cases:clause(never blue(van), \[coating\_test(van), never blue(van), never matte(van)\])
- cases:clause(never blue(van), \[paint\_test(van), never blue(van), never glossy(van)\])

### cases:helps(matte(van), ?T3)

- cases:helps(matte(van), \[matte(van), glossy(van)\])

### cases:clause(matte(van), ?A4)

- cases:clause(matte(van), \[matte(van), glossy(van)\])

### cases:clause(never glossy(van), ?_105)

- cases:clause(never glossy(van), \[coating\_test(van), never green(van), never glossy(van)\])
- cases:clause(never glossy(van), \[paint\_test(van), never blue(van), never glossy(van)\])

### cases:helps(never coating\_test(van), ?T3)

No answers.

### cases:clause(never coating\_test(van), ?C4)

- cases:clause(never coating\_test(van), \[inspect(van), never coating\_test(van)\])

### cases:clause(never inspect(van), ?_107)

No answers.

### cases:helps(never paint\_test(van), ?T3)

No answers.

### cases:clause(never paint\_test(van), ?E4)

- cases:clause(never paint\_test(van), \[inspect(van), never paint\_test(van)\])

### cases:further(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], ?F4)

- cases:further(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\])

### cases:gather(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], ?G4)

- cases:gather(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], "\[\]")

### cases:helps(never blue(van), ?H4)

- cases:helps(never blue(van), \[coating\_test(van), never blue(van), never matte(van)\])
- cases:helps(never blue(van), \[paint\_test(van), never blue(van), never glossy(van)\])

### cases:clause(never blue(van), ?I4)

- cases:clause(never blue(van), \[coating\_test(van), never blue(van), never matte(van)\])
- cases:clause(never blue(van), \[paint\_test(van), never blue(van), never glossy(van)\])

### cases:clause(never coating\_test(van), ?_113)

- cases:clause(never coating\_test(van), \[inspect(van), never coating\_test(van)\])

### cases:clause(never paint\_test(van), ?_113)

- cases:clause(never paint\_test(van), \[inspect(van), never paint\_test(van)\])

### cases:helps(never glossy(van), ?H4)

- cases:helps(never glossy(van), \[coating\_test(van), never green(van), never glossy(van)\])
- cases:helps(never glossy(van), \[paint\_test(van), never blue(van), never glossy(van)\])

### cases:clause(never glossy(van), ?K4)

- cases:clause(never glossy(van), \[coating\_test(van), never green(van), never glossy(van)\])
- cases:clause(never glossy(van), \[paint\_test(van), never blue(van), never glossy(van)\])

### cases:helps(never green(van), ?H4)

- cases:helps(never green(van), \[paint\_test(van), never green(van), never matte(van)\])
- cases:helps(never green(van), \[coating\_test(van), never green(van), never glossy(van)\])

### cases:clause(never green(van), ?L4)

- cases:clause(never green(van), \[paint\_test(van), never green(van), never matte(van)\])
- cases:clause(never green(van), \[coating\_test(van), never green(van), never glossy(van)\])

### cases:helps(never matte(van), ?H4)

- cases:helps(never matte(van), \[paint\_test(van), never green(van), never matte(van)\])
- cases:helps(never matte(van), \[coating\_test(van), never blue(van), never matte(van)\])

### cases:clause(never matte(van), ?M4)

- cases:clause(never matte(van), \[paint\_test(van), never green(van), never matte(van)\])
- cases:clause(never matte(van), \[coating\_test(van), never blue(van), never matte(van)\])

### cases:further("\[\]", \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van), never blue(van), never glossy(van), never green(van), never matte(van)\], "\[\]", ?N4)

- cases:further("\[\]", \[never inspect(van), inspect(van), coating\_test(van), paint\_test(van), blue(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van), never blue(van), never glossy(van), never green(van), never matte(van)\], "\[\]", "\[\]")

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

- cases:search(`set(c(never(struct('$md:coating_test', 'van'))), c(never(struct('$md:paint_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:step(\[never coating\_test(van), never paint\_test(van)\], `set(c(never(struct('$md:coating_test', 'van'))), c(never(struct('$md:paint_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?P4)

- cases:step(\[never coating\_test(van), never paint\_test(van)\], `set(c(never(struct('$md:coating_test', 'van'))), c(never(struct('$md:paint_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:clash(\[never coating\_test(van), never paint\_test(van)\])

No.

### cases:branch(\[never coating\_test(van), never paint\_test(van)\], `set(c(never(struct('$md:coating_test', 'van'))), c(never(struct('$md:paint_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?Q4)

- cases:branch(\[never coating\_test(van), never paint\_test(van)\], `set(c(never(struct('$md:coating_test', 'van'))), c(never(struct('$md:paint_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:search(`set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?R4)

- cases:search(`set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?S4)

- cases:step("\[\]", `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:branch(\[never blue(van)\], `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?T4)

- cases:branch(\[never blue(van)\], `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:search(`set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?U4)

- cases:search(`set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:step(\[green(van)\], `set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?V4)

- cases:step(\[green(van)\], `set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:clash(\[green(van)\])

No.

### cases:branch(\[green(van)\], `set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?W4)

- cases:branch(\[green(van)\], `set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:search(`set(c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?X4)

- cases:search(`set(c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:step(\[never glossy(van), never matte(van)\], `set(c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?Y4)

- cases:step(\[never glossy(van), never matte(van)\], `set(c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:clash(\[never glossy(van), never matte(van)\])

No.

### cases:branch(\[never glossy(van), never matte(van)\], `set(c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?Z4)

- cases:branch(\[never glossy(van), never matte(van)\], `set(c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:record(none, \[never glossy(van), never matte(van)\], ?A5)

- cases:record(none, \[never glossy(van), never matte(van)\], none)

### cases:record(none, \[green(van)\], ?B5)

- cases:record(none, \[green(van)\], none)

### cases:record(none, \[never blue(van)\], ?C5)

- cases:record(none, \[never blue(van)\], none)

### cases:otherwise(none, never blue(van), `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?D5)

- cases:otherwise(none, never blue(van), `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:branch(\[blue(van)\], `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?E5)

- cases:branch(\[blue(van)\], `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:search(`set(c(never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?F5)

- cases:search(`set(c(never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:step(\[never glossy(van), never matte(van)\], `set(c(never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?G5)

- cases:step(\[never glossy(van), never matte(van)\], `set(c(never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:branch(\[never glossy(van), never matte(van)\], `set(c(never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?H5)

- cases:branch(\[never glossy(van), never matte(van)\], `set(c(never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(never(struct('$md:glossy', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

### cases:record(none, \[blue(van)\], ?I5)

- cases:record(none, \[blue(van)\], none)

### cases:record(none, \[never coating\_test(van), never paint\_test(van)\], ?J5)

- cases:record(none, \[never coating\_test(van), never paint\_test(van)\], none)

### cases:record(none, \[never inspect(van)\], none)

Yes.

### cases:relevant(inspect(truck), ?D)

- cases:relevant(inspect(truck), \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

### cases:gather(\[inspect(truck)\], \[never inspect(truck)\], ?K5)

- cases:gather(\[inspect(truck)\], \[never inspect(truck)\], \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

### cases:helps(inspect(truck), ?L5)

- cases:helps(inspect(truck), \[inspect(truck), never blue(truck)\])
- cases:helps(inspect(truck), \[inspect(truck), never texture(truck), never thickness(truck)\])
- cases:helps(inspect(truck), \[inspect(truck), never shine(truck), never adhesion(truck)\])

### cases:settled(inspect(truck))

No.

### cases:clause(inspect(truck), \[inspect(truck)\])

No.

### cases:clause(inspect(truck), ?M5)

- cases:clause(inspect(truck), \[inspect(truck), never blue(truck)\])
- cases:clause(inspect(truck), \[inspect(truck), never texture(truck), never thickness(truck)\])
- cases:clause(inspect(truck), \[inspect(truck), never shine(truck), never adhesion(truck)\])

### cases:settled(never blue(truck))

No.

### cases:clause(never blue(truck), \[never blue(truck)\])

No.

### cases:clause(blue(truck), ?_143)

- cases:clause(blue(truck), \[green(truck), blue(truck)\])

### cases:settled(never texture(truck))

No.

### cases:clause(never texture(truck), \[never texture(truck)\])

No.

### cases:clause(texture(truck), ?_143)

- cases:clause(texture(truck), \[texture(truck), never green(truck), never matte(truck)\])

### cases:settled(never thickness(truck))

No.

### cases:clause(never thickness(truck), \[never thickness(truck)\])

No.

### cases:clause(thickness(truck), ?_143)

- cases:clause(thickness(truck), \[thickness(truck), never green(truck), never matte(truck)\])

### cases:settled(never shine(truck))

No.

### cases:clause(never shine(truck), \[never shine(truck)\])

No.

### cases:clause(shine(truck), ?_143)

- cases:clause(shine(truck), \[shine(truck), never green(truck), never glossy(truck)\])

### cases:settled(never adhesion(truck))

No.

### cases:clause(never adhesion(truck), \[never adhesion(truck)\])

No.

### cases:clause(adhesion(truck), ?_143)

- cases:clause(adhesion(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])

### cases:further(\[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[never inspect(truck), inspect(truck)\], \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\]\], ?O5)

- cases:further(\[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[never inspect(truck), inspect(truck)\], \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\]\], \[\[inspect(truck), never blue(truck)\], \[inspect(truck), never shine(truck), never adhesion(truck)\], \[inspect(truck), never texture(truck), never thickness(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

### cases:gather(\[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[never inspect(truck), inspect(truck)\], ?P5)

- cases:gather(\[adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[never inspect(truck), inspect(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

### cases:helps(adhesion(truck), ?Q5)

- cases:helps(adhesion(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])

### cases:settled(adhesion(truck))

No.

### cases:clause(adhesion(truck), \[adhesion(truck)\])

No.

### cases:clause(adhesion(truck), ?R5)

- cases:clause(adhesion(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])

### cases:settled(never green(truck))

No.

### cases:clause(never green(truck), \[never green(truck)\])

No.

### cases:clause(green(truck), ?_148)

- cases:clause(green(truck), \[green(truck), blue(truck)\])

### cases:settled(never glossy(truck))

No.

### cases:clause(never glossy(truck), \[never glossy(truck)\])

No.

### cases:clause(glossy(truck), ?_148)

- cases:clause(glossy(truck), \[matte(truck), glossy(truck), never green(truck)\])

### cases:helps(blue(truck), ?Q5)

- cases:helps(blue(truck), \[green(truck), blue(truck)\])

### cases:settled(blue(truck))

No.

### cases:clause(blue(truck), \[blue(truck)\])

No.

### cases:clause(blue(truck), ?T5)

- cases:clause(blue(truck), \[green(truck), blue(truck)\])

### cases:settled(green(truck))

No.

### cases:clause(green(truck), \[green(truck)\])

No.

### cases:clause(never green(truck), ?_150)

- cases:clause(never green(truck), \[matte(truck), glossy(truck), never green(truck)\])
- cases:clause(never green(truck), \[texture(truck), never green(truck), never matte(truck)\])
- cases:clause(never green(truck), \[thickness(truck), never green(truck), never matte(truck)\])
- cases:clause(never green(truck), \[shine(truck), never green(truck), never glossy(truck)\])
- cases:clause(never green(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])

### cases:helps(shine(truck), ?Q5)

- cases:helps(shine(truck), \[shine(truck), never green(truck), never glossy(truck)\])

### cases:settled(shine(truck))

No.

### cases:clause(shine(truck), \[shine(truck)\])

No.

### cases:clause(shine(truck), ?V5)

- cases:clause(shine(truck), \[shine(truck), never green(truck), never glossy(truck)\])

### cases:helps(texture(truck), ?Q5)

- cases:helps(texture(truck), \[texture(truck), never green(truck), never matte(truck)\])

### cases:settled(texture(truck))

No.

### cases:clause(texture(truck), \[texture(truck)\])

No.

### cases:clause(texture(truck), ?W5)

- cases:clause(texture(truck), \[texture(truck), never green(truck), never matte(truck)\])

### cases:settled(never matte(truck))

No.

### cases:clause(never matte(truck), \[never matte(truck)\])

No.

### cases:clause(matte(truck), ?_153)

- cases:clause(matte(truck), \[matte(truck), glossy(truck), never green(truck)\])

### cases:helps(thickness(truck), ?Q5)

- cases:helps(thickness(truck), \[thickness(truck), never green(truck), never matte(truck)\])

### cases:settled(thickness(truck))

No.

### cases:clause(thickness(truck), \[thickness(truck)\])

No.

### cases:clause(thickness(truck), ?Y5)

- cases:clause(thickness(truck), \[thickness(truck), never green(truck), never matte(truck)\])

### amounts:upto(14, ?Z5)

- amounts:upto(14, 1)
- amounts:upto(14, 2)
- amounts:upto(14, 3)
- amounts:upto(14, 4)
- amounts:upto(14, 5)
- amounts:upto(14, 6)
- amounts:upto(14, 7)
- amounts:upto(14, 8)
- amounts:upto(14, 9)
- amounts:upto(14, 10)
- amounts:upto(14, 11)
- amounts:upto(14, 12)
- amounts:upto(14, 13)
- amounts:upto(14, 14)

### amounts:upto(13, ?A6)

- amounts:upto(13, 1)
- amounts:upto(13, 2)
- amounts:upto(13, 3)
- amounts:upto(13, 4)
- amounts:upto(13, 5)
- amounts:upto(13, 6)
- amounts:upto(13, 7)
- amounts:upto(13, 8)
- amounts:upto(13, 9)
- amounts:upto(13, 10)
- amounts:upto(13, 11)
- amounts:upto(13, 12)
- amounts:upto(13, 13)

### cases:further(\[glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\], ?B6)

- cases:further(\[glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[green(truck), blue(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\])

### cases:gather(\[glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], ?C6)

- cases:gather(\[glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck)\], \[\[matte(truck), glossy(truck), never green(truck)\]\])

### cases:helps(glossy(truck), ?D6)

- cases:helps(glossy(truck), \[matte(truck), glossy(truck), never green(truck)\])

### cases:settled(glossy(truck))

No.

### cases:clause(glossy(truck), \[glossy(truck)\])

No.

### cases:clause(glossy(truck), ?E6)

- cases:clause(glossy(truck), \[matte(truck), glossy(truck), never green(truck)\])

### cases:settled(matte(truck))

No.

### cases:clause(matte(truck), \[matte(truck)\])

No.

### cases:clause(never matte(truck), ?_161)

- cases:clause(never matte(truck), \[texture(truck), never green(truck), never matte(truck)\])
- cases:clause(never matte(truck), \[thickness(truck), never green(truck), never matte(truck)\])

### cases:helps(green(truck), ?D6)

- cases:helps(green(truck), \[green(truck), blue(truck)\])

### cases:clause(green(truck), ?G6)

- cases:clause(green(truck), \[green(truck), blue(truck)\])

### cases:clause(never blue(truck), ?_163)

- cases:clause(never blue(truck), \[inspect(truck), never blue(truck)\])

### cases:helps(matte(truck), ?D6)

- cases:helps(matte(truck), \[matte(truck), glossy(truck), never green(truck)\])

### cases:clause(matte(truck), ?I6)

- cases:clause(matte(truck), \[matte(truck), glossy(truck), never green(truck)\])

### cases:clause(never glossy(truck), ?_165)

- cases:clause(never glossy(truck), \[shine(truck), never green(truck), never glossy(truck)\])
- cases:clause(never glossy(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])

### cases:helps(never adhesion(truck), ?D6)

No answers.

### cases:clause(never adhesion(truck), ?K6)

- cases:clause(never adhesion(truck), \[inspect(truck), never shine(truck), never adhesion(truck)\])

### cases:clause(never inspect(truck), ?_167)

No answers.

### cases:helps(never blue(truck), ?D6)

No answers.

### cases:clause(never blue(truck), ?M6)

- cases:clause(never blue(truck), \[inspect(truck), never blue(truck)\])

### cases:helps(never green(truck), ?D6)

- cases:helps(never green(truck), \[matte(truck), glossy(truck), never green(truck)\])
- cases:helps(never green(truck), \[texture(truck), never green(truck), never matte(truck)\])
- cases:helps(never green(truck), \[thickness(truck), never green(truck), never matte(truck)\])
- cases:helps(never green(truck), \[shine(truck), never green(truck), never glossy(truck)\])
- cases:helps(never green(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])

### cases:clause(never green(truck), ?N6)

- cases:clause(never green(truck), \[matte(truck), glossy(truck), never green(truck)\])
- cases:clause(never green(truck), \[texture(truck), never green(truck), never matte(truck)\])
- cases:clause(never green(truck), \[thickness(truck), never green(truck), never matte(truck)\])
- cases:clause(never green(truck), \[shine(truck), never green(truck), never glossy(truck)\])
- cases:clause(never green(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])

### cases:clause(never texture(truck), ?_170)

- cases:clause(never texture(truck), \[inspect(truck), never texture(truck), never thickness(truck)\])

### cases:clause(never thickness(truck), ?_170)

- cases:clause(never thickness(truck), \[inspect(truck), never texture(truck), never thickness(truck)\])

### cases:clause(never shine(truck), ?_170)

- cases:clause(never shine(truck), \[inspect(truck), never shine(truck), never adhesion(truck)\])

### cases:clause(never adhesion(truck), ?_170)

- cases:clause(never adhesion(truck), \[inspect(truck), never shine(truck), never adhesion(truck)\])

### cases:helps(never shine(truck), ?D6)

No answers.

### cases:clause(never shine(truck), ?P6)

- cases:clause(never shine(truck), \[inspect(truck), never shine(truck), never adhesion(truck)\])

### cases:helps(never texture(truck), ?D6)

No answers.

### cases:clause(never texture(truck), ?Q6)

- cases:clause(never texture(truck), \[inspect(truck), never texture(truck), never thickness(truck)\])

### cases:helps(never thickness(truck), ?D6)

No answers.

### cases:clause(never thickness(truck), ?R6)

- cases:clause(never thickness(truck), \[inspect(truck), never texture(truck), never thickness(truck)\])

### amounts:upto(16, ?S6)

- amounts:upto(16, 1)
- amounts:upto(16, 2)
- amounts:upto(16, 3)
- amounts:upto(16, 4)
- amounts:upto(16, 5)
- amounts:upto(16, 6)
- amounts:upto(16, 7)
- amounts:upto(16, 8)
- amounts:upto(16, 9)
- amounts:upto(16, 10)
- amounts:upto(16, 11)
- amounts:upto(16, 12)
- amounts:upto(16, 13)
- amounts:upto(16, 14)
- amounts:upto(16, 15)
- amounts:upto(16, 16)

### amounts:upto(15, ?T6)

- amounts:upto(15, 1)
- amounts:upto(15, 2)
- amounts:upto(15, 3)
- amounts:upto(15, 4)
- amounts:upto(15, 5)
- amounts:upto(15, 6)
- amounts:upto(15, 7)
- amounts:upto(15, 8)
- amounts:upto(15, 9)
- amounts:upto(15, 10)
- amounts:upto(15, 11)
- amounts:upto(15, 12)
- amounts:upto(15, 13)
- amounts:upto(15, 14)
- amounts:upto(15, 15)

### cases:further(\[never glossy(truck), never matte(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[\[matte(truck), glossy(truck), never green(truck)\]\], ?U6)

- cases:further(\[never glossy(truck), never matte(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[\[matte(truck), glossy(truck), never green(truck)\]\], \[\[matte(truck), glossy(truck), never green(truck)\]\])

### cases:gather(\[never glossy(truck), never matte(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], ?V6)

- cases:gather(\[never glossy(truck), never matte(truck)\], \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck)\], "\[\]")

### cases:helps(never glossy(truck), ?W6)

- cases:helps(never glossy(truck), \[shine(truck), never green(truck), never glossy(truck)\])
- cases:helps(never glossy(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])

### cases:clause(never glossy(truck), ?X6)

- cases:clause(never glossy(truck), \[shine(truck), never green(truck), never glossy(truck)\])
- cases:clause(never glossy(truck), \[adhesion(truck), never green(truck), never glossy(truck)\])

### cases:helps(never matte(truck), ?W6)

- cases:helps(never matte(truck), \[texture(truck), never green(truck), never matte(truck)\])
- cases:helps(never matte(truck), \[thickness(truck), never green(truck), never matte(truck)\])

### cases:clause(never matte(truck), ?Y6)

- cases:clause(never matte(truck), \[texture(truck), never green(truck), never matte(truck)\])
- cases:clause(never matte(truck), \[thickness(truck), never green(truck), never matte(truck)\])

### cases:further("\[\]", \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck), never glossy(truck), never matte(truck)\], "\[\]", ?Z6)

- cases:further("\[\]", \[never inspect(truck), inspect(truck), adhesion(truck), blue(truck), shine(truck), texture(truck), thickness(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never blue(truck), never green(truck), never shine(truck), never texture(truck), never thickness(truck), never glossy(truck), never matte(truck)\], "\[\]", "\[\]")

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

- cases:search(`set(c(never(struct('$md:blue', 'truck'))), c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, none)

### cases:step(\[never blue(truck)\], `set(c(never(struct('$md:blue', 'truck'))), c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, ?B7)

- cases:step(\[never blue(truck)\], `set(c(never(struct('$md:blue', 'truck'))), c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, none)

### cases:clash(\[never blue(truck)\])

No.

### cases:branch(\[never blue(truck)\], `set(c(never(struct('$md:blue', 'truck'))), c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, ?C7)

- cases:branch(\[never blue(truck)\], `set(c(never(struct('$md:blue', 'truck'))), c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, none)

### cases:search(`set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, ?D7)

- cases:search(`set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, none)

### cases:step(\[green(truck)\], `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, ?E7)

- cases:step(\[green(truck)\], `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, none)

### cases:clash(\[green(truck)\])

No.

### cases:branch(\[green(truck)\], `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, ?F7)

- cases:branch(\[green(truck)\], `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:green', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))))`, none)

### cases:search(`set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?G7)

- cases:search(`set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, none)

### cases:step("\[\]", `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?H7)

- cases:step("\[\]", `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, none)

### cases:branch(\[never shine(truck)\], `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?I7)

- cases:branch(\[never shine(truck)\], `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, none)

### cases:search(`set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?J7)

- cases:search(`set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, none)

### cases:step(\[never glossy(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?K7)

- cases:step(\[never glossy(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, none)

### cases:clash(\[never glossy(truck)\])

No.

### cases:branch(\[never glossy(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?L7)

- cases:branch(\[never glossy(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, none)

### cases:search(`set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck')))`, ?M7)

- cases:search(`set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck')))`, none)

### cases:step(\[matte(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck')))`, ?N7)

- cases:step(\[matte(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck')))`, none)

### cases:clash(\[matte(truck)\])

No.

### cases:branch(\[matte(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck')))`, ?O7)

- cases:branch(\[matte(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck')))`, none)

### cases:search(`set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck')), c(struct('$md:thickness', 'truck')))`, ?P7)

- cases:search(`set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck')), c(struct('$md:thickness', 'truck')))`, none)

### cases:step(\[texture(truck), thickness(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck')), c(struct('$md:thickness', 'truck')))`, ?Q7)

- cases:step(\[texture(truck), thickness(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck')), c(struct('$md:thickness', 'truck')))`, none)

### cases:clash(\[texture(truck), thickness(truck)\])

No.

### cases:branch(\[texture(truck), thickness(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck')), c(struct('$md:thickness', 'truck')))`, ?R7)

- cases:branch(\[texture(truck), thickness(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:texture', 'truck')), c(struct('$md:thickness', 'truck')))`, none)

### cases:record(none, \[texture(truck), thickness(truck)\], ?S7)

- cases:record(none, \[texture(truck), thickness(truck)\], none)

### cases:record(none, \[matte(truck)\], ?T7)

- cases:record(none, \[matte(truck)\], none)

### cases:record(none, \[never glossy(truck)\], ?U7)

- cases:record(none, \[never glossy(truck)\], none)

### cases:record(none, \[never shine(truck)\], ?V7)

- cases:record(none, \[never shine(truck)\], none)

### cases:otherwise(none, never shine(truck), `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?W7)

- cases:otherwise(none, never shine(truck), `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, none)

### cases:branch(\[shine(truck)\], `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?X7)

- cases:branch(\[shine(truck)\], `set(c(never(struct('$md:shine', 'truck')), never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, none)

### cases:search(`set(c(never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?Y7)

- cases:search(`set(c(never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, none)

### cases:step(\[never adhesion(truck)\], `set(c(never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?Z7)

- cases:step(\[never adhesion(truck)\], `set(c(never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, none)

### cases:clash(\[never adhesion(truck)\])

No.

### cases:branch(\[never adhesion(truck)\], `set(c(never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?A8)

- cases:branch(\[never adhesion(truck)\], `set(c(never(struct('$md:adhesion', 'truck'))), c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, none)

### cases:search(`set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?B8)

- cases:search(`set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, none)

### cases:step(\[never glossy(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?C8)

- cases:step(\[never glossy(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, none)

### cases:branch(\[never glossy(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, ?D8)

- cases:branch(\[never glossy(truck)\], `set(c(never(struct('$md:texture', 'truck')), never(struct('$md:thickness', 'truck'))), c(never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')))`, none)

### cases:record(none, \[never adhesion(truck)\], ?E8)

- cases:record(none, \[never adhesion(truck)\], none)

### cases:record(none, \[shine(truck)\], ?F8)

- cases:record(none, \[shine(truck)\], none)

### cases:record(none, \[green(truck)\], ?G8)

- cases:record(none, \[green(truck)\], none)

### cases:record(none, \[never blue(truck)\], ?H8)

- cases:record(none, \[never blue(truck)\], none)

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

- cases:possible(paint\_test(beetle))
- cases:possible(paint\_test(van))

### cases:possible(coating\_test(?J8))

- cases:possible(coating\_test(beetle))
- cases:possible(coating\_test(van))

### cases:possible(blue(truck))

Yes.

### cases:possible(matte(truck))

Yes.

### cases:possible(texture(?K8))

- cases:possible(texture(truck))

### cases:possible(thickness(truck))

Yes.

### cases:possible(glossy(truck))

Yes.

### cases:possible(shine(?L8))

- cases:possible(shine(truck))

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

- question 2(beetle, \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])
- question 2(van, \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

### `open_case(struct('$md:coating_test', V8), W8)`

- `open_case(struct('$md:coating_test', 'beetle'), [struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:coating_test', 'beetle'))])`
- `open_case(struct('$md:coating_test', 'van'), [struct('$md:green', 'van'), struct('$md:inspect', 'van'), struct('$md:matte', 'van'), struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:coating_test', 'van')), never(struct('$md:glossy', 'van'))])`

### cases:relevant(coating\_test(beetle), ?X8)

- cases:relevant(coating\_test(beetle), \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:gather(\[coating\_test(beetle)\], \[never coating\_test(beetle)\], ?Y8)

- cases:gather(\[coating\_test(beetle)\], \[never coating\_test(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:further(\[blue(beetle), metallic(beetle), pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\]\], ?Z8)

- cases:further(\[blue(beetle), metallic(beetle), pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\]\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:gather(\[blue(beetle), metallic(beetle), pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle)\], ?A9)

- cases:gather(\[blue(beetle), metallic(beetle), pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\], \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], ?B9)

- cases:further(\[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\], \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:gather(\[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\], ?C9)

- cases:gather(\[never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle)\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:further(\[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], ?D9)

- cases:further(\[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:gather(\[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], ?E9)

- cases:gather(\[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle)\], "\[\]")

### cases:further("\[\]", \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle), glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], "\[\]", ?F9)

- cases:further("\[\]", \[never coating\_test(beetle), coating\_test(beetle), blue(beetle), metallic(beetle), pearl(beetle), never blue(beetle), never green(beetle), never metallic(beetle), never pearl(beetle), glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never coating\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], cases:open(?G9))

- cases:solve(\[\[never coating\_test(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[green(beetle), blue(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], cases:open(\[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]))

### cases:search(`set(c(never(struct('$md:coating_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, cases:open(?H9))

- cases:search(`set(c(never(struct('$md:coating_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, cases:open(\[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]))

### cases:step(\[never coating\_test(beetle)\], `set(c(never(struct('$md:coating_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, cases:open(?I9))

- cases:step(\[never coating\_test(beetle)\], `set(c(never(struct('$md:coating_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, cases:open(\[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]))

### cases:clash(\[never coating\_test(beetle)\])

No.

### cases:branch(\[never coating\_test(beetle)\], `set(c(never(struct('$md:coating_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, cases:open(?J9))

- cases:branch(\[never coating\_test(beetle)\], `set(c(never(struct('$md:coating_test', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, cases:open(\[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]))

### cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?K9)

- cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]))

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?L9)

- cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]))

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?M9)

- cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]))

### cases:search(`set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?N9)

- cases:search(`set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, cases:open(\[green(beetle), matte(beetle), paint\_test(beetle)\]))

### cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?O9)

- cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, cases:open(\[green(beetle), matte(beetle), paint\_test(beetle)\]))

### cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?P9)

- cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, cases:open(\[green(beetle), matte(beetle), paint\_test(beetle)\]))

### cases:search(`set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:matte', 'beetle'))))`, ?Q9)

- cases:search(`set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:matte', 'beetle'))))`, cases:open(\[matte(beetle), paint\_test(beetle)\]))

### cases:step("\[\]", `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:matte', 'beetle'))))`, ?R9)

- cases:step("\[\]", `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:matte', 'beetle'))))`, cases:open(\[matte(beetle), paint\_test(beetle)\]))

### cases:branch(\[matte(beetle)\], `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:matte', 'beetle'))))`, ?S9)

- cases:branch(\[matte(beetle)\], `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:matte', 'beetle'))))`, cases:open(\[matte(beetle), paint\_test(beetle)\]))

### cases:search(`set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle')))`, ?T9)

- cases:search(`set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle')))`, cases:open(\[paint\_test(beetle)\]))

### cases:step(\[paint\_test(beetle)\], `set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle')))`, ?U9)

- cases:step(\[paint\_test(beetle)\], `set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle')))`, cases:open(\[paint\_test(beetle)\]))

### cases:clash(\[paint\_test(beetle)\])

No.

### cases:branch(\[paint\_test(beetle)\], `set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle')))`, ?V9)

- cases:branch(\[paint\_test(beetle)\], `set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle')))`, cases:open(\[paint\_test(beetle)\]))

### cases:search(set, ?W9)

- cases:search(set, cases:open("\[\]"))

### cases:step("\[\]", set, ?X9)

- cases:step("\[\]", set, cases:open("\[\]"))

### cases:record(cases:open("\[\]"), \[paint\_test(beetle)\], ?Y9)

- cases:record(cases:open("\[\]"), \[paint\_test(beetle)\], cases:open(\[paint\_test(beetle)\]))

### cases:record(cases:open(\[paint\_test(beetle)\]), \[matte(beetle)\], ?Z9)

- cases:record(cases:open(\[paint\_test(beetle)\]), \[matte(beetle)\], cases:open(\[matte(beetle), paint\_test(beetle)\]))

### cases:otherwise(cases:open(\[matte(beetle), paint\_test(beetle)\]), matte(beetle), `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:matte', 'beetle'))))`, ?A10)

- cases:otherwise(cases:open(\[matte(beetle), paint\_test(beetle)\]), matte(beetle), `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:matte', 'beetle'))))`, cases:open(\[matte(beetle), paint\_test(beetle)\]))

### cases:record(cases:open(\[matte(beetle), paint\_test(beetle)\]), \[green(beetle)\], ?B10)

- cases:record(cases:open(\[matte(beetle), paint\_test(beetle)\]), \[green(beetle)\], cases:open(\[green(beetle), matte(beetle), paint\_test(beetle)\]))

### cases:record(cases:open(\[green(beetle), matte(beetle), paint\_test(beetle)\]), \[never blue(beetle)\], ?C10)

- cases:record(cases:open(\[green(beetle), matte(beetle), paint\_test(beetle)\]), \[never blue(beetle)\], cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]))

### cases:otherwise(cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]), never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?D10)

- cases:otherwise(cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]), never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]))

### cases:record(cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]), \[never coating\_test(beetle)\], cases:open(?E10))

- cases:record(cases:open(\[never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]), \[never coating\_test(beetle)\], cases:open(\[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]))

### cases:shown(\[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], ?F10)

- cases:shown(\[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

### cases:settled(never inspect(beetle))

No.

### cases:clause(never inspect(beetle), \[never inspect(beetle)\])

No.

### cases:completed(\[inspect(beetle)\], \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], ?G10)

- cases:completed(\[inspect(beetle)\], \[never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

### cases:shown(\[inspect(beetle), never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], ?H10)

- cases:shown(\[inspect(beetle), never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

### cases:clause(never inspect(beetle), ?I10)

No answers.

### cases:completed("\[\]", \[inspect(beetle), never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], ?J10)

- cases:completed("\[\]", \[inspect(beetle), never coating\_test(beetle), never blue(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)\])

### cases:relevant(coating\_test(van), ?X8)

- cases:relevant(coating\_test(van), \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

### cases:gather(\[coating\_test(van)\], \[never coating\_test(van)\], ?K10)

- cases:gather(\[coating\_test(van)\], \[never coating\_test(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

### cases:further(\[blue(van), glossy(van), green(van), matte(van)\], \[never coating\_test(van), coating\_test(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\]\], ?L10)

- cases:further(\[blue(van), glossy(van), green(van), matte(van)\], \[never coating\_test(van), coating\_test(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\]\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

### cases:gather(\[blue(van), glossy(van), green(van), matte(van)\], \[never coating\_test(van), coating\_test(van)\], ?M10)

- cases:gather(\[blue(van), glossy(van), green(van), matte(van)\], \[never coating\_test(van), coating\_test(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

### cases:further(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], ?N10)

- cases:further(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\]\], \[\[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

### cases:gather(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\], ?O10)

- cases:gather(\[never blue(van), never glossy(van), never green(van), never matte(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van)\], \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

### cases:further(\[never paint\_test(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\], \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], ?P10)

- cases:further(\[never paint\_test(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\], \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], \[\[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\])

### cases:gather(\[never paint\_test(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\], ?Q10)

- cases:gather(\[never paint\_test(van)\], \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van)\], "\[\]")

### cases:further("\[\]", \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van), never paint\_test(van)\], "\[\]", ?R10)

- cases:further("\[\]", \[never coating\_test(van), coating\_test(van), blue(van), glossy(van), green(van), matte(van), never blue(van), never glossy(van), never green(van), never matte(van), never paint\_test(van)\], "\[\]", "\[\]")

### cases:solve(\[\[never coating\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], cases:open(?G9))

- cases:solve(\[\[never coating\_test(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[green(van), blue(van)\], \[matte(van), glossy(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], cases:open(\[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]))

### cases:search(`set(c(never(struct('$md:coating_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, cases:open(?S10))

- cases:search(`set(c(never(struct('$md:coating_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, cases:open(\[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]))

### cases:step(\[never coating\_test(van)\], `set(c(never(struct('$md:coating_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, cases:open(?T10))

- cases:step(\[never coating\_test(van)\], `set(c(never(struct('$md:coating_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, cases:open(\[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]))

### cases:clash(\[never coating\_test(van)\])

No.

### cases:branch(\[never coating\_test(van)\], `set(c(never(struct('$md:coating_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, cases:open(?U10))

- cases:branch(\[never coating\_test(van)\], `set(c(never(struct('$md:coating_test', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, cases:open(\[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]))

### cases:search(`set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, ?V10)

- cases:search(`set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]))

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, ?W10)

- cases:step("\[\]", `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]))

### cases:branch(\[never blue(van)\], `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, ?X10)

- cases:branch(\[never blue(van)\], `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]))

### cases:search(`set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, ?Y10)

- cases:search(`set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, cases:open(\[green(van), never glossy(van), matte(van), paint\_test(van)\]))

### cases:step(\[green(van)\], `set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, ?Z10)

- cases:step(\[green(van)\], `set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, cases:open(\[green(van), never glossy(van), matte(van), paint\_test(van)\]))

### cases:branch(\[green(van)\], `set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, ?A11)

- cases:branch(\[green(van)\], `set(c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, cases:open(\[green(van), never glossy(van), matte(van), paint\_test(van)\]))

### cases:search(`set(c(never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, ?B11)

- cases:search(`set(c(never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, cases:open(\[never glossy(van), matte(van), paint\_test(van)\]))

### cases:step(\[never glossy(van)\], `set(c(never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, ?C11)

- cases:step(\[never glossy(van)\], `set(c(never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, cases:open(\[never glossy(van), matte(van), paint\_test(van)\]))

### cases:clash(\[never glossy(van)\])

No.

### cases:branch(\[never glossy(van)\], `set(c(never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, ?D11)

- cases:branch(\[never glossy(van)\], `set(c(never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, cases:open(\[never glossy(van), matte(van), paint\_test(van)\]))

### cases:search(`set(c(struct('$md:matte', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, ?E11)

- cases:search(`set(c(struct('$md:matte', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, cases:open(\[matte(van), paint\_test(van)\]))

### cases:step(\[matte(van)\], `set(c(struct('$md:matte', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, ?F11)

- cases:step(\[matte(van)\], `set(c(struct('$md:matte', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, cases:open(\[matte(van), paint\_test(van)\]))

### cases:clash(\[matte(van)\])

No.

### cases:branch(\[matte(van)\], `set(c(struct('$md:matte', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, ?G11)

- cases:branch(\[matte(van)\], `set(c(struct('$md:matte', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))))`, cases:open(\[matte(van), paint\_test(van)\]))

### cases:search(`set(c(struct('$md:paint_test', 'van')))`, ?H11)

- cases:search(`set(c(struct('$md:paint_test', 'van')))`, cases:open(\[paint\_test(van)\]))

### cases:step(\[paint\_test(van)\], `set(c(struct('$md:paint_test', 'van')))`, ?I11)

- cases:step(\[paint\_test(van)\], `set(c(struct('$md:paint_test', 'van')))`, cases:open(\[paint\_test(van)\]))

### cases:clash(\[paint\_test(van)\])

No.

### cases:branch(\[paint\_test(van)\], `set(c(struct('$md:paint_test', 'van')))`, ?J11)

- cases:branch(\[paint\_test(van)\], `set(c(struct('$md:paint_test', 'van')))`, cases:open(\[paint\_test(van)\]))

### cases:record(cases:open("\[\]"), \[paint\_test(van)\], ?K11)

- cases:record(cases:open("\[\]"), \[paint\_test(van)\], cases:open(\[paint\_test(van)\]))

### cases:record(cases:open(\[paint\_test(van)\]), \[matte(van)\], ?L11)

- cases:record(cases:open(\[paint\_test(van)\]), \[matte(van)\], cases:open(\[matte(van), paint\_test(van)\]))

### cases:record(cases:open(\[matte(van), paint\_test(van)\]), \[never glossy(van)\], ?M11)

- cases:record(cases:open(\[matte(van), paint\_test(van)\]), \[never glossy(van)\], cases:open(\[never glossy(van), matte(van), paint\_test(van)\]))

### cases:record(cases:open(\[never glossy(van), matte(van), paint\_test(van)\]), \[green(van)\], ?N11)

- cases:record(cases:open(\[never glossy(van), matte(van), paint\_test(van)\]), \[green(van)\], cases:open(\[green(van), never glossy(van), matte(van), paint\_test(van)\]))

### cases:record(cases:open(\[green(van), never glossy(van), matte(van), paint\_test(van)\]), \[never blue(van)\], ?O11)

- cases:record(cases:open(\[green(van), never glossy(van), matte(van), paint\_test(van)\]), \[never blue(van)\], cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]))

### cases:otherwise(cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]), never blue(van), `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, ?P11)

- cases:otherwise(cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]), never blue(van), `set(c(never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))))`, cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]))

### cases:record(cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]), \[never coating\_test(van)\], cases:open(?Q11))

- cases:record(cases:open(\[never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]), \[never coating\_test(van)\], cases:open(\[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\]))

### cases:shown(\[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], ?F10)

- cases:shown(\[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

### cases:settled(never inspect(van))

No.

### cases:clause(never inspect(van), \[never inspect(van)\])

No.

### cases:completed(\[inspect(van)\], \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], ?R11)

- cases:completed(\[inspect(van)\], \[never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

### cases:shown(\[inspect(van), never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], ?S11)

- cases:shown(\[inspect(van), never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

### cases:clause(never inspect(van), ?T11)

No answers.

### cases:completed("\[\]", \[inspect(van), never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], ?U11)

- cases:completed("\[\]", \[inspect(van), never coating\_test(van), never blue(van), green(van), never glossy(van), matte(van), paint\_test(van)\], \[green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)\])

### check 1 holds(?V11, ?W11)

- check 1 holds(beetle, compact)
- check 1 holds(van, van)
- check 1 holds(truck, truck)

### certain inspect(beetle)

Yes.

### cases:possible(inspect(beetle))

Yes.

### certain green(beetle)

No.

### cases:relevant(green(beetle), ?X11)

- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?Y11)

- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?Z11)

- cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], ?A12)

- cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:further(\[blue(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never metallic(beetle), never pearl(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], ?B12)

- cases:further(\[blue(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never metallic(beetle), never pearl(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:gather(\[blue(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never metallic(beetle), never pearl(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], ?C12)

- cases:gather(\[blue(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never metallic(beetle), never pearl(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]")

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never metallic(beetle), never pearl(beetle)\], "\[\]", ?D12)

- cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never metallic(beetle), never pearl(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

No.

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

No.

### cases:clash(\[never green(beetle)\])

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

No.

### cases:search(`set(c(struct('$md:blue', 'beetle')), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?E12)

- cases:search(`set(c(struct('$md:blue', 'beetle')), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(\[blue(beetle), coating\_test(beetle), metallic(beetle)\]))

### cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?F12)

- cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(\[blue(beetle), coating\_test(beetle), metallic(beetle)\]))

### cases:clash(\[blue(beetle)\])

No.

### cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?G12)

- cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(\[blue(beetle), coating\_test(beetle), metallic(beetle)\]))

### cases:search(`set(c(struct('$md:coating_test', 'beetle'), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?H12)

- cases:search(`set(c(struct('$md:coating_test', 'beetle'), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, cases:open(\[coating\_test(beetle), metallic(beetle)\]))

### cases:step("\[\]", `set(c(struct('$md:coating_test', 'beetle'), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?I12)

- cases:step("\[\]", `set(c(struct('$md:coating_test', 'beetle'), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, cases:open(\[coating\_test(beetle), metallic(beetle)\]))

### cases:branch(\[coating\_test(beetle)\], `set(c(struct('$md:coating_test', 'beetle'), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?J12)

- cases:branch(\[coating\_test(beetle)\], `set(c(struct('$md:coating_test', 'beetle'), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, cases:open(\[coating\_test(beetle), metallic(beetle)\]))

### cases:search(`set(c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?K12)

- cases:search(`set(c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, cases:open(\[metallic(beetle)\]))

### cases:step("\[\]", `set(c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?L12)

- cases:step("\[\]", `set(c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, cases:open(\[metallic(beetle)\]))

### cases:branch(\[metallic(beetle)\], `set(c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?M12)

- cases:branch(\[metallic(beetle)\], `set(c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, cases:open(\[metallic(beetle)\]))

### cases:record(cases:open("\[\]"), \[metallic(beetle)\], ?N12)

- cases:record(cases:open("\[\]"), \[metallic(beetle)\], cases:open(\[metallic(beetle)\]))

### cases:otherwise(cases:open(\[metallic(beetle)\]), metallic(beetle), `set(c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?O12)

- cases:otherwise(cases:open(\[metallic(beetle)\]), metallic(beetle), `set(c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, cases:open(\[metallic(beetle)\]))

### cases:record(cases:open(\[metallic(beetle)\]), \[coating\_test(beetle)\], ?P12)

- cases:record(cases:open(\[metallic(beetle)\]), \[coating\_test(beetle)\], cases:open(\[coating\_test(beetle), metallic(beetle)\]))

### cases:otherwise(cases:open(\[coating\_test(beetle), metallic(beetle)\]), coating\_test(beetle), `set(c(struct('$md:coating_test', 'beetle'), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, ?Q12)

- cases:otherwise(cases:open(\[coating\_test(beetle), metallic(beetle)\]), coating\_test(beetle), `set(c(struct('$md:coating_test', 'beetle'), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle')))`, cases:open(\[coating\_test(beetle), metallic(beetle)\]))

### cases:record(cases:open(\[coating\_test(beetle), metallic(beetle)\]), \[blue(beetle)\], ?R12)

- cases:record(cases:open(\[coating\_test(beetle), metallic(beetle)\]), \[blue(beetle)\], cases:open(\[blue(beetle), coating\_test(beetle), metallic(beetle)\]))

### cases:record(cases:open(\[blue(beetle), coating\_test(beetle), metallic(beetle)\]), \[never green(beetle)\], none)

No.

### certain blue(beetle)

No.

### cases:relevant(blue(beetle), ?S12)

- cases:relevant(blue(beetle), \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:gather(\[blue(beetle)\], \[never blue(beetle)\], ?T12)

- cases:gather(\[blue(beetle)\], \[never blue(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:further(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?U12)

- cases:further(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:gather(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], ?V12)

- cases:gather(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:further(\[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], \[never blue(beetle), blue(beetle), never green(beetle)\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], ?W12)

- cases:further(\[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], \[never blue(beetle), blue(beetle), never green(beetle)\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[\[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:gather(\[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], \[never blue(beetle), blue(beetle), never green(beetle)\], ?X12)

- cases:gather(\[glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], \[never blue(beetle), blue(beetle), never green(beetle)\], "\[\]")

### cases:further("\[\]", \[never blue(beetle), blue(beetle), never green(beetle), glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], "\[\]", ?Y12)

- cases:further("\[\]", \[never blue(beetle), blue(beetle), never green(beetle), glossy(beetle), green(beetle), matte(beetle), never glossy(beetle), never matte(beetle), never paint\_test(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

No.

### cases:step(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

No.

### cases:clash(\[never blue(beetle)\])

No.

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

No.

### cases:record(cases:open(\[green(beetle), matte(beetle), paint\_test(beetle)\]), \[never blue(beetle)\], none)

No.

### certain inspect(van)

Yes.

### cases:possible(inspect(van))

Yes.

### certain green(van)

No.

### cases:relevant(green(van), ?Z12)

- cases:relevant(green(van), \[\[green(van), blue(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[matte(van), glossy(van)\]\])

### cases:gather(\[green(van)\], \[never green(van)\], ?A13)

- cases:gather(\[green(van)\], \[never green(van)\], \[\[green(van), blue(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[matte(van), glossy(van)\]\])

### cases:further(\[never blue(van)\], \[never green(van), green(van)\], \[\[green(van), blue(van)\]\], ?B13)

- cases:further(\[never blue(van)\], \[never green(van), green(van)\], \[\[green(van), blue(van)\]\], \[\[green(van), blue(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[matte(van), glossy(van)\]\])

### cases:gather(\[never blue(van)\], \[never green(van), green(van)\], ?C13)

- cases:gather(\[never blue(van)\], \[never green(van), green(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[matte(van), glossy(van)\]\])

### cases:further(\[blue(van), glossy(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never green(van), green(van), never blue(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[paint\_test(van), never blue(van), never glossy(van)\]\], ?D13)

- cases:further(\[blue(van), glossy(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never green(van), green(van), never blue(van)\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[paint\_test(van), never blue(van), never glossy(van)\]\], \[\[coating\_test(van), never blue(van), never matte(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[matte(van), glossy(van)\]\])

### cases:gather(\[blue(van), glossy(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never green(van), green(van), never blue(van)\], ?E13)

- cases:gather(\[blue(van), glossy(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never green(van), green(van), never blue(van)\], \[\[matte(van), glossy(van)\]\])

### cases:further(\[never glossy(van), never matte(van)\], \[never green(van), green(van), never blue(van), blue(van), glossy(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[\[matte(van), glossy(van)\]\], ?F13)

- cases:further(\[never glossy(van), never matte(van)\], \[never green(van), green(van), never blue(van), blue(van), glossy(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[\[matte(van), glossy(van)\]\], \[\[matte(van), glossy(van)\]\])

### cases:gather(\[never glossy(van), never matte(van)\], \[never green(van), green(van), never blue(van), blue(van), glossy(van), matte(van), never coating\_test(van), never paint\_test(van)\], ?G13)

- cases:gather(\[never glossy(van), never matte(van)\], \[never green(van), green(van), never blue(van), blue(van), glossy(van), matte(van), never coating\_test(van), never paint\_test(van)\], "\[\]")

### cases:further("\[\]", \[never green(van), green(van), never blue(van), blue(van), glossy(van), matte(van), never coating\_test(van), never paint\_test(van), never glossy(van), never matte(van)\], "\[\]", ?H13)

- cases:further("\[\]", \[never green(van), green(van), never blue(van), blue(van), glossy(van), matte(van), never coating\_test(van), never paint\_test(van), never glossy(van), never matte(van)\], "\[\]", "\[\]")

### cases:solve(\[\[never green(van)\], \[green(van), blue(van)\], \[coating\_test(van), never blue(van), never matte(van)\], \[paint\_test(van), never blue(van), never glossy(van)\], \[matte(van), glossy(van)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:green', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

No.

### cases:step(\[never green(van)\], `set(c(never(struct('$md:green', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

No.

### cases:clash(\[never green(van)\])

No.

### cases:branch(\[never green(van)\], `set(c(never(struct('$md:green', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

No.

### cases:search(`set(c(struct('$md:blue', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?I13)

- cases:search(`set(c(struct('$md:blue', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[blue(van), coating\_test(van), paint\_test(van), matte(van)\]))

### cases:step(\[blue(van)\], `set(c(struct('$md:blue', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?J13)

- cases:step(\[blue(van)\], `set(c(struct('$md:blue', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[blue(van), coating\_test(van), paint\_test(van), matte(van)\]))

### cases:clash(\[blue(van)\])

No.

### cases:branch(\[blue(van)\], `set(c(struct('$md:blue', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?K13)

- cases:branch(\[blue(van)\], `set(c(struct('$md:blue', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:blue', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[blue(van), coating\_test(van), paint\_test(van), matte(van)\]))

### cases:search(`set(c(struct('$md:coating_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?L13)

- cases:search(`set(c(struct('$md:coating_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]))

### cases:step("\[\]", `set(c(struct('$md:coating_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?M13)

- cases:step("\[\]", `set(c(struct('$md:coating_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]))

### cases:branch(\[coating\_test(van)\], `set(c(struct('$md:coating_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?N13)

- cases:branch(\[coating\_test(van)\], `set(c(struct('$md:coating_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]))

### cases:search(`set(c(struct('$md:paint_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?O13)

- cases:search(`set(c(struct('$md:paint_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[paint\_test(van), matte(van)\]))

### cases:step("\[\]", `set(c(struct('$md:paint_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?P13)

- cases:step("\[\]", `set(c(struct('$md:paint_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[paint\_test(van), matte(van)\]))

### cases:branch(\[paint\_test(van)\], `set(c(struct('$md:paint_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?Q13)

- cases:branch(\[paint\_test(van)\], `set(c(struct('$md:paint_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[paint\_test(van), matte(van)\]))

### cases:search(`set(c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?R13)

- cases:search(`set(c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[matte(van)\]))

### cases:step("\[\]", `set(c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?S13)

- cases:step("\[\]", `set(c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[matte(van)\]))

### cases:branch(\[matte(van)\], `set(c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?T13)

- cases:branch(\[matte(van)\], `set(c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[matte(van)\]))

### cases:record(cases:open("\[\]"), \[matte(van)\], ?U13)

- cases:record(cases:open("\[\]"), \[matte(van)\], cases:open(\[matte(van)\]))

### cases:otherwise(cases:open(\[matte(van)\]), matte(van), `set(c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?V13)

- cases:otherwise(cases:open(\[matte(van)\]), matte(van), `set(c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[matte(van)\]))

### cases:record(cases:open(\[matte(van)\]), \[paint\_test(van)\], ?W13)

- cases:record(cases:open(\[matte(van)\]), \[paint\_test(van)\], cases:open(\[paint\_test(van), matte(van)\]))

### cases:otherwise(cases:open(\[paint\_test(van), matte(van)\]), paint\_test(van), `set(c(struct('$md:paint_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?X13)

- cases:otherwise(cases:open(\[paint\_test(van), matte(van)\]), paint\_test(van), `set(c(struct('$md:paint_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[paint\_test(van), matte(van)\]))

### cases:record(cases:open(\[paint\_test(van), matte(van)\]), \[coating\_test(van)\], ?Y13)

- cases:record(cases:open(\[paint\_test(van), matte(van)\]), \[coating\_test(van)\], cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]))

### cases:otherwise(cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]), coating\_test(van), `set(c(struct('$md:coating_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?Z13)

- cases:otherwise(cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]), coating\_test(van), `set(c(struct('$md:coating_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]))

### cases:record(cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]), \[blue(van)\], ?A14)

- cases:record(cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]), \[blue(van)\], cases:open(\[blue(van), coating\_test(van), paint\_test(van), matte(van)\]))

### cases:record(cases:open(\[blue(van), coating\_test(van), paint\_test(van), matte(van)\]), \[never green(van)\], none)

No.

### certain blue(van)

No.

### cases:relevant(blue(van), ?B14)

- cases:relevant(blue(van), \[\[green(van), blue(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[matte(van), glossy(van)\]\])

### cases:gather(\[blue(van)\], \[never blue(van)\], ?C14)

- cases:gather(\[blue(van)\], \[never blue(van)\], \[\[green(van), blue(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[matte(van), glossy(van)\]\])

### cases:further(\[never green(van)\], \[never blue(van), blue(van)\], \[\[green(van), blue(van)\]\], ?D14)

- cases:further(\[never green(van)\], \[never blue(van), blue(van)\], \[\[green(van), blue(van)\]\], \[\[green(van), blue(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[matte(van), glossy(van)\]\])

### cases:gather(\[never green(van)\], \[never blue(van), blue(van)\], ?E14)

- cases:gather(\[never green(van)\], \[never blue(van), blue(van)\], \[\[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[matte(van), glossy(van)\]\])

### cases:further(\[glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never blue(van), blue(van), never green(van)\], \[\[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], ?F14)

- cases:further(\[glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never blue(van), blue(van), never green(van)\], \[\[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\]\], \[\[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[matte(van), glossy(van)\]\])

### cases:gather(\[glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never blue(van), blue(van), never green(van)\], ?G14)

- cases:gather(\[glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[never blue(van), blue(van), never green(van)\], \[\[matte(van), glossy(van)\]\])

### cases:further(\[never glossy(van), never matte(van)\], \[never blue(van), blue(van), never green(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[\[matte(van), glossy(van)\]\], ?H14)

- cases:further(\[never glossy(van), never matte(van)\], \[never blue(van), blue(van), never green(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], \[\[matte(van), glossy(van)\]\], \[\[matte(van), glossy(van)\]\])

### cases:gather(\[never glossy(van), never matte(van)\], \[never blue(van), blue(van), never green(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], ?I14)

- cases:gather(\[never glossy(van), never matte(van)\], \[never blue(van), blue(van), never green(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van)\], "\[\]")

### cases:further("\[\]", \[never blue(van), blue(van), never green(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van), never glossy(van), never matte(van)\], "\[\]", ?J14)

- cases:further("\[\]", \[never blue(van), blue(van), never green(van), glossy(van), green(van), matte(van), never coating\_test(van), never paint\_test(van), never glossy(van), never matte(van)\], "\[\]", "\[\]")

### cases:solve(\[\[never blue(van)\], \[green(van), blue(van)\], \[coating\_test(van), never green(van), never glossy(van)\], \[paint\_test(van), never green(van), never matte(van)\], \[matte(van), glossy(van)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:blue', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

No.

### cases:step(\[never blue(van)\], `set(c(never(struct('$md:blue', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

No.

### cases:clash(\[never blue(van)\])

No.

### cases:branch(\[never blue(van)\], `set(c(never(struct('$md:blue', 'van'))), c(struct('$md:green', 'van'), struct('$md:blue', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, none)

No.

### cases:search(`set(c(struct('$md:green', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?K14)

- cases:search(`set(c(struct('$md:green', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[green(van), coating\_test(van), paint\_test(van), matte(van)\]))

### cases:step(\[green(van)\], `set(c(struct('$md:green', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?L14)

- cases:step(\[green(van)\], `set(c(struct('$md:green', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[green(van), coating\_test(van), paint\_test(van), matte(van)\]))

### cases:branch(\[green(van)\], `set(c(struct('$md:green', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?M14)

- cases:branch(\[green(van)\], `set(c(struct('$md:green', 'van')), c(struct('$md:coating_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:green', 'van')), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[green(van), coating\_test(van), paint\_test(van), matte(van)\]))

### cases:search(`set(c(struct('$md:coating_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?N14)

- cases:search(`set(c(struct('$md:coating_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]))

### cases:step("\[\]", `set(c(struct('$md:coating_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?O14)

- cases:step("\[\]", `set(c(struct('$md:coating_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]))

### cases:branch(\[coating\_test(van)\], `set(c(struct('$md:coating_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?P14)

- cases:branch(\[coating\_test(van)\], `set(c(struct('$md:coating_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]))

### cases:search(`set(c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?Q14)

- cases:search(`set(c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[paint\_test(van), matte(van)\]))

### cases:step("\[\]", `set(c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?R14)

- cases:step("\[\]", `set(c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[paint\_test(van), matte(van)\]))

### cases:branch(\[paint\_test(van)\], `set(c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?S14)

- cases:branch(\[paint\_test(van)\], `set(c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[paint\_test(van), matte(van)\]))

### cases:otherwise(cases:open(\[paint\_test(van), matte(van)\]), paint\_test(van), `set(c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?T14)

- cases:otherwise(cases:open(\[paint\_test(van), matte(van)\]), paint\_test(van), `set(c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[paint\_test(van), matte(van)\]))

### cases:otherwise(cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]), coating\_test(van), `set(c(struct('$md:coating_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, ?U14)

- cases:otherwise(cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]), coating\_test(van), `set(c(struct('$md:coating_test', 'van'), never(struct('$md:glossy', 'van'))), c(struct('$md:paint_test', 'van'), never(struct('$md:matte', 'van'))), c(struct('$md:matte', 'van'), struct('$md:glossy', 'van')))`, cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]))

### cases:record(cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]), \[green(van)\], ?V14)

- cases:record(cases:open(\[coating\_test(van), paint\_test(van), matte(van)\]), \[green(van)\], cases:open(\[green(van), coating\_test(van), paint\_test(van), matte(van)\]))

### cases:record(cases:open(\[green(van), coating\_test(van), paint\_test(van), matte(van)\]), \[never blue(van)\], none)

No.

### certain inspect(truck)

Yes.

### cases:possible(inspect(truck))

Yes.

### certain green(truck)

No.

### cases:relevant(green(truck), ?W14)

- cases:relevant(green(truck), \[\[green(truck), blue(truck)\]\])

### cases:gather(\[green(truck)\], \[never green(truck)\], ?X14)

- cases:gather(\[green(truck)\], \[never green(truck)\], \[\[green(truck), blue(truck)\]\])

### cases:further(\[never blue(truck)\], \[never green(truck), green(truck)\], \[\[green(truck), blue(truck)\]\], ?Y14)

- cases:further(\[never blue(truck)\], \[never green(truck), green(truck)\], \[\[green(truck), blue(truck)\]\], \[\[green(truck), blue(truck)\]\])

### cases:gather(\[never blue(truck)\], \[never green(truck), green(truck)\], ?Z14)

- cases:gather(\[never blue(truck)\], \[never green(truck), green(truck)\], "\[\]")

### cases:further("\[\]", \[never green(truck), green(truck), never blue(truck)\], "\[\]", ?A15)

- cases:further("\[\]", \[never green(truck), green(truck), never blue(truck)\], "\[\]", "\[\]")

### cases:solve(\[\[never green(truck)\], \[green(truck), blue(truck)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:green', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')))`, none)

No.

### cases:step(\[never green(truck)\], `set(c(never(struct('$md:green', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')))`, none)

No.

### cases:clash(\[never green(truck)\])

No.

### cases:branch(\[never green(truck)\], `set(c(never(struct('$md:green', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')))`, none)

No.

### cases:search(`set(c(struct('$md:blue', 'truck')))`, ?B15)

- cases:search(`set(c(struct('$md:blue', 'truck')))`, cases:open(\[blue(truck)\]))

### cases:step(\[blue(truck)\], `set(c(struct('$md:blue', 'truck')))`, ?C15)

- cases:step(\[blue(truck)\], `set(c(struct('$md:blue', 'truck')))`, cases:open(\[blue(truck)\]))

### cases:clash(\[blue(truck)\])

No.

### cases:branch(\[blue(truck)\], `set(c(struct('$md:blue', 'truck')))`, ?D15)

- cases:branch(\[blue(truck)\], `set(c(struct('$md:blue', 'truck')))`, cases:open(\[blue(truck)\]))

### cases:record(cases:open("\[\]"), \[blue(truck)\], ?E15)

- cases:record(cases:open("\[\]"), \[blue(truck)\], cases:open(\[blue(truck)\]))

### cases:record(cases:open(\[blue(truck)\]), \[never green(truck)\], none)

No.

### certain blue(truck)

No.

### cases:relevant(blue(truck), ?F15)

- cases:relevant(blue(truck), \[\[green(truck), blue(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\])

### cases:gather(\[blue(truck)\], \[never blue(truck)\], ?G15)

- cases:gather(\[blue(truck)\], \[never blue(truck)\], \[\[green(truck), blue(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\])

### cases:further(\[never green(truck)\], \[never blue(truck), blue(truck)\], \[\[green(truck), blue(truck)\]\], ?H15)

- cases:further(\[never green(truck)\], \[never blue(truck), blue(truck)\], \[\[green(truck), blue(truck)\]\], \[\[green(truck), blue(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\])

### cases:gather(\[never green(truck)\], \[never blue(truck), blue(truck)\], ?I15)

- cases:gather(\[never green(truck)\], \[never blue(truck), blue(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\])

### cases:further(\[glossy(truck), green(truck), matte(truck), never adhesion(truck), never glossy(truck), never matte(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[never blue(truck), blue(truck), never green(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\], ?J15)

- cases:further(\[glossy(truck), green(truck), matte(truck), never adhesion(truck), never glossy(truck), never matte(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[never blue(truck), blue(truck), never green(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\])

### cases:gather(\[glossy(truck), green(truck), matte(truck), never adhesion(truck), never glossy(truck), never matte(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[never blue(truck), blue(truck), never green(truck)\], ?K15)

- cases:gather(\[glossy(truck), green(truck), matte(truck), never adhesion(truck), never glossy(truck), never matte(truck), never shine(truck), never texture(truck), never thickness(truck)\], \[never blue(truck), blue(truck), never green(truck)\], "\[\]")

### cases:further("\[\]", \[never blue(truck), blue(truck), never green(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never glossy(truck), never matte(truck), never shine(truck), never texture(truck), never thickness(truck)\], "\[\]", ?L15)

- cases:further("\[\]", \[never blue(truck), blue(truck), never green(truck), glossy(truck), green(truck), matte(truck), never adhesion(truck), never glossy(truck), never matte(truck), never shine(truck), never texture(truck), never thickness(truck)\], "\[\]", "\[\]")

### cases:solve(\[\[never blue(truck)\], \[green(truck), blue(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[texture(truck), never green(truck), never matte(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:blue', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, none)

No.

### cases:step(\[never blue(truck)\], `set(c(never(struct('$md:blue', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, none)

No.

### cases:branch(\[never blue(truck)\], `set(c(never(struct('$md:blue', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, none)

No.

### cases:search(`set(c(struct('$md:green', 'truck')), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, ?M15)

- cases:search(`set(c(struct('$md:green', 'truck')), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, cases:open(\[green(truck), adhesion(truck), matte(truck), texture(truck), thickness(truck), shine(truck)\]))

### cases:step(\[green(truck)\], `set(c(struct('$md:green', 'truck')), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, ?N15)

- cases:step(\[green(truck)\], `set(c(struct('$md:green', 'truck')), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, cases:open(\[green(truck), adhesion(truck), matte(truck), texture(truck), thickness(truck), shine(truck)\]))

### cases:branch(\[green(truck)\], `set(c(struct('$md:green', 'truck')), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, ?O15)

- cases:branch(\[green(truck)\], `set(c(struct('$md:green', 'truck')), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, cases:open(\[green(truck), adhesion(truck), matte(truck), texture(truck), thickness(truck), shine(truck)\]))

### cases:search(`set(c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))))`, ?P15)

- cases:search(`set(c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))))`, cases:open(\[adhesion(truck), matte(truck), texture(truck), thickness(truck), shine(truck)\]))

### cases:step("\[\]", `set(c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))))`, ?Q15)

- cases:step("\[\]", `set(c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))))`, cases:open(\[adhesion(truck), matte(truck), texture(truck), thickness(truck), shine(truck)\]))

### cases:branch(\[adhesion(truck)\], `set(c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))))`, ?R15)

- cases:branch(\[adhesion(truck)\], `set(c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))))`, cases:open(\[adhesion(truck), matte(truck), texture(truck), thickness(truck), shine(truck)\]))

### cases:search(`set(c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))))`, ?S15)

- cases:search(`set(c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))))`, cases:open(\[matte(truck), texture(truck), thickness(truck), shine(truck)\]))

### cases:step("\[\]", `set(c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))))`, ?T15)

- cases:step("\[\]", `set(c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))))`, cases:open(\[matte(truck), texture(truck), thickness(truck), shine(truck)\]))

### cases:branch(\[matte(truck)\], `set(c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))))`, ?U15)

- cases:branch(\[matte(truck)\], `set(c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))))`, cases:open(\[matte(truck), texture(truck), thickness(truck), shine(truck)\]))

### cases:search(`set(c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck')), c(struct('$md:thickness', 'truck')))`, ?V15)

- cases:search(`set(c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck')), c(struct('$md:thickness', 'truck')))`, cases:open(\[texture(truck), thickness(truck), shine(truck)\]))

### cases:step(\[texture(truck), thickness(truck)\], `set(c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck')), c(struct('$md:thickness', 'truck')))`, ?W15)

- cases:step(\[texture(truck), thickness(truck)\], `set(c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck')), c(struct('$md:thickness', 'truck')))`, cases:open(\[texture(truck), thickness(truck), shine(truck)\]))

### cases:branch(\[texture(truck), thickness(truck)\], `set(c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck')), c(struct('$md:thickness', 'truck')))`, ?X15)

- cases:branch(\[texture(truck), thickness(truck)\], `set(c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck')), c(struct('$md:thickness', 'truck')))`, cases:open(\[texture(truck), thickness(truck), shine(truck)\]))

### cases:search(`set(c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))))`, ?Y15)

- cases:search(`set(c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))))`, cases:open(\[shine(truck)\]))

### cases:step("\[\]", `set(c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))))`, ?Z15)

- cases:step("\[\]", `set(c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))))`, cases:open(\[shine(truck)\]))

### cases:branch(\[shine(truck)\], `set(c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))))`, ?A16)

- cases:branch(\[shine(truck)\], `set(c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))))`, cases:open(\[shine(truck)\]))

### cases:record(cases:open("\[\]"), \[shine(truck)\], ?B16)

- cases:record(cases:open("\[\]"), \[shine(truck)\], cases:open(\[shine(truck)\]))

### cases:otherwise(cases:open(\[shine(truck)\]), shine(truck), `set(c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))))`, ?C16)

- cases:otherwise(cases:open(\[shine(truck)\]), shine(truck), `set(c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))))`, cases:open(\[shine(truck)\]))

### cases:record(cases:open(\[shine(truck)\]), \[texture(truck), thickness(truck)\], ?D16)

- cases:record(cases:open(\[shine(truck)\]), \[texture(truck), thickness(truck)\], cases:open(\[texture(truck), thickness(truck), shine(truck)\]))

### cases:record(cases:open(\[texture(truck), thickness(truck), shine(truck)\]), \[matte(truck)\], ?E16)

- cases:record(cases:open(\[texture(truck), thickness(truck), shine(truck)\]), \[matte(truck)\], cases:open(\[matte(truck), texture(truck), thickness(truck), shine(truck)\]))

### cases:otherwise(cases:open(\[matte(truck), texture(truck), thickness(truck), shine(truck)\]), matte(truck), `set(c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))))`, ?F16)

- cases:otherwise(cases:open(\[matte(truck), texture(truck), thickness(truck), shine(truck)\]), matte(truck), `set(c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))))`, cases:open(\[matte(truck), texture(truck), thickness(truck), shine(truck)\]))

### cases:record(cases:open(\[matte(truck), texture(truck), thickness(truck), shine(truck)\]), \[adhesion(truck)\], ?G16)

- cases:record(cases:open(\[matte(truck), texture(truck), thickness(truck), shine(truck)\]), \[adhesion(truck)\], cases:open(\[adhesion(truck), matte(truck), texture(truck), thickness(truck), shine(truck)\]))

### cases:otherwise(cases:open(\[adhesion(truck), matte(truck), texture(truck), thickness(truck), shine(truck)\]), adhesion(truck), `set(c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))))`, ?H16)

- cases:otherwise(cases:open(\[adhesion(truck), matte(truck), texture(truck), thickness(truck), shine(truck)\]), adhesion(truck), `set(c(struct('$md:adhesion', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck')), c(struct('$md:shine', 'truck'), never(struct('$md:glossy', 'truck'))), c(struct('$md:texture', 'truck'), never(struct('$md:matte', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:matte', 'truck'))))`, cases:open(\[adhesion(truck), matte(truck), texture(truck), thickness(truck), shine(truck)\]))

### cases:record(cases:open(\[adhesion(truck), matte(truck), texture(truck), thickness(truck), shine(truck)\]), \[green(truck)\], ?I16)

- cases:record(cases:open(\[adhesion(truck), matte(truck), texture(truck), thickness(truck), shine(truck)\]), \[green(truck)\], cases:open(\[green(truck), adhesion(truck), matte(truck), texture(truck), thickness(truck), shine(truck)\]))

### cases:record(cases:open(\[green(truck), adhesion(truck), matte(truck), texture(truck), thickness(truck), shine(truck)\]), \[never blue(truck)\], none)

No.

### check 1 fails(?J16, ?K16)

No answers.

### check 1 holds(beetle, compact)

Yes.

### check 1 holds(van, van)

Yes.

### check 1 holds(truck, truck)

Yes.

### certain paint\_test(beetle)

No.

### cases:possible(paint\_test(beetle))

Yes.

### cases:relevant(paint\_test(beetle), ?L16)

- cases:relevant(paint\_test(beetle), \[\[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:gather(\[paint\_test(beetle)\], \[never paint\_test(beetle)\], ?M16)

- cases:gather(\[paint\_test(beetle)\], \[never paint\_test(beetle)\], \[\[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:further(\[glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], \[\[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], ?N16)

- cases:further(\[glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], \[\[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[\[paint\_test(beetle), never green(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:gather(\[glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], ?O16)

- cases:gather(\[glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\]\], ?P16)

- cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle), never green(beetle)\], \[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), glossy(beetle), green(beetle), matte(beetle)\], ?Q16)

- cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:further(\[blue(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never metallic(beetle), never pearl(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], ?R16)

- cases:further(\[blue(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never metallic(beetle), never pearl(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\], \[\[coating\_test(beetle), never blue(beetle), never metallic(beetle)\], \[coating\_test(beetle), never blue(beetle), never pearl(beetle)\], \[metallic(beetle), pearl(beetle), never blue(beetle)\]\])

### cases:gather(\[blue(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never metallic(beetle), never pearl(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], ?S16)

- cases:gather(\[blue(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never metallic(beetle), never pearl(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], "\[\]")

### cases:further("\[\]", \[never paint\_test(beetle), paint\_test(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), blue(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never metallic(beetle), never pearl(beetle)\], "\[\]", ?T16)

- cases:further("\[\]", \[never paint\_test(beetle), paint\_test(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), blue(beetle), metallic(beetle), pearl(beetle), never coating\_test(beetle), never metallic(beetle), never pearl(beetle)\], "\[\]", "\[\]")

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

### cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?U16)

- cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(\[never green(beetle), blue(beetle), coating\_test(beetle), metallic(beetle)\]))

### cases:step("\[\]", `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?V16)

- cases:step("\[\]", `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(\[never green(beetle), blue(beetle), coating\_test(beetle), metallic(beetle)\]))

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?W16)

- cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(\[never green(beetle), blue(beetle), coating\_test(beetle), metallic(beetle)\]))

### cases:record(cases:open(\[blue(beetle), coating\_test(beetle), metallic(beetle)\]), \[never green(beetle)\], ?X16)

- cases:record(cases:open(\[blue(beetle), coating\_test(beetle), metallic(beetle)\]), \[never green(beetle)\], cases:open(\[never green(beetle), blue(beetle), coating\_test(beetle), metallic(beetle)\]))

### cases:otherwise(cases:open(\[never green(beetle), blue(beetle), coating\_test(beetle), metallic(beetle)\]), never green(beetle), `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?Y16)

- cases:otherwise(cases:open(\[never green(beetle), blue(beetle), coating\_test(beetle), metallic(beetle)\]), never green(beetle), `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:metallic', 'beetle'))), c(struct('$md:coating_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:pearl', 'beetle'))), c(struct('$md:metallic', 'beetle'), struct('$md:pearl', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(\[never green(beetle), blue(beetle), coating\_test(beetle), metallic(beetle)\]))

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

### cases:relevant(texture(truck), ?Z16)

- cases:relevant(texture(truck), \[\[texture(truck), never green(truck), never matte(truck)\], \[green(truck), blue(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\])

### cases:gather(\[texture(truck)\], \[never texture(truck)\], ?A17)

- cases:gather(\[texture(truck)\], \[never texture(truck)\], \[\[texture(truck), never green(truck), never matte(truck)\], \[green(truck), blue(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\])

### cases:further(\[green(truck), matte(truck)\], \[never texture(truck), texture(truck)\], \[\[texture(truck), never green(truck), never matte(truck)\]\], ?B17)

- cases:further(\[green(truck), matte(truck)\], \[never texture(truck), texture(truck)\], \[\[texture(truck), never green(truck), never matte(truck)\]\], \[\[texture(truck), never green(truck), never matte(truck)\], \[green(truck), blue(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\])

### cases:gather(\[green(truck), matte(truck)\], \[never texture(truck), texture(truck)\], ?C17)

- cases:gather(\[green(truck), matte(truck)\], \[never texture(truck), texture(truck)\], \[\[green(truck), blue(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\])

### cases:further(\[never blue(truck), never glossy(truck), never green(truck), never matte(truck)\], \[never texture(truck), texture(truck), green(truck), matte(truck)\], \[\[green(truck), blue(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\], ?D17)

- cases:further(\[never blue(truck), never glossy(truck), never green(truck), never matte(truck)\], \[never texture(truck), texture(truck), green(truck), matte(truck)\], \[\[green(truck), blue(truck)\], \[matte(truck), glossy(truck), never green(truck)\]\], \[\[green(truck), blue(truck)\], \[matte(truck), glossy(truck), never green(truck)\], \[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\])

### cases:gather(\[never blue(truck), never glossy(truck), never green(truck), never matte(truck)\], \[never texture(truck), texture(truck), green(truck), matte(truck)\], ?E17)

- cases:gather(\[never blue(truck), never glossy(truck), never green(truck), never matte(truck)\], \[never texture(truck), texture(truck), green(truck), matte(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\])

### cases:further(\[glossy(truck), never adhesion(truck), never shine(truck), never thickness(truck)\], \[never texture(truck), texture(truck), green(truck), matte(truck), never blue(truck), never glossy(truck), never green(truck), never matte(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\], ?F17)

- cases:further(\[glossy(truck), never adhesion(truck), never shine(truck), never thickness(truck)\], \[never texture(truck), texture(truck), green(truck), matte(truck), never blue(truck), never glossy(truck), never green(truck), never matte(truck)\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\], \[\[adhesion(truck), never green(truck), never glossy(truck)\], \[shine(truck), never green(truck), never glossy(truck)\], \[thickness(truck), never green(truck), never matte(truck)\]\])

### cases:gather(\[glossy(truck), never adhesion(truck), never shine(truck), never thickness(truck)\], \[never texture(truck), texture(truck), green(truck), matte(truck), never blue(truck), never glossy(truck), never green(truck), never matte(truck)\], ?G17)

- cases:gather(\[glossy(truck), never adhesion(truck), never shine(truck), never thickness(truck)\], \[never texture(truck), texture(truck), green(truck), matte(truck), never blue(truck), never glossy(truck), never green(truck), never matte(truck)\], "\[\]")

### cases:further("\[\]", \[never texture(truck), texture(truck), green(truck), matte(truck), never blue(truck), never glossy(truck), never green(truck), never matte(truck), glossy(truck), never adhesion(truck), never shine(truck), never thickness(truck)\], "\[\]", ?H17)

- cases:further("\[\]", \[never texture(truck), texture(truck), green(truck), matte(truck), never blue(truck), never glossy(truck), never green(truck), never matte(truck), glossy(truck), never adhesion(truck), never shine(truck), never thickness(truck)\], "\[\]", "\[\]")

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

### cases:search(`set(c(never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, ?I17)

- cases:search(`set(c(never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, cases:open(\[never green(truck), blue(truck)\]))

### cases:step("\[\]", `set(c(never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, ?J17)

- cases:step("\[\]", `set(c(never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, cases:open(\[never green(truck), blue(truck)\]))

### cases:branch(\[never green(truck)\], `set(c(never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, ?K17)

- cases:branch(\[never green(truck)\], `set(c(never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, cases:open(\[never green(truck), blue(truck)\]))

### cases:record(cases:open(\[blue(truck)\]), \[never green(truck)\], ?L17)

- cases:record(cases:open(\[blue(truck)\]), \[never green(truck)\], cases:open(\[never green(truck), blue(truck)\]))

### cases:otherwise(cases:open(\[never green(truck), blue(truck)\]), never green(truck), `set(c(never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, ?M17)

- cases:otherwise(cases:open(\[never green(truck), blue(truck)\]), never green(truck), `set(c(never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))), c(struct('$md:green', 'truck'), struct('$md:blue', 'truck')), c(struct('$md:matte', 'truck'), struct('$md:glossy', 'truck'), never(struct('$md:green', 'truck'))), c(struct('$md:adhesion', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:shine', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:glossy', 'truck'))), c(struct('$md:thickness', 'truck'), never(struct('$md:green', 'truck')), never(struct('$md:matte', 'truck'))))`, cases:open(\[never green(truck), blue(truck)\]))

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

### `open_case(struct('$md:coating_test', 'truck'), _455)`

No answers.

### cases:possible(coating\_test(truck))

No.
