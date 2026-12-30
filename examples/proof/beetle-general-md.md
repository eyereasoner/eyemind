# Proof in Logic Markdown

## Answers

### certain beautiful(?car)

- certain beautiful(beetle)

### certain visible(?car)

- certain visible(beetle)

### open nice(?car)

- open nice(beetle): beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)

## Check results

### car(?car)

- [x] car(beetle)

## Steps

### question 1(beetle)

Clause 8, line 45:

?car = beetle

- certain beautiful(beetle)

### certain beautiful(beetle)

Clause 61:

`A` = beautiful(beetle), `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\]

- cases:possible(beautiful(beetle))
- cases:relevant(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])
- cases:solve(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], none)

### cases:possible(beautiful(beetle))

Clause 24, line 27:

?car = beetle

- cases:possible(nice(beetle))

### cases:possible(nice(beetle))

Clause 23, line 23:

?car = beetle

- cases:possible(green(beetle))

### cases:possible(green(beetle))

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:relevant(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

Clause 45:

`L` = beautiful(beetle), `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], `M` = never beautiful(beetle), `_#0` = ?A

- `once(or(unify(struct('$md:beautiful', 'beetle'), never(never(struct('$md:beautiful', 'beetle')))), and(not_unify(struct('$md:beautiful', 'beetle'), never(A)), unify(never(struct('$md:beautiful', 'beetle')), never(struct('$md:beautiful', 'beetle'))))))`
- cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

Clause 46:

`Ls` = \[beautiful(beetle)\], `Seen` = \[never beautiful(beetle)\], `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], `All` = `all(struct('$md:beautiful', 'beetle'))`, `Old` = `old(never(struct('$md:beautiful', 'beetle')))`, `C` = ?B, `_#0` = ?C, `Arity90` = ?D, `I` = ?E, `L` = ?F, `D` = ?G, `_#1` = ?H, `Arity91` = ?I, `J` = ?J, `K` = ?K, `_#2` = ?L, `Arity92` = ?M, `H` = ?N, `S` = ?O, `Cs0` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], `All93` = `all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))])`, `Item96` = ?P, `_#3` = ?Q, `Arity98` = ?R, `I94` = ?S, `H95` = ?T, `Before97` = ?U, `New` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))])`, `_#4` = ?V, `Arity99` = ?W, `_#5` = ?X, `Arity100` = ?Y, `Next` = \[never beautiful(beetle), beautiful(beetle)\], `Met` = `met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))`, `M` = ?Z, `_#6` = ?A1, `Arity101` = ?B1, `_#7` = ?C1, `Arity102` = ?D1, `_#8` = ?E1, `_#9` = ?F1, `Arity104` = ?G1, `I103` = ?H1, `Item103` = ?I1, `Ms0` = \[blue(beetle), nice(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle'))`, `Item108` = ?J1, `_#10` = ?K1, `Arity110` = ?L1, `I106` = ?M1, `H107` = ?N1, `Before109` = ?O1, `Ms` = \[blue(beetle), nice(beetle)\]

- `univ(all(struct('$md:beautiful', 'beetle')), ['all', struct('$md:beautiful', 'beetle')])`
- `univ(old(never(struct('$md:beautiful', 'beetle'))), ['old', never(struct('$md:beautiful', 'beetle'))])`
- `findall_sorted(B, and(functor(all(struct('$md:beautiful', 'beetle')), C, D), struct('amounts:upto', D, E), arg(E, all(struct('$md:beautiful', 'beetle')), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(never(struct('$md:beautiful', 'beetle'))), L, M), struct('amounts:upto', M, N), arg(N, old(never(struct('$md:beautiful', 'beetle'))), O), identical(K, O)), [])), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]])`
- `univ(all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]), ['all', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]])`
- `findall(P, and(functor(all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]), Q, R), struct('amounts:upto', R, S), arg(S, all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]), U), not_identical(P, U))))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]])`
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]])`
- `findall(F, or(and(functor(old(never(struct('$md:beautiful', 'beetle'))), V, W), struct('amounts:upto', W, E), arg(E, old(never(struct('$md:beautiful', 'beetle'))), F)), and(functor(all(struct('$md:beautiful', 'beetle')), X, Y), struct('amounts:upto', Y, E), arg(E, all(struct('$md:beautiful', 'beetle')), F))), [never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `univ(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), ['met', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `findall_sorted(Z, and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), I1), identical(I1, Z)), [])), [struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')])`
- `univ(all(struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')])`
- `findall(J1, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), K1, L1), struct('amounts:upto', L1, M1), arg(M1, all(struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, all(struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), O1), not_identical(J1, O1))))), [struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')])`
- cases:further(\[blue(beetle), nice(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:further(\[blue(beetle), nice(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

Clause 48:

`L` = blue(beetle), `Ls` = \[nice(beetle)\], `Seen` = \[never beautiful(beetle), beautiful(beetle)\], `New` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])`, `C` = ?P1, `_#0` = ?Q1, `Arity111` = ?R1, `I` = ?S1, `_#1` = ?T1, `Arity112` = ?U1

- cases:gather(\[blue(beetle), nice(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(P1, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]), P1)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), P1))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`

### cases:gather(\[blue(beetle), nice(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

Clause 46:

`Ls` = \[blue(beetle), nice(beetle)\], `Seen` = \[never beautiful(beetle), beautiful(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], `All` = `all(struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle'))`, `Old` = `old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))`, `C` = ?V1, `_#0` = ?W1, `Arity90` = ?X1, `I` = ?Y1, `L` = ?Z1, `D` = ?A2, `_#1` = ?B2, `Arity91` = ?C2, `J` = ?D2, `K` = ?E2, `_#2` = ?F2, `Arity92` = ?G2, `H` = ?H2, `S` = ?I2, `Cs0` = \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])`, `Item96` = ?J2, `_#3` = ?K2, `Arity98` = ?L2, `I94` = ?M2, `H95` = ?N2, `Before97` = ?O2, `New` = \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])`, `_#4` = ?P2, `Arity99` = ?Q2, `_#5` = ?R2, `Arity100` = ?S2, `Next` = \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\], `Met` = `met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle'))`, `M` = ?T2, `_#6` = ?U2, `Arity101` = ?V2, `_#7` = ?W2, `Arity102` = ?X2, `_#8` = ?Y2, `_#9` = ?Z2, `Arity104` = ?A3, `I103` = ?B3, `Item103` = ?C3, `Ms0` = \[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], `All105` = `all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle')))`, `Item108` = ?D3, `_#10` = ?E3, `Arity110` = ?F3, `I106` = ?G3, `H107` = ?H3, `Before109` = ?I3, `Ms` = \[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\]

- `univ(all(struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')])`
- `univ(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), ['old', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `findall_sorted(V1, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), W1, X1), struct('amounts:upto', X1, Y1), arg(Y1, all(struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), Z1), struct('cases:helps', Z1, V1), univ(A2, ['c', ...V1]), findall(1, and(functor(A2, B2, C2), struct('amounts:upto', C2, D2), arg(D2, A2, E2), functor(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), F2, G2), struct('amounts:upto', G2, H2), arg(H2, old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), I2), identical(E2, I2)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(J2, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), K2, L2), struct('amounts:upto', L2, M2), arg(M2, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), J2), once(or(eq(M2, 1), and(is(N2, sub(M2, 1)), arg(N2, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), O2), not_identical(J2, O2))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(Z1, or(and(functor(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), P2, Q2), struct('amounts:upto', Q2, Y1), arg(Y1, old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), Z1)), and(functor(all(struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), R2, S2), struct('amounts:upto', S2, Y1), arg(Y1, all(struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), Z1))), [never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')])`
- `univ(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), ['met', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')])`
- `findall_sorted(T2, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), U2, V2), struct('amounts:upto', V2, Y1), arg(Y1, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), V1), univ(A2, ['c', ...V1]), functor(A2, W2, X2), struct('amounts:upto', X2, D2), arg(D2, A2, E2), once(or(unify(E2, never(T2)), and(not_unify(E2, never(Y2)), unify(T2, never(E2))))), findall(1, and(functor(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), Z2, A3), struct('amounts:upto', A3, B3), arg(B3, met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), C3), identical(C3, T2)), [])), [struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))])`
- `univ(all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))), ['all', struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))])`
- `findall(D3, and(functor(all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))), E3, F3), struct('amounts:upto', F3, G3), arg(G3, all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))), D3), once(or(eq(G3, 1), and(is(H3, sub(G3, 1)), arg(H3, all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))), I3), not_identical(D3, I3))))), [struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))])`
- cases:further(\[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:further(\[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

Clause 48:

`L` = green(beetle), `Ls` = \[never blue(beetle), never green(beetle), never nice(beetle)\], `Seen` = \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\], `New` = \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])`, `More` = more, `C` = ?J3, `_#0` = ?K3, `Arity111` = ?L3, `I` = ?M3, `_#1` = ?N3, `Arity112` = ?O3

- cases:gather(\[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(J3, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), J3)), and(functor('more', N3, O3), struct('amounts:upto', O3, M3), arg(M3, 'more', J3))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`

### cases:gather(\[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\], "\[\]")

Clause 46:

`Ls` = \[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], `Seen` = \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\], `Cs` = "\[\]", `All` = `all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle')))`, `Old` = `old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle'))`, `C` = ?P3, `_#0` = ?Q3, `Arity90` = ?R3, `I` = ?S3, `L` = ?T3, `D` = ?U3, `_#1` = ?V3, `Arity91` = ?W3, `J` = ?X3, `K` = ?Y3, `_#2` = ?Z3, `Arity92` = ?A4, `H` = ?B4, `S` = ?C4, `Cs0` = "\[\]", `All93` = all, `Item96` = ?D4, `_#3` = ?E4, `Arity98` = ?F4, `I94` = ?G4, `H95` = ?H4, `Before97` = ?I4, `New` = "\[\]", `Set` = set, `_#4` = ?J4, `Arity99` = ?K4, `_#5` = ?L4, `Arity100` = ?M4, `Next` = \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle), green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], `Met` = `met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle')))`, `M` = ?N4, `_#6` = ?O4, `Arity101` = ?P4, `_#7` = ?Q4, `Arity102` = ?R4, `_#8` = ?S4, `_#9` = ?T4, `Arity104` = ?U4, `I103` = ?V4, `Item103` = ?W4, `Ms0` = "\[\]", `All105` = all, `Item108` = ?X4, `_#10` = ?Y4, `Arity110` = ?Z4, `I106` = ?A5, `H107` = ?B5, `Before109` = ?C5, `Ms` = "\[\]"

