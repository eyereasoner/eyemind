# Proof in Logic Markdown

## Answers

### certain beautiful(?car)

- certain beautiful(beetle)

### open green(?car)

- open green(beetle): beautiful(beetle), blue(beetle), never green(beetle)

## Check results

### car(?car)

- [x] car(beetle)

## Steps

### question 1(beetle)

Clause 5, line 34:

?car = beetle

- certain beautiful(beetle)

### certain beautiful(beetle)

Clause 47:

`A` = beautiful(beetle), `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\]

- cases:possible(beautiful(beetle))
- cases:relevant(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

### cases:possible(beautiful(beetle))

Clause 16, line 24:

?car = beetle

- cases:possible(green(beetle))

### cases:possible(green(beetle))

Clause 2, line 18:

?car = beetle

- car(beetle)

### cases:relevant(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 31:

`L` = beautiful(beetle), `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `M` = never beautiful(beetle), `_#0` = ?A

- `once(or(unify(struct('$md:beautiful', 'beetle'), never(never(struct('$md:beautiful', 'beetle')))), and(not_unify(struct('$md:beautiful', 'beetle'), never(A)), unify(never(struct('$md:beautiful', 'beetle')), never(struct('$md:beautiful', 'beetle'))))))`
- cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 32:

`Ls` = \[beautiful(beetle)\], `Seen` = \[never beautiful(beetle)\], `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `All` = `all(struct('$md:beautiful', 'beetle'))`, `Old` = `old(never(struct('$md:beautiful', 'beetle')))`, `C` = ?B, `_#0` = ?C, `Arity90` = ?D, `I` = ?E, `L` = ?F, `D` = ?G, `_#1` = ?H, `Arity91` = ?I, `J` = ?J, `K` = ?K, `_#2` = ?L, `Arity92` = ?M, `H` = ?N, `S` = ?O, `Cs0` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], `All93` = `all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))])`, `Item96` = ?P, `_#3` = ?Q, `Arity98` = ?R, `I94` = ?S, `H95` = ?T, `Before97` = ?U, `New` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))])`, `_#4` = ?V, `Arity99` = ?W, `_#5` = ?X, `Arity100` = ?Y, `Next` = \[never beautiful(beetle), beautiful(beetle)\], `Met` = `met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))`, `M` = ?Z, `_#6` = ?A1, `Arity101` = ?B1, `_#7` = ?C1, `Arity102` = ?D1, `_#8` = ?E1, `_#9` = ?F1, `Arity104` = ?G1, `I103` = ?H1, `Item103` = ?I1, `Ms0` = \[blue(beetle), green(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'))`, `Item108` = ?J1, `_#10` = ?K1, `Arity110` = ?L1, `I106` = ?M1, `H107` = ?N1, `Before109` = ?O1, `Ms` = \[blue(beetle), green(beetle)\]

