# Proof in Logic Markdown

## Answers

### certain inspect(?car)

- certain inspect(beetle)

### certain new(?car)

- certain new(beetle)

### certain never old(?car)

- certain never old(beetle)

### open paint\_test(?car)

- open paint\_test(beetle): glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)

## Check results

### car(?car)

- [x] car(beetle)

### certain new(?car)

- [x] certain new(beetle)

## Steps

### question 1(beetle)

Clause 12, line 66:

?car = beetle

- certain inspect(beetle)

### certain inspect(beetle)

Clause 81:

`A` = inspect(beetle), `Cs` = \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\]

- cases:possible(inspect(beetle))
- cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])
- cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], none)

### cases:possible(inspect(beetle))

Clause 36, line 38:

?car = beetle

- cases:possible(paint\_test(beetle))

### cases:possible(paint\_test(beetle))

Clause 34, line 28:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:possible(green(beetle))

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:possible(matte(beetle))

Clause 3, line 21:

?car = beetle

- car(beetle)

### cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 65:

`L` = inspect(beetle), `Cs` = \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `M` = never inspect(beetle), `_#0` = ?A

- `once(or(unify(struct('$md:inspect', 'beetle'), never(never(struct('$md:inspect', 'beetle')))), and(not_unify(struct('$md:inspect', 'beetle'), never(A)), unify(never(struct('$md:inspect', 'beetle')), never(struct('$md:inspect', 'beetle'))))))`
- cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 66:

`Ls` = \[inspect(beetle)\], `Seen` = \[never inspect(beetle)\], `Cs` = \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `All` = `all(struct('$md:inspect', 'beetle'))`, `Old` = `old(never(struct('$md:inspect', 'beetle')))`, `C` = ?B, `_#0` = ?C, `Arity90` = ?D, `I` = ?E, `L` = ?F, `D` = ?G, `_#1` = ?H, `Arity91` = ?I, `J` = ?J, `K` = ?K, `_#2` = ?L, `Arity92` = ?M, `H` = ?N, `S` = ?O, `Cs0` = \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], `All93` = `all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))])`, `Item96` = ?P, `_#3` = ?Q, `Arity98` = ?R, `I94` = ?S, `H95` = ?T, `Before97` = ?U, `New` = \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], `Set` = `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))])`, `_#4` = ?V, `Arity99` = ?W, `_#5` = ?X, `Arity100` = ?Y, `Next` = \[never inspect(beetle), inspect(beetle)\], `Met` = `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))`, `M` = ?Z, `_#6` = ?A1, `Arity101` = ?B1, `_#7` = ?C1, `Arity102` = ?D1, `_#8` = ?E1, `_#9` = ?F1, `Arity104` = ?G1, `I103` = ?H1, `Item103` = ?I1, `Ms0` = \[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'))`, `Item108` = ?J1, `_#10` = ?K1, `Arity110` = ?L1, `I106` = ?M1, `H107` = ?N1, `Before109` = ?O1, `Ms` = \[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\]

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

Clause 68:

`L` = blue(beetle), `Ls` = \[glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle)\], `New` = \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], `Cs` = \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Set` = `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `C` = ?P1, `_#0` = ?Q1, `Arity111` = ?R1, `I` = ?S1, `_#1` = ?T1, `Arity112` = ?U1

- cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `findall(P1, or(and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))]), P1)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), P1))), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

Clause 66:

`Ls` = \[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `All` = `all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'))`, `Old` = `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))`, `C` = ?V1, `_#0` = ?W1, `Arity90` = ?X1, `I` = ?Y1, `L` = ?Z1, `D` = ?A2, `_#1` = ?B2, `Arity91` = ?C2, `J` = ?D2, `K` = ?E2, `_#2` = ?F2, `Arity92` = ?G2, `H` = ?H2, `S` = ?I2, `Cs0` = \[\[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `Item96` = ?J2, `_#3` = ?K2, `Arity98` = ?L2, `I94` = ?M2, `H95` = ?N2, `Before97` = ?O2, `New` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `_#4` = ?P2, `Arity99` = ?Q2, `_#5` = ?R2, `Arity100` = ?S2, `Next` = \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], `Met` = `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'))`, `M` = ?T2, `_#6` = ?U2, `Arity101` = ?V2, `_#7` = ?W2, `Arity102` = ?X2, `_#8` = ?Y2, `_#9` = ?Z2, `Arity104` = ?A3, `I103` = ?B3, `Item103` = ?C3, `Ms0` = \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle), never paint\_test(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle')))`, `Item108` = ?D3, `_#10` = ?E3, `Arity110` = ?F3, `I106` = ?G3, `H107` = ?H3, `Before109` = ?I3, `Ms` = \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\]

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

Clause 68:

`L` = never blue(beetle), `Ls` = \[never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], `New` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `More` = more, `C` = ?J3, `_#0` = ?K3, `Arity111` = ?L3, `I` = ?M3, `_#1` = ?N3, `Arity112` = ?O3

- cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(J3, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), J3)), and(functor('more', N3, O3), struct('amounts:upto', O3, M3), arg(M3, 'more', J3))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], "\[\]")

Clause 66:

`Ls` = \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')))`, `Old` = `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'))`, `C` = ?P3, `_#0` = ?Q3, `Arity90` = ?R3, `I` = ?S3, `L` = ?T3, `D` = ?U3, `_#1` = ?V3, `Arity91` = ?W3, `J` = ?X3, `K` = ?Y3, `_#2` = ?Z3, `Arity92` = ?A4, `H` = ?B4, `S` = ?C4, `Cs0` = "\[\]", `All93` = all, `Item96` = ?D4, `_#3` = ?E4, `Arity98` = ?F4, `I94` = ?G4, `H95` = ?H4, `Before97` = ?I4, `New` = "\[\]", `Set` = set, `_#4` = ?J4, `Arity99` = ?K4, `_#5` = ?L4, `Arity100` = ?M4, `Next` = \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], `Met` = `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle')))`, `M` = ?N4, `_#6` = ?O4, `Arity101` = ?P4, `_#7` = ?Q4, `Arity102` = ?R4, `_#8` = ?S4, `_#9` = ?T4, `Arity104` = ?U4, `I103` = ?V4, `Item103` = ?W4, `Ms0` = "\[\]", `All105` = all, `Item108` = ?X4, `_#10` = ?Y4, `Arity110` = ?Z4, `I106` = ?A5, `H107` = ?B5, `Before109` = ?C5, `Ms` = "\[\]"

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

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:possible(glossy(beetle))

Clause 3, line 21:

?car = beetle

- car(beetle)

### cases:possible(old(beetle))

Clause 11, line 60:

?car = beetle

- car(beetle)

### cases:possible(new(beetle))

Clause 11, line 60:

?car = beetle

- car(beetle)

### cases:possible(rusty(beetle))

Clause 39, line 56:

?car = beetle

- cases:possible(old(beetle))

### cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:clause(matte(beetle), \[matte(beetle), glossy(beetle)\])

Clause 3, line 21:

?car = beetle

- car(beetle)

### cases:clause(glossy(beetle), \[matte(beetle), glossy(beetle)\])

Clause 3, line 21:

?car = beetle

- car(beetle)

### cases:clause(old(beetle), \[old(beetle), new(beetle)\])

Clause 11, line 60:

?car = beetle

- car(beetle)

### cases:clause(new(beetle), \[old(beetle), new(beetle)\])

Clause 11, line 60:

?car = beetle

- car(beetle)

### cases:clause(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