- `univ(all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))), ['all', struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))])`
- `univ(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), ['old', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')])`
- `findall_sorted(P3, and(functor(all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))), Q3, R3), struct('amounts:upto', R3, S3), arg(S3, all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))), T3), struct('cases:helps', T3, P3), univ(U3, ['c', ...P3]), findall(1, and(functor(U3, V3, W3), struct('amounts:upto', W3, X3), arg(X3, U3, Y3), functor(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), Z3, A4), struct('amounts:upto', A4, B4), arg(B4, old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), C4), identical(Y3, C4)), [])), [])`
- `univ('all', ['all'])`
- `findall(D4, and(functor('all', E4, F4), struct('amounts:upto', F4, G4), arg(G4, 'all', D4), once(or(eq(G4, 1), and(is(H4, sub(G4, 1)), arg(H4, 'all', I4), not_identical(D4, I4))))), [])`
- `univ('set', ['set'])`
- `findall(T3, or(and(functor(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), J4, K4), struct('amounts:upto', K4, S3), arg(S3, old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle')), T3)), and(functor(all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))), L4, M4), struct('amounts:upto', M4, S3), arg(S3, all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))), T3))), [never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))])`
- `univ(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))), ['met', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))])`
- `findall_sorted(N4, and(functor('set', O4, P4), struct('amounts:upto', P4, S3), arg(S3, 'set', P3), univ(U3, ['c', ...P3]), functor(U3, Q4, R4), struct('amounts:upto', R4, X3), arg(X3, U3, Y3), once(or(unify(Y3, never(N4)), and(not_unify(Y3, never(S4)), unify(N4, never(Y3))))), findall(1, and(functor(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))), T4, U4), struct('amounts:upto', U4, V4), arg(V4, met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))), W4), identical(W4, N4)), [])), [])`
- `univ('all', ['all'])`
- `findall(X4, and(functor('all', Y4, Z4), struct('amounts:upto', Z4, A5), arg(A5, 'all', X4), once(or(eq(A5, 1), and(is(B5, sub(A5, 1)), arg(B5, 'all', C5), not_identical(X4, C5))))), [])`
- cases:further("\[\]", \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle), green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], "\[\]", "\[\]")

### cases:possible(blue(beetle))

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:possible(visible(beetle))

Clause 26, line 35:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:clause(nice(beetle), \[nice(beetle), never green(beetle)\])

Clause 23, line 23:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[nice(beetle), never green(beetle)\])

Clause 23, line 23:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never nice(beetle)\])

Clause 24, line 27:

?car = beetle

- cases:possible(nice(beetle))

### cases:clause(never nice(beetle), \[beautiful(beetle), never nice(beetle)\])

Clause 24, line 27:

?car = beetle

- cases:possible(nice(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 25, line 31:

?car = beetle

- cases:possible(blue(beetle))

### cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 25, line 31:

?car = beetle

- cases:possible(blue(beetle))

### cases:clause(visible(beetle), \[visible(beetle), never green(beetle)\])

Clause 26, line 35:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[visible(beetle), never green(beetle)\])

Clause 26, line 35:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(visible(beetle), \[visible(beetle), never blue(beetle)\])

Clause 27, line 39:

?car = beetle

- cases:possible(blue(beetle))

### cases:clause(never blue(beetle), \[visible(beetle), never blue(beetle)\])

Clause 27, line 39:

?car = beetle

- cases:possible(blue(beetle))

### question 2(beetle)

Clause 10, line 46:

?car = beetle

- certain visible(beetle)

### certain visible(beetle)

Clause 61:

`A` = visible(beetle), `Cs` = \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\]

- cases:possible(visible(beetle))
- cases:relevant(visible(beetle), \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])
- cases:solve(\[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], none)

### cases:relevant(visible(beetle), \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

Clause 45:

`L` = visible(beetle), `Cs` = \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], `M` = never visible(beetle), `_#0` = ?D5