- `univ(all(struct('$md:beautiful', 'beetle')), ['all', struct('$md:beautiful', 'beetle')])`
- `univ(old(never(struct('$md:beautiful', 'beetle'))), ['old', never(struct('$md:beautiful', 'beetle'))])`
- `findall_sorted(B, and(functor(all(struct('$md:beautiful', 'beetle')), C, D), struct('amounts:upto', D, E), arg(E, all(struct('$md:beautiful', 'beetle')), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(never(struct('$md:beautiful', 'beetle'))), L, M), struct('amounts:upto', M, N), arg(N, old(never(struct('$md:beautiful', 'beetle'))), O), identical(K, O)), [])), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]), ['all', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(P, and(functor(all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]), Q, R), struct('amounts:upto', R, S), arg(S, all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]), U), not_identical(P, U))))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(F, or(and(functor(old(never(struct('$md:beautiful', 'beetle'))), V, W), struct('amounts:upto', W, E), arg(E, old(never(struct('$md:beautiful', 'beetle'))), F)), and(functor(all(struct('$md:beautiful', 'beetle')), X, Y), struct('amounts:upto', Y, E), arg(E, all(struct('$md:beautiful', 'beetle')), F))), [never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `univ(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), ['met', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `findall_sorted(Z, and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), I1), identical(I1, Z)), [])), [struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')])`
- `univ(all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')])`
- `findall(J1, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), K1, L1), struct('amounts:upto', L1, M1), arg(M1, all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), O1), not_identical(J1, O1))))), [struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')])`
- cases:further(\[blue(beetle), green(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:further(\[blue(beetle), green(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 34:

`L` = blue(beetle), `Ls` = \[green(beetle)\], `Seen` = \[never beautiful(beetle), beautiful(beetle)\], `New` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `C` = ?P1, `_#0` = ?Q1, `Arity111` = ?R1, `I` = ?S1, `_#1` = ?T1, `Arity112` = ?U1

- cases:gather(\[blue(beetle), green(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\]\])
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(P1, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]), P1)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), P1))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[blue(beetle), green(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 32:

`Ls` = \[blue(beetle), green(beetle)\], `Seen` = \[never beautiful(beetle), beautiful(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\]\], `All` = `all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'))`, `Old` = `old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))`, `C` = ?V1, `_#0` = ?W1, `Arity90` = ?X1, `I` = ?Y1, `L` = ?Z1, `D` = ?A2, `_#1` = ?B2, `Arity91` = ?C2, `J` = ?D2, `K` = ?E2, `_#2` = ?F2, `Arity92` = ?G2, `H` = ?H2, `S` = ?I2, `Cs0` = \[\[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `Item96` = ?J2, `_#3` = ?K2, `Arity98` = ?L2, `I94` = ?M2, `H95` = ?N2, `Before97` = ?O2, `New` = \[\[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `_#4` = ?P2, `Arity99` = ?Q2, `_#5` = ?R2, `Arity100` = ?S2, `Next` = \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\], `Met` = `met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'))`, `M` = ?T2, `_#6` = ?U2, `Arity101` = ?V2, `_#7` = ?W2, `Arity102` = ?X2, `_#8` = ?Y2, `_#9` = ?Z2, `Arity104` = ?A3, `I103` = ?B3, `Item103` = ?C3, `Ms0` = \[never blue(beetle), never green(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Item108` = ?D3, `_#10` = ?E3, `Arity110` = ?F3, `I106` = ?G3, `H107` = ?H3, `Before109` = ?I3, `Ms` = \[never blue(beetle), never green(beetle)\]

- `univ(all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')])`
- `univ(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), ['old', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `findall_sorted(V1, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), W1, X1), struct('amounts:upto', X1, Y1), arg(Y1, all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), Z1), struct('cases:helps', Z1, V1), univ(A2, ['c', ...V1]), findall(1, and(functor(A2, B2, C2), struct('amounts:upto', C2, D2), arg(D2, A2, E2), functor(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), F2, G2), struct('amounts:upto', G2, H2), arg(H2, old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), I2), identical(E2, I2)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(J2, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), K2, L2), struct('amounts:upto', L2, M2), arg(M2, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), J2), once(or(eq(M2, 1), and(is(N2, sub(M2, 1)), arg(N2, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), O2), not_identical(J2, O2))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(Z1, or(and(functor(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), P2, Q2), struct('amounts:upto', Q2, Y1), arg(Y1, old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), Z1)), and(functor(all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), R2, S2), struct('amounts:upto', S2, Y1), arg(Y1, all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), Z1))), [never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')])`
- `univ(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), ['met', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')])`
- `findall_sorted(T2, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), U2, V2), struct('amounts:upto', V2, Y1), arg(Y1, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), V1), univ(A2, ['c', ...V1]), functor(A2, W2, X2), struct('amounts:upto', X2, D2), arg(D2, A2, E2), once(or(unify(E2, never(T2)), and(not_unify(E2, never(Y2)), unify(T2, never(E2))))), findall(1, and(functor(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), Z2, A3), struct('amounts:upto', A3, B3), arg(B3, met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), C3), identical(C3, T2)), [])), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall(D3, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), E3, F3), struct('amounts:upto', F3, G3), arg(G3, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), D3), once(or(eq(G3, 1), and(is(H3, sub(G3, 1)), arg(H3, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), I3), not_identical(D3, I3))))), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- cases:further(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

Clause 34:

`L` = never blue(beetle), `Ls` = \[never green(beetle)\], `Seen` = \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\], `New` = \[\[green(beetle), blue(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `More` = more, `C` = ?J3, `_#0` = ?K3, `Arity111` = ?L3, `I` = ?M3, `_#1` = ?N3, `Arity112` = ?O3

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(J3, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), J3)), and(functor('more', N3, O3), struct('amounts:upto', O3, M3), arg(M3, 'more', J3))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\], "\[\]")

Clause 32:

`Ls` = \[never blue(beetle), never green(beetle)\], `Seen` = \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Old` = `old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'))`, `C` = ?P3, `_#0` = ?Q3, `Arity90` = ?R3, `I` = ?S3, `L` = ?T3, `D` = ?U3, `_#1` = ?V3, `Arity91` = ?W3, `J` = ?X3, `K` = ?Y3, `_#2` = ?Z3, `Arity92` = ?A4, `H` = ?B4, `S` = ?C4, `Cs0` = "\[\]", `All93` = all, `Item96` = ?D4, `_#3` = ?E4, `Arity98` = ?F4, `I94` = ?G4, `H95` = ?H4, `Before97` = ?I4, `New` = "\[\]", `Set` = set, `_#4` = ?J4, `Arity99` = ?K4, `_#5` = ?L4, `Arity100` = ?M4, `Next` = \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], `Met` = `met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `M` = ?N4, `_#6` = ?O4, `Arity101` = ?P4, `_#7` = ?Q4, `Arity102` = ?R4, `_#8` = ?S4, `_#9` = ?T4, `Arity104` = ?U4, `I103` = ?V4, `Item103` = ?W4, `Ms0` = "\[\]", `All105` = all, `Item108` = ?X4, `_#10` = ?Y4, `Arity110` = ?Z4, `I106` = ?A5, `H107` = ?B5, `Before109` = ?C5, `Ms` = "\[\]"

- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), ['old', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')])`
- `findall_sorted(P3, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), Q3, R3), struct('amounts:upto', R3, S3), arg(S3, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), T3), struct('cases:helps', T3, P3), univ(U3, ['c', ...P3]), findall(1, and(functor(U3, V3, W3), struct('amounts:upto', W3, X3), arg(X3, U3, Y3), functor(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), Z3, A4), struct('amounts:upto', A4, B4), arg(B4, old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), C4), identical(Y3, C4)), [])), [])`
- `univ('all', ['all'])`
- `findall(D4, and(functor('all', E4, F4), struct('amounts:upto', F4, G4), arg(G4, 'all', D4), once(or(eq(G4, 1), and(is(H4, sub(G4, 1)), arg(H4, 'all', I4), not_identical(D4, I4))))), [])`
- `univ('set', ['set'])`
- `findall(T3, or(and(functor(old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), J4, K4), struct('amounts:upto', K4, S3), arg(S3, old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle')), T3)), and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), L4, M4), struct('amounts:upto', M4, S3), arg(S3, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), T3))), [never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['met', never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall_sorted(N4, and(functor('set', O4, P4), struct('amounts:upto', P4, S3), arg(S3, 'set', P3), univ(U3, ['c', ...P3]), functor(U3, Q4, R4), struct('amounts:upto', R4, X3), arg(X3, U3, Y3), once(or(unify(Y3, never(N4)), and(not_unify(Y3, never(S4)), unify(N4, never(Y3))))), findall(1, and(functor(met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), T4, U4), struct('amounts:upto', U4, V4), arg(V4, met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), W4), identical(W4, N4)), [])), [])`
- `univ('all', ['all'])`
- `findall(X4, and(functor('all', Y4, Z4), struct('amounts:upto', Z4, A5), arg(A5, 'all', X4), once(or(eq(A5, 1), and(is(B5, sub(A5, 1)), arg(B5, 'all', C5), not_identical(X4, C5))))), [])`
- cases:further("\[\]", \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]", "\[\]")

### cases:possible(blue(beetle))

Clause 2, line 18:

?car = beetle

- car(beetle)

### cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 18:

?car = beetle

- car(beetle)

### cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 18:

?car = beetle

- car(beetle)

### cases:clause(beautiful(beetle), \[beautiful(beetle), never green(beetle)\])

Clause 16, line 24:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[beautiful(beetle), never green(beetle)\])

Clause 16, line 24:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 17, line 28:

?car = beetle

- cases:possible(blue(beetle))

### cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 17, line 28:

?car = beetle

- cases:possible(blue(beetle))

### question 2(beetle, \[beautiful(beetle), blue(beetle), never green(beetle)\])

Clause 7, line 35:

?car = beetle, `V1` = \[beautiful(beetle), blue(beetle), never green(beetle)\]

- open green(beetle)

### open green(beetle)

Clause 49:

`A` = green(beetle), `Case` = \[beautiful(beetle), blue(beetle), never green(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\]\], `Ls` = \[never green(beetle), blue(beetle)\]