Clause 34, line 28:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(never green(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

Clause 34, line 28:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(never matte(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

Clause 34, line 28:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(matte(beetle))

### cases:clause(paint\_test(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

Clause 35, line 33:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never blue(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

Clause 35, line 33:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never glossy(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

Clause 35, line 33:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(glossy(beetle))

### cases:clause(inspect(beetle), \[inspect(beetle), never paint\_test(beetle)\])

Clause 36, line 38:

?car = beetle

- cases:possible(paint\_test(beetle))

### cases:clause(never paint\_test(beetle), \[inspect(beetle), never paint\_test(beetle)\])

Clause 36, line 38:

?car = beetle

- cases:possible(paint\_test(beetle))

### cases:clause(inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 37, line 42:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 37, line 42:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(never glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

Clause 37, line 42:

?car = beetle

- cases:possible(green(beetle))
- cases:possible(glossy(beetle))

### cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 38, line 47:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 38, line 47:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(never matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

Clause 38, line 47:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(matte(beetle))

### cases:clause(rusty(beetle), \[rusty(beetle), never old(beetle)\])

Clause 39, line 56:

?car = beetle

- cases:possible(old(beetle))

### cases:clause(never old(beetle), \[rusty(beetle), never old(beetle)\])

Clause 39, line 56:

?car = beetle

- cases:possible(old(beetle))

### never rusty(beetle)

Clause 57:

`A1` = beetle

- never rusty(beetle)

### cases:denial(rusty(beetle))

Clause 57:

`A1` = beetle

- never rusty(beetle)

### question 2(beetle)

Clause 14, line 67:

?car = beetle

- certain new(beetle)

### certain new(beetle)

Clause 81:

`A` = new(beetle), `Cs` = \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\]

- cases:possible(new(beetle))
- cases:relevant(new(beetle), \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])
- cases:solve(\[\[never new(beetle)\], \[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], none)

### cases:relevant(new(beetle), \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 65:

`L` = new(beetle), `Cs` = \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], `M` = never new(beetle), `_#0` = ?D5

- `once(or(unify(struct('$md:new', 'beetle'), never(never(struct('$md:new', 'beetle')))), and(not_unify(struct('$md:new', 'beetle'), never(D5)), unify(never(struct('$md:new', 'beetle')), never(struct('$md:new', 'beetle'))))))`
- cases:gather(\[new(beetle)\], \[never new(beetle)\], \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:gather(\[new(beetle)\], \[never new(beetle)\], \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 66:

`Ls` = \[new(beetle)\], `Seen` = \[never new(beetle)\], `Cs` = \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], `All` = `all(struct('$md:new', 'beetle'))`, `Old` = `old(never(struct('$md:new', 'beetle')))`, `C` = ?E5, `_#0` = ?F5, `Arity90` = ?G5, `I` = ?H5, `L` = ?I5, `D` = ?J5, `_#1` = ?K5, `Arity91` = ?L5, `J` = ?M5, `K` = ?N5, `_#2` = ?O5, `Arity92` = ?P5, `H` = ?Q5, `S` = ?R5, `Cs0` = \[\[old(beetle), new(beetle)\]\], `All93` = `all([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')])`, `Item96` = ?S5, `_#3` = ?T5, `Arity98` = ?U5, `I94` = ?V5, `H95` = ?W5, `Before97` = ?X5, `New` = \[\[old(beetle), new(beetle)\]\], `Set` = `set([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')])`, `_#4` = ?Y5, `Arity99` = ?Z5, `_#5` = ?A6, `Arity100` = ?B6, `Next` = \[never new(beetle), new(beetle)\], `Met` = `met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'))`, `M` = ?C6, `_#6` = ?D6, `Arity101` = ?E6, `_#7` = ?F6, `Arity102` = ?G6, `_#8` = ?H6, `_#9` = ?I6, `Arity104` = ?J6, `I103` = ?K6, `Item103` = ?L6, `Ms0` = \[never old(beetle)\], `All105` = `all(never(struct('$md:old', 'beetle')))`, `Item108` = ?M6, `_#10` = ?N6, `Arity110` = ?O6, `I106` = ?P6, `H107` = ?Q6, `Before109` = ?R6, `Ms` = \[never old(beetle)\]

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

Clause 68:

`L` = never old(beetle), `Ls` = "\[\]", `Seen` = \[never new(beetle), new(beetle)\], `New` = \[\[old(beetle), new(beetle)\]\], `Cs` = \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], `Rest` = \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], `Set` = `set([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')])`, `More` = `more([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))])`, `C` = ?S6, `_#0` = ?T6, `Arity111` = ?U6, `I` = ?V6, `_#1` = ?W6, `Arity112` = ?X6

- cases:gather(\[never old(beetle)\], \[never new(beetle), new(beetle)\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])
- `univ(set([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]), ['set', [struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]])`
- `univ(more([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))]), ['more', [struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))]])`
- `findall(S6, or(and(functor(set([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]), T6, U6), struct('amounts:upto', U6, V6), arg(V6, set([struct('$md:old', 'beetle'), struct('$md:new', 'beetle')]), S6)), and(functor(more([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))]), W6, X6), struct('amounts:upto', X6, V6), arg(V6, more([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))]), S6))), [[struct('$md:old', 'beetle'), struct('$md:new', 'beetle')], [struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))]])`

### cases:gather(\[never old(beetle)\], \[never new(beetle), new(beetle)\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 66:

`Ls` = \[never old(beetle)\], `Seen` = \[never new(beetle), new(beetle)\], `Cs` = \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], `All` = `all(never(struct('$md:old', 'beetle')))`, `Old` = `old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'))`, `C` = ?Y6, `_#0` = ?Z6, `Arity90` = ?A7, `I` = ?B7, `L` = ?C7, `D` = ?D7, `_#1` = ?E7, `Arity91` = ?F7, `J` = ?G7, `K` = ?H7, `_#2` = ?I7, `Arity92` = ?J7, `H` = ?K7, `S` = ?L7, `Cs0` = \[\[rusty(beetle), never old(beetle)\]\], `All93` = `all([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))])`, `Item96` = ?M7, `_#3` = ?N7, `Arity98` = ?O7, `I94` = ?P7, `H95` = ?Q7, `Before97` = ?R7, `New` = \[\[rusty(beetle), never old(beetle)\]\], `Set` = `set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))])`, `_#4` = ?S7, `Arity99` = ?T7, `_#5` = ?U7, `Arity100` = ?V7, `Next` = \[never new(beetle), new(beetle), never old(beetle)\], `Met` = `met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')))`, `M` = ?W7, `_#6` = ?X7, `Arity101` = ?Y7, `_#7` = ?Z7, `Arity102` = ?A8, `_#8` = ?B8, `_#9` = ?C8, `Arity104` = ?D8, `I103` = ?E8, `Item103` = ?F8, `Ms0` = \[old(beetle), never rusty(beetle)\], `All105` = `all(struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle')))`, `Item108` = ?G8, `_#10` = ?H8, `Arity110` = ?I8, `I106` = ?J8, `H107` = ?K8, `Before109` = ?L8, `Ms` = \[old(beetle), never rusty(beetle)\]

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

Clause 68:

`L` = old(beetle), `Ls` = \[never rusty(beetle)\], `Seen` = \[never new(beetle), new(beetle), never old(beetle)\], `New` = \[\[rusty(beetle), never old(beetle)\]\], `Cs` = \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], `Rest` = \[\[never rusty(beetle)\]\], `Set` = `set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))])`, `More` = `more([never(struct('$md:rusty', 'beetle'))])`, `C` = ?M8, `_#0` = ?N8, `Arity111` = ?O8, `I` = ?P8, `_#1` = ?Q8, `Arity112` = ?R8

- cases:gather(\[old(beetle), never rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle)\], \[\[never rusty(beetle)\]\])
- `univ(set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), ['set', [struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]])`
- `univ(more([never(struct('$md:rusty', 'beetle'))]), ['more', [never(struct('$md:rusty', 'beetle'))]])`
- `findall(M8, or(and(functor(set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), N8, O8), struct('amounts:upto', O8, P8), arg(P8, set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), M8)), and(functor(more([never(struct('$md:rusty', 'beetle'))]), Q8, R8), struct('amounts:upto', R8, P8), arg(P8, more([never(struct('$md:rusty', 'beetle'))]), M8))), [[struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))]])`

### cases:gather(\[old(beetle), never rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle)\], \[\[never rusty(beetle)\]\])

Clause 66:

`Ls` = \[old(beetle), never rusty(beetle)\], `Seen` = \[never new(beetle), new(beetle), never old(beetle)\], `Cs` = \[\[never rusty(beetle)\]\], `All` = `all(struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle')))`, `Old` = `old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')))`, `C` = ?S8, `_#0` = ?T8, `Arity90` = ?U8, `I` = ?V8, `L` = ?W8, `D` = ?X8, `_#1` = ?Y8, `Arity91` = ?Z8, `J` = ?A9, `K` = ?B9, `_#2` = ?C9, `Arity92` = ?D9, `H` = ?E9, `S` = ?F9, `Cs0` = \[\[never rusty(beetle)\]\], `All93` = `all([never(struct('$md:rusty', 'beetle'))])`, `Item96` = ?G9, `_#3` = ?H9, `Arity98` = ?I9, `I94` = ?J9, `H95` = ?K9, `Before97` = ?L9, `New` = \[\[never rusty(beetle)\]\], `Set` = `set([never(struct('$md:rusty', 'beetle'))])`, `_#4` = ?M9, `Arity99` = ?N9, `_#5` = ?O9, `Arity100` = ?P9, `Next` = \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\], `Met` = `met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle')))`, `M` = ?Q9, `_#6` = ?R9, `Arity101` = ?S9, `_#7` = ?T9, `Arity102` = ?U9, `_#8` = ?V9, `_#9` = ?W9, `Arity104` = ?X9, `I103` = ?Y9, `Item103` = ?Z9, `Ms0` = \[rusty(beetle)\], `All105` = `all(struct('$md:rusty', 'beetle'))`, `Item108` = ?A10, `_#10` = ?B10, `Arity110` = ?C10, `I106` = ?D10, `H107` = ?E10, `Before109` = ?F10, `Ms` = \[rusty(beetle)\]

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

Clause 68:

`L` = rusty(beetle), `Ls` = "\[\]", `Seen` = \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\], `New` = \[\[never rusty(beetle)\]\], `Cs` = \[\[never rusty(beetle)\]\], `Rest` = "\[\]", `Set` = `set([never(struct('$md:rusty', 'beetle'))])`, `More` = more, `C` = ?G10, `_#0` = ?H10, `Arity111` = ?I10, `I` = ?J10, `_#1` = ?K10, `Arity112` = ?L10