- `once(or(unify(struct('$md:visible', 'beetle'), never(never(struct('$md:visible', 'beetle')))), and(not_unify(struct('$md:visible', 'beetle'), never(D5)), unify(never(struct('$md:visible', 'beetle')), never(struct('$md:visible', 'beetle'))))))`
- cases:gather(\[visible(beetle)\], \[never visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:gather(\[visible(beetle)\], \[never visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

Clause 46:

`Ls` = \[visible(beetle)\], `Seen` = \[never visible(beetle)\], `Cs` = \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], `All` = `all(struct('$md:visible', 'beetle'))`, `Old` = `old(never(struct('$md:visible', 'beetle')))`, `C` = ?E5, `_#0` = ?F5, `Arity90` = ?G5, `I` = ?H5, `L` = ?I5, `D` = ?J5, `_#1` = ?K5, `Arity91` = ?L5, `J` = ?M5, `K` = ?N5, `_#2` = ?O5, `Arity92` = ?P5, `H` = ?Q5, `S` = ?R5, `Cs0` = \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\], `All93` = `all([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))])`, `Item96` = ?S5, `_#3` = ?T5, `Arity98` = ?U5, `I94` = ?V5, `H95` = ?W5, `Before97` = ?X5, `New` = \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\], `Set` = `set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))])`, `_#4` = ?Y5, `Arity99` = ?Z5, `_#5` = ?A6, `Arity100` = ?B6, `Next` = \[never visible(beetle), visible(beetle)\], `Met` = `met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'))`, `M` = ?C6, `_#6` = ?D6, `Arity101` = ?E6, `_#7` = ?F6, `Arity102` = ?G6, `_#8` = ?H6, `_#9` = ?I6, `Arity104` = ?J6, `I103` = ?K6, `Item103` = ?L6, `Ms0` = \[blue(beetle), green(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'))`, `Item108` = ?M6, `_#10` = ?N6, `Arity110` = ?O6, `I106` = ?P6, `H107` = ?Q6, `Before109` = ?R6, `Ms` = \[blue(beetle), green(beetle)\]

- `univ(all(struct('$md:visible', 'beetle')), ['all', struct('$md:visible', 'beetle')])`
- `univ(old(never(struct('$md:visible', 'beetle'))), ['old', never(struct('$md:visible', 'beetle'))])`
- `findall_sorted(E5, and(functor(all(struct('$md:visible', 'beetle')), F5, G5), struct('amounts:upto', G5, H5), arg(H5, all(struct('$md:visible', 'beetle')), I5), struct('cases:helps', I5, E5), univ(J5, ['c', ...E5]), findall(1, and(functor(J5, K5, L5), struct('amounts:upto', L5, M5), arg(M5, J5, N5), functor(old(never(struct('$md:visible', 'beetle'))), O5, P5), struct('amounts:upto', P5, Q5), arg(Q5, old(never(struct('$md:visible', 'beetle'))), R5), identical(N5, R5)), [])), [[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(all([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]), ['all', [struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(S5, and(functor(all([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]), T5, U5), struct('amounts:upto', U5, V5), arg(V5, all([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]), S5), once(or(eq(V5, 1), and(is(W5, sub(V5, 1)), arg(W5, all([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]), X5), not_identical(S5, X5))))), [[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(I5, or(and(functor(old(never(struct('$md:visible', 'beetle'))), Y5, Z5), struct('amounts:upto', Z5, H5), arg(H5, old(never(struct('$md:visible', 'beetle'))), I5)), and(functor(all(struct('$md:visible', 'beetle')), A6, B6), struct('amounts:upto', B6, H5), arg(H5, all(struct('$md:visible', 'beetle')), I5))), [never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')])`
- `univ(met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')), ['met', never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')])`
- `findall_sorted(C6, and(functor(set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]), D6, E6), struct('amounts:upto', E6, H5), arg(H5, set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]), E5), univ(J5, ['c', ...E5]), functor(J5, F6, G6), struct('amounts:upto', G6, M5), arg(M5, J5, N5), once(or(unify(N5, never(C6)), and(not_unify(N5, never(H6)), unify(C6, never(N5))))), findall(1, and(functor(met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')), I6, J6), struct('amounts:upto', J6, K6), arg(K6, met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')), L6), identical(L6, C6)), [])), [struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')])`
- `univ(all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')])`
- `findall(M6, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), N6, O6), struct('amounts:upto', O6, P6), arg(P6, all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), M6), once(or(eq(P6, 1), and(is(Q6, sub(P6, 1)), arg(Q6, all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), R6), not_identical(M6, R6))))), [struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')])`
- cases:further(\[blue(beetle), green(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:further(\[blue(beetle), green(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

Clause 48:

`L` = blue(beetle), `Ls` = \[green(beetle)\], `Seen` = \[never visible(beetle), visible(beetle)\], `New` = \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\], `Cs` = \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], `Set` = `set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])`, `C` = ?S6, `_#0` = ?T6, `Arity111` = ?U6, `I` = ?V6, `_#1` = ?W6, `Arity112` = ?X6

- cases:gather(\[blue(beetle), green(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])
- `univ(set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(S6, or(and(functor(set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]), T6, U6), struct('amounts:upto', U6, V6), arg(V6, set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]), S6)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), W6, X6), struct('amounts:upto', X6, V6), arg(V6, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), S6))), [[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`

### cases:gather(\[blue(beetle), green(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

Clause 46:

`Ls` = \[blue(beetle), green(beetle)\], `Seen` = \[never visible(beetle), visible(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], `All` = `all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'))`, `Old` = `old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'))`, `C` = ?Y6, `_#0` = ?Z6, `Arity90` = ?A7, `I` = ?B7, `L` = ?C7, `D` = ?D7, `_#1` = ?E7, `Arity91` = ?F7, `J` = ?G7, `K` = ?H7, `_#2` = ?I7, `Arity92` = ?J7, `H` = ?K7, `S` = ?L7, `Cs0` = \[\[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `Item96` = ?M7, `_#3` = ?N7, `Arity98` = ?O7, `I94` = ?P7, `H95` = ?Q7, `Before97` = ?R7, `New` = \[\[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `_#4` = ?S7, `Arity99` = ?T7, `_#5` = ?U7, `Arity100` = ?V7, `Next` = \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\], `Met` = `met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'))`, `M` = ?W7, `_#6` = ?X7, `Arity101` = ?Y7, `_#7` = ?Z7, `Arity102` = ?A8, `_#8` = ?B8, `_#9` = ?C8, `Arity104` = ?D8, `I103` = ?E8, `Item103` = ?F8, `Ms0` = \[never blue(beetle), never green(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Item108` = ?G8, `_#10` = ?H8, `Arity110` = ?I8, `I106` = ?J8, `H107` = ?K8, `Before109` = ?L8, `Ms` = \[never blue(beetle), never green(beetle)\]

- `univ(all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')])`
- `univ(old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')), ['old', never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')])`
- `findall_sorted(Y6, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), Z6, A7), struct('amounts:upto', A7, B7), arg(B7, all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), C7), struct('cases:helps', C7, Y6), univ(D7, ['c', ...Y6]), findall(1, and(functor(D7, E7, F7), struct('amounts:upto', F7, G7), arg(G7, D7, H7), functor(old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')), I7, J7), struct('amounts:upto', J7, K7), arg(K7, old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')), L7), identical(H7, L7)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(M7, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), N7, O7), struct('amounts:upto', O7, P7), arg(P7, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), M7), once(or(eq(P7, 1), and(is(Q7, sub(P7, 1)), arg(Q7, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), R7), not_identical(M7, R7))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(C7, or(and(functor(old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')), S7, T7), struct('amounts:upto', T7, B7), arg(B7, old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')), C7)), and(functor(all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), U7, V7), struct('amounts:upto', V7, B7), arg(B7, all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), C7))), [never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')])`
- `univ(met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), ['met', never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')])`
- `findall_sorted(W7, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), X7, Y7), struct('amounts:upto', Y7, B7), arg(B7, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), Y6), univ(D7, ['c', ...Y6]), functor(D7, Z7, A8), struct('amounts:upto', A8, G7), arg(G7, D7, H7), once(or(unify(H7, never(W7)), and(not_unify(H7, never(B8)), unify(W7, never(H7))))), findall(1, and(functor(met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), C8, D8), struct('amounts:upto', D8, E8), arg(E8, met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), F8), identical(F8, W7)), [])), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall(G8, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), H8, I8), struct('amounts:upto', I8, J8), arg(J8, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), G8), once(or(eq(J8, 1), and(is(K8, sub(J8, 1)), arg(K8, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), L8), not_identical(G8, L8))))), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- cases:further(\[never blue(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

Clause 48:

`L` = never blue(beetle), `Ls` = \[never green(beetle)\], `Seen` = \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\], `New` = \[\[green(beetle), blue(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], `Rest` = \[\[nice(beetle), never green(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `More` = `more([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])`, `C` = ?M8, `_#0` = ?N8, `Arity111` = ?O8, `I` = ?P8, `_#1` = ?Q8, `Arity112` = ?R8

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\], \[\[nice(beetle), never green(beetle)\]\])
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(more([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['more', [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(M8, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), N8, O8), struct('amounts:upto', O8, P8), arg(P8, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), M8)), and(functor(more([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), Q8, R8), struct('amounts:upto', R8, P8), arg(P8, more([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), M8))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\], \[\[nice(beetle), never green(beetle)\]\])

Clause 46:

`Ls` = \[never blue(beetle), never green(beetle)\], `Seen` = \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\], `Cs` = \[\[nice(beetle), never green(beetle)\]\], `All` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Old` = `old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'))`, `C` = ?S8, `_#0` = ?T8, `Arity90` = ?U8, `I` = ?V8, `L` = ?W8, `D` = ?X8, `_#1` = ?Y8, `Arity91` = ?Z8, `J` = ?A9, `K` = ?B9, `_#2` = ?C9, `Arity92` = ?D9, `H` = ?E9, `S` = ?F9, `Cs0` = \[\[nice(beetle), never green(beetle)\]\], `All93` = `all([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])`, `Item96` = ?G9, `_#3` = ?H9, `Arity98` = ?I9, `I94` = ?J9, `H95` = ?K9, `Before97` = ?L9, `New` = \[\[nice(beetle), never green(beetle)\]\], `Set` = `set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])`, `_#4` = ?M9, `Arity99` = ?N9, `_#5` = ?O9, `Arity100` = ?P9, `Next` = \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], `Met` = `met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `M` = ?Q9, `_#6` = ?R9, `Arity101` = ?S9, `_#7` = ?T9, `Arity102` = ?U9, `_#8` = ?V9, `_#9` = ?W9, `Arity104` = ?X9, `I103` = ?Y9, `Item103` = ?Z9, `Ms0` = \[never nice(beetle)\], `All105` = `all(never(struct('$md:nice', 'beetle')))`, `Item108` = ?A10, `_#10` = ?B10, `Arity110` = ?C10, `I106` = ?D10, `H107` = ?E10, `Before109` = ?F10, `Ms` = \[never nice(beetle)\]

- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), ['old', never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')])`
- `findall_sorted(S8, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), T8, U8), struct('amounts:upto', U8, V8), arg(V8, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), W8), struct('cases:helps', W8, S8), univ(X8, ['c', ...S8]), findall(1, and(functor(X8, Y8, Z8), struct('amounts:upto', Z8, A9), arg(A9, X8, B9), functor(old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), C9, D9), struct('amounts:upto', D9, E9), arg(E9, old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), F9), identical(B9, F9)), [])), [[struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(all([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['all', [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(G9, and(functor(all([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), H9, I9), struct('amounts:upto', I9, J9), arg(J9, all([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), G9), once(or(eq(J9, 1), and(is(K9, sub(J9, 1)), arg(K9, all([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), L9), not_identical(G9, L9))))), [[struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(W8, or(and(functor(old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), M9, N9), struct('amounts:upto', N9, V8), arg(V8, old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), W8)), and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), O9, P9), struct('amounts:upto', P9, V8), arg(V8, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), W8))), [never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['met', never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall_sorted(Q9, and(functor(set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), R9, S9), struct('amounts:upto', S9, V8), arg(V8, set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), S8), univ(X8, ['c', ...S8]), functor(X8, T9, U9), struct('amounts:upto', U9, A9), arg(A9, X8, B9), once(or(unify(B9, never(Q9)), and(not_unify(B9, never(V9)), unify(Q9, never(B9))))), findall(1, and(functor(met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), W9, X9), struct('amounts:upto', X9, Y9), arg(Y9, met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), Z9), identical(Z9, Q9)), [])), [never(struct('$md:nice', 'beetle'))])`
- `univ(all(never(struct('$md:nice', 'beetle'))), ['all', never(struct('$md:nice', 'beetle'))])`
- `findall(A10, and(functor(all(never(struct('$md:nice', 'beetle'))), B10, C10), struct('amounts:upto', C10, D10), arg(D10, all(never(struct('$md:nice', 'beetle'))), A10), once(or(eq(D10, 1), and(is(E10, sub(D10, 1)), arg(E10, all(never(struct('$md:nice', 'beetle'))), F10), not_identical(A10, F10))))), [never(struct('$md:nice', 'beetle'))])`
- cases:further(\[never nice(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], \[\[nice(beetle), never green(beetle)\]\], \[\[nice(beetle), never green(beetle)\]\])

### cases:further(\[never nice(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], \[\[nice(beetle), never green(beetle)\]\], \[\[nice(beetle), never green(beetle)\]\])

Clause 48:

`L` = never nice(beetle), `Ls` = "\[\]", `Seen` = \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], `New` = \[\[nice(beetle), never green(beetle)\]\], `Cs` = \[\[nice(beetle), never green(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])`, `More` = more, `C` = ?G10, `_#0` = ?H10, `Arity111` = ?I10, `I` = ?J10, `_#1` = ?K10, `Arity112` = ?L10

- cases:gather(\[never nice(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]")
- `univ(set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(G10, or(and(functor(set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), H10, I10), struct('amounts:upto', I10, J10), arg(J10, set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), G10)), and(functor('more', K10, L10), struct('amounts:upto', L10, J10), arg(J10, 'more', G10))), [[struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`

### cases:gather(\[never nice(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]")

Clause 46:

`Ls` = \[never nice(beetle)\], `Seen` = \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:nice', 'beetle')))`, `Old` = `old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `C` = ?M10, `_#0` = ?N10, `Arity90` = ?O10, `I` = ?P10, `L` = ?Q10, `D` = ?R10, `_#1` = ?S10, `Arity91` = ?T10, `J` = ?U10, `K` = ?V10, `_#2` = ?W10, `Arity92` = ?X10, `H` = ?Y10, `S` = ?Z10, `Cs0` = "\[\]", `All93` = all, `Item96` = ?A11, `_#3` = ?B11, `Arity98` = ?C11, `I94` = ?D11, `H95` = ?E11, `Before97` = ?F11, `New` = "\[\]", `Set` = set, `_#4` = ?G11, `Arity99` = ?H11, `_#5` = ?I11, `Arity100` = ?J11, `Next` = \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], `Met` = `met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle')))`, `M` = ?K11, `_#6` = ?L11, `Arity101` = ?M11, `_#7` = ?N11, `Arity102` = ?O11, `_#8` = ?P11, `_#9` = ?Q11, `Arity104` = ?R11, `I103` = ?S11, `Item103` = ?T11, `Ms0` = "\[\]", `All105` = all, `Item108` = ?U11, `_#10` = ?V11, `Arity110` = ?W11, `I106` = ?X11, `H107` = ?Y11, `Before109` = ?Z11, `Ms` = "\[\]"

- `univ(all(never(struct('$md:nice', 'beetle'))), ['all', never(struct('$md:nice', 'beetle'))])`
- `univ(old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['old', never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall_sorted(M10, and(functor(all(never(struct('$md:nice', 'beetle'))), N10, O10), struct('amounts:upto', O10, P10), arg(P10, all(never(struct('$md:nice', 'beetle'))), Q10), struct('cases:helps', Q10, M10), univ(R10, ['c', ...M10]), findall(1, and(functor(R10, S10, T10), struct('amounts:upto', T10, U10), arg(U10, R10, V10), functor(old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), W10, X10), struct('amounts:upto', X10, Y10), arg(Y10, old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), Z10), identical(V10, Z10)), [])), [])`
- `univ('all', ['all'])`
- `findall(A11, and(functor('all', B11, C11), struct('amounts:upto', C11, D11), arg(D11, 'all', A11), once(or(eq(D11, 1), and(is(E11, sub(D11, 1)), arg(E11, 'all', F11), not_identical(A11, F11))))), [])`
- `univ('set', ['set'])`
- `findall(Q10, or(and(functor(old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), G11, H11), struct('amounts:upto', H11, P10), arg(P10, old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), Q10)), and(functor(all(never(struct('$md:nice', 'beetle'))), I11, J11), struct('amounts:upto', J11, P10), arg(P10, all(never(struct('$md:nice', 'beetle'))), Q10))), [never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))])`
- `univ(met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))), ['met', never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))])`
- `findall_sorted(K11, and(functor('set', L11, M11), struct('amounts:upto', M11, P10), arg(P10, 'set', M10), univ(R10, ['c', ...M10]), functor(R10, N11, O11), struct('amounts:upto', O11, U10), arg(U10, R10, V10), once(or(unify(V10, never(K11)), and(not_unify(V10, never(P11)), unify(K11, never(V10))))), findall(1, and(functor(met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))), Q11, R11), struct('amounts:upto', R11, S11), arg(S11, met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))), T11), identical(T11, K11)), [])), [])`
- `univ('all', ['all'])`
- `findall(U11, and(functor('all', V11, W11), struct('amounts:upto', W11, X11), arg(X11, 'all', U11), once(or(eq(X11, 1), and(is(Y11, sub(X11, 1)), arg(Y11, 'all', Z11), not_identical(U11, Z11))))), [])`
- cases:further("\[\]", \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], "\[\]", "\[\]")

### question 3(beetle, \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

Clause 12, line 47:

?car = beetle, `V1` = \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\]

- open nice(beetle)

### open nice(beetle)

Clause 63:

`A` = nice(beetle), `Case` = \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\], `Cs` = \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `Ls` = \[never nice(beetle), never green(beetle), blue(beetle)\]

- cases:possible(nice(beetle))
- cases:relevant(nice(beetle), \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(\[never nice(beetle), never green(beetle), blue(beetle)\]))
- cases:shown(\[never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

### cases:relevant(nice(beetle), \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 45:

`L` = nice(beetle), `Cs` = \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `M` = never nice(beetle), `_#0` = ?A12

- `once(or(unify(struct('$md:nice', 'beetle'), never(never(struct('$md:nice', 'beetle')))), and(not_unify(struct('$md:nice', 'beetle'), never(A12)), unify(never(struct('$md:nice', 'beetle')), never(struct('$md:nice', 'beetle'))))))`
- cases:gather(\[nice(beetle)\], \[never nice(beetle)\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[nice(beetle)\], \[never nice(beetle)\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 46:

`Ls` = \[nice(beetle)\], `Seen` = \[never nice(beetle)\], `Cs` = \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `All` = `all(struct('$md:nice', 'beetle'))`, `Old` = `old(never(struct('$md:nice', 'beetle')))`, `C` = ?B12, `_#0` = ?C12, `Arity90` = ?D12, `I` = ?E12, `L` = ?F12, `D` = ?G12, `_#1` = ?H12, `Arity91` = ?I12, `J` = ?J12, `K` = ?K12, `_#2` = ?L12, `Arity92` = ?M12, `H` = ?N12, `S` = ?O12, `Cs0` = \[\[nice(beetle), never green(beetle)\]\], `All93` = `all([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])`, `Item96` = ?P12, `_#3` = ?Q12, `Arity98` = ?R12, `I94` = ?S12, `H95` = ?T12, `Before97` = ?U12, `New` = \[\[nice(beetle), never green(beetle)\]\], `Set` = `set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])`, `_#4` = ?V12, `Arity99` = ?W12, `_#5` = ?X12, `Arity100` = ?Y12, `Next` = \[never nice(beetle), nice(beetle)\], `Met` = `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'))`, `M` = ?Z12, `_#6` = ?A13, `Arity101` = ?B13, `_#7` = ?C13, `Arity102` = ?D13, `_#8` = ?E13, `_#9` = ?F13, `Arity104` = ?G13, `I103` = ?H13, `Item103` = ?I13, `Ms0` = \[green(beetle)\], `All105` = `all(struct('$md:green', 'beetle'))`, `Item108` = ?J13, `_#10` = ?K13, `Arity110` = ?L13, `I106` = ?M13, `H107` = ?N13, `Before109` = ?O13, `Ms` = \[green(beetle)\]

- `univ(all(struct('$md:nice', 'beetle')), ['all', struct('$md:nice', 'beetle')])`
- `univ(old(never(struct('$md:nice', 'beetle'))), ['old', never(struct('$md:nice', 'beetle'))])`
- `findall_sorted(B12, and(functor(all(struct('$md:nice', 'beetle')), C12, D12), struct('amounts:upto', D12, E12), arg(E12, all(struct('$md:nice', 'beetle')), F12), struct('cases:helps', F12, B12), univ(G12, ['c', ...B12]), findall(1, and(functor(G12, H12, I12), struct('amounts:upto', I12, J12), arg(J12, G12, K12), functor(old(never(struct('$md:nice', 'beetle'))), L12, M12), struct('amounts:upto', M12, N12), arg(N12, old(never(struct('$md:nice', 'beetle'))), O12), identical(K12, O12)), [])), [[struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(all([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['all', [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(P12, and(functor(all([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), Q12, R12), struct('amounts:upto', R12, S12), arg(S12, all([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), P12), once(or(eq(S12, 1), and(is(T12, sub(S12, 1)), arg(T12, all([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), U12), not_identical(P12, U12))))), [[struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(F12, or(and(functor(old(never(struct('$md:nice', 'beetle'))), V12, W12), struct('amounts:upto', W12, E12), arg(E12, old(never(struct('$md:nice', 'beetle'))), F12)), and(functor(all(struct('$md:nice', 'beetle')), X12, Y12), struct('amounts:upto', Y12, E12), arg(E12, all(struct('$md:nice', 'beetle')), F12))), [never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')])`
- `univ(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), ['met', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')])`
- `findall_sorted(Z12, and(functor(set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), A13, B13), struct('amounts:upto', B13, E12), arg(E12, set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), B12), univ(G12, ['c', ...B12]), functor(G12, C13, D13), struct('amounts:upto', D13, J12), arg(J12, G12, K12), once(or(unify(K12, never(Z12)), and(not_unify(K12, never(E13)), unify(Z12, never(K12))))), findall(1, and(functor(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), F13, G13), struct('amounts:upto', G13, H13), arg(H13, met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), I13), identical(I13, Z12)), [])), [struct('$md:green', 'beetle')])`
- `univ(all(struct('$md:green', 'beetle')), ['all', struct('$md:green', 'beetle')])`
- `findall(J13, and(functor(all(struct('$md:green', 'beetle')), K13, L13), struct('amounts:upto', L13, M13), arg(M13, all(struct('$md:green', 'beetle')), J13), once(or(eq(M13, 1), and(is(N13, sub(M13, 1)), arg(N13, all(struct('$md:green', 'beetle')), O13), not_identical(J13, O13))))), [struct('$md:green', 'beetle')])`
- cases:further(\[green(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[nice(beetle), never green(beetle)\]\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:further(\[green(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[nice(beetle), never green(beetle)\]\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 48:

`L` = green(beetle), `Ls` = "\[\]", `Seen` = \[never nice(beetle), nice(beetle)\], `New` = \[\[nice(beetle), never green(beetle)\]\], `Cs` = \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `C` = ?P13, `_#0` = ?Q13, `Arity111` = ?R13, `I` = ?S13, `_#1` = ?T13, `Arity112` = ?U13

- cases:gather(\[green(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])
- `univ(set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(P13, or(and(functor(set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), Q13, R13), struct('amounts:upto', R13, S13), arg(S13, set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), P13)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), T13, U13), struct('amounts:upto', U13, S13), arg(S13, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), P13))), [[struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[green(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 46:

`Ls` = \[green(beetle)\], `Seen` = \[never nice(beetle), nice(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\]\], `All` = `all(struct('$md:green', 'beetle'))`, `Old` = `old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'))`, `C` = ?V13, `_#0` = ?W13, `Arity90` = ?X13, `I` = ?Y13, `L` = ?Z13, `D` = ?A14, `_#1` = ?B14, `Arity91` = ?C14, `J` = ?D14, `K` = ?E14, `_#2` = ?F14, `Arity92` = ?G14, `H` = ?H14, `S` = ?I14, `Cs0` = \[\[green(beetle), blue(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `Item96` = ?J14, `_#3` = ?K14, `Arity98` = ?L14, `I94` = ?M14, `H95` = ?N14, `Before97` = ?O14, `New` = \[\[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `_#4` = ?P14, `Arity99` = ?Q14, `_#5` = ?R14, `Arity100` = ?S14, `Next` = \[never nice(beetle), nice(beetle), green(beetle)\], `Met` = `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'))`, `M` = ?T14, `_#6` = ?U14, `Arity101` = ?V14, `_#7` = ?W14, `Arity102` = ?X14, `_#8` = ?Y14, `_#9` = ?Z14, `Arity104` = ?A15, `I103` = ?B15, `Item103` = ?C15, `Ms0` = \[never blue(beetle), never green(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Item108` = ?D15, `_#10` = ?E15, `Arity110` = ?F15, `I106` = ?G15, `H107` = ?H15, `Before109` = ?I15, `Ms` = \[never blue(beetle), never green(beetle)\]

- `univ(all(struct('$md:green', 'beetle')), ['all', struct('$md:green', 'beetle')])`
- `univ(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), ['old', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')])`
- `findall_sorted(V13, and(functor(all(struct('$md:green', 'beetle')), W13, X13), struct('amounts:upto', X13, Y13), arg(Y13, all(struct('$md:green', 'beetle')), Z13), struct('cases:helps', Z13, V13), univ(A14, ['c', ...V13]), findall(1, and(functor(A14, B14, C14), struct('amounts:upto', C14, D14), arg(D14, A14, E14), functor(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), F14, G14), struct('amounts:upto', G14, H14), arg(H14, old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), I14), identical(E14, I14)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(J14, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), K14, L14), struct('amounts:upto', L14, M14), arg(M14, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), J14), once(or(eq(M14, 1), and(is(N14, sub(M14, 1)), arg(N14, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), O14), not_identical(J14, O14))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(Z13, or(and(functor(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), P14, Q14), struct('amounts:upto', Q14, Y13), arg(Y13, old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), Z13)), and(functor(all(struct('$md:green', 'beetle')), R14, S14), struct('amounts:upto', S14, Y13), arg(Y13, all(struct('$md:green', 'beetle')), Z13))), [never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle')])`
- `univ(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle')), ['met', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle')])`
- `findall_sorted(T14, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), U14, V14), struct('amounts:upto', V14, Y13), arg(Y13, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), V13), univ(A14, ['c', ...V13]), functor(A14, W14, X14), struct('amounts:upto', X14, D14), arg(D14, A14, E14), once(or(unify(E14, never(T14)), and(not_unify(E14, never(Y14)), unify(T14, never(E14))))), findall(1, and(functor(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle')), Z14, A15), struct('amounts:upto', A15, B15), arg(B15, met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle')), C15), identical(C15, T14)), [])), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall(D15, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), E15, F15), struct('amounts:upto', F15, G15), arg(G15, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), D15), once(or(eq(G15, 1), and(is(H15, sub(G15, 1)), arg(H15, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), I15), not_identical(D15, I15))))), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- cases:further(\[never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

Clause 48:

`L` = never blue(beetle), `Ls` = \[never green(beetle)\], `Seen` = \[never nice(beetle), nice(beetle), green(beetle)\], `New` = \[\[green(beetle), blue(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `More` = more, `C` = ?J15, `_#0` = ?K15, `Arity111` = ?L15, `I` = ?M15, `_#1` = ?N15, `Arity112` = ?O15

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(J15, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), K15, L15), struct('amounts:upto', L15, M15), arg(M15, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), J15)), and(functor('more', N15, O15), struct('amounts:upto', O15, M15), arg(M15, 'more', J15))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle)\], "\[\]")

Clause 46:

`Ls` = \[never blue(beetle), never green(beetle)\], `Seen` = \[never nice(beetle), nice(beetle), green(beetle)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Old` = `old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'))`, `C` = ?P15, `_#0` = ?Q15, `Arity90` = ?R15, `I` = ?S15, `L` = ?T15, `D` = ?U15, `_#1` = ?V15, `Arity91` = ?W15, `J` = ?X15, `K` = ?Y15, `_#2` = ?Z15, `Arity92` = ?A16, `H` = ?B16, `S` = ?C16, `Cs0` = "\[\]", `All93` = all, `Item96` = ?D16, `_#3` = ?E16, `Arity98` = ?F16, `I94` = ?G16, `H95` = ?H16, `Before97` = ?I16, `New` = "\[\]", `Set` = set, `_#4` = ?J16, `Arity99` = ?K16, `_#5` = ?L16, `Arity100` = ?M16, `Next` = \[never nice(beetle), nice(beetle), green(beetle), never blue(beetle), never green(beetle)\], `Met` = `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `M` = ?N16, `_#6` = ?O16, `Arity101` = ?P16, `_#7` = ?Q16, `Arity102` = ?R16, `_#8` = ?S16, `_#9` = ?T16, `Arity104` = ?U16, `I103` = ?V16, `Item103` = ?W16, `Ms0` = "\[\]", `All105` = all, `Item108` = ?X16, `_#10` = ?Y16, `Arity110` = ?Z16, `I106` = ?A17, `H107` = ?B17, `Before109` = ?C17, `Ms` = "\[\]"

- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle')), ['old', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle')])`
- `findall_sorted(P15, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), Q15, R15), struct('amounts:upto', R15, S15), arg(S15, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), T15), struct('cases:helps', T15, P15), univ(U15, ['c', ...P15]), findall(1, and(functor(U15, V15, W15), struct('amounts:upto', W15, X15), arg(X15, U15, Y15), functor(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle')), Z15, A16), struct('amounts:upto', A16, B16), arg(B16, old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle')), C16), identical(Y15, C16)), [])), [])`
- `univ('all', ['all'])`
- `findall(D16, and(functor('all', E16, F16), struct('amounts:upto', F16, G16), arg(G16, 'all', D16), once(or(eq(G16, 1), and(is(H16, sub(G16, 1)), arg(H16, 'all', I16), not_identical(D16, I16))))), [])`
- `univ('set', ['set'])`
- `findall(T15, or(and(functor(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle')), J16, K16), struct('amounts:upto', K16, S15), arg(S15, old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle')), T15)), and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), L16, M16), struct('amounts:upto', M16, S15), arg(S15, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), T15))), [never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['met', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall_sorted(N16, and(functor('set', O16, P16), struct('amounts:upto', P16, S15), arg(S15, 'set', P15), univ(U15, ['c', ...P15]), functor(U15, Q16, R16), struct('amounts:upto', R16, X15), arg(X15, U15, Y15), once(or(unify(Y15, never(N16)), and(not_unify(Y15, never(S16)), unify(N16, never(Y15))))), findall(1, and(functor(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), T16, U16), struct('amounts:upto', U16, V16), arg(V16, met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), W16), identical(W16, N16)), [])), [])`
- `univ('all', ['all'])`
- `findall(X16, and(functor('all', Y16, Z16), struct('amounts:upto', Z16, A17), arg(A17, 'all', X16), once(or(eq(A17, 1), and(is(B17, sub(A17, 1)), arg(B17, 'all', C17), not_identical(X16, C17))))), [])`
- cases:further("\[\]", \[never nice(beetle), nice(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]", "\[\]")

### cases:shown(\[never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

Clause 65:

`Ls` = \[never nice(beetle), never green(beetle), blue(beetle)\], `Case` = \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\], `Old` = `old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))`, `K` = ?D17, `_#0` = ?E17, `Arity136` = ?F17, `I` = ?G17, `L` = ?H17, `M` = ?I17, `_#1` = ?J17, `C` = ?K17, `D` = ?L17, `_#2` = ?M17, `Arity137` = ?N17, `J` = ?O17, `_#3` = ?P17, `Arity139` = ?Q17, `I138` = ?R17, `Item138` = ?S17, `_#4` = ?T17, `Arity140` = ?U17, `H` = ?V17, `N` = ?W17, `P` = ?X17, `_#5` = ?Y17, `_#6` = ?Z17, `Arity142` = ?A18, `I141` = ?B18, `Item141` = ?C18, `Ks0` = \[beautiful(beetle), visible(beetle)\], `All143` = `all(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'))`, `Item146` = ?D18, `_#7` = ?E18, `Arity148` = ?F18, `I144` = ?G18, `H145` = ?H18, `Before147` = ?I18, `Ks` = \[beautiful(beetle), visible(beetle)\]