- cases:possible(green(beetle))
- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(\[never green(beetle), blue(beetle)\]))
- cases:shown(\[never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

### cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\]\])

Clause 31:

`L` = green(beetle), `Cs` = \[\[green(beetle), blue(beetle)\]\], `M` = never green(beetle), `_#0` = ?D5

- `once(or(unify(struct('$md:green', 'beetle'), never(never(struct('$md:green', 'beetle')))), and(not_unify(struct('$md:green', 'beetle'), never(D5)), unify(never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle'))))))`
- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 32:

`Ls` = \[green(beetle)\], `Seen` = \[never green(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\]\], `All` = `all(struct('$md:green', 'beetle'))`, `Old` = `old(never(struct('$md:green', 'beetle')))`, `C` = ?E5, `_#0` = ?F5, `Arity90` = ?G5, `I` = ?H5, `L` = ?I5, `D` = ?J5, `_#1` = ?K5, `Arity91` = ?L5, `J` = ?M5, `K` = ?N5, `_#2` = ?O5, `Arity92` = ?P5, `H` = ?Q5, `S` = ?R5, `Cs0` = \[\[green(beetle), blue(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `Item96` = ?S5, `_#3` = ?T5, `Arity98` = ?U5, `I94` = ?V5, `H95` = ?W5, `Before97` = ?X5, `New` = \[\[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `_#4` = ?Y5, `Arity99` = ?Z5, `_#5` = ?A6, `Arity100` = ?B6, `Next` = \[never green(beetle), green(beetle)\], `Met` = `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'))`, `M` = ?C6, `_#6` = ?D6, `Arity101` = ?E6, `_#7` = ?F6, `Arity102` = ?G6, `_#8` = ?H6, `_#9` = ?I6, `Arity104` = ?J6, `I103` = ?K6, `Item103` = ?L6, `Ms0` = \[never blue(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')))`, `Item108` = ?M6, `_#10` = ?N6, `Arity110` = ?O6, `I106` = ?P6, `H107` = ?Q6, `Before109` = ?R6, `Ms` = \[never blue(beetle)\]

- `univ(all(struct('$md:green', 'beetle')), ['all', struct('$md:green', 'beetle')])`
- `univ(old(never(struct('$md:green', 'beetle'))), ['old', never(struct('$md:green', 'beetle'))])`
- `findall_sorted(E5, and(functor(all(struct('$md:green', 'beetle')), F5, G5), struct('amounts:upto', G5, H5), arg(H5, all(struct('$md:green', 'beetle')), I5), struct('cases:helps', I5, E5), univ(J5, ['c', ...E5]), findall(1, and(functor(J5, K5, L5), struct('amounts:upto', L5, M5), arg(M5, J5, N5), functor(old(never(struct('$md:green', 'beetle'))), O5, P5), struct('amounts:upto', P5, Q5), arg(Q5, old(never(struct('$md:green', 'beetle'))), R5), identical(N5, R5)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(S5, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), T5, U5), struct('amounts:upto', U5, V5), arg(V5, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), S5), once(or(eq(V5, 1), and(is(W5, sub(V5, 1)), arg(W5, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), X5), not_identical(S5, X5))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(I5, or(and(functor(old(never(struct('$md:green', 'beetle'))), Y5, Z5), struct('amounts:upto', Z5, H5), arg(H5, old(never(struct('$md:green', 'beetle'))), I5)), and(functor(all(struct('$md:green', 'beetle')), A6, B6), struct('amounts:upto', B6, H5), arg(H5, all(struct('$md:green', 'beetle')), I5))), [never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')])`
- `univ(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), ['met', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')])`
- `findall_sorted(C6, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), D6, E6), struct('amounts:upto', E6, H5), arg(H5, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), E5), univ(J5, ['c', ...E5]), functor(J5, F6, G6), struct('amounts:upto', G6, M5), arg(M5, J5, N5), once(or(unify(N5, never(C6)), and(not_unify(N5, never(H6)), unify(C6, never(N5))))), findall(1, and(functor(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), I6, J6), struct('amounts:upto', J6, K6), arg(K6, met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), L6), identical(L6, C6)), [])), [never(struct('$md:blue', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle'))), ['all', never(struct('$md:blue', 'beetle'))])`
- `findall(M6, and(functor(all(never(struct('$md:blue', 'beetle'))), N6, O6), struct('amounts:upto', O6, P6), arg(P6, all(never(struct('$md:blue', 'beetle'))), M6), once(or(eq(P6, 1), and(is(Q6, sub(P6, 1)), arg(Q6, all(never(struct('$md:blue', 'beetle'))), R6), not_identical(M6, R6))))), [never(struct('$md:blue', 'beetle'))])`
- cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

Clause 34:

`L` = never blue(beetle), `Ls` = "\[\]", `Seen` = \[never green(beetle), green(beetle)\], `New` = \[\[green(beetle), blue(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `More` = more, `C` = ?S6, `_#0` = ?T6, `Arity111` = ?U6, `I` = ?V6, `_#1` = ?W6, `Arity112` = ?X6

- cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(S6, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), T6, U6), struct('amounts:upto', U6, V6), arg(V6, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), S6)), and(functor('more', W6, X6), struct('amounts:upto', X6, V6), arg(V6, 'more', S6))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], "\[\]")

Clause 32:

`Ls` = \[never blue(beetle)\], `Seen` = \[never green(beetle), green(beetle)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:blue', 'beetle')))`, `Old` = `old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'))`, `C` = ?Y6, `_#0` = ?Z6, `Arity90` = ?A7, `I` = ?B7, `L` = ?C7, `D` = ?D7, `_#1` = ?E7, `Arity91` = ?F7, `J` = ?G7, `K` = ?H7, `_#2` = ?I7, `Arity92` = ?J7, `H` = ?K7, `S` = ?L7, `Cs0` = "\[\]", `All93` = all, `Item96` = ?M7, `_#3` = ?N7, `Arity98` = ?O7, `I94` = ?P7, `H95` = ?Q7, `Before97` = ?R7, `New` = "\[\]", `Set` = set, `_#4` = ?S7, `Arity99` = ?T7, `_#5` = ?U7, `Arity100` = ?V7, `Next` = \[never green(beetle), green(beetle), never blue(beetle)\], `Met` = `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')))`, `M` = ?W7, `_#6` = ?X7, `Arity101` = ?Y7, `_#7` = ?Z7, `Arity102` = ?A8, `_#8` = ?B8, `_#9` = ?C8, `Arity104` = ?D8, `I103` = ?E8, `Item103` = ?F8, `Ms0` = "\[\]", `All105` = all, `Item108` = ?G8, `_#10` = ?H8, `Arity110` = ?I8, `I106` = ?J8, `H107` = ?K8, `Before109` = ?L8, `Ms` = "\[\]"

- `univ(all(never(struct('$md:blue', 'beetle'))), ['all', never(struct('$md:blue', 'beetle'))])`
- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), ['old', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')])`
- `findall_sorted(Y6, and(functor(all(never(struct('$md:blue', 'beetle'))), Z6, A7), struct('amounts:upto', A7, B7), arg(B7, all(never(struct('$md:blue', 'beetle'))), C7), struct('cases:helps', C7, Y6), univ(D7, ['c', ...Y6]), findall(1, and(functor(D7, E7, F7), struct('amounts:upto', F7, G7), arg(G7, D7, H7), functor(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), I7, J7), struct('amounts:upto', J7, K7), arg(K7, old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), L7), identical(H7, L7)), [])), [])`
- `univ('all', ['all'])`
- `findall(M7, and(functor('all', N7, O7), struct('amounts:upto', O7, P7), arg(P7, 'all', M7), once(or(eq(P7, 1), and(is(Q7, sub(P7, 1)), arg(Q7, 'all', R7), not_identical(M7, R7))))), [])`
- `univ('set', ['set'])`
- `findall(C7, or(and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), S7, T7), struct('amounts:upto', T7, B7), arg(B7, old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), C7)), and(functor(all(never(struct('$md:blue', 'beetle'))), U7, V7), struct('amounts:upto', V7, B7), arg(B7, all(never(struct('$md:blue', 'beetle'))), C7))), [never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))])`
- `univ(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))), ['met', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))])`
- `findall_sorted(W7, and(functor('set', X7, Y7), struct('amounts:upto', Y7, B7), arg(B7, 'set', Y6), univ(D7, ['c', ...Y6]), functor(D7, Z7, A8), struct('amounts:upto', A8, G7), arg(G7, D7, H7), once(or(unify(H7, never(W7)), and(not_unify(H7, never(B8)), unify(W7, never(H7))))), findall(1, and(functor(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))), C8, D8), struct('amounts:upto', D8, E8), arg(E8, met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))), F8), identical(F8, W7)), [])), [])`
- `univ('all', ['all'])`
- `findall(G8, and(functor('all', H8, I8), struct('amounts:upto', I8, J8), arg(J8, 'all', G8), once(or(eq(J8, 1), and(is(K8, sub(J8, 1)), arg(K8, 'all', L8), not_identical(G8, L8))))), [])`
- cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]", "\[\]")

### cases:shown(\[never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

Clause 51:

`Ls` = \[never green(beetle), blue(beetle)\], `Case` = \[beautiful(beetle), blue(beetle), never green(beetle)\], `Old` = `old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))`, `K` = ?M8, `_#0` = ?N8, `Arity136` = ?O8, `I` = ?P8, `L` = ?Q8, `M` = ?R8, `_#1` = ?S8, `C` = ?T8, `D` = ?U8, `_#2` = ?V8, `Arity137` = ?W8, `J` = ?X8, `_#3` = ?Y8, `Arity139` = ?Z8, `I138` = ?A9, `Item138` = ?B9, `_#4` = ?C9, `Arity140` = ?D9, `H` = ?E9, `N` = ?F9, `P` = ?G9, `_#5` = ?H9, `_#6` = ?I9, `Arity142` = ?J9, `I141` = ?K9, `Item141` = ?L9, `Ks0` = \[beautiful(beetle)\], `All143` = `all(struct('$md:beautiful', 'beetle'))`, `Item146` = ?M9, `_#7` = ?N9, `Arity148` = ?O9, `I144` = ?P9, `H145` = ?Q9, `Before147` = ?R9, `Ks` = \[beautiful(beetle)\]

- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall_sorted(M8, and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), N8, O8), struct('amounts:upto', O8, P8), arg(P8, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), Q8), once(or(unify(Q8, never(R8)), and(not_unify(Q8, never(S8)), unify(R8, never(Q8))))), struct('cases:clause', R8, T8), univ(U8, ['c', ...T8]), functor(U8, V8, W8), struct('amounts:upto', W8, X8), arg(X8, U8, M8), findall(1, and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), Y8, Z8), struct('amounts:upto', Z8, A9), arg(A9, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), B9), identical(B9, M8)), []), findall(1, and(functor(U8, C9, D9), struct('amounts:upto', D9, E9), arg(E9, U8, F9), not_identical(F9, M8), once(or(unify(F9, never(G9)), and(not_unify(F9, never(H9)), unify(G9, never(F9))))), findall(1, and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), I9, J9), struct('amounts:upto', J9, K9), arg(K9, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), L9), identical(L9, G9)), []), not(struct('cases:settled', G9))), [])), [struct('$md:beautiful', 'beetle')])`
- `univ(all(struct('$md:beautiful', 'beetle')), ['all', struct('$md:beautiful', 'beetle')])`
- `findall(M9, and(functor(all(struct('$md:beautiful', 'beetle')), N9, O9), struct('amounts:upto', O9, P9), arg(P9, all(struct('$md:beautiful', 'beetle')), M9), once(or(eq(P9, 1), and(is(Q9, sub(P9, 1)), arg(Q9, all(struct('$md:beautiful', 'beetle')), R9), not_identical(M9, R9))))), [struct('$md:beautiful', 'beetle')])`
- cases:completed(\[beautiful(beetle)\], \[never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

### cases:completed(\[beautiful(beetle)\], \[never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

Clause 53:

`K` = beautiful(beetle), `Ks` = "\[\]", `Ls` = \[never green(beetle), blue(beetle)\], `Case` = \[beautiful(beetle), blue(beetle), never green(beetle)\], `New` = `struct('new', struct('$md:beautiful', 'beetle'))`, `Old` = `old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))`, `L` = ?S9, `_#0` = ?T9, `Arity150` = ?U9, `I` = ?V9, `_#1` = ?W9, `Arity151` = ?X9, `Ms` = \[beautiful(beetle), never green(beetle), blue(beetle)\]