- cases:gather(\[rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\], "\[\]")
- `univ(set([never(struct('$md:rusty', 'beetle'))]), ['set', [never(struct('$md:rusty', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(G10, or(and(functor(set([never(struct('$md:rusty', 'beetle'))]), H10, I10), struct('amounts:upto', I10, J10), arg(J10, set([never(struct('$md:rusty', 'beetle'))]), G10)), and(functor('more', K10, L10), struct('amounts:upto', L10, J10), arg(J10, 'more', G10))), [[never(struct('$md:rusty', 'beetle'))]])`

### cases:gather(\[rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\], "\[\]")

Clause 66:

`Ls` = \[rusty(beetle)\], `Seen` = \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\], `Cs` = "\[\]", `All` = `all(struct('$md:rusty', 'beetle'))`, `Old` = `old(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle')))`, `C` = ?M10, `_#0` = ?N10, `Arity90` = ?O10, `I` = ?P10, `L` = ?Q10, `D` = ?R10, `_#1` = ?S10, `Arity91` = ?T10, `J` = ?U10, `K` = ?V10, `_#2` = ?W10, `Arity92` = ?X10, `H` = ?Y10, `S` = ?Z10, `Cs0` = "\[\]", `All93` = all, `Item96` = ?A11, `_#3` = ?B11, `Arity98` = ?C11, `I94` = ?D11, `H95` = ?E11, `Before97` = ?F11, `New` = "\[\]", `Set` = set, `_#4` = ?G11, `Arity99` = ?H11, `_#5` = ?I11, `Arity100` = ?J11, `Next` = \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle), rusty(beetle)\], `Met` = `met(never(struct('$md:new', 'beetle')), struct('$md:new', 'beetle'), never(struct('$md:old', 'beetle')), struct('$md:old', 'beetle'), never(struct('$md:rusty', 'beetle')), struct('$md:rusty', 'beetle'))`, `M` = ?K11, `_#6` = ?L11, `Arity101` = ?M11, `_#7` = ?N11, `Arity102` = ?O11, `_#8` = ?P11, `_#9` = ?Q11, `Arity104` = ?R11, `I103` = ?S11, `Item103` = ?T11, `Ms0` = "\[\]", `All105` = all, `Item108` = ?U11, `_#10` = ?V11, `Arity110` = ?W11, `I106` = ?X11, `H107` = ?Y11, `Before109` = ?Z11, `Ms` = "\[\]"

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

Clause 16, line 68:

?car = beetle

- certain never old(beetle)

### certain never old(beetle)

Clause 82:

`A` = old(beetle), `Cs` = \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\]

- cases:possible(old(beetle))
- cases:relevant(never old(beetle), \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])
- cases:solve(\[\[old(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], none)

### cases:relevant(never old(beetle), \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 65:

`L` = never old(beetle), `Cs` = \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], `M` = old(beetle), `_#0` = ?A12

- `once(or(unify(never(struct('$md:old', 'beetle')), never(struct('$md:old', 'beetle'))), and(not_unify(never(struct('$md:old', 'beetle')), never(A12)), unify(struct('$md:old', 'beetle'), never(never(struct('$md:old', 'beetle')))))))`
- cases:gather(\[never old(beetle)\], \[old(beetle)\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:gather(\[never old(beetle)\], \[old(beetle)\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

Clause 66:

`Ls` = \[never old(beetle)\], `Seen` = \[old(beetle)\], `Cs` = \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], `All` = `all(never(struct('$md:old', 'beetle')))`, `Old` = `old(struct('$md:old', 'beetle'))`, `C` = ?B12, `_#0` = ?C12, `Arity90` = ?D12, `I` = ?E12, `L` = ?F12, `D` = ?G12, `_#1` = ?H12, `Arity91` = ?I12, `J` = ?J12, `K` = ?K12, `_#2` = ?L12, `Arity92` = ?M12, `H` = ?N12, `S` = ?O12, `Cs0` = \[\[rusty(beetle), never old(beetle)\]\], `All93` = `all([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))])`, `Item96` = ?P12, `_#3` = ?Q12, `Arity98` = ?R12, `I94` = ?S12, `H95` = ?T12, `Before97` = ?U12, `New` = \[\[rusty(beetle), never old(beetle)\]\], `Set` = `set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))])`, `_#4` = ?V12, `Arity99` = ?W12, `_#5` = ?X12, `Arity100` = ?Y12, `Next` = \[old(beetle), never old(beetle)\], `Met` = `met(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')))`, `M` = ?Z12, `_#6` = ?A13, `Arity101` = ?B13, `_#7` = ?C13, `Arity102` = ?D13, `_#8` = ?E13, `_#9` = ?F13, `Arity104` = ?G13, `I103` = ?H13, `Item103` = ?I13, `Ms0` = \[never rusty(beetle)\], `All105` = `all(never(struct('$md:rusty', 'beetle')))`, `Item108` = ?J13, `_#10` = ?K13, `Arity110` = ?L13, `I106` = ?M13, `H107` = ?N13, `Before109` = ?O13, `Ms` = \[never rusty(beetle)\]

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

Clause 68:

`L` = never rusty(beetle), `Ls` = "\[\]", `Seen` = \[old(beetle), never old(beetle)\], `New` = \[\[rusty(beetle), never old(beetle)\]\], `Cs` = \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\], `Rest` = \[\[never rusty(beetle)\]\], `Set` = `set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))])`, `More` = `more([never(struct('$md:rusty', 'beetle'))])`, `C` = ?P13, `_#0` = ?Q13, `Arity111` = ?R13, `I` = ?S13, `_#1` = ?T13, `Arity112` = ?U13

- cases:gather(\[never rusty(beetle)\], \[old(beetle), never old(beetle)\], \[\[never rusty(beetle)\]\])
- `univ(set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), ['set', [struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]])`
- `univ(more([never(struct('$md:rusty', 'beetle'))]), ['more', [never(struct('$md:rusty', 'beetle'))]])`
- `findall(P13, or(and(functor(set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), Q13, R13), struct('amounts:upto', R13, S13), arg(S13, set([struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))]), P13)), and(functor(more([never(struct('$md:rusty', 'beetle'))]), T13, U13), struct('amounts:upto', U13, S13), arg(S13, more([never(struct('$md:rusty', 'beetle'))]), P13))), [[struct('$md:rusty', 'beetle'), never(struct('$md:old', 'beetle'))], [never(struct('$md:rusty', 'beetle'))]])`

### cases:gather(\[never rusty(beetle)\], \[old(beetle), never old(beetle)\], \[\[never rusty(beetle)\]\])

Clause 66:

`Ls` = \[never rusty(beetle)\], `Seen` = \[old(beetle), never old(beetle)\], `Cs` = \[\[never rusty(beetle)\]\], `All` = `all(never(struct('$md:rusty', 'beetle')))`, `Old` = `old(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')))`, `C` = ?V13, `_#0` = ?W13, `Arity90` = ?X13, `I` = ?Y13, `L` = ?Z13, `D` = ?A14, `_#1` = ?B14, `Arity91` = ?C14, `J` = ?D14, `K` = ?E14, `_#2` = ?F14, `Arity92` = ?G14, `H` = ?H14, `S` = ?I14, `Cs0` = \[\[never rusty(beetle)\]\], `All93` = `all([never(struct('$md:rusty', 'beetle'))])`, `Item96` = ?J14, `_#3` = ?K14, `Arity98` = ?L14, `I94` = ?M14, `H95` = ?N14, `Before97` = ?O14, `New` = \[\[never rusty(beetle)\]\], `Set` = `set([never(struct('$md:rusty', 'beetle'))])`, `_#4` = ?P14, `Arity99` = ?Q14, `_#5` = ?R14, `Arity100` = ?S14, `Next` = \[old(beetle), never old(beetle), never rusty(beetle)\], `Met` = `met(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle')))`, `M` = ?T14, `_#6` = ?U14, `Arity101` = ?V14, `_#7` = ?W14, `Arity102` = ?X14, `_#8` = ?Y14, `_#9` = ?Z14, `Arity104` = ?A15, `I103` = ?B15, `Item103` = ?C15, `Ms0` = \[rusty(beetle)\], `All105` = `all(struct('$md:rusty', 'beetle'))`, `Item108` = ?D15, `_#10` = ?E15, `Arity110` = ?F15, `I106` = ?G15, `H107` = ?H15, `Before109` = ?I15, `Ms` = \[rusty(beetle)\]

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

Clause 68:

`L` = rusty(beetle), `Ls` = "\[\]", `Seen` = \[old(beetle), never old(beetle), never rusty(beetle)\], `New` = \[\[never rusty(beetle)\]\], `Cs` = \[\[never rusty(beetle)\]\], `Rest` = "\[\]", `Set` = `set([never(struct('$md:rusty', 'beetle'))])`, `More` = more, `C` = ?J15, `_#0` = ?K15, `Arity111` = ?L15, `I` = ?M15, `_#1` = ?N15, `Arity112` = ?O15

- cases:gather(\[rusty(beetle)\], \[old(beetle), never old(beetle), never rusty(beetle)\], "\[\]")
- `univ(set([never(struct('$md:rusty', 'beetle'))]), ['set', [never(struct('$md:rusty', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(J15, or(and(functor(set([never(struct('$md:rusty', 'beetle'))]), K15, L15), struct('amounts:upto', L15, M15), arg(M15, set([never(struct('$md:rusty', 'beetle'))]), J15)), and(functor('more', N15, O15), struct('amounts:upto', O15, M15), arg(M15, 'more', J15))), [[never(struct('$md:rusty', 'beetle'))]])`

### cases:gather(\[rusty(beetle)\], \[old(beetle), never old(beetle), never rusty(beetle)\], "\[\]")

Clause 66:

`Ls` = \[rusty(beetle)\], `Seen` = \[old(beetle), never old(beetle), never rusty(beetle)\], `Cs` = "\[\]", `All` = `all(struct('$md:rusty', 'beetle'))`, `Old` = `old(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle')))`, `C` = ?P15, `_#0` = ?Q15, `Arity90` = ?R15, `I` = ?S15, `L` = ?T15, `D` = ?U15, `_#1` = ?V15, `Arity91` = ?W15, `J` = ?X15, `K` = ?Y15, `_#2` = ?Z15, `Arity92` = ?A16, `H` = ?B16, `S` = ?C16, `Cs0` = "\[\]", `All93` = all, `Item96` = ?D16, `_#3` = ?E16, `Arity98` = ?F16, `I94` = ?G16, `H95` = ?H16, `Before97` = ?I16, `New` = "\[\]", `Set` = set, `_#4` = ?J16, `Arity99` = ?K16, `_#5` = ?L16, `Arity100` = ?M16, `Next` = \[old(beetle), never old(beetle), never rusty(beetle), rusty(beetle)\], `Met` = `met(struct('$md:old', 'beetle'), never(struct('$md:old', 'beetle')), never(struct('$md:rusty', 'beetle')), struct('$md:rusty', 'beetle'))`, `M` = ?N16, `_#6` = ?O16, `Arity101` = ?P16, `_#7` = ?Q16, `Arity102` = ?R16, `_#8` = ?S16, `_#9` = ?T16, `Arity104` = ?U16, `I103` = ?V16, `Item103` = ?W16, `Ms0` = "\[\]", `All105` = all, `Item108` = ?X16, `_#10` = ?Y16, `Arity110` = ?Z16, `I106` = ?A17, `H107` = ?B17, `Before109` = ?C17, `Ms` = "\[\]"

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

Clause 18, line 69:

?car = beetle, `V1` = \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\]

- open paint\_test(beetle)

### open paint\_test(beetle)

Clause 83:

`A` = paint\_test(beetle), `Case` = \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\], `Cs` = \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `Ls` = \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]