- `univ(old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall_sorted(D17, and(functor(old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), E17, F17), struct('amounts:upto', F17, G17), arg(G17, old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), H17), once(or(unify(H17, never(I17)), and(not_unify(H17, never(J17)), unify(I17, never(H17))))), struct('cases:clause', I17, K17), univ(L17, ['c', ...K17]), functor(L17, M17, N17), struct('amounts:upto', N17, O17), arg(O17, L17, D17), findall(1, and(functor(old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), P17, Q17), struct('amounts:upto', Q17, R17), arg(R17, old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), S17), identical(S17, D17)), []), findall(1, and(functor(L17, T17, U17), struct('amounts:upto', U17, V17), arg(V17, L17, W17), not_identical(W17, D17), once(or(unify(W17, never(X17)), and(not_unify(W17, never(Y17)), unify(X17, never(W17))))), findall(1, and(functor(old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), Z17, A18), struct('amounts:upto', A18, B18), arg(B18, old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), C18), identical(C18, X17)), []), not(struct('cases:settled', X17))), [])), [struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')])`
- `univ(all(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')), ['all', struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')])`
- `findall(D18, and(functor(all(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')), E18, F18), struct('amounts:upto', F18, G18), arg(G18, all(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')), D18), once(or(eq(G18, 1), and(is(H18, sub(G18, 1)), arg(H18, all(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')), I18), not_identical(D18, I18))))), [struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')])`
- cases:completed(\[beautiful(beetle), visible(beetle)\], \[never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

### cases:completed(\[beautiful(beetle), visible(beetle)\], \[never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

Clause 67:

`K` = beautiful(beetle), `Ks` = \[visible(beetle)\], `Ls` = \[never nice(beetle), never green(beetle), blue(beetle)\], `Case` = \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\], `New` = `struct('new', struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'))`, `Old` = `old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))`, `L` = ?J18, `_#0` = ?K18, `Arity150` = ?L18, `I` = ?M18, `_#1` = ?N18, `Arity151` = ?O18, `Ms` = \[beautiful(beetle), visible(beetle), never nice(beetle), never green(beetle), blue(beetle)\]

- `univ(struct('new', struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')), ['new', struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')])`
- `univ(old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall(J18, or(and(functor(struct('new', struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')), K18, L18), struct('amounts:upto', L18, M18), arg(M18, struct('new', struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')), J18)), and(functor(old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), N18, O18), struct('amounts:upto', O18, M18), arg(M18, old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), J18))), [struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- cases:shown(\[beautiful(beetle), visible(beetle), never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

### cases:shown(\[beautiful(beetle), visible(beetle), never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

Clause 65:

`Ls` = \[beautiful(beetle), visible(beetle), never nice(beetle), never green(beetle), blue(beetle)\], `Case` = \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\], `Old` = `old(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))`, `K` = ?P18, `_#0` = ?Q18, `Arity136` = ?R18, `I` = ?S18, `L` = ?T18, `M` = ?U18, `_#1` = ?V18, `C` = ?W18, `D` = ?X18, `_#2` = ?Y18, `Arity137` = ?Z18, `J` = ?A19, `_#3` = ?B19, `Arity139` = ?C19, `I138` = ?D19, `Item138` = ?E19, `_#4` = ?F19, `Arity140` = ?G19, `H` = ?H19, `N` = ?I19, `P` = ?J19, `_#5` = ?K19, `_#6` = ?L19, `Arity142` = ?M19, `I141` = ?N19, `Item141` = ?O19, `Ks0` = "\[\]", `All143` = all, `Item146` = ?P19, `_#7` = ?Q19, `Arity148` = ?R19, `I144` = ?S19, `H145` = ?T19, `Before147` = ?U19, `Ks` = "\[\]"