- `univ(struct('new', struct('$md:beautiful', 'beetle')), ['new', struct('$md:beautiful', 'beetle')])`
- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall(S9, or(and(functor(struct('new', struct('$md:beautiful', 'beetle')), T9, U9), struct('amounts:upto', U9, V9), arg(V9, struct('new', struct('$md:beautiful', 'beetle')), S9)), and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), W9, X9), struct('amounts:upto', X9, V9), arg(V9, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), S9))), [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- cases:shown(\[beautiful(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

### cases:shown(\[beautiful(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

Clause 51:

`Ls` = \[beautiful(beetle), never green(beetle), blue(beetle)\], `Case` = \[beautiful(beetle), blue(beetle), never green(beetle)\], `Old` = `old(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))`, `K` = ?Y9, `_#0` = ?Z9, `Arity136` = ?A10, `I` = ?B10, `L` = ?C10, `M` = ?D10, `_#1` = ?E10, `C` = ?F10, `D` = ?G10, `_#2` = ?H10, `Arity137` = ?I10, `J` = ?J10, `_#3` = ?K10, `Arity139` = ?L10, `I138` = ?M10, `Item138` = ?N10, `_#4` = ?O10, `Arity140` = ?P10, `H` = ?Q10, `N` = ?R10, `P` = ?S10, `_#5` = ?T10, `_#6` = ?U10, `Arity142` = ?V10, `I141` = ?W10, `Item141` = ?X10, `Ks0` = "\[\]", `All143` = all, `Item146` = ?Y10, `_#7` = ?Z10, `Arity148` = ?A11, `I144` = ?B11, `H145` = ?C11, `Before147` = ?D11, `Ks` = "\[\]"

- `univ(old(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall_sorted(Y9, and(functor(old(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), Z9, A10), struct('amounts:upto', A10, B10), arg(B10, old(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), C10), once(or(unify(C10, never(D10)), and(not_unify(C10, never(E10)), unify(D10, never(C10))))), struct('cases:clause', D10, F10), univ(G10, ['c', ...F10]), functor(G10, H10, I10), struct('amounts:upto', I10, J10), arg(J10, G10, Y9), findall(1, and(functor(old(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), K10, L10), struct('amounts:upto', L10, M10), arg(M10, old(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), N10), identical(N10, Y9)), []), findall(1, and(functor(G10, O10, P10), struct('amounts:upto', P10, Q10), arg(Q10, G10, R10), not_identical(R10, Y9), once(or(unify(R10, never(S10)), and(not_unify(R10, never(T10)), unify(S10, never(R10))))), findall(1, and(functor(old(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), U10, V10), struct('amounts:upto', V10, W10), arg(W10, old(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), X10), identical(X10, S10)), []), not(struct('cases:settled', S10))), [])), [])`
- `univ('all', ['all'])`
- `findall(Y10, and(functor('all', Z10, A11), struct('amounts:upto', A11, B11), arg(B11, 'all', Y10), once(or(eq(B11, 1), and(is(C11, sub(B11, 1)), arg(C11, 'all', D11), not_identical(Y10, D11))))), [])`
- cases:completed("\[\]", \[beautiful(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

### check 1 holds(beetle)

Clause 9, line 41:

?car = beetle

- car(beetle)
- certain beautiful(beetle)
- not certain green(beetle)
- not certain blue(beetle)

## Derived facts

### question 1(?E11)

- question 1(beetle)

### cases:possible(?E11)

- cases:possible(green(beetle))
- cases:possible(blue(beetle))
- cases:possible(beautiful(beetle))

### cases:clause(?E11, ?F11)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never green(beetle)\])
- cases:clause(never green(beetle), \[beautiful(beetle), never green(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])
- cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

### beautiful(?E11)

No answers.

### question 2(?E11, ?F11)

- question 2(beetle, \[beautiful(beetle), blue(beetle), never green(beetle)\])

### check 1 holds(?E11)

- check 1 holds(beetle)

### check 1 fails(?E11)

No answers.

## Calls

### question 1(?A)

- question 1(beetle)

### certain beautiful(?B)

- certain beautiful(beetle)

### cases:possible(beautiful(?C))

- cases:possible(beautiful(beetle))

### cases:relevant(beautiful(beetle), ?D)

- cases:relevant(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], ?E)

- cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### amounts:upto(1, ?F)

- amounts:upto(1, 1)

### cases:helps(beautiful(beetle), ?G)

- cases:helps(beautiful(beetle), \[beautiful(beetle), never green(beetle)\])
- cases:helps(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

### cases:settled(beautiful(beetle))

No.

### cases:clause(beautiful(beetle), \[beautiful(beetle)\])

No.

### cases:clause(beautiful(beetle), ?H)

- cases:clause(beautiful(beetle), \[beautiful(beetle), never green(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

### amounts:upto(2, ?I)

- amounts:upto(2, 1)
- amounts:upto(2, 2)

### cases:settled(never green(beetle))

No.

### cases:clause(never green(beetle), \[never green(beetle)\])

No.

### cases:clause(green(beetle), ?_9)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_9)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:further(\[blue(beetle), green(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], ?K)

- cases:further(\[blue(beetle), green(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[blue(beetle), green(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], ?L)

- cases:gather(\[blue(beetle), green(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\]\])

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

- cases:clause(never green(beetle), \[beautiful(beetle), never green(beetle)\])

### cases:helps(green(beetle), ?M)

- cases:helps(green(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(green(beetle), ?P)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(never blue(beetle), ?_16)

- cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

### amounts:upto(4, ?R)

- amounts:upto(4, 1)
- amounts:upto(4, 2)
- amounts:upto(4, 3)
- amounts:upto(4, 4)

### amounts:upto(3, ?S)

- amounts:upto(3, 1)
- amounts:upto(3, 2)
- amounts:upto(3, 3)

### cases:further(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?T)

- cases:further(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\], ?U)

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\], "\[\]")

### cases:helps(never blue(beetle), ?V)

No answers.

### cases:clause(never blue(beetle), ?W)

- cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

### cases:clause(never beautiful(beetle), ?_23)

No answers.

### cases:helps(never green(beetle), ?V)

No answers.

### cases:clause(never green(beetle), ?Y)

- cases:clause(never green(beetle), \[beautiful(beetle), never green(beetle)\])

### amounts:upto(0, ?Z)

No answers.

### cases:further("\[\]", \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]", ?A1)

- cases:further("\[\]", \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

Yes.

### cases:step(\[never beautiful(beetle)\], `set(c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

Yes.

### cases:clash(\[never beautiful(beetle)\])

No.

### cases:branch(\[never beautiful(beetle)\], `set(c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?B1)

- cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

### cases:step(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?C1)

- cases:step(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

### cases:clash(\[never blue(beetle), never green(beetle)\])

No.

### cases:branch(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?D1)

- cases:branch(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

### cases:search(`set('c')`, ?E1)

- cases:search(`set('c')`, none)

### cases:step("\[\]", `set('c')`, ?F1)

- cases:step("\[\]", `set('c')`, none)

### cases:record(none, \[never blue(beetle), never green(beetle)\], ?G1)

- cases:record(none, \[never blue(beetle), never green(beetle)\], none)

### cases:record(none, \[never beautiful(beetle)\], none)

Yes.

### cases:possible(green(?H1))

- cases:possible(green(beetle))

### cases:possible(blue(?I1))

- cases:possible(blue(beetle))

### beautiful(?J1)

No answers.

### question 2(?K1, ?L1)

- question 2(beetle, \[beautiful(beetle), blue(beetle), never green(beetle)\])

### `open_case(struct('$md:green', M1), N1)`

- `open_case(struct('$md:green', 'beetle'), [struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:green', 'beetle'))])`

### cases:relevant(green(beetle), ?O1)

- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?P1)

- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?Q1)

- cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], ?R1)

- cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], "\[\]")

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]", ?S1)

- cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(?T1))

- cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(\[never green(beetle), blue(beetle)\]))

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?U1))

- cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never green(beetle), blue(beetle)\]))

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?V1))

- cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never green(beetle), blue(beetle)\]))

### cases:clash(\[never green(beetle)\])

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?W1))

- cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never green(beetle), blue(beetle)\]))

### cases:search(`set(c(struct('$md:blue', 'beetle')))`, ?X1)

- cases:search(`set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?Y1)

- cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:clash(\[blue(beetle)\])

No.

### cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?Z1)

- cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:search(set, ?A2)

- cases:search(set, cases:open("\[\]"))

### cases:step("\[\]", set, ?B2)

- cases:step("\[\]", set, cases:open("\[\]"))

### cases:record(cases:open("\[\]"), \[blue(beetle)\], ?C2)

- cases:record(cases:open("\[\]"), \[blue(beetle)\], cases:open(\[blue(beetle)\]))

### cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], cases:open(?D2))

- cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], cases:open(\[never green(beetle), blue(beetle)\]))

### cases:shown(\[never green(beetle), blue(beetle)\], ?E2)

- cases:shown(\[never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

### cases:settled(never beautiful(beetle))

No.

### cases:clause(never beautiful(beetle), \[never beautiful(beetle)\])

No.

### cases:completed(\[beautiful(beetle)\], \[never green(beetle), blue(beetle)\], ?F2)

- cases:completed(\[beautiful(beetle)\], \[never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

### cases:shown(\[beautiful(beetle), never green(beetle), blue(beetle)\], ?G2)

- cases:shown(\[beautiful(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

### cases:clause(never beautiful(beetle), ?H2)

No answers.

### cases:completed("\[\]", \[beautiful(beetle), never green(beetle), blue(beetle)\], ?I2)

- cases:completed("\[\]", \[beautiful(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

### check 1 holds(?J2)

- check 1 holds(beetle)

### certain beautiful(beetle)

Yes.

### cases:possible(beautiful(beetle))

Yes.

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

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

### cases:relevant(blue(beetle), ?K2)

- cases:relevant(blue(beetle), \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[blue(beetle)\], \[never blue(beetle)\], ?L2)

- cases:gather(\[blue(beetle)\], \[never blue(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?M2)

- cases:further(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], ?N2)

- cases:gather(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], "\[\]")

### cases:further("\[\]", \[never blue(beetle), blue(beetle), never green(beetle)\], "\[\]", ?O2)

- cases:further("\[\]", \[never blue(beetle), blue(beetle), never green(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:step(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:clash(\[never blue(beetle)\])

No.

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:search(`set(c(struct('$md:green', 'beetle')))`, ?P2)

- cases:search(`set(c(struct('$md:green', 'beetle')))`, cases:open(\[green(beetle)\]))

### cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, ?Q2)

- cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, cases:open(\[green(beetle)\]))

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, ?R2)

- cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, cases:open(\[green(beetle)\]))

### cases:record(cases:open("\[\]"), \[green(beetle)\], ?S2)

- cases:record(cases:open("\[\]"), \[green(beetle)\], cases:open(\[green(beetle)\]))

### cases:record(cases:open(\[green(beetle)\]), \[never blue(beetle)\], none)

No.

### check 1 fails(?T2)

No answers.

### check 1 holds(beetle)

Yes.