- cases:possible(paint\_test(beetle))
- cases:relevant(paint\_test(beetle), \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- cases:solve(\[\[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(\[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]))
- cases:shown(\[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

### cases:relevant(paint\_test(beetle), \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 65:

`L` = paint\_test(beetle), `Cs` = \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `M` = never paint\_test(beetle), `_#0` = ?D17

- `once(or(unify(struct('$md:paint_test', 'beetle'), never(never(struct('$md:paint_test', 'beetle')))), and(not_unify(struct('$md:paint_test', 'beetle'), never(D17)), unify(never(struct('$md:paint_test', 'beetle')), never(struct('$md:paint_test', 'beetle'))))))`
- cases:gather(\[paint\_test(beetle)\], \[never paint\_test(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[paint\_test(beetle)\], \[never paint\_test(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 66:

`Ls` = \[paint\_test(beetle)\], `Seen` = \[never paint\_test(beetle)\], `Cs` = \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `All` = `all(struct('$md:paint_test', 'beetle'))`, `Old` = `old(never(struct('$md:paint_test', 'beetle')))`, `C` = ?E17, `_#0` = ?F17, `Arity90` = ?G17, `I` = ?H17, `L` = ?I17, `D` = ?J17, `_#1` = ?K17, `Arity91` = ?L17, `J` = ?M17, `K` = ?N17, `_#2` = ?O17, `Arity92` = ?P17, `H` = ?Q17, `S` = ?R17, `Cs0` = \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `All93` = `all([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `Item96` = ?S17, `_#3` = ?T17, `Arity98` = ?U17, `I94` = ?V17, `H95` = ?W17, `Before97` = ?X17, `New` = \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Set` = `set([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `_#4` = ?Y17, `Arity99` = ?Z17, `_#5` = ?A18, `Arity100` = ?B18, `Next` = \[never paint\_test(beetle), paint\_test(beetle)\], `Met` = `met(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'))`, `M` = ?C18, `_#6` = ?D18, `Arity101` = ?E18, `_#7` = ?F18, `Arity102` = ?G18, `_#8` = ?H18, `_#9` = ?I18, `Arity104` = ?J18, `I103` = ?K18, `Item103` = ?L18, `Ms0` = \[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))`, `Item108` = ?M18, `_#10` = ?N18, `Arity110` = ?O18, `I106` = ?P18, `H107` = ?Q18, `Before109` = ?R18, `Ms` = \[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\]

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

Clause 68:

`L` = blue(beetle), `Ls` = \[glossy(beetle), green(beetle), matte(beetle)\], `Seen` = \[never paint\_test(beetle), paint\_test(beetle)\], `New` = \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], `Cs` = \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `Set` = `set([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])`, `C` = ?S18, `_#0` = ?T18, `Arity111` = ?U18, `I` = ?V18, `_#1` = ?W18, `Arity112` = ?X18

- cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])
- `univ(set([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `findall(S18, or(and(functor(set([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), T18, U18), struct('amounts:upto', U18, V18), arg(V18, set([struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))]), S18)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), W18, X18), struct('amounts:upto', X18, V18), arg(V18, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), S18))), [[struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))], [struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

Clause 66:

`Ls` = \[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], `Seen` = \[never paint\_test(beetle), paint\_test(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `All` = `all(struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))`, `Old` = `old(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'))`, `C` = ?Y18, `_#0` = ?Z18, `Arity90` = ?A19, `I` = ?B19, `L` = ?C19, `D` = ?D19, `_#1` = ?E19, `Arity91` = ?F19, `J` = ?G19, `K` = ?H19, `_#2` = ?I19, `Arity92` = ?J19, `H` = ?K19, `S` = ?L19, `Cs0` = \[\[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])`, `Item96` = ?M19, `_#3` = ?N19, `Arity98` = ?O19, `I94` = ?P19, `H95` = ?Q19, `Before97` = ?R19, `New` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])`, `_#4` = ?S19, `Arity99` = ?T19, `_#5` = ?U19, `Arity100` = ?V19, `Next` = \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], `Met` = `met(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))`, `M` = ?W19, `_#6` = ?X19, `Arity101` = ?Y19, `_#7` = ?Z19, `Arity102` = ?A20, `_#8` = ?B20, `_#9` = ?C20, `Arity104` = ?D20, `I103` = ?E20, `Item103` = ?F20, `Ms0` = \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')))`, `Item108` = ?G20, `_#10` = ?H20, `Arity110` = ?I20, `I106` = ?J20, `H107` = ?K20, `Before109` = ?L20, `Ms` = \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\]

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

Clause 68:

`L` = never blue(beetle), `Ls` = \[never glossy(beetle), never green(beetle), never matte(beetle)\], `Seen` = \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], `New` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')])`, `More` = more, `C` = ?M20, `_#0` = ?N20, `Arity111` = ?O20, `I` = ?P20, `_#1` = ?Q20, `Arity112` = ?R20

- cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(M20, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), N20, O20), struct('amounts:upto', O20, P20), arg(P20, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]), M20)), and(functor('more', Q20, R20), struct('amounts:upto', R20, P20), arg(P20, 'more', M20))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')]])`

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], "\[\]")

Clause 66:

`Ls` = \[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], `Seen` = \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')))`, `Old` = `old(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))`, `C` = ?S20, `_#0` = ?T20, `Arity90` = ?U20, `I` = ?V20, `L` = ?W20, `D` = ?X20, `_#1` = ?Y20, `Arity91` = ?Z20, `J` = ?A21, `K` = ?B21, `_#2` = ?C21, `Arity92` = ?D21, `H` = ?E21, `S` = ?F21, `Cs0` = "\[\]", `All93` = all, `Item96` = ?G21, `_#3` = ?H21, `Arity98` = ?I21, `I94` = ?J21, `H95` = ?K21, `Before97` = ?L21, `New` = "\[\]", `Set` = set, `_#4` = ?M21, `Arity99` = ?N21, `_#5` = ?O21, `Arity100` = ?P21, `Next` = \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], `Met` = `met(never(struct('$md:paint_test', 'beetle')), struct('$md:paint_test', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle')))`, `M` = ?Q21, `_#6` = ?R21, `Arity101` = ?S21, `_#7` = ?T21, `Arity102` = ?U21, `_#8` = ?V21, `_#9` = ?W21, `Arity104` = ?X21, `I103` = ?Y21, `Item103` = ?Z21, `Ms0` = "\[\]", `All105` = all, `Item108` = ?A22, `_#10` = ?B22, `Arity110` = ?C22, `I106` = ?D22, `H107` = ?E22, `Before109` = ?F22, `Ms` = "\[\]"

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

Clause 85:

`Ls` = \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], `Case` = \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\], `Old` = `old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'))`, `K` = ?G22, `_#0` = ?H22, `Arity136` = ?I22, `I` = ?J22, `L` = ?K22, `M` = ?L22, `_#1` = ?M22, `C` = ?N22, `D` = ?O22, `_#2` = ?P22, `Arity137` = ?Q22, `J` = ?R22, `_#3` = ?S22, `Arity139` = ?T22, `I138` = ?U22, `Item138` = ?V22, `_#4` = ?W22, `Arity140` = ?X22, `H` = ?Y22, `N` = ?Z22, `P` = ?A23, `_#5` = ?B23, `_#6` = ?C23, `Arity142` = ?D23, `I141` = ?E23, `Item141` = ?F23, `Ks0` = \[inspect(beetle), inspect(beetle)\], `All143` = `all(struct('$md:inspect', 'beetle'), struct('$md:inspect', 'beetle'))`, `Item146` = ?G23, `_#7` = ?H23, `Arity148` = ?I23, `I144` = ?J23, `H145` = ?K23, `Before147` = ?L23, `Ks` = \[inspect(beetle)\]

- `univ(old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), ['old', never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')])`
- `findall_sorted(G22, and(functor(old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), H22, I22), struct('amounts:upto', I22, J22), arg(J22, old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), K22), once(or(unify(K22, never(L22)), and(not_unify(K22, never(M22)), unify(L22, never(K22))))), struct('cases:clause', L22, N22), univ(O22, ['c', ...N22]), functor(O22, P22, Q22), struct('amounts:upto', Q22, R22), arg(R22, O22, G22), findall(1, and(functor(old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), S22, T22), struct('amounts:upto', T22, U22), arg(U22, old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), V22), identical(V22, G22)), []), findall(1, and(functor(O22, W22, X22), struct('amounts:upto', X22, Y22), arg(Y22, O22, Z22), not_identical(Z22, G22), once(or(unify(Z22, never(A23)), and(not_unify(Z22, never(B23)), unify(A23, never(Z22))))), findall(1, and(functor(old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), C23, D23), struct('amounts:upto', D23, E23), arg(E23, old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), F23), identical(F23, A23)), []), not(struct('cases:settled', A23))), [])), [struct('$md:inspect', 'beetle'), struct('$md:inspect', 'beetle')])`
- `univ(all(struct('$md:inspect', 'beetle'), struct('$md:inspect', 'beetle')), ['all', struct('$md:inspect', 'beetle'), struct('$md:inspect', 'beetle')])`
- `findall(G23, and(functor(all(struct('$md:inspect', 'beetle'), struct('$md:inspect', 'beetle')), H23, I23), struct('amounts:upto', I23, J23), arg(J23, all(struct('$md:inspect', 'beetle'), struct('$md:inspect', 'beetle')), G23), once(or(eq(J23, 1), and(is(K23, sub(J23, 1)), arg(K23, all(struct('$md:inspect', 'beetle'), struct('$md:inspect', 'beetle')), L23), not_identical(G23, L23))))), [struct('$md:inspect', 'beetle')])`
- cases:completed(\[inspect(beetle)\], \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

### cases:completed(\[inspect(beetle)\], \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

Clause 87:

`K` = inspect(beetle), `Ks` = "\[\]", `Ls` = \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], `Case` = \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\], `New` = `struct('new', struct('$md:inspect', 'beetle'))`, `Old` = `old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'))`, `L` = ?M23, `_#0` = ?N23, `Arity150` = ?O23, `I` = ?P23, `_#1` = ?Q23, `Arity151` = ?R23, `Ms` = \[inspect(beetle), never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]

- `univ(struct('new', struct('$md:inspect', 'beetle')), ['new', struct('$md:inspect', 'beetle')])`
- `univ(old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), ['old', never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')])`
- `findall(M23, or(and(functor(struct('new', struct('$md:inspect', 'beetle')), N23, O23), struct('amounts:upto', O23, P23), arg(P23, struct('new', struct('$md:inspect', 'beetle')), M23)), and(functor(old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), Q23, R23), struct('amounts:upto', R23, P23), arg(P23, old(never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), M23))), [struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')])`
- cases:shown(\[inspect(beetle), never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

### cases:shown(\[inspect(beetle), never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

Clause 85:

`Ls` = \[inspect(beetle), never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], `Case` = \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\], `Old` = `old(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle'))`, `K` = ?S23, `_#0` = ?T23, `Arity136` = ?U23, `I` = ?V23, `L` = ?W23, `M` = ?X23, `_#1` = ?Y23, `C` = ?Z23, `D` = ?A24, `_#2` = ?B24, `Arity137` = ?C24, `J` = ?D24, `_#3` = ?E24, `Arity139` = ?F24, `I138` = ?G24, `Item138` = ?H24, `_#4` = ?I24, `Arity140` = ?J24, `H` = ?K24, `N` = ?L24, `P` = ?M24, `_#5` = ?N24, `_#6` = ?O24, `Arity142` = ?P24, `I141` = ?Q24, `Item141` = ?R24, `Ks0` = "\[\]", `All143` = all, `Item146` = ?S24, `_#7` = ?T24, `Arity148` = ?U24, `I144` = ?V24, `H145` = ?W24, `Before147` = ?X24, `Ks` = "\[\]"

- `univ(old(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), ['old', struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')])`
- `findall_sorted(S23, and(functor(old(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), T23, U23), struct('amounts:upto', U23, V23), arg(V23, old(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), W23), once(or(unify(W23, never(X23)), and(not_unify(W23, never(Y23)), unify(X23, never(W23))))), struct('cases:clause', X23, Z23), univ(A24, ['c', ...Z23]), functor(A24, B24, C24), struct('amounts:upto', C24, D24), arg(D24, A24, S23), findall(1, and(functor(old(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), E24, F24), struct('amounts:upto', F24, G24), arg(G24, old(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), H24), identical(H24, S23)), []), findall(1, and(functor(A24, I24, J24), struct('amounts:upto', J24, K24), arg(K24, A24, L24), not_identical(L24, S23), once(or(unify(L24, never(M24)), and(not_unify(L24, never(N24)), unify(M24, never(L24))))), findall(1, and(functor(old(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), O24, P24), struct('amounts:upto', P24, Q24), arg(Q24, old(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')), struct('$md:glossy', 'beetle')), R24), identical(R24, M24)), []), not(struct('cases:settled', M24))), [])), [])`
- `univ('all', ['all'])`
- `findall(S24, and(functor('all', T24, U24), struct('amounts:upto', U24, V24), arg(V24, 'all', S24), once(or(eq(V24, 1), and(is(W24, sub(V24, 1)), arg(W24, 'all', X24), not_identical(S24, X24))))), [])`
- cases:completed("\[\]", \[inspect(beetle), never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

### check 1 holds(beetle)

Clause 20, line 75:

?car = beetle

- car(beetle)
- certain inspect(beetle)
- not certain paint\_test(beetle)
- not certain never paint\_test(beetle)

### check 2 holds(beetle)

Clause 24, line 83:

?car = beetle

- certain new(beetle)
- certain never old(beetle)

## Derived facts

### question 1(?Y24)

- question 1(beetle)

### cases:possible(?Y24)

- cases:possible(green(beetle))
- cases:possible(blue(beetle))
- cases:possible(matte(beetle))
- cases:possible(glossy(beetle))
- cases:possible(old(beetle))
- cases:possible(new(beetle))
- cases:possible(paint\_test(beetle))
- cases:possible(inspect(beetle))
- cases:possible(rusty(beetle))

### cases:clause(?Y24, ?Z24)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(matte(beetle), \[matte(beetle), glossy(beetle)\])
- cases:clause(glossy(beetle), \[matte(beetle), glossy(beetle)\])
- cases:clause(old(beetle), \[old(beetle), new(beetle)\])
- cases:clause(new(beetle), \[old(beetle), new(beetle)\])
- cases:clause(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never green(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never matte(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(paint\_test(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])
- cases:clause(never blue(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])
- cases:clause(never glossy(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never paint\_test(beetle)\])
- cases:clause(never paint\_test(beetle), \[inspect(beetle), never paint\_test(beetle)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])
- cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])
- cases:clause(never glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])
- cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])
- cases:clause(never matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])
- cases:clause(rusty(beetle), \[rusty(beetle), never old(beetle)\])
- cases:clause(never old(beetle), \[rusty(beetle), never old(beetle)\])
- cases:clause(never rusty(beetle), \[never rusty(beetle)\])

### inspect(?Y24)

No answers.

### paint\_test(?Y24)

No answers.

### rusty(?Y24)

No answers.

### cases:denial(?Y24)

- cases:denial(rusty(beetle))

### question 2(?Y24)

- question 2(beetle)

### question 3(?Y24)

- question 3(beetle)

### question 4(?Y24, ?Z24)

- question 4(beetle, \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

### check 1 holds(?Y24)

- check 1 holds(beetle)

### check 1 fails(?Y24)

No answers.

### check 2 holds(?Y24)

- check 2 holds(beetle)

### check 2 fails(?Y24)

No answers.

## Calls

### question 1(?A)

- question 1(beetle)

### certain inspect(?B)

- certain inspect(beetle)

### cases:possible(inspect(?C))

- cases:possible(inspect(beetle))

### cases:relevant(inspect(beetle), ?D)

- cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], ?E)

- cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### amounts:upto(1, ?F)