- `univ(old(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall_sorted(P18, and(functor(old(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), Q18, R18), struct('amounts:upto', R18, S18), arg(S18, old(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), T18), once(or(unify(T18, never(U18)), and(not_unify(T18, never(V18)), unify(U18, never(T18))))), struct('cases:clause', U18, W18), univ(X18, ['c', ...W18]), functor(X18, Y18, Z18), struct('amounts:upto', Z18, A19), arg(A19, X18, P18), findall(1, and(functor(old(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), B19, C19), struct('amounts:upto', C19, D19), arg(D19, old(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), E19), identical(E19, P18)), []), findall(1, and(functor(X18, F19, G19), struct('amounts:upto', G19, H19), arg(H19, X18, I19), not_identical(I19, P18), once(or(unify(I19, never(J19)), and(not_unify(I19, never(K19)), unify(J19, never(I19))))), findall(1, and(functor(old(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), L19, M19), struct('amounts:upto', M19, N19), arg(N19, old(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), O19), identical(O19, J19)), []), not(struct('cases:settled', J19))), [])), [])`
- `univ('all', ['all'])`
- `findall(P19, and(functor('all', Q19, R19), struct('amounts:upto', R19, S19), arg(S19, 'all', P19), once(or(eq(S19, 1), and(is(T19, sub(S19, 1)), arg(T19, 'all', U19), not_identical(P19, U19))))), [])`
- cases:completed("\[\]", \[beautiful(beetle), visible(beetle), never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

### check 1 holds(beetle)

Clause 14, line 53:

?car = beetle

- car(beetle)
- certain beautiful(beetle)
- certain visible(beetle)
- not certain nice(beetle)

## Derived facts

### question 1(?V19)

- question 1(beetle)

### cases:possible(?V19)

- cases:possible(green(beetle))
- cases:possible(blue(beetle))
- cases:possible(nice(beetle))
- cases:possible(beautiful(beetle))
- cases:possible(visible(beetle))

### cases:clause(?V19, ?W19)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(nice(beetle), \[nice(beetle), never green(beetle)\])
- cases:clause(never green(beetle), \[nice(beetle), never green(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never nice(beetle)\])
- cases:clause(never nice(beetle), \[beautiful(beetle), never nice(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])
- cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])
- cases:clause(visible(beetle), \[visible(beetle), never green(beetle)\])
- cases:clause(never green(beetle), \[visible(beetle), never green(beetle)\])
- cases:clause(visible(beetle), \[visible(beetle), never blue(beetle)\])
- cases:clause(never blue(beetle), \[visible(beetle), never blue(beetle)\])

### beautiful(?V19)

No answers.

### nice(?V19)

No answers.

### visible(?V19)

No answers.

### cases:denial(?V19)

No answers.

### question 2(?V19)

- question 2(beetle)

### question 3(?V19, ?W19)

- question 3(beetle, \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

### check 1 holds(?V19)

- check 1 holds(beetle)

### check 1 fails(?V19)

No answers.

## Calls

### question 1(?A)

- question 1(beetle)

### certain beautiful(?B)

- certain beautiful(beetle)

### cases:possible(beautiful(?C))

- cases:possible(beautiful(beetle))

### cases:relevant(beautiful(beetle), ?D)

- cases:relevant(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], ?E)

- cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### amounts:upto(1, ?F)

- amounts:upto(1, 1)

### cases:helps(beautiful(beetle), ?G)

- cases:helps(beautiful(beetle), \[beautiful(beetle), never nice(beetle)\])
- cases:helps(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

### cases:settled(beautiful(beetle))

No.

### cases:clause(beautiful(beetle), \[beautiful(beetle)\])

No.

### cases:clause(beautiful(beetle), ?H)

- cases:clause(beautiful(beetle), \[beautiful(beetle), never nice(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

### amounts:upto(2, ?I)

- amounts:upto(2, 1)
- amounts:upto(2, 2)

### cases:settled(never nice(beetle))

No.

### cases:clause(never nice(beetle), \[never nice(beetle)\])

No.

### cases:clause(nice(beetle), ?_9)

- cases:clause(nice(beetle), \[nice(beetle), never green(beetle)\])

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_9)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:further(\[blue(beetle), nice(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?K)

- cases:further(\[blue(beetle), nice(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:gather(\[blue(beetle), nice(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], ?L)

- cases:gather(\[blue(beetle), nice(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:helps(blue(beetle), ?M)

- cases:helps(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(blue(beetle))

No.

### cases:clause(blue(beetle), \[blue(beetle)\])

No.

### cases:clause(blue(beetle), ?N)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(green(beetle))

No.

### cases:clause(green(beetle), \[green(beetle)\])

No.

### cases:clause(never green(beetle), ?_14)

- cases:clause(never green(beetle), \[nice(beetle), never green(beetle)\])
- cases:clause(never green(beetle), \[visible(beetle), never green(beetle)\])

### cases:helps(nice(beetle), ?M)

- cases:helps(nice(beetle), \[nice(beetle), never green(beetle)\])

### cases:settled(nice(beetle))

No.

### cases:clause(nice(beetle), \[nice(beetle)\])

No.

### cases:clause(nice(beetle), ?P)

- cases:clause(nice(beetle), \[nice(beetle), never green(beetle)\])

### cases:settled(never green(beetle))

No.

### cases:clause(never green(beetle), \[never green(beetle)\])

No.

### cases:clause(green(beetle), ?_16)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### amounts:upto(4, ?R)

- amounts:upto(4, 1)
- amounts:upto(4, 2)
- amounts:upto(4, 3)
- amounts:upto(4, 4)

### amounts:upto(3, ?S)

- amounts:upto(3, 1)
- amounts:upto(3, 2)
- amounts:upto(3, 3)

### cases:further(\[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], ?T)

- cases:further(\[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:gather(\[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\], ?U)

- cases:gather(\[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\], "\[\]")

### cases:helps(green(beetle), ?V)

- cases:helps(green(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(green(beetle), ?W)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(never blue(beetle), ?_23)

- cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])
- cases:clause(never blue(beetle), \[visible(beetle), never blue(beetle)\])

### cases:helps(never blue(beetle), ?V)

No answers.

### cases:clause(never blue(beetle), ?Y)

- cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])
- cases:clause(never blue(beetle), \[visible(beetle), never blue(beetle)\])

### cases:clause(never beautiful(beetle), ?_25)

No answers.

### cases:settled(visible(beetle))

No.

### cases:clause(visible(beetle), \[visible(beetle)\])

No.

### cases:clause(never visible(beetle), ?_25)

No answers.

### cases:helps(never green(beetle), ?V)

- cases:helps(never green(beetle), \[nice(beetle), never green(beetle)\])

### cases:clause(never green(beetle), ?A1)

- cases:clause(never green(beetle), \[nice(beetle), never green(beetle)\])
- cases:clause(never green(beetle), \[visible(beetle), never green(beetle)\])

### cases:clause(never nice(beetle), ?_27)

- cases:clause(never nice(beetle), \[beautiful(beetle), never nice(beetle)\])

### cases:helps(never nice(beetle), ?V)

No answers.

### cases:clause(never nice(beetle), ?C1)

- cases:clause(never nice(beetle), \[beautiful(beetle), never nice(beetle)\])

### amounts:upto(0, ?D1)

No answers.

### cases:further("\[\]", \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle), green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], "\[\]", ?E1)

- cases:further("\[\]", \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle), green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], none)

Yes.

### amounts:upto(5, ?F1)

- amounts:upto(5, 1)
- amounts:upto(5, 2)
- amounts:upto(5, 3)
- amounts:upto(5, 4)
- amounts:upto(5, 5)

### cases:search(`set(c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

Yes.

### cases:step(\[never beautiful(beetle)\], `set(c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

Yes.

### cases:clash(\[never beautiful(beetle)\])

No.

### cases:branch(\[never beautiful(beetle)\], `set(c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:nice', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?G1)

- cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:nice', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

### cases:step(\[never blue(beetle), never nice(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:nice', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?H1)

- cases:step(\[never blue(beetle), never nice(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:nice', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

### cases:clash(\[never blue(beetle), never nice(beetle)\])

No.

### cases:branch(\[never blue(beetle), never nice(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:nice', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?I1)

- cases:branch(\[never blue(beetle), never nice(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:nice', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

### cases:search(`set(c(struct('$md:green', 'beetle')), c(never(struct('$md:green', 'beetle'))))`, ?J1)

- cases:search(`set(c(struct('$md:green', 'beetle')), c(never(struct('$md:green', 'beetle'))))`, none)

### cases:step(\[green(beetle), never green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(never(struct('$md:green', 'beetle'))))`, ?K1)

- cases:step(\[green(beetle), never green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(never(struct('$md:green', 'beetle'))))`, none)

### cases:clash(\[green(beetle), never green(beetle)\])

Yes.

### cases:record(none, \[never blue(beetle), never nice(beetle)\], ?L1)

- cases:record(none, \[never blue(beetle), never nice(beetle)\], none)

### cases:record(none, \[never beautiful(beetle)\], none)

Yes.

### cases:possible(green(?M1))

- cases:possible(green(beetle))

### cases:possible(nice(?N1))

- cases:possible(nice(beetle))

### cases:possible(blue(?O1))

- cases:possible(blue(beetle))

### beautiful(?P1)

No answers.

### nice(?Q1)

No answers.

### visible(?R1)

No answers.

### question 2(?S1)

- question 2(beetle)

### certain visible(?T1)

- certain visible(beetle)

### cases:possible(visible(?U1))

- cases:possible(visible(beetle))

### cases:relevant(visible(beetle), ?V1)

- cases:relevant(visible(beetle), \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:gather(\[visible(beetle)\], \[never visible(beetle)\], ?W1)

- cases:gather(\[visible(beetle)\], \[never visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:helps(visible(beetle), ?X1)

- cases:helps(visible(beetle), \[visible(beetle), never green(beetle)\])
- cases:helps(visible(beetle), \[visible(beetle), never blue(beetle)\])

### cases:clause(visible(beetle), ?Y1)

- cases:clause(visible(beetle), \[visible(beetle), never green(beetle)\])
- cases:clause(visible(beetle), \[visible(beetle), never blue(beetle)\])

### cases:further(\[blue(beetle), green(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\], ?Z1)

- cases:further(\[blue(beetle), green(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:gather(\[blue(beetle), green(beetle)\], \[never visible(beetle), visible(beetle)\], ?A2)

- cases:gather(\[blue(beetle), green(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?B2)

- cases:further(\[never blue(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\], ?C2)

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\], \[\[nice(beetle), never green(beetle)\]\])

### amounts:upto(6, ?D2)

- amounts:upto(6, 1)
- amounts:upto(6, 2)
- amounts:upto(6, 3)
- amounts:upto(6, 4)
- amounts:upto(6, 5)
- amounts:upto(6, 6)

### cases:further(\[never nice(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], \[\[nice(beetle), never green(beetle)\]\], ?E2)

- cases:further(\[never nice(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], \[\[nice(beetle), never green(beetle)\]\], \[\[nice(beetle), never green(beetle)\]\])

### cases:gather(\[never nice(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], ?F2)

- cases:gather(\[never nice(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]")

### cases:further("\[\]", \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], "\[\]", ?G2)

- cases:further("\[\]", \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:visible', 'beetle'))), c(struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

Yes.

### cases:step(\[never visible(beetle)\], `set(c(never(struct('$md:visible', 'beetle'))), c(struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

Yes.

### cases:clash(\[never visible(beetle)\])

No.

### cases:branch(\[never visible(beetle)\], `set(c(never(struct('$md:visible', 'beetle'))), c(struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?H2)

- cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

### cases:step(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?I2)

- cases:step(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

### cases:clash(\[never blue(beetle), never green(beetle)\])

No.

### cases:branch(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?J2)

- cases:branch(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

### cases:search(`set('c')`, ?K2)

- cases:search(`set('c')`, none)

### cases:step("\[\]", `set('c')`, ?L2)

- cases:step("\[\]", `set('c')`, none)

### cases:record(none, \[never blue(beetle), never green(beetle)\], ?M2)

- cases:record(none, \[never blue(beetle), never green(beetle)\], none)

### cases:record(none, \[never visible(beetle)\], none)

Yes.

### question 3(?N2, ?O2)

- question 3(beetle, \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

### `open_case(struct('$md:nice', P2), Q2)`

- `open_case(struct('$md:nice', 'beetle'), [struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle'))])`

### cases:relevant(nice(beetle), ?R2)

- cases:relevant(nice(beetle), \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[nice(beetle)\], \[never nice(beetle)\], ?S2)

- cases:gather(\[nice(beetle)\], \[never nice(beetle)\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:further(\[green(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[nice(beetle), never green(beetle)\]\], ?T2)

- cases:further(\[green(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[nice(beetle), never green(beetle)\]\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never nice(beetle), nice(beetle)\], ?U2)

- cases:gather(\[green(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?V2)

- cases:further(\[never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle)\], ?W2)

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle)\], "\[\]")

### cases:further("\[\]", \[never nice(beetle), nice(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]", ?X2)

- cases:further("\[\]", \[never nice(beetle), nice(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(?Y2))

- cases:solve(\[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(\[never nice(beetle), never green(beetle), blue(beetle)\]))

### cases:search(`set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?Z2))

- cases:search(`set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never nice(beetle), never green(beetle), blue(beetle)\]))

### cases:step(\[never nice(beetle)\], `set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?A3))

- cases:step(\[never nice(beetle)\], `set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never nice(beetle), never green(beetle), blue(beetle)\]))

### cases:clash(\[never nice(beetle)\])

No.

### cases:branch(\[never nice(beetle)\], `set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?B3))

- cases:branch(\[never nice(beetle)\], `set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never nice(beetle), never green(beetle), blue(beetle)\]))

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?C3)

- cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never green(beetle), blue(beetle)\]))

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?D3)

- cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never green(beetle), blue(beetle)\]))

### cases:clash(\[never green(beetle)\])

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?E3)

- cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never green(beetle), blue(beetle)\]))

### cases:search(`set(c(struct('$md:blue', 'beetle')))`, ?F3)

- cases:search(`set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?G3)

- cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:clash(\[blue(beetle)\])

No.

### cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?H3)

- cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:search(set, ?I3)

- cases:search(set, cases:open("\[\]"))

### cases:step("\[\]", set, ?J3)

- cases:step("\[\]", set, cases:open("\[\]"))

### cases:record(cases:open("\[\]"), \[blue(beetle)\], ?K3)

- cases:record(cases:open("\[\]"), \[blue(beetle)\], cases:open(\[blue(beetle)\]))

### cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], ?L3)

- cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], cases:open(\[never green(beetle), blue(beetle)\]))

### cases:record(cases:open(\[never green(beetle), blue(beetle)\]), \[never nice(beetle)\], cases:open(?M3))

- cases:record(cases:open(\[never green(beetle), blue(beetle)\]), \[never nice(beetle)\], cases:open(\[never nice(beetle), never green(beetle), blue(beetle)\]))

### cases:shown(\[never nice(beetle), never green(beetle), blue(beetle)\], ?N3)

- cases:shown(\[never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

### cases:settled(never beautiful(beetle))

No.

### cases:clause(never beautiful(beetle), \[never beautiful(beetle)\])

No.

### cases:settled(never visible(beetle))

No.

### cases:clause(never visible(beetle), \[never visible(beetle)\])

No.

### cases:completed(\[beautiful(beetle), visible(beetle)\], \[never nice(beetle), never green(beetle), blue(beetle)\], ?O3)

- cases:completed(\[beautiful(beetle), visible(beetle)\], \[never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

### cases:shown(\[beautiful(beetle), visible(beetle), never nice(beetle), never green(beetle), blue(beetle)\], ?P3)

- cases:shown(\[beautiful(beetle), visible(beetle), never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

### cases:clause(never beautiful(beetle), ?Q3)

No answers.

### cases:clause(never visible(beetle), ?Q3)

No answers.

### cases:completed("\[\]", \[beautiful(beetle), visible(beetle), never nice(beetle), never green(beetle), blue(beetle)\], ?R3)

- cases:completed("\[\]", \[beautiful(beetle), visible(beetle), never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

### check 1 holds(?S3)

- check 1 holds(beetle)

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

### cases:solve(\[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:step(\[never nice(beetle)\], `set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:branch(\[never nice(beetle)\], `set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:record(cases:open(\[never green(beetle), blue(beetle)\]), \[never nice(beetle)\], none)

No.

### check 1 fails(?T3)

No answers.

### check 1 holds(beetle)

Yes.

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:relevant(green(beetle), ?U3)

- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?V3)

- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?W3)

- cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], ?X3)

- cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], "\[\]")

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]", ?Y3)

- cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], none)

No.

### certain blue(beetle)

No.

### cases:possible(blue(beetle))

Yes.

### cases:relevant(blue(beetle), ?Z3)

- cases:relevant(blue(beetle), \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:gather(\[blue(beetle)\], \[never blue(beetle)\], ?A4)

- cases:gather(\[blue(beetle)\], \[never blue(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:further(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?B4)

- cases:further(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:gather(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], ?C4)

- cases:gather(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[nice(beetle), never green(beetle)\]\])

### cases:further(\[green(beetle), never nice(beetle)\], \[never blue(beetle), blue(beetle), never green(beetle)\], \[\[nice(beetle), never green(beetle)\]\], ?D4)

- cases:further(\[green(beetle), never nice(beetle)\], \[never blue(beetle), blue(beetle), never green(beetle)\], \[\[nice(beetle), never green(beetle)\]\], \[\[nice(beetle), never green(beetle)\]\])

### cases:gather(\[green(beetle), never nice(beetle)\], \[never blue(beetle), blue(beetle), never green(beetle)\], ?E4)

- cases:gather(\[green(beetle), never nice(beetle)\], \[never blue(beetle), blue(beetle), never green(beetle)\], "\[\]")

### cases:further("\[\]", \[never blue(beetle), blue(beetle), never green(beetle), green(beetle), never nice(beetle)\], "\[\]", ?F4)

- cases:further("\[\]", \[never blue(beetle), blue(beetle), never green(beetle), green(beetle), never nice(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never blue(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

No.

### cases:step(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

No.

### cases:clash(\[never blue(beetle)\])

No.

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

No.

### cases:search(`set(c(struct('$md:green', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?G4)

- cases:search(`set(c(struct('$md:green', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(\[green(beetle), nice(beetle)\]))

### cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?H4)

- cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(\[green(beetle), nice(beetle)\]))

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?I4)

- cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(\[green(beetle), nice(beetle)\]))

### cases:search(`set(c(struct('$md:nice', 'beetle')))`, ?J4)

- cases:search(`set(c(struct('$md:nice', 'beetle')))`, cases:open(\[nice(beetle)\]))

### cases:step(\[nice(beetle)\], `set(c(struct('$md:nice', 'beetle')))`, ?K4)

- cases:step(\[nice(beetle)\], `set(c(struct('$md:nice', 'beetle')))`, cases:open(\[nice(beetle)\]))

### cases:clash(\[nice(beetle)\])

No.

### cases:branch(\[nice(beetle)\], `set(c(struct('$md:nice', 'beetle')))`, ?L4)

- cases:branch(\[nice(beetle)\], `set(c(struct('$md:nice', 'beetle')))`, cases:open(\[nice(beetle)\]))

### cases:record(cases:open("\[\]"), \[nice(beetle)\], ?M4)

- cases:record(cases:open("\[\]"), \[nice(beetle)\], cases:open(\[nice(beetle)\]))

### cases:record(cases:open(\[nice(beetle)\]), \[green(beetle)\], ?N4)

- cases:record(cases:open(\[nice(beetle)\]), \[green(beetle)\], cases:open(\[green(beetle), nice(beetle)\]))

### cases:record(cases:open(\[green(beetle), nice(beetle)\]), \[never blue(beetle)\], none)

No.