- amounts:upto(1, 1)

### cases:helps(inspect(beetle), ?G)

- cases:helps(inspect(beetle), \[inspect(beetle), never paint\_test(beetle)\])
- cases:helps(inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])
- cases:helps(inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

### cases:settled(inspect(beetle))

No.

### cases:clause(inspect(beetle), \[inspect(beetle)\])

No.

### cases:clause(inspect(beetle), ?H)

- cases:clause(inspect(beetle), \[inspect(beetle), never paint\_test(beetle)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

### amounts:upto(2, ?I)

- amounts:upto(2, 1)
- amounts:upto(2, 2)

### cases:settled(never paint\_test(beetle))

No.

### cases:clause(never paint\_test(beetle), \[never paint\_test(beetle)\])

No.

### cases:clause(paint\_test(beetle), ?_9)

- cases:clause(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(paint\_test(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

### amounts:upto(3, ?I)

- amounts:upto(3, 1)
- amounts:upto(3, 2)
- amounts:upto(3, 3)

### cases:settled(never green(beetle))

No.

### cases:clause(never green(beetle), \[never green(beetle)\])

No.

### cases:clause(green(beetle), ?_9)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(never glossy(beetle))

No.

### cases:clause(never glossy(beetle), \[never glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?_9)

- cases:clause(glossy(beetle), \[matte(beetle), glossy(beetle)\])

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_9)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(never matte(beetle))

No.

### cases:clause(never matte(beetle), \[never matte(beetle)\])

No.

### cases:clause(matte(beetle), ?_9)

- cases:clause(matte(beetle), \[matte(beetle), glossy(beetle)\])

### amounts:upto(5, ?K)

- amounts:upto(5, 1)
- amounts:upto(5, 2)
- amounts:upto(5, 3)
- amounts:upto(5, 4)
- amounts:upto(5, 5)

### amounts:upto(4, ?L)

- amounts:upto(4, 1)
- amounts:upto(4, 2)
- amounts:upto(4, 3)
- amounts:upto(4, 4)

### cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], ?M)

- cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], ?N)

- cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:helps(blue(beetle), ?O)

- cases:helps(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(blue(beetle))

No.

### cases:clause(blue(beetle), \[blue(beetle)\])

No.

### cases:clause(blue(beetle), ?P)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(green(beetle))

No.

### cases:clause(green(beetle), \[green(beetle)\])

No.

### cases:clause(never green(beetle), ?_16)

- cases:clause(never green(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

### cases:helps(glossy(beetle), ?O)

- cases:helps(glossy(beetle), \[matte(beetle), glossy(beetle)\])

### cases:settled(glossy(beetle))

No.

### cases:clause(glossy(beetle), \[glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?R)

- cases:clause(glossy(beetle), \[matte(beetle), glossy(beetle)\])

### cases:settled(matte(beetle))

No.

### cases:clause(matte(beetle), \[matte(beetle)\])

No.

### cases:clause(never matte(beetle), ?_18)

- cases:clause(never matte(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

### cases:helps(green(beetle), ?O)

- cases:helps(green(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(green(beetle), ?T)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(never blue(beetle), ?_20)

- cases:clause(never blue(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])
- cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

### cases:helps(matte(beetle), ?O)

- cases:helps(matte(beetle), \[matte(beetle), glossy(beetle)\])

### cases:clause(matte(beetle), ?V)

- cases:clause(matte(beetle), \[matte(beetle), glossy(beetle)\])

### cases:clause(never glossy(beetle), ?_22)

- cases:clause(never glossy(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])
- cases:clause(never glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

### cases:helps(paint\_test(beetle), ?O)

- cases:helps(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:helps(paint\_test(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

### cases:settled(paint\_test(beetle))

No.

### cases:clause(paint\_test(beetle), \[paint\_test(beetle)\])

No.

### cases:clause(paint\_test(beetle), ?X)

- cases:clause(paint\_test(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(paint\_test(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

### amounts:upto(6, ?Y)

- amounts:upto(6, 1)
- amounts:upto(6, 2)
- amounts:upto(6, 3)
- amounts:upto(6, 4)
- amounts:upto(6, 5)
- amounts:upto(6, 6)

### amounts:upto(7, ?Z)

- amounts:upto(7, 1)
- amounts:upto(7, 2)
- amounts:upto(7, 3)
- amounts:upto(7, 4)
- amounts:upto(7, 5)
- amounts:upto(7, 6)
- amounts:upto(7, 7)

### cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], ?A1)

- cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\])

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], ?B1)

- cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle)\], "\[\]")

### cases:helps(never blue(beetle), ?C1)

- cases:helps(never blue(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

### cases:clause(never blue(beetle), ?D1)

- cases:clause(never blue(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])
- cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

### cases:clause(never paint\_test(beetle), ?_30)

- cases:clause(never paint\_test(beetle), \[inspect(beetle), never paint\_test(beetle)\])

### cases:clause(never inspect(beetle), ?_30)

No answers.

### cases:helps(never glossy(beetle), ?C1)

- cases:helps(never glossy(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])

### cases:clause(never glossy(beetle), ?F1)

- cases:clause(never glossy(beetle), \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\])
- cases:clause(never glossy(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

### cases:helps(never green(beetle), ?C1)

- cases:helps(never green(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

### cases:clause(never green(beetle), ?G1)

- cases:clause(never green(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never green(beetle), \[inspect(beetle), never green(beetle), never glossy(beetle)\])

### cases:helps(never matte(beetle), ?C1)

- cases:helps(never matte(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])

### cases:clause(never matte(beetle), ?H1)

- cases:clause(never matte(beetle), \[paint\_test(beetle), never green(beetle), never matte(beetle)\])
- cases:clause(never matte(beetle), \[inspect(beetle), never blue(beetle), never matte(beetle)\])

### cases:helps(never paint\_test(beetle), ?C1)

No answers.

### cases:clause(never paint\_test(beetle), ?I1)

- cases:clause(never paint\_test(beetle), \[inspect(beetle), never paint\_test(beetle)\])

### amounts:upto(0, ?J1)

No answers.

### cases:further("\[\]", \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], "\[\]", ?K1)

- cases:further("\[\]", \[never inspect(beetle), inspect(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle), never paint\_test(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never matte(beetle)\], \[inspect(beetle), never green(beetle), never glossy(beetle)\], \[inspect(beetle), never paint\_test(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], none)

Yes.

### amounts:upto(8, ?L1)

- amounts:upto(8, 1)
- amounts:upto(8, 2)
- amounts:upto(8, 3)
- amounts:upto(8, 4)
- amounts:upto(8, 5)
- amounts:upto(8, 6)
- amounts:upto(8, 7)
- amounts:upto(8, 8)

### cases:search(`set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

Yes.

### cases:step(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

Yes.

### cases:clash(\[never inspect(beetle)\])

No.

### cases:branch(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:paint_test', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?M1)

- cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

### cases:step(\[never paint\_test(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?N1)

- cases:step(\[never paint\_test(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

### cases:clash(\[never paint\_test(beetle)\])

No.

### cases:branch(\[never paint\_test(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?O1)

- cases:branch(\[never paint\_test(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

### cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?P1)

- cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?Q1)

- cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?R1)

- cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

### cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?S1)

- cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

### cases:step(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?T1)

- cases:step(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?U1)

- cases:branch(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

### cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:matte', 'beetle'))))`, ?V1)

- cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:matte', 'beetle'))))`, none)

### cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:matte', 'beetle'))))`, ?W1)

- cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:matte', 'beetle'))))`, none)

### cases:clash(\[never glossy(beetle), never matte(beetle)\])

No.

### cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:matte', 'beetle'))))`, ?X1)

- cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:matte', 'beetle'))))`, none)

### cases:search(`set('c')`, ?Y1)

- cases:search(`set('c')`, none)

### cases:step("\[\]", `set('c')`, ?Z1)

- cases:step("\[\]", `set('c')`, none)

### cases:record(none, \[never glossy(beetle), never matte(beetle)\], ?A2)

- cases:record(none, \[never glossy(beetle), never matte(beetle)\], none)

### cases:record(none, \[green(beetle)\], ?B2)

- cases:record(none, \[green(beetle)\], none)

### cases:record(none, \[never blue(beetle)\], ?C2)

- cases:record(none, \[never blue(beetle)\], none)

### cases:otherwise(none, never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?D2)

- cases:otherwise(none, never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

### cases:branch(\[blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?E2)

- cases:branch(\[blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

### cases:search(`set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?F2)

- cases:search(`set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

### cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?G2)

- cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

### cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, ?H2)

- cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')), c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))))`, none)

### cases:record(none, \[blue(beetle)\], ?I2)

- cases:record(none, \[blue(beetle)\], none)

### cases:record(none, \[never paint\_test(beetle)\], ?J2)

- cases:record(none, \[never paint\_test(beetle)\], none)

### cases:record(none, \[never inspect(beetle)\], none)

Yes.

### cases:possible(green(?K2))

- cases:possible(green(beetle))

### cases:possible(matte(beetle))

Yes.

### cases:possible(blue(?L2))

- cases:possible(blue(beetle))

### cases:possible(glossy(beetle))

Yes.

### cases:possible(paint\_test(?M2))

- cases:possible(paint\_test(beetle))

### cases:possible(old(?N2))

- cases:possible(old(beetle))

### inspect(?O2)

No answers.

### paint\_test(?P2)

No answers.

### rusty(?Q2)

No answers.

### question 2(?R2)

- question 2(beetle)

### certain new(?S2)

- certain new(beetle)

### cases:possible(new(?T2))

- cases:possible(new(beetle))

### cases:relevant(new(beetle), ?U2)

- cases:relevant(new(beetle), \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:gather(\[new(beetle)\], \[never new(beetle)\], ?V2)

- cases:gather(\[new(beetle)\], \[never new(beetle)\], \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:helps(new(beetle), ?W2)

- cases:helps(new(beetle), \[old(beetle), new(beetle)\])

### cases:settled(new(beetle))

No.

### cases:clause(new(beetle), \[new(beetle)\])

No.

### cases:clause(new(beetle), ?X2)

- cases:clause(new(beetle), \[old(beetle), new(beetle)\])

### cases:settled(old(beetle))

No.

### cases:clause(old(beetle), \[old(beetle)\])

No.

### cases:clause(never old(beetle), ?_76)

- cases:clause(never old(beetle), \[rusty(beetle), never old(beetle)\])

### cases:further(\[never old(beetle)\], \[never new(beetle), new(beetle)\], \[\[old(beetle), new(beetle)\]\], ?Z2)

- cases:further(\[never old(beetle)\], \[never new(beetle), new(beetle)\], \[\[old(beetle), new(beetle)\]\], \[\[old(beetle), new(beetle)\], \[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:gather(\[never old(beetle)\], \[never new(beetle), new(beetle)\], ?A3)

- cases:gather(\[never old(beetle)\], \[never new(beetle), new(beetle)\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:helps(never old(beetle), ?B3)

- cases:helps(never old(beetle), \[rusty(beetle), never old(beetle)\])

### cases:settled(never old(beetle))

No.

### cases:clause(never old(beetle), \[never old(beetle)\])

No.

### cases:clause(never old(beetle), ?C3)

- cases:clause(never old(beetle), \[rusty(beetle), never old(beetle)\])

### cases:settled(rusty(beetle))

No.

### cases:clause(rusty(beetle), \[rusty(beetle)\])

No.

### cases:clause(never rusty(beetle), ?_81)

- cases:clause(never rusty(beetle), \[never rusty(beetle)\])

### cases:further(\[old(beetle), never rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle)\], \[\[rusty(beetle), never old(beetle)\]\], ?E3)

- cases:further(\[old(beetle), never rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle)\], \[\[rusty(beetle), never old(beetle)\]\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:gather(\[old(beetle), never rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle)\], ?F3)

- cases:gather(\[old(beetle), never rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle)\], \[\[never rusty(beetle)\]\])

### cases:helps(old(beetle), ?G3)

No answers.

### cases:clause(old(beetle), ?H3)

- cases:clause(old(beetle), \[old(beetle), new(beetle)\])

### cases:clause(never new(beetle), ?_86)

No answers.

### cases:helps(never rusty(beetle), ?G3)

- cases:helps(never rusty(beetle), \[never rusty(beetle)\])

### cases:settled(never rusty(beetle))

Yes.

### cases:clause(never rusty(beetle), \[never rusty(beetle)\])

Yes.

### cases:further(\[rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\], \[\[never rusty(beetle)\]\], ?J3)

- cases:further(\[rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\], \[\[never rusty(beetle)\]\], \[\[never rusty(beetle)\]\])

### cases:gather(\[rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\], ?K3)

- cases:gather(\[rusty(beetle)\], \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle)\], "\[\]")

### cases:helps(rusty(beetle), ?L3)

- cases:helps(rusty(beetle), \[rusty(beetle), never old(beetle)\])

### cases:clause(rusty(beetle), ?M3)

- cases:clause(rusty(beetle), \[rusty(beetle), never old(beetle)\])

### cases:clause(old(beetle), ?_91)

- cases:clause(old(beetle), \[old(beetle), new(beetle)\])

### cases:further("\[\]", \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle), rusty(beetle)\], "\[\]", ?O3)

- cases:further("\[\]", \[never new(beetle), new(beetle), never old(beetle), old(beetle), never rusty(beetle), rusty(beetle)\], "\[\]", "\[\]")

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

- cases:search(`set(c(struct('$md:old', 'beetle')), c(never(struct('$md:old', 'beetle'))))`, none)

### cases:step(\[old(beetle), never old(beetle)\], `set(c(struct('$md:old', 'beetle')), c(never(struct('$md:old', 'beetle'))))`, ?Q3)

- cases:step(\[old(beetle), never old(beetle)\], `set(c(struct('$md:old', 'beetle')), c(never(struct('$md:old', 'beetle'))))`, none)

### cases:clash(\[old(beetle), never old(beetle)\])

Yes.

### cases:record(none, \[never new(beetle), never rusty(beetle)\], none)

Yes.

### question 3(?R3)

- question 3(beetle)

### certain never old(?S3)

- certain never old(beetle)

### cases:possible(never old(?T3))

No answers.

### cases:relevant(never old(beetle), ?U3)

- cases:relevant(never old(beetle), \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:gather(\[never old(beetle)\], \[old(beetle)\], ?V3)

- cases:gather(\[never old(beetle)\], \[old(beetle)\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:further(\[never rusty(beetle)\], \[old(beetle), never old(beetle)\], \[\[rusty(beetle), never old(beetle)\]\], ?W3)

- cases:further(\[never rusty(beetle)\], \[old(beetle), never old(beetle)\], \[\[rusty(beetle), never old(beetle)\]\], \[\[rusty(beetle), never old(beetle)\], \[never rusty(beetle)\]\])

### cases:gather(\[never rusty(beetle)\], \[old(beetle), never old(beetle)\], ?X3)

- cases:gather(\[never rusty(beetle)\], \[old(beetle), never old(beetle)\], \[\[never rusty(beetle)\]\])

### cases:further(\[rusty(beetle)\], \[old(beetle), never old(beetle), never rusty(beetle)\], \[\[never rusty(beetle)\]\], ?Y3)

- cases:further(\[rusty(beetle)\], \[old(beetle), never old(beetle), never rusty(beetle)\], \[\[never rusty(beetle)\]\], \[\[never rusty(beetle)\]\])

### cases:gather(\[rusty(beetle)\], \[old(beetle), never old(beetle), never rusty(beetle)\], ?Z3)

- cases:gather(\[rusty(beetle)\], \[old(beetle), never old(beetle), never rusty(beetle)\], "\[\]")

### cases:further("\[\]", \[old(beetle), never old(beetle), never rusty(beetle), rusty(beetle)\], "\[\]", ?A4)

- cases:further("\[\]", \[old(beetle), never old(beetle), never rusty(beetle), rusty(beetle)\], "\[\]", "\[\]")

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

- question 4(beetle, \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

### `open_case(struct('$md:paint_test', D4), E4)`

- `open_case(struct('$md:paint_test', 'beetle'), [struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`

### cases:relevant(paint\_test(beetle), ?F4)

- cases:relevant(paint\_test(beetle), \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[paint\_test(beetle)\], \[never paint\_test(beetle)\], ?G4)

- cases:gather(\[paint\_test(beetle)\], \[never paint\_test(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], ?H4)

- cases:further(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\]\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], ?I4)

- cases:gather(\[blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], ?J4)

- cases:further(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], ?K4)

- cases:gather(\[never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle)\], "\[\]")

### cases:further("\[\]", \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], "\[\]", ?L4)

- cases:further("\[\]", \[never paint\_test(beetle), paint\_test(beetle), blue(beetle), glossy(beetle), green(beetle), matte(beetle), never blue(beetle), never glossy(beetle), never green(beetle), never matte(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(?M4))

- cases:solve(\[\[never paint\_test(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[paint\_test(beetle), never green(beetle), never matte(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), glossy(beetle)\]\], cases:open(\[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]))

### cases:search(`set(c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(?N4))

- cases:search(`set(c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]))

### cases:step(\[never paint\_test(beetle)\], `set(c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(?O4))

- cases:step(\[never paint\_test(beetle)\], `set(c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]))

### cases:branch(\[never paint\_test(beetle)\], `set(c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(?P4))

- cases:branch(\[never paint\_test(beetle)\], `set(c(never(struct('$md:paint_test', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:paint_test', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]))

### cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?Q4)

- cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]))

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?R4)

- cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]))

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?S4)

- cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]))

### cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?T4)

- cases:search(`set(c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[green(beetle), never matte(beetle), glossy(beetle)\]))

### cases:step(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?U4)

- cases:step(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[green(beetle), never matte(beetle), glossy(beetle)\]))

### cases:branch(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?V4)

- cases:branch(\[green(beetle)\], `set(c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[green(beetle), never matte(beetle), glossy(beetle)\]))

### cases:search(`set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?W4)

- cases:search(`set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[never matte(beetle), glossy(beetle)\]))

### cases:step(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?X4)

- cases:step(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[never matte(beetle), glossy(beetle)\]))

### cases:clash(\[never matte(beetle)\])

No.

### cases:branch(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?Y4)

- cases:branch(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[never matte(beetle), glossy(beetle)\]))

### cases:search(`set(c(struct('$md:glossy', 'beetle')))`, ?Z4)

- cases:search(`set(c(struct('$md:glossy', 'beetle')))`, cases:open(\[glossy(beetle)\]))

### cases:step(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, ?A5)

- cases:step(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, cases:open(\[glossy(beetle)\]))

### cases:clash(\[glossy(beetle)\])

No.

### cases:branch(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, ?B5)

- cases:branch(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, cases:open(\[glossy(beetle)\]))

### cases:search(set, ?C5)

- cases:search(set, cases:open("\[\]"))

### cases:step("\[\]", set, ?D5)

- cases:step("\[\]", set, cases:open("\[\]"))

### cases:record(cases:open("\[\]"), \[glossy(beetle)\], ?E5)

- cases:record(cases:open("\[\]"), \[glossy(beetle)\], cases:open(\[glossy(beetle)\]))

### cases:record(cases:open(\[glossy(beetle)\]), \[never matte(beetle)\], ?F5)

- cases:record(cases:open(\[glossy(beetle)\]), \[never matte(beetle)\], cases:open(\[never matte(beetle), glossy(beetle)\]))

### cases:record(cases:open(\[never matte(beetle), glossy(beetle)\]), \[green(beetle)\], ?G5)

- cases:record(cases:open(\[never matte(beetle), glossy(beetle)\]), \[green(beetle)\], cases:open(\[green(beetle), never matte(beetle), glossy(beetle)\]))

### cases:record(cases:open(\[green(beetle), never matte(beetle), glossy(beetle)\]), \[never blue(beetle)\], ?H5)

- cases:record(cases:open(\[green(beetle), never matte(beetle), glossy(beetle)\]), \[never blue(beetle)\], cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]))

### cases:otherwise(cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]), never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?I5)

- cases:otherwise(cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]), never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]))

### cases:record(cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]), \[never paint\_test(beetle)\], cases:open(?J5))

- cases:record(cases:open(\[never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]), \[never paint\_test(beetle)\], cases:open(\[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\]))

### cases:shown(\[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], ?K5)

- cases:shown(\[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

### cases:settled(never inspect(beetle))

No.

### cases:clause(never inspect(beetle), \[never inspect(beetle)\])

No.

### cases:completed(\[inspect(beetle)\], \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], ?L5)

- cases:completed(\[inspect(beetle)\], \[never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

### cases:shown(\[inspect(beetle), never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], ?M5)

- cases:shown(\[inspect(beetle), never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

### cases:clause(never inspect(beetle), ?N5)

No answers.

### cases:completed("\[\]", \[inspect(beetle), never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], ?O5)

- cases:completed("\[\]", \[inspect(beetle), never paint\_test(beetle), never blue(beetle), green(beetle), never matte(beetle), glossy(beetle)\], \[glossy(beetle), green(beetle), inspect(beetle), never blue(beetle), never matte(beetle), never paint\_test(beetle)\])

### check 1 holds(?P5)

- check 1 holds(beetle)

### certain inspect(beetle)

Yes.

### cases:possible(inspect(beetle))

Yes.

### certain paint\_test(beetle)

No.

### cases:possible(paint\_test(beetle))

Yes.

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

### certain never paint\_test(beetle)

No.

### cases:possible(never paint\_test(beetle))

No.

### cases:relevant(never paint\_test(beetle), ?Q5)

- cases:relevant(never paint\_test(beetle), "\[\]")

### cases:gather(\[never paint\_test(beetle)\], \[paint\_test(beetle)\], ?R5)

- cases:gather(\[never paint\_test(beetle)\], \[paint\_test(beetle)\], "\[\]")

### cases:further("\[\]", \[paint\_test(beetle), never paint\_test(beetle)\], "\[\]", ?S5)

- cases:further("\[\]", \[paint\_test(beetle), never paint\_test(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[paint\_test(beetle)\]\], none)

No.

### cases:search(`set(c(struct('$md:paint_test', 'beetle')))`, none)

No.

### cases:step(\[paint\_test(beetle)\], `set(c(struct('$md:paint_test', 'beetle')))`, none)

No.

### cases:clash(\[paint\_test(beetle)\])

No.

### cases:branch(\[paint\_test(beetle)\], `set(c(struct('$md:paint_test', 'beetle')))`, none)

No.

### cases:record(cases:open("\[\]"), \[paint\_test(beetle)\], none)

No.

### check 1 fails(?T5)

No answers.

### check 1 holds(beetle)

Yes.

### check 2 holds(?U5)

- check 2 holds(beetle)

### certain never old(beetle)

Yes.

### cases:possible(never old(beetle))

No.

### cases:possible(old(beetle))

Yes.

### check 2 fails(?V5)

No answers.

### check 2 holds(beetle)

Yes.

### certain new(beetle)

Yes.

### cases:possible(new(beetle))

Yes.

### `open_case(struct('$md:paint_test', 'beetle'), _152)`

- `open_case(struct('$md:paint_test', 'beetle'), [struct('$md:glossy', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:paint_test', 'beetle'))])`

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:relevant(green(beetle), ?X5)

- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?Y5)

- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?Z5)

- cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], ?A6)

- cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:further(\[blue(beetle), glossy(beetle), never paint\_test(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], ?B6)

- cases:further(\[blue(beetle), glossy(beetle), never paint\_test(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\]\], \[\[paint\_test(beetle), never blue(beetle), never glossy(beetle)\], \[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[blue(beetle), glossy(beetle), never paint\_test(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], ?C6)

- cases:gather(\[blue(beetle), glossy(beetle), never paint\_test(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:further(\[never glossy(beetle), never matte(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), glossy(beetle), never paint\_test(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], ?D6)

- cases:further(\[never glossy(beetle), never matte(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), glossy(beetle), never paint\_test(beetle)\], \[\[matte(beetle), glossy(beetle)\]\], \[\[matte(beetle), glossy(beetle)\]\])

### cases:gather(\[never glossy(beetle), never matte(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), glossy(beetle), never paint\_test(beetle)\], ?E6)

- cases:gather(\[never glossy(beetle), never matte(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), glossy(beetle), never paint\_test(beetle)\], "\[\]")

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), glossy(beetle), never paint\_test(beetle), never glossy(beetle), never matte(beetle)\], "\[\]", ?F6)

- cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), glossy(beetle), never paint\_test(beetle), never glossy(beetle), never matte(beetle)\], "\[\]", "\[\]")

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

### cases:search(`set(c(struct('$md:blue', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?G6)

- cases:search(`set(c(struct('$md:blue', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[blue(beetle), paint\_test(beetle), matte(beetle)\]))

### cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?H6)

- cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[blue(beetle), paint\_test(beetle), matte(beetle)\]))

### cases:clash(\[blue(beetle)\])

No.

### cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?I6)

- cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:paint_test', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[blue(beetle), paint\_test(beetle), matte(beetle)\]))

### cases:search(`set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?J6)

- cases:search(`set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[paint\_test(beetle), matte(beetle)\]))

### cases:step("\[\]", `set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?K6)

- cases:step("\[\]", `set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[paint\_test(beetle), matte(beetle)\]))

### cases:branch(\[paint\_test(beetle)\], `set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?L6)

- cases:branch(\[paint\_test(beetle)\], `set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[paint\_test(beetle), matte(beetle)\]))

### cases:search(`set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?M6)

- cases:search(`set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[matte(beetle)\]))

### cases:step("\[\]", `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?N6)

- cases:step("\[\]", `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[matte(beetle)\]))

### cases:branch(\[matte(beetle)\], `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?O6)

- cases:branch(\[matte(beetle)\], `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[matte(beetle)\]))

### cases:record(cases:open("\[\]"), \[matte(beetle)\], ?P6)

- cases:record(cases:open("\[\]"), \[matte(beetle)\], cases:open(\[matte(beetle)\]))

### cases:otherwise(cases:open(\[matte(beetle)\]), matte(beetle), `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?Q6)

- cases:otherwise(cases:open(\[matte(beetle)\]), matte(beetle), `set(c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[matte(beetle)\]))

### cases:record(cases:open(\[matte(beetle)\]), \[paint\_test(beetle)\], ?R6)

- cases:record(cases:open(\[matte(beetle)\]), \[paint\_test(beetle)\], cases:open(\[paint\_test(beetle), matte(beetle)\]))

### cases:otherwise(cases:open(\[paint\_test(beetle), matte(beetle)\]), paint\_test(beetle), `set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, ?S6)

- cases:otherwise(cases:open(\[paint\_test(beetle), matte(beetle)\]), paint\_test(beetle), `set(c(struct('$md:paint_test', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:matte', 'beetle'), struct('$md:glossy', 'beetle')))`, cases:open(\[paint\_test(beetle), matte(beetle)\]))

### cases:record(cases:open(\[paint\_test(beetle), matte(beetle)\]), \[blue(beetle)\], ?T6)

- cases:record(cases:open(\[paint\_test(beetle), matte(beetle)\]), \[blue(beetle)\], cases:open(\[blue(beetle), paint\_test(beetle), matte(beetle)\]))

### cases:record(cases:open(\[blue(beetle), paint\_test(beetle), matte(beetle)\]), \[never green(beetle)\], none)

No.
