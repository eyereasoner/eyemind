# Proof in Logic Markdown

## Answers

### certain green(?car)

- certain green(beetle)

### certain nice(?car)

- certain nice(beetle)

### certain never blue(?car)

- certain never blue(beetle)

### certain never pretty(?car)

- certain never pretty(beetle)

## Check results

### car(?car)

- [x] car(beetle)

## Steps

### question 1(beetle)

Clause 7, line 39:

?car = beetle

- certain green(beetle)

### certain green(beetle)

Clause 61:

`A` = green(beetle), `Cs` = \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\]

- cases:possible(green(beetle))
- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])
- cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], none)

### cases:possible(green(beetle))

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 45:

`L` = green(beetle), `Cs` = \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], `M` = never green(beetle), `_#0` = ?A

- `once(or(unify(struct('$md:green', 'beetle'), never(never(struct('$md:green', 'beetle')))), and(not_unify(struct('$md:green', 'beetle'), never(A)), unify(never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle'))))))`
- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 46:

`Ls` = \[green(beetle)\], `Seen` = \[never green(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], `All` = `all(struct('$md:green', 'beetle'))`, `Old` = `old(never(struct('$md:green', 'beetle')))`, `C` = ?B, `_#0` = ?C, `Arity90` = ?D, `I` = ?E, `L` = ?F, `D` = ?G, `_#1` = ?H, `Arity91` = ?I, `J` = ?J, `K` = ?K, `_#2` = ?L, `Arity92` = ?M, `H` = ?N, `S` = ?O, `Cs0` = \[\[green(beetle), blue(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `Item96` = ?P, `_#3` = ?Q, `Arity98` = ?R, `I94` = ?S, `H95` = ?T, `Before97` = ?U, `New` = \[\[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `_#4` = ?V, `Arity99` = ?W, `_#5` = ?X, `Arity100` = ?Y, `Next` = \[never green(beetle), green(beetle)\], `Met` = `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'))`, `M` = ?Z, `_#6` = ?A1, `Arity101` = ?B1, `_#7` = ?C1, `Arity102` = ?D1, `_#8` = ?E1, `_#9` = ?F1, `Arity104` = ?G1, `I103` = ?H1, `Item103` = ?I1, `Ms0` = \[never blue(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')))`, `Item108` = ?J1, `_#10` = ?K1, `Arity110` = ?L1, `I106` = ?M1, `H107` = ?N1, `Before109` = ?O1, `Ms` = \[never blue(beetle)\]

- `univ(all(struct('$md:green', 'beetle')), ['all', struct('$md:green', 'beetle')])`
- `univ(old(never(struct('$md:green', 'beetle'))), ['old', never(struct('$md:green', 'beetle'))])`
- `findall_sorted(B, and(functor(all(struct('$md:green', 'beetle')), C, D), struct('amounts:upto', D, E), arg(E, all(struct('$md:green', 'beetle')), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(never(struct('$md:green', 'beetle'))), L, M), struct('amounts:upto', M, N), arg(N, old(never(struct('$md:green', 'beetle'))), O), identical(K, O)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(P, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), Q, R), struct('amounts:upto', R, S), arg(S, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), U), not_identical(P, U))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(F, or(and(functor(old(never(struct('$md:green', 'beetle'))), V, W), struct('amounts:upto', W, E), arg(E, old(never(struct('$md:green', 'beetle'))), F)), and(functor(all(struct('$md:green', 'beetle')), X, Y), struct('amounts:upto', Y, E), arg(E, all(struct('$md:green', 'beetle')), F))), [never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')])`
- `univ(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), ['met', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')])`
- `findall_sorted(Z, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), I1), identical(I1, Z)), [])), [never(struct('$md:blue', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle'))), ['all', never(struct('$md:blue', 'beetle'))])`
- `findall(J1, and(functor(all(never(struct('$md:blue', 'beetle'))), K1, L1), struct('amounts:upto', L1, M1), arg(M1, all(never(struct('$md:blue', 'beetle'))), J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, all(never(struct('$md:blue', 'beetle'))), O1), not_identical(J1, O1))))), [never(struct('$md:blue', 'beetle'))])`
- cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 48:

`L` = never blue(beetle), `Ls` = "\[\]", `Seen` = \[never green(beetle), green(beetle)\], `New` = \[\[green(beetle), blue(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], `Rest` = \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `More` = `more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `C` = ?P1, `_#0` = ?Q1, `Arity111` = ?R1, `I` = ?S1, `_#1` = ?T1, `Arity112` = ?U1

- cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['more', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(P1, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), P1)), and(functor(more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), P1))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 46:

`Ls` = \[never blue(beetle)\], `Seen` = \[never green(beetle), green(beetle)\], `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], `All` = `all(never(struct('$md:blue', 'beetle')))`, `Old` = `old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'))`, `C` = ?V1, `_#0` = ?W1, `Arity90` = ?X1, `I` = ?Y1, `L` = ?Z1, `D` = ?A2, `_#1` = ?B2, `Arity91` = ?C2, `J` = ?D2, `K` = ?E2, `_#2` = ?F2, `Arity92` = ?G2, `H` = ?H2, `S` = ?I2, `Cs0` = \[\[beautiful(beetle), never blue(beetle)\]\], `All93` = `all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `Item96` = ?J2, `_#3` = ?K2, `Arity98` = ?L2, `I94` = ?M2, `H95` = ?N2, `Before97` = ?O2, `New` = \[\[beautiful(beetle), never blue(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `_#4` = ?P2, `Arity99` = ?Q2, `_#5` = ?R2, `Arity100` = ?S2, `Next` = \[never green(beetle), green(beetle), never blue(beetle)\], `Met` = `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')))`, `M` = ?T2, `_#6` = ?U2, `Arity101` = ?V2, `_#7` = ?W2, `Arity102` = ?X2, `_#8` = ?Y2, `_#9` = ?Z2, `Arity104` = ?A3, `I103` = ?B3, `Item103` = ?C3, `Ms0` = \[blue(beetle), never beautiful(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')))`, `Item108` = ?D3, `_#10` = ?E3, `Arity110` = ?F3, `I106` = ?G3, `H107` = ?H3, `Before109` = ?I3, `Ms` = \[blue(beetle), never beautiful(beetle)\]

- `univ(all(never(struct('$md:blue', 'beetle'))), ['all', never(struct('$md:blue', 'beetle'))])`
- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), ['old', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')])`
- `findall_sorted(V1, and(functor(all(never(struct('$md:blue', 'beetle'))), W1, X1), struct('amounts:upto', X1, Y1), arg(Y1, all(never(struct('$md:blue', 'beetle'))), Z1), struct('cases:helps', Z1, V1), univ(A2, ['c', ...V1]), findall(1, and(functor(A2, B2, C2), struct('amounts:upto', C2, D2), arg(D2, A2, E2), functor(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), F2, G2), struct('amounts:upto', G2, H2), arg(H2, old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), I2), identical(E2, I2)), [])), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['all', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(J2, and(functor(all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), K2, L2), struct('amounts:upto', L2, M2), arg(M2, all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), J2), once(or(eq(M2, 1), and(is(N2, sub(M2, 1)), arg(N2, all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), O2), not_identical(J2, O2))))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(Z1, or(and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), P2, Q2), struct('amounts:upto', Q2, Y1), arg(Y1, old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), Z1)), and(functor(all(never(struct('$md:blue', 'beetle'))), R2, S2), struct('amounts:upto', S2, Y1), arg(Y1, all(never(struct('$md:blue', 'beetle'))), Z1))), [never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))])`
- `univ(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))), ['met', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))])`
- `findall_sorted(T2, and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), U2, V2), struct('amounts:upto', V2, Y1), arg(Y1, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), V1), univ(A2, ['c', ...V1]), functor(A2, W2, X2), struct('amounts:upto', X2, D2), arg(D2, A2, E2), once(or(unify(E2, never(T2)), and(not_unify(E2, never(Y2)), unify(T2, never(E2))))), findall(1, and(functor(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))), Z2, A3), struct('amounts:upto', A3, B3), arg(B3, met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))), C3), identical(C3, T2)), [])), [struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))])`
- `univ(all(struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), ['all', struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))])`
- `findall(D3, and(functor(all(struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), E3, F3), struct('amounts:upto', F3, G3), arg(G3, all(struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), D3), once(or(eq(G3, 1), and(is(H3, sub(G3, 1)), arg(H3, all(struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), I3), not_identical(D3, I3))))), [struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))])`
- cases:further(\[blue(beetle), never beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:further(\[blue(beetle), never beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 48:

`L` = blue(beetle), `Ls` = \[never beautiful(beetle)\], `Seen` = \[never green(beetle), green(beetle), never blue(beetle)\], `New` = \[\[beautiful(beetle), never blue(beetle)\]\], `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], `Rest` = \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `More` = `more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `C` = ?J3, `_#0` = ?K3, `Arity111` = ?L3, `I` = ?M3, `_#1` = ?N3, `Arity112` = ?O3

- cases:gather(\[blue(beetle), never beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['more', [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(J3, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), J3)), and(functor(more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), N3, O3), struct('amounts:upto', O3, M3), arg(M3, more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), J3))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[blue(beetle), never beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 46:

`Ls` = \[blue(beetle), never beautiful(beetle)\], `Seen` = \[never green(beetle), green(beetle), never blue(beetle)\], `Cs` = \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], `All` = `all(struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')))`, `Old` = `old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')))`, `C` = ?P3, `_#0` = ?Q3, `Arity90` = ?R3, `I` = ?S3, `L` = ?T3, `D` = ?U3, `_#1` = ?V3, `Arity91` = ?W3, `J` = ?X3, `K` = ?Y3, `_#2` = ?Z3, `Arity92` = ?A4, `H` = ?B4, `S` = ?C4, `Cs0` = \[\[never beautiful(beetle)\]\], `All93` = `all([never(struct('$md:beautiful', 'beetle'))])`, `Item96` = ?D4, `_#3` = ?E4, `Arity98` = ?F4, `I94` = ?G4, `H95` = ?H4, `Before97` = ?I4, `New` = \[\[never beautiful(beetle)\]\], `Set` = `set([never(struct('$md:beautiful', 'beetle'))])`, `_#4` = ?J4, `Arity99` = ?K4, `_#5` = ?L4, `Arity100` = ?M4, `Next` = \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\], `Met` = `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')))`, `M` = ?N4, `_#6` = ?O4, `Arity101` = ?P4, `_#7` = ?Q4, `Arity102` = ?R4, `_#8` = ?S4, `_#9` = ?T4, `Arity104` = ?U4, `I103` = ?V4, `Item103` = ?W4, `Ms0` = \[beautiful(beetle)\], `All105` = `all(struct('$md:beautiful', 'beetle'))`, `Item108` = ?X4, `_#10` = ?Y4, `Arity110` = ?Z4, `I106` = ?A5, `H107` = ?B5, `Before109` = ?C5, `Ms` = \[beautiful(beetle)\]

- `univ(all(struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), ['all', struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))])`
- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))), ['old', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))])`
- `findall_sorted(P3, and(functor(all(struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), Q3, R3), struct('amounts:upto', R3, S3), arg(S3, all(struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), T3), struct('cases:helps', T3, P3), univ(U3, ['c', ...P3]), findall(1, and(functor(U3, V3, W3), struct('amounts:upto', W3, X3), arg(X3, U3, Y3), functor(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))), Z3, A4), struct('amounts:upto', A4, B4), arg(B4, old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))), C4), identical(Y3, C4)), [])), [[never(struct('$md:beautiful', 'beetle'))]])`
- `univ(all([never(struct('$md:beautiful', 'beetle'))]), ['all', [never(struct('$md:beautiful', 'beetle'))]])`
- `findall(D4, and(functor(all([never(struct('$md:beautiful', 'beetle'))]), E4, F4), struct('amounts:upto', F4, G4), arg(G4, all([never(struct('$md:beautiful', 'beetle'))]), D4), once(or(eq(G4, 1), and(is(H4, sub(G4, 1)), arg(H4, all([never(struct('$md:beautiful', 'beetle'))]), I4), not_identical(D4, I4))))), [[never(struct('$md:beautiful', 'beetle'))]])`
- `univ(set([never(struct('$md:beautiful', 'beetle'))]), ['set', [never(struct('$md:beautiful', 'beetle'))]])`
- `findall(T3, or(and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))), J4, K4), struct('amounts:upto', K4, S3), arg(S3, old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle'))), T3)), and(functor(all(struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), L4, M4), struct('amounts:upto', M4, S3), arg(S3, all(struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), T3))), [never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))])`
- `univ(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), ['met', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))])`
- `findall_sorted(N4, and(functor(set([never(struct('$md:beautiful', 'beetle'))]), O4, P4), struct('amounts:upto', P4, S3), arg(S3, set([never(struct('$md:beautiful', 'beetle'))]), P3), univ(U3, ['c', ...P3]), functor(U3, Q4, R4), struct('amounts:upto', R4, X3), arg(X3, U3, Y3), once(or(unify(Y3, never(N4)), and(not_unify(Y3, never(S4)), unify(N4, never(Y3))))), findall(1, and(functor(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), T4, U4), struct('amounts:upto', U4, V4), arg(V4, met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), W4), identical(W4, N4)), [])), [struct('$md:beautiful', 'beetle')])`
- `univ(all(struct('$md:beautiful', 'beetle')), ['all', struct('$md:beautiful', 'beetle')])`
- `findall(X4, and(functor(all(struct('$md:beautiful', 'beetle')), Y4, Z4), struct('amounts:upto', Z4, A5), arg(A5, all(struct('$md:beautiful', 'beetle')), X4), once(or(eq(A5, 1), and(is(B5, sub(A5, 1)), arg(B5, all(struct('$md:beautiful', 'beetle')), C5), not_identical(X4, C5))))), [struct('$md:beautiful', 'beetle')])`
- cases:further(\[beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\], \[\[never beautiful(beetle)\]\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:further(\[beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\], \[\[never beautiful(beetle)\]\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 48:

`L` = beautiful(beetle), `Ls` = "\[\]", `Seen` = \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\], `New` = \[\[never beautiful(beetle)\]\], `Cs` = \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], `Rest` = \[\[beautiful(beetle), never pretty(beetle)\]\], `Set` = `set([never(struct('$md:beautiful', 'beetle'))])`, `More` = `more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `C` = ?D5, `_#0` = ?E5, `Arity111` = ?F5, `I` = ?G5, `_#1` = ?H5, `Arity112` = ?I5

- cases:gather(\[beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\])
- `univ(set([never(struct('$md:beautiful', 'beetle'))]), ['set', [never(struct('$md:beautiful', 'beetle'))]])`
- `univ(more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['more', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(D5, or(and(functor(set([never(struct('$md:beautiful', 'beetle'))]), E5, F5), struct('amounts:upto', F5, G5), arg(G5, set([never(struct('$md:beautiful', 'beetle'))]), D5)), and(functor(more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), H5, I5), struct('amounts:upto', I5, G5), arg(G5, more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), D5))), [[never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\])

Clause 46:

`Ls` = \[beautiful(beetle)\], `Seen` = \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\], `Cs` = \[\[beautiful(beetle), never pretty(beetle)\]\], `All` = `all(struct('$md:beautiful', 'beetle'))`, `Old` = `old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')))`, `C` = ?J5, `_#0` = ?K5, `Arity90` = ?L5, `I` = ?M5, `L` = ?N5, `D` = ?O5, `_#1` = ?P5, `Arity91` = ?Q5, `J` = ?R5, `K` = ?S5, `_#2` = ?T5, `Arity92` = ?U5, `H` = ?V5, `S` = ?W5, `Cs0` = \[\[beautiful(beetle), never pretty(beetle)\]\], `All93` = `all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `Item96` = ?X5, `_#3` = ?Y5, `Arity98` = ?Z5, `I94` = ?A6, `H95` = ?B6, `Before97` = ?C6, `New` = \[\[beautiful(beetle), never pretty(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `_#4` = ?D6, `Arity99` = ?E6, `_#5` = ?F6, `Arity100` = ?G6, `Next` = \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\], `Met` = `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))`, `M` = ?H6, `_#6` = ?I6, `Arity101` = ?J6, `_#7` = ?K6, `Arity102` = ?L6, `_#8` = ?M6, `_#9` = ?N6, `Arity104` = ?O6, `I103` = ?P6, `Item103` = ?Q6, `Ms0` = \[pretty(beetle)\], `All105` = `all(struct('$md:pretty', 'beetle'))`, `Item108` = ?R6, `_#10` = ?S6, `Arity110` = ?T6, `I106` = ?U6, `H107` = ?V6, `Before109` = ?W6, `Ms` = \[pretty(beetle)\]

- `univ(all(struct('$md:beautiful', 'beetle')), ['all', struct('$md:beautiful', 'beetle')])`
- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), ['old', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))])`
- `findall_sorted(J5, and(functor(all(struct('$md:beautiful', 'beetle')), K5, L5), struct('amounts:upto', L5, M5), arg(M5, all(struct('$md:beautiful', 'beetle')), N5), struct('cases:helps', N5, J5), univ(O5, ['c', ...J5]), findall(1, and(functor(O5, P5, Q5), struct('amounts:upto', Q5, R5), arg(R5, O5, S5), functor(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), T5, U5), struct('amounts:upto', U5, V5), arg(V5, old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), W5), identical(S5, W5)), [])), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ(all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['all', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(X5, and(functor(all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), Y5, Z5), struct('amounts:upto', Z5, A6), arg(A6, all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), X5), once(or(eq(A6, 1), and(is(B6, sub(A6, 1)), arg(B6, all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), C6), not_identical(X5, C6))))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(N5, or(and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), D6, E6), struct('amounts:upto', E6, M5), arg(M5, old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle'))), N5)), and(functor(all(struct('$md:beautiful', 'beetle')), F6, G6), struct('amounts:upto', G6, M5), arg(M5, all(struct('$md:beautiful', 'beetle')), N5))), [never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `univ(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), ['met', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `findall_sorted(H6, and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), I6, J6), struct('amounts:upto', J6, M5), arg(M5, set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), J5), univ(O5, ['c', ...J5]), functor(O5, K6, L6), struct('amounts:upto', L6, R5), arg(R5, O5, S5), once(or(unify(S5, never(H6)), and(not_unify(S5, never(M6)), unify(H6, never(S5))))), findall(1, and(functor(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), N6, O6), struct('amounts:upto', O6, P6), arg(P6, met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), Q6), identical(Q6, H6)), [])), [struct('$md:pretty', 'beetle')])`
- `univ(all(struct('$md:pretty', 'beetle')), ['all', struct('$md:pretty', 'beetle')])`
- `findall(R6, and(functor(all(struct('$md:pretty', 'beetle')), S6, T6), struct('amounts:upto', T6, U6), arg(U6, all(struct('$md:pretty', 'beetle')), R6), once(or(eq(U6, 1), and(is(V6, sub(U6, 1)), arg(V6, all(struct('$md:pretty', 'beetle')), W6), not_identical(R6, W6))))), [struct('$md:pretty', 'beetle')])`
- cases:further(\[pretty(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\]\])

### cases:further(\[pretty(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\]\])

Clause 48:

`L` = pretty(beetle), `Ls` = "\[\]", `Seen` = \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\], `New` = \[\[beautiful(beetle), never pretty(beetle)\]\], `Cs` = \[\[beautiful(beetle), never pretty(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `More` = more, `C` = ?X6, `_#0` = ?Y6, `Arity111` = ?Z6, `I` = ?A7, `_#1` = ?B7, `Arity112` = ?C7

- cases:gather(\[pretty(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\], "\[\]")
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(X6, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), Y6, Z6), struct('amounts:upto', Z6, A7), arg(A7, set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), X6)), and(functor('more', B7, C7), struct('amounts:upto', C7, A7), arg(A7, 'more', X6))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[pretty(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\], "\[\]")

Clause 46:

`Ls` = \[pretty(beetle)\], `Seen` = \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\], `Cs` = "\[\]", `All` = `all(struct('$md:pretty', 'beetle'))`, `Old` = `old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))`, `C` = ?D7, `_#0` = ?E7, `Arity90` = ?F7, `I` = ?G7, `L` = ?H7, `D` = ?I7, `_#1` = ?J7, `Arity91` = ?K7, `J` = ?L7, `K` = ?M7, `_#2` = ?N7, `Arity92` = ?O7, `H` = ?P7, `S` = ?Q7, `Cs0` = "\[\]", `All93` = all, `Item96` = ?R7, `_#3` = ?S7, `Arity98` = ?T7, `I94` = ?U7, `H95` = ?V7, `Before97` = ?W7, `New` = "\[\]", `Set` = set, `_#4` = ?X7, `Arity99` = ?Y7, `_#5` = ?Z7, `Arity100` = ?A8, `Next` = \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle), pretty(beetle)\], `Met` = `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:pretty', 'beetle'))`, `M` = ?B8, `_#6` = ?C8, `Arity101` = ?D8, `_#7` = ?E8, `Arity102` = ?F8, `_#8` = ?G8, `_#9` = ?H8, `Arity104` = ?I8, `I103` = ?J8, `Item103` = ?K8, `Ms0` = "\[\]", `All105` = all, `Item108` = ?L8, `_#10` = ?M8, `Arity110` = ?N8, `I106` = ?O8, `H107` = ?P8, `Before109` = ?Q8, `Ms` = "\[\]"

- `univ(all(struct('$md:pretty', 'beetle')), ['all', struct('$md:pretty', 'beetle')])`
- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), ['old', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `findall_sorted(D7, and(functor(all(struct('$md:pretty', 'beetle')), E7, F7), struct('amounts:upto', F7, G7), arg(G7, all(struct('$md:pretty', 'beetle')), H7), struct('cases:helps', H7, D7), univ(I7, ['c', ...D7]), findall(1, and(functor(I7, J7, K7), struct('amounts:upto', K7, L7), arg(L7, I7, M7), functor(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), N7, O7), struct('amounts:upto', O7, P7), arg(P7, old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), Q7), identical(M7, Q7)), [])), [])`
- `univ('all', ['all'])`
- `findall(R7, and(functor('all', S7, T7), struct('amounts:upto', T7, U7), arg(U7, 'all', R7), once(or(eq(U7, 1), and(is(V7, sub(U7, 1)), arg(V7, 'all', W7), not_identical(R7, W7))))), [])`
- `univ('set', ['set'])`
- `findall(H7, or(and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), X7, Y7), struct('amounts:upto', Y7, G7), arg(G7, old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), H7)), and(functor(all(struct('$md:pretty', 'beetle')), Z7, A8), struct('amounts:upto', A8, G7), arg(G7, all(struct('$md:pretty', 'beetle')), H7))), [never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:pretty', 'beetle')])`
- `univ(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:pretty', 'beetle')), ['met', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:pretty', 'beetle')])`
- `findall_sorted(B8, and(functor('set', C8, D8), struct('amounts:upto', D8, G7), arg(G7, 'set', D7), univ(I7, ['c', ...D7]), functor(I7, E8, F8), struct('amounts:upto', F8, L7), arg(L7, I7, M7), once(or(unify(M7, never(B8)), and(not_unify(M7, never(G8)), unify(B8, never(M7))))), findall(1, and(functor(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:pretty', 'beetle')), H8, I8), struct('amounts:upto', I8, J8), arg(J8, met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:pretty', 'beetle')), K8), identical(K8, B8)), [])), [])`
- `univ('all', ['all'])`
- `findall(L8, and(functor('all', M8, N8), struct('amounts:upto', N8, O8), arg(O8, 'all', L8), once(or(eq(O8, 1), and(is(P8, sub(O8, 1)), arg(P8, 'all', Q8), not_identical(L8, Q8))))), [])`
- cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle), pretty(beetle)\], "\[\]", "\[\]")

### cases:possible(blue(beetle))

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:possible(nice(beetle))

Clause 3, line 21:

?car = beetle

- cases:possible(green(beetle))

### cases:possible(pretty(beetle))

Clause 3, line 21:

?car = beetle

- cases:possible(green(beetle))

### cases:possible(beautiful(beetle))

Clause 26, line 27:

?car = beetle

- cases:possible(blue(beetle))

### cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:clause(nice(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Clause 3, line 21:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(pretty(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Clause 3, line 21:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Clause 3, line 21:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 26, line 27:

?car = beetle

- cases:possible(blue(beetle))

### cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 26, line 27:

?car = beetle

- cases:possible(blue(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty(beetle)\])

Clause 27, line 31:

?car = beetle

- cases:possible(pretty(beetle))

### cases:clause(never pretty(beetle), \[beautiful(beetle), never pretty(beetle)\])

Clause 27, line 31:

?car = beetle

- cases:possible(pretty(beetle))

### never beautiful(beetle)

Clause 29:

`A1` = beetle

- never beautiful(beetle)

### question 2(beetle)

Clause 9, line 40:

?car = beetle

- certain nice(beetle)

### certain nice(beetle)

Clause 61:

`A` = nice(beetle), `Cs` = \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\]

- cases:possible(nice(beetle))
- cases:relevant(nice(beetle), \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:solve(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

### cases:relevant(nice(beetle), \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 45:

`L` = nice(beetle), `Cs` = \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], `M` = never nice(beetle), `_#0` = ?R8

- `once(or(unify(struct('$md:nice', 'beetle'), never(never(struct('$md:nice', 'beetle')))), and(not_unify(struct('$md:nice', 'beetle'), never(R8)), unify(never(struct('$md:nice', 'beetle')), never(struct('$md:nice', 'beetle'))))))`
- cases:gather(\[nice(beetle)\], \[never nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:gather(\[nice(beetle)\], \[never nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 46:

`Ls` = \[nice(beetle)\], `Seen` = \[never nice(beetle)\], `Cs` = \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], `All` = `all(struct('$md:nice', 'beetle'))`, `Old` = `old(never(struct('$md:nice', 'beetle')))`, `C` = ?S8, `_#0` = ?T8, `Arity90` = ?U8, `I` = ?V8, `L` = ?W8, `D` = ?X8, `_#1` = ?Y8, `Arity91` = ?Z8, `J` = ?A9, `K` = ?B9, `_#2` = ?C9, `Arity92` = ?D9, `H` = ?E9, `S` = ?F9, `Cs0` = \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], `All93` = `all([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))])`, `Item96` = ?G9, `_#3` = ?H9, `Arity98` = ?I9, `I94` = ?J9, `H95` = ?K9, `Before97` = ?L9, `New` = \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], `Set` = `set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))])`, `_#4` = ?M9, `Arity99` = ?N9, `_#5` = ?O9, `Arity100` = ?P9, `Next` = \[never nice(beetle), nice(beetle)\], `Met` = `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'))`, `M` = ?Q9, `_#6` = ?R9, `Arity101` = ?S9, `_#7` = ?T9, `Arity102` = ?U9, `_#8` = ?V9, `_#9` = ?W9, `Arity104` = ?X9, `I103` = ?Y9, `Item103` = ?Z9, `Ms0` = \[green(beetle), never pretty(beetle)\], `All105` = `all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')))`, `Item108` = ?A10, `_#10` = ?B10, `Arity110` = ?C10, `I106` = ?D10, `H107` = ?E10, `Before109` = ?F10, `Ms` = \[green(beetle), never pretty(beetle)\]

- `univ(all(struct('$md:nice', 'beetle')), ['all', struct('$md:nice', 'beetle')])`
- `univ(old(never(struct('$md:nice', 'beetle'))), ['old', never(struct('$md:nice', 'beetle'))])`
- `findall_sorted(S8, and(functor(all(struct('$md:nice', 'beetle')), T8, U8), struct('amounts:upto', U8, V8), arg(V8, all(struct('$md:nice', 'beetle')), W8), struct('cases:helps', W8, S8), univ(X8, ['c', ...S8]), findall(1, and(functor(X8, Y8, Z8), struct('amounts:upto', Z8, A9), arg(A9, X8, B9), functor(old(never(struct('$md:nice', 'beetle'))), C9, D9), struct('amounts:upto', D9, E9), arg(E9, old(never(struct('$md:nice', 'beetle'))), F9), identical(B9, F9)), [])), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(all([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), ['all', [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(G9, and(functor(all([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), H9, I9), struct('amounts:upto', I9, J9), arg(J9, all([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), G9), once(or(eq(J9, 1), and(is(K9, sub(J9, 1)), arg(K9, all([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), L9), not_identical(G9, L9))))), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(W8, or(and(functor(old(never(struct('$md:nice', 'beetle'))), M9, N9), struct('amounts:upto', N9, V8), arg(V8, old(never(struct('$md:nice', 'beetle'))), W8)), and(functor(all(struct('$md:nice', 'beetle')), O9, P9), struct('amounts:upto', P9, V8), arg(V8, all(struct('$md:nice', 'beetle')), W8))), [never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')])`
- `univ(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), ['met', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')])`
- `findall_sorted(Q9, and(functor(set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), R9, S9), struct('amounts:upto', S9, V8), arg(V8, set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), S8), univ(X8, ['c', ...S8]), functor(X8, T9, U9), struct('amounts:upto', U9, A9), arg(A9, X8, B9), once(or(unify(B9, never(Q9)), and(not_unify(B9, never(V9)), unify(Q9, never(B9))))), findall(1, and(functor(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), W9, X9), struct('amounts:upto', X9, Y9), arg(Y9, met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), Z9), identical(Z9, Q9)), [])), [struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- `univ(all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), ['all', struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- `findall(A10, and(functor(all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), B10, C10), struct('amounts:upto', C10, D10), arg(D10, all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), A10), once(or(eq(D10, 1), and(is(E10, sub(D10, 1)), arg(E10, all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), F10), not_identical(A10, F10))))), [struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- cases:further(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:further(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 48:

`L` = green(beetle), `Ls` = \[never pretty(beetle)\], `Seen` = \[never nice(beetle), nice(beetle)\], `New` = \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], `Cs` = \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], `Rest` = \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], `Set` = `set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))])`, `More` = `more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))])`, `C` = ?G10, `_#0` = ?H10, `Arity111` = ?I10, `I` = ?J10, `_#1` = ?K10, `Arity112` = ?L10

- cases:gather(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- `univ(set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), ['more', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- `findall(G10, or(and(functor(set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), H10, I10), struct('amounts:upto', I10, J10), arg(J10, set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), G10)), and(functor(more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), K10, L10), struct('amounts:upto', L10, J10), arg(J10, more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), G10))), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`

### cases:gather(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 46:

`Ls` = \[green(beetle), never pretty(beetle)\], `Seen` = \[never nice(beetle), nice(beetle)\], `Cs` = \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], `All` = `all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')))`, `Old` = `old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'))`, `C` = ?M10, `_#0` = ?N10, `Arity90` = ?O10, `I` = ?P10, `L` = ?Q10, `D` = ?R10, `_#1` = ?S10, `Arity91` = ?T10, `J` = ?U10, `K` = ?V10, `_#2` = ?W10, `Arity92` = ?X10, `H` = ?Y10, `S` = ?Z10, `Cs0` = \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\], `All93` = `all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `Item96` = ?A11, `_#3` = ?B11, `Arity98` = ?C11, `I94` = ?D11, `H95` = ?E11, `Before97` = ?F11, `New` = \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `_#4` = ?G11, `Arity99` = ?H11, `_#5` = ?I11, `Arity100` = ?J11, `Next` = \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], `Met` = `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')))`, `M` = ?K11, `_#6` = ?L11, `Arity101` = ?M11, `_#7` = ?N11, `Arity102` = ?O11, `_#8` = ?P11, `_#9` = ?Q11, `Arity104` = ?R11, `I103` = ?S11, `Item103` = ?T11, `Ms0` = \[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], `All105` = `all(struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Item108` = ?U11, `_#10` = ?V11, `Arity110` = ?W11, `I106` = ?X11, `H107` = ?Y11, `Before109` = ?Z11, `Ms` = \[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\]

- `univ(all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), ['all', struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- `univ(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), ['old', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')])`
- `findall_sorted(M10, and(functor(all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), N10, O10), struct('amounts:upto', O10, P10), arg(P10, all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), Q10), struct('cases:helps', Q10, M10), univ(R10, ['c', ...M10]), findall(1, and(functor(R10, S10, T10), struct('amounts:upto', T10, U10), arg(U10, R10, V10), functor(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), W10, X10), struct('amounts:upto', X10, Y10), arg(Y10, old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), Z10), identical(V10, Z10)), [])), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['all', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(A11, and(functor(all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), B11, C11), struct('amounts:upto', C11, D11), arg(D11, all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), A11), once(or(eq(D11, 1), and(is(E11, sub(D11, 1)), arg(E11, all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), F11), not_identical(A11, F11))))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(Q10, or(and(functor(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), G11, H11), struct('amounts:upto', H11, P10), arg(P10, old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle')), Q10)), and(functor(all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), I11, J11), struct('amounts:upto', J11, P10), arg(P10, all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), Q10))), [never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- `univ(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), ['met', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- `findall_sorted(K11, and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), L11, M11), struct('amounts:upto', M11, P10), arg(P10, set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), M10), univ(R10, ['c', ...M10]), functor(R10, N11, O11), struct('amounts:upto', O11, U10), arg(U10, R10, V10), once(or(unify(V10, never(K11)), and(not_unify(V10, never(P11)), unify(K11, never(V10))))), findall(1, and(functor(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), Q11, R11), struct('amounts:upto', R11, S11), arg(S11, met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), T11), identical(T11, K11)), [])), [struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(all(struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall(U11, and(functor(all(struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), V11, W11), struct('amounts:upto', W11, X11), arg(X11, all(struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), U11), once(or(eq(X11, 1), and(is(Y11, sub(X11, 1)), arg(Y11, all(struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), Z11), not_identical(U11, Z11))))), [struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- cases:further(\[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:further(\[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 48:

`L` = pretty(beetle), `Ls` = \[never beautiful(beetle), never blue(beetle), never green(beetle)\], `Seen` = \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], `New` = \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\], `Cs` = \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], `Rest` = \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `More` = `more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))])`, `C` = ?A12, `_#0` = ?B12, `Arity111` = ?C12, `I` = ?D12, `_#1` = ?E12, `Arity112` = ?F12

- cases:gather(\[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), ['more', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- `findall(A12, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), B12, C12), struct('amounts:upto', C12, D12), arg(D12, set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), A12)), and(functor(more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), E12, F12), struct('amounts:upto', F12, D12), arg(D12, more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), A12))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`

### cases:gather(\[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 46:

`Ls` = \[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], `Seen` = \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], `All` = `all(struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Old` = `old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')))`, `C` = ?G12, `_#0` = ?H12, `Arity90` = ?I12, `I` = ?J12, `L` = ?K12, `D` = ?L12, `_#1` = ?M12, `Arity91` = ?N12, `J` = ?O12, `K` = ?P12, `_#2` = ?Q12, `Arity92` = ?R12, `H` = ?S12, `S` = ?T12, `Cs0` = \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], `All93` = `all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))])`, `Item96` = ?U12, `_#3` = ?V12, `Arity98` = ?W12, `I94` = ?X12, `H95` = ?Y12, `Before97` = ?Z12, `New` = \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))])`, `_#4` = ?A13, `Arity99` = ?B13, `_#5` = ?C13, `Arity100` = ?D13, `Next` = \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], `Met` = `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `M` = ?E13, `_#6` = ?F13, `Arity101` = ?G13, `_#7` = ?H13, `Arity102` = ?I13, `_#8` = ?J13, `_#9` = ?K13, `Arity104` = ?L13, `I103` = ?M13, `Item103` = ?N13, `Ms0` = \[beautiful(beetle), blue(beetle)\], `All105` = `all(struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'))`, `Item108` = ?O13, `_#10` = ?P13, `Arity110` = ?Q13, `I106` = ?R13, `H107` = ?S13, `Before109` = ?T13, `Ms` = \[beautiful(beetle), blue(beetle)\]

- `univ(all(struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), ['old', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- `findall_sorted(G12, and(functor(all(struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), H12, I12), struct('amounts:upto', I12, J12), arg(J12, all(struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), K12), struct('cases:helps', K12, G12), univ(L12, ['c', ...G12]), findall(1, and(functor(L12, M12, N12), struct('amounts:upto', N12, O12), arg(O12, L12, P12), functor(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), Q12, R12), struct('amounts:upto', R12, S12), arg(S12, old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), T12), identical(P12, T12)), [])), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- `univ(all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), ['all', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- `findall(U12, and(functor(all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), V12, W12), struct('amounts:upto', W12, X12), arg(X12, all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), U12), once(or(eq(X12, 1), and(is(Y12, sub(X12, 1)), arg(Y12, all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), Z12), not_identical(U12, Z12))))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- `findall(K12, or(and(functor(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), A13, B13), struct('amounts:upto', B13, J12), arg(J12, old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle'))), K12)), and(functor(all(struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), C13, D13), struct('amounts:upto', D13, J12), arg(J12, all(struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), K12))), [never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['met', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall_sorted(E13, and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), F13, G13), struct('amounts:upto', G13, J12), arg(J12, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), G12), univ(L12, ['c', ...G12]), functor(L12, H13, I13), struct('amounts:upto', I13, O12), arg(O12, L12, P12), once(or(unify(P12, never(E13)), and(not_unify(P12, never(J13)), unify(E13, never(P12))))), findall(1, and(functor(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), K13, L13), struct('amounts:upto', L13, M13), arg(M13, met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), N13), identical(N13, E13)), [])), [struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')])`
- `univ(all(struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), ['all', struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')])`
- `findall(O13, and(functor(all(struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), P13, Q13), struct('amounts:upto', Q13, R13), arg(R13, all(struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), O13), once(or(eq(R13, 1), and(is(S13, sub(R13, 1)), arg(S13, all(struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), T13), not_identical(O13, T13))))), [struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')])`
- cases:further(\[beautiful(beetle), blue(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:further(\[beautiful(beetle), blue(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 48:

`L` = beautiful(beetle), `Ls` = \[blue(beetle)\], `Seen` = \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], `New` = \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))])`, `More` = more, `C` = ?U13, `_#0` = ?V13, `Arity111` = ?W13, `I` = ?X13, `_#1` = ?Y13, `Arity112` = ?Z13

- cases:gather(\[beautiful(beetle), blue(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], "\[\]")
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(U13, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), V13, W13), struct('amounts:upto', W13, X13), arg(X13, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), U13)), and(functor('more', Y13, Z13), struct('amounts:upto', Z13, X13), arg(X13, 'more', U13))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`

### cases:gather(\[beautiful(beetle), blue(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], "\[\]")

Clause 46:

`Ls` = \[beautiful(beetle), blue(beetle)\], `Seen` = \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], `Cs` = "\[\]", `All` = `all(struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'))`, `Old` = `old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `C` = ?A14, `_#0` = ?B14, `Arity90` = ?C14, `I` = ?D14, `L` = ?E14, `D` = ?F14, `_#1` = ?G14, `Arity91` = ?H14, `J` = ?I14, `K` = ?J14, `_#2` = ?K14, `Arity92` = ?L14, `H` = ?M14, `S` = ?N14, `Cs0` = "\[\]", `All93` = all, `Item96` = ?O14, `_#3` = ?P14, `Arity98` = ?Q14, `I94` = ?R14, `H95` = ?S14, `Before97` = ?T14, `New` = "\[\]", `Set` = set, `_#4` = ?U14, `Arity99` = ?V14, `_#5` = ?W14, `Arity100` = ?X14, `Next` = \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle), beautiful(beetle), blue(beetle)\], `Met` = `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'))`, `M` = ?Y14, `_#6` = ?Z14, `Arity101` = ?A15, `_#7` = ?B15, `Arity102` = ?C15, `_#8` = ?D15, `_#9` = ?E15, `Arity104` = ?F15, `I103` = ?G15, `Item103` = ?H15, `Ms0` = "\[\]", `All105` = all, `Item108` = ?I15, `_#10` = ?J15, `Arity110` = ?K15, `I106` = ?L15, `H107` = ?M15, `Before109` = ?N15, `Ms` = "\[\]"

- `univ(all(struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), ['all', struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')])`
- `univ(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['old', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall_sorted(A14, and(functor(all(struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), B14, C14), struct('amounts:upto', C14, D14), arg(D14, all(struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), E14), struct('cases:helps', E14, A14), univ(F14, ['c', ...A14]), findall(1, and(functor(F14, G14, H14), struct('amounts:upto', H14, I14), arg(I14, F14, J14), functor(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), K14, L14), struct('amounts:upto', L14, M14), arg(M14, old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), N14), identical(J14, N14)), [])), [])`
- `univ('all', ['all'])`
- `findall(O14, and(functor('all', P14, Q14), struct('amounts:upto', Q14, R14), arg(R14, 'all', O14), once(or(eq(R14, 1), and(is(S14, sub(R14, 1)), arg(S14, 'all', T14), not_identical(O14, T14))))), [])`
- `univ('set', ['set'])`
- `findall(E14, or(and(functor(old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), U14, V14), struct('amounts:upto', V14, D14), arg(D14, old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), E14)), and(functor(all(struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), W14, X14), struct('amounts:upto', X14, D14), arg(D14, all(struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), E14))), [never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')])`
- `univ(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), ['met', never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')])`
- `findall_sorted(Y14, and(functor('set', Z14, A15), struct('amounts:upto', A15, D14), arg(D14, 'set', A14), univ(F14, ['c', ...A14]), functor(F14, B15, C15), struct('amounts:upto', C15, I14), arg(I14, F14, J14), once(or(unify(J14, never(Y14)), and(not_unify(J14, never(D15)), unify(Y14, never(J14))))), findall(1, and(functor(met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), E15, F15), struct('amounts:upto', F15, G15), arg(G15, met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), H15), identical(H15, Y14)), [])), [])`
- `univ('all', ['all'])`
- `findall(I15, and(functor('all', J15, K15), struct('amounts:upto', K15, L15), arg(L15, 'all', I15), once(or(eq(L15, 1), and(is(M15, sub(L15, 1)), arg(M15, 'all', N15), not_identical(I15, N15))))), [])`
- cases:further("\[\]", \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle), beautiful(beetle), blue(beetle)\], "\[\]", "\[\]")

### question 3(beetle)

Clause 11, line 41:

?car = beetle

- certain never blue(beetle)

### certain never blue(beetle)

Clause 62:

`A` = blue(beetle), `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\]

- cases:possible(blue(beetle))
- cases:relevant(never blue(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])
- cases:solve(\[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], none)

### cases:relevant(never blue(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 45:

`L` = never blue(beetle), `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], `M` = blue(beetle), `_#0` = ?O15

- `once(or(unify(never(struct('$md:blue', 'beetle')), never(struct('$md:blue', 'beetle'))), and(not_unify(never(struct('$md:blue', 'beetle')), never(O15)), unify(struct('$md:blue', 'beetle'), never(never(struct('$md:blue', 'beetle')))))))`
- cases:gather(\[never blue(beetle)\], \[blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:gather(\[never blue(beetle)\], \[blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 46:

`Ls` = \[never blue(beetle)\], `Seen` = \[blue(beetle)\], `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], `All` = `all(never(struct('$md:blue', 'beetle')))`, `Old` = `old(struct('$md:blue', 'beetle'))`, `C` = ?P15, `_#0` = ?Q15, `Arity90` = ?R15, `I` = ?S15, `L` = ?T15, `D` = ?U15, `_#1` = ?V15, `Arity91` = ?W15, `J` = ?X15, `K` = ?Y15, `_#2` = ?Z15, `Arity92` = ?A16, `H` = ?B16, `S` = ?C16, `Cs0` = \[\[beautiful(beetle), never blue(beetle)\]\], `All93` = `all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `Item96` = ?D16, `_#3` = ?E16, `Arity98` = ?F16, `I94` = ?G16, `H95` = ?H16, `Before97` = ?I16, `New` = \[\[beautiful(beetle), never blue(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `_#4` = ?J16, `Arity99` = ?K16, `_#5` = ?L16, `Arity100` = ?M16, `Next` = \[blue(beetle), never blue(beetle)\], `Met` = `met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')))`, `M` = ?N16, `_#6` = ?O16, `Arity101` = ?P16, `_#7` = ?Q16, `Arity102` = ?R16, `_#8` = ?S16, `_#9` = ?T16, `Arity104` = ?U16, `I103` = ?V16, `Item103` = ?W16, `Ms0` = \[never beautiful(beetle)\], `All105` = `all(never(struct('$md:beautiful', 'beetle')))`, `Item108` = ?X16, `_#10` = ?Y16, `Arity110` = ?Z16, `I106` = ?A17, `H107` = ?B17, `Before109` = ?C17, `Ms` = \[never beautiful(beetle)\]

- `univ(all(never(struct('$md:blue', 'beetle'))), ['all', never(struct('$md:blue', 'beetle'))])`
- `univ(old(struct('$md:blue', 'beetle')), ['old', struct('$md:blue', 'beetle')])`
- `findall_sorted(P15, and(functor(all(never(struct('$md:blue', 'beetle'))), Q15, R15), struct('amounts:upto', R15, S15), arg(S15, all(never(struct('$md:blue', 'beetle'))), T15), struct('cases:helps', T15, P15), univ(U15, ['c', ...P15]), findall(1, and(functor(U15, V15, W15), struct('amounts:upto', W15, X15), arg(X15, U15, Y15), functor(old(struct('$md:blue', 'beetle')), Z15, A16), struct('amounts:upto', A16, B16), arg(B16, old(struct('$md:blue', 'beetle')), C16), identical(Y15, C16)), [])), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['all', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(D16, and(functor(all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), E16, F16), struct('amounts:upto', F16, G16), arg(G16, all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), D16), once(or(eq(G16, 1), and(is(H16, sub(G16, 1)), arg(H16, all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), I16), not_identical(D16, I16))))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(T15, or(and(functor(old(struct('$md:blue', 'beetle')), J16, K16), struct('amounts:upto', K16, S15), arg(S15, old(struct('$md:blue', 'beetle')), T15)), and(functor(all(never(struct('$md:blue', 'beetle'))), L16, M16), struct('amounts:upto', M16, S15), arg(S15, all(never(struct('$md:blue', 'beetle'))), T15))), [struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle'))])`
- `univ(met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle'))), ['met', struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle'))])`
- `findall_sorted(N16, and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), O16, P16), struct('amounts:upto', P16, S15), arg(S15, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), P15), univ(U15, ['c', ...P15]), functor(U15, Q16, R16), struct('amounts:upto', R16, X15), arg(X15, U15, Y15), once(or(unify(Y15, never(N16)), and(not_unify(Y15, never(S16)), unify(N16, never(Y15))))), findall(1, and(functor(met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle'))), T16, U16), struct('amounts:upto', U16, V16), arg(V16, met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle'))), W16), identical(W16, N16)), [])), [never(struct('$md:beautiful', 'beetle'))])`
- `univ(all(never(struct('$md:beautiful', 'beetle'))), ['all', never(struct('$md:beautiful', 'beetle'))])`
- `findall(X16, and(functor(all(never(struct('$md:beautiful', 'beetle'))), Y16, Z16), struct('amounts:upto', Z16, A17), arg(A17, all(never(struct('$md:beautiful', 'beetle'))), X16), once(or(eq(A17, 1), and(is(B17, sub(A17, 1)), arg(B17, all(never(struct('$md:beautiful', 'beetle'))), C17), not_identical(X16, C17))))), [never(struct('$md:beautiful', 'beetle'))])`
- cases:further(\[never beautiful(beetle)\], \[blue(beetle), never blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:further(\[never beautiful(beetle)\], \[blue(beetle), never blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 48:

`L` = never beautiful(beetle), `Ls` = "\[\]", `Seen` = \[blue(beetle), never blue(beetle)\], `New` = \[\[beautiful(beetle), never blue(beetle)\]\], `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], `Rest` = \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `More` = `more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `C` = ?D17, `_#0` = ?E17, `Arity111` = ?F17, `I` = ?G17, `_#1` = ?H17, `Arity112` = ?I17

- cases:gather(\[never beautiful(beetle)\], \[blue(beetle), never blue(beetle)\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['more', [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(D17, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), E17, F17), struct('amounts:upto', F17, G17), arg(G17, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), D17)), and(functor(more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), H17, I17), struct('amounts:upto', I17, G17), arg(G17, more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), D17))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[never beautiful(beetle)\], \[blue(beetle), never blue(beetle)\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 46:

`Ls` = \[never beautiful(beetle)\], `Seen` = \[blue(beetle), never blue(beetle)\], `Cs` = \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], `All` = `all(never(struct('$md:beautiful', 'beetle')))`, `Old` = `old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')))`, `C` = ?J17, `_#0` = ?K17, `Arity90` = ?L17, `I` = ?M17, `L` = ?N17, `D` = ?O17, `_#1` = ?P17, `Arity91` = ?Q17, `J` = ?R17, `K` = ?S17, `_#2` = ?T17, `Arity92` = ?U17, `H` = ?V17, `S` = ?W17, `Cs0` = \[\[never beautiful(beetle)\]\], `All93` = `all([never(struct('$md:beautiful', 'beetle'))])`, `Item96` = ?X17, `_#3` = ?Y17, `Arity98` = ?Z17, `I94` = ?A18, `H95` = ?B18, `Before97` = ?C18, `New` = \[\[never beautiful(beetle)\]\], `Set` = `set([never(struct('$md:beautiful', 'beetle'))])`, `_#4` = ?D18, `Arity99` = ?E18, `_#5` = ?F18, `Arity100` = ?G18, `Next` = \[blue(beetle), never blue(beetle), never beautiful(beetle)\], `Met` = `met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')))`, `M` = ?H18, `_#6` = ?I18, `Arity101` = ?J18, `_#7` = ?K18, `Arity102` = ?L18, `_#8` = ?M18, `_#9` = ?N18, `Arity104` = ?O18, `I103` = ?P18, `Item103` = ?Q18, `Ms0` = \[beautiful(beetle)\], `All105` = `all(struct('$md:beautiful', 'beetle'))`, `Item108` = ?R18, `_#10` = ?S18, `Arity110` = ?T18, `I106` = ?U18, `H107` = ?V18, `Before109` = ?W18, `Ms` = \[beautiful(beetle)\]

- `univ(all(never(struct('$md:beautiful', 'beetle'))), ['all', never(struct('$md:beautiful', 'beetle'))])`
- `univ(old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle'))), ['old', struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle'))])`
- `findall_sorted(J17, and(functor(all(never(struct('$md:beautiful', 'beetle'))), K17, L17), struct('amounts:upto', L17, M17), arg(M17, all(never(struct('$md:beautiful', 'beetle'))), N17), struct('cases:helps', N17, J17), univ(O17, ['c', ...J17]), findall(1, and(functor(O17, P17, Q17), struct('amounts:upto', Q17, R17), arg(R17, O17, S17), functor(old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle'))), T17, U17), struct('amounts:upto', U17, V17), arg(V17, old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle'))), W17), identical(S17, W17)), [])), [[never(struct('$md:beautiful', 'beetle'))]])`
- `univ(all([never(struct('$md:beautiful', 'beetle'))]), ['all', [never(struct('$md:beautiful', 'beetle'))]])`
- `findall(X17, and(functor(all([never(struct('$md:beautiful', 'beetle'))]), Y17, Z17), struct('amounts:upto', Z17, A18), arg(A18, all([never(struct('$md:beautiful', 'beetle'))]), X17), once(or(eq(A18, 1), and(is(B18, sub(A18, 1)), arg(B18, all([never(struct('$md:beautiful', 'beetle'))]), C18), not_identical(X17, C18))))), [[never(struct('$md:beautiful', 'beetle'))]])`
- `univ(set([never(struct('$md:beautiful', 'beetle'))]), ['set', [never(struct('$md:beautiful', 'beetle'))]])`
- `findall(N17, or(and(functor(old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle'))), D18, E18), struct('amounts:upto', E18, M17), arg(M17, old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle'))), N17)), and(functor(all(never(struct('$md:beautiful', 'beetle'))), F18, G18), struct('amounts:upto', G18, M17), arg(M17, all(never(struct('$md:beautiful', 'beetle'))), N17))), [struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle'))])`
- `univ(met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle'))), ['met', struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle'))])`
- `findall_sorted(H18, and(functor(set([never(struct('$md:beautiful', 'beetle'))]), I18, J18), struct('amounts:upto', J18, M17), arg(M17, set([never(struct('$md:beautiful', 'beetle'))]), J17), univ(O17, ['c', ...J17]), functor(O17, K18, L18), struct('amounts:upto', L18, R17), arg(R17, O17, S17), once(or(unify(S17, never(H18)), and(not_unify(S17, never(M18)), unify(H18, never(S17))))), findall(1, and(functor(met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle'))), N18, O18), struct('amounts:upto', O18, P18), arg(P18, met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle'))), Q18), identical(Q18, H18)), [])), [struct('$md:beautiful', 'beetle')])`
- `univ(all(struct('$md:beautiful', 'beetle')), ['all', struct('$md:beautiful', 'beetle')])`
- `findall(R18, and(functor(all(struct('$md:beautiful', 'beetle')), S18, T18), struct('amounts:upto', T18, U18), arg(U18, all(struct('$md:beautiful', 'beetle')), R18), once(or(eq(U18, 1), and(is(V18, sub(U18, 1)), arg(V18, all(struct('$md:beautiful', 'beetle')), W18), not_identical(R18, W18))))), [struct('$md:beautiful', 'beetle')])`
- cases:further(\[beautiful(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle)\], \[\[never beautiful(beetle)\]\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:further(\[beautiful(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle)\], \[\[never beautiful(beetle)\]\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 48:

`L` = beautiful(beetle), `Ls` = "\[\]", `Seen` = \[blue(beetle), never blue(beetle), never beautiful(beetle)\], `New` = \[\[never beautiful(beetle)\]\], `Cs` = \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], `Rest` = \[\[beautiful(beetle), never pretty(beetle)\]\], `Set` = `set([never(struct('$md:beautiful', 'beetle'))])`, `More` = `more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `C` = ?X18, `_#0` = ?Y18, `Arity111` = ?Z18, `I` = ?A19, `_#1` = ?B19, `Arity112` = ?C19

- cases:gather(\[beautiful(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\])
- `univ(set([never(struct('$md:beautiful', 'beetle'))]), ['set', [never(struct('$md:beautiful', 'beetle'))]])`
- `univ(more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['more', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(X18, or(and(functor(set([never(struct('$md:beautiful', 'beetle'))]), Y18, Z18), struct('amounts:upto', Z18, A19), arg(A19, set([never(struct('$md:beautiful', 'beetle'))]), X18)), and(functor(more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), B19, C19), struct('amounts:upto', C19, A19), arg(A19, more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), X18))), [[never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[beautiful(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\])

Clause 46:

`Ls` = \[beautiful(beetle)\], `Seen` = \[blue(beetle), never blue(beetle), never beautiful(beetle)\], `Cs` = \[\[beautiful(beetle), never pretty(beetle)\]\], `All` = `all(struct('$md:beautiful', 'beetle'))`, `Old` = `old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')))`, `C` = ?D19, `_#0` = ?E19, `Arity90` = ?F19, `I` = ?G19, `L` = ?H19, `D` = ?I19, `_#1` = ?J19, `Arity91` = ?K19, `J` = ?L19, `K` = ?M19, `_#2` = ?N19, `Arity92` = ?O19, `H` = ?P19, `S` = ?Q19, `Cs0` = \[\[beautiful(beetle), never pretty(beetle)\]\], `All93` = `all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `Item96` = ?R19, `_#3` = ?S19, `Arity98` = ?T19, `I94` = ?U19, `H95` = ?V19, `Before97` = ?W19, `New` = \[\[beautiful(beetle), never pretty(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `_#4` = ?X19, `Arity99` = ?Y19, `_#5` = ?Z19, `Arity100` = ?A20, `Next` = \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\], `Met` = `met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))`, `M` = ?B20, `_#6` = ?C20, `Arity101` = ?D20, `_#7` = ?E20, `Arity102` = ?F20, `_#8` = ?G20, `_#9` = ?H20, `Arity104` = ?I20, `I103` = ?J20, `Item103` = ?K20, `Ms0` = \[pretty(beetle)\], `All105` = `all(struct('$md:pretty', 'beetle'))`, `Item108` = ?L20, `_#10` = ?M20, `Arity110` = ?N20, `I106` = ?O20, `H107` = ?P20, `Before109` = ?Q20, `Ms` = \[pretty(beetle)\]

- `univ(all(struct('$md:beautiful', 'beetle')), ['all', struct('$md:beautiful', 'beetle')])`
- `univ(old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle'))), ['old', struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle'))])`
- `findall_sorted(D19, and(functor(all(struct('$md:beautiful', 'beetle')), E19, F19), struct('amounts:upto', F19, G19), arg(G19, all(struct('$md:beautiful', 'beetle')), H19), struct('cases:helps', H19, D19), univ(I19, ['c', ...D19]), findall(1, and(functor(I19, J19, K19), struct('amounts:upto', K19, L19), arg(L19, I19, M19), functor(old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle'))), N19, O19), struct('amounts:upto', O19, P19), arg(P19, old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle'))), Q19), identical(M19, Q19)), [])), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ(all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['all', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(R19, and(functor(all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), S19, T19), struct('amounts:upto', T19, U19), arg(U19, all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), R19), once(or(eq(U19, 1), and(is(V19, sub(U19, 1)), arg(V19, all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), W19), not_identical(R19, W19))))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(H19, or(and(functor(old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle'))), X19, Y19), struct('amounts:upto', Y19, G19), arg(G19, old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle'))), H19)), and(functor(all(struct('$md:beautiful', 'beetle')), Z19, A20), struct('amounts:upto', A20, G19), arg(G19, all(struct('$md:beautiful', 'beetle')), H19))), [struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `univ(met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), ['met', struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `findall_sorted(B20, and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), C20, D20), struct('amounts:upto', D20, G19), arg(G19, set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), D19), univ(I19, ['c', ...D19]), functor(I19, E20, F20), struct('amounts:upto', F20, L19), arg(L19, I19, M19), once(or(unify(M19, never(B20)), and(not_unify(M19, never(G20)), unify(B20, never(M19))))), findall(1, and(functor(met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), H20, I20), struct('amounts:upto', I20, J20), arg(J20, met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), K20), identical(K20, B20)), [])), [struct('$md:pretty', 'beetle')])`
- `univ(all(struct('$md:pretty', 'beetle')), ['all', struct('$md:pretty', 'beetle')])`
- `findall(L20, and(functor(all(struct('$md:pretty', 'beetle')), M20, N20), struct('amounts:upto', N20, O20), arg(O20, all(struct('$md:pretty', 'beetle')), L20), once(or(eq(O20, 1), and(is(P20, sub(O20, 1)), arg(P20, all(struct('$md:pretty', 'beetle')), Q20), not_identical(L20, Q20))))), [struct('$md:pretty', 'beetle')])`
- cases:further(\[pretty(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\]\])

### cases:further(\[pretty(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\]\])

Clause 48:

`L` = pretty(beetle), `Ls` = "\[\]", `Seen` = \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\], `New` = \[\[beautiful(beetle), never pretty(beetle)\]\], `Cs` = \[\[beautiful(beetle), never pretty(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `More` = more, `C` = ?R20, `_#0` = ?S20, `Arity111` = ?T20, `I` = ?U20, `_#1` = ?V20, `Arity112` = ?W20

- cases:gather(\[pretty(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\], "\[\]")
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(R20, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), S20, T20), struct('amounts:upto', T20, U20), arg(U20, set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), R20)), and(functor('more', V20, W20), struct('amounts:upto', W20, U20), arg(U20, 'more', R20))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[pretty(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\], "\[\]")

Clause 46:

`Ls` = \[pretty(beetle)\], `Seen` = \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\], `Cs` = "\[\]", `All` = `all(struct('$md:pretty', 'beetle'))`, `Old` = `old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))`, `C` = ?X20, `_#0` = ?Y20, `Arity90` = ?Z20, `I` = ?A21, `L` = ?B21, `D` = ?C21, `_#1` = ?D21, `Arity91` = ?E21, `J` = ?F21, `K` = ?G21, `_#2` = ?H21, `Arity92` = ?I21, `H` = ?J21, `S` = ?K21, `Cs0` = "\[\]", `All93` = all, `Item96` = ?L21, `_#3` = ?M21, `Arity98` = ?N21, `I94` = ?O21, `H95` = ?P21, `Before97` = ?Q21, `New` = "\[\]", `Set` = set, `_#4` = ?R21, `Arity99` = ?S21, `_#5` = ?T21, `Arity100` = ?U21, `Next` = \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle), pretty(beetle)\], `Met` = `met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:pretty', 'beetle'))`, `M` = ?V21, `_#6` = ?W21, `Arity101` = ?X21, `_#7` = ?Y21, `Arity102` = ?Z21, `_#8` = ?A22, `_#9` = ?B22, `Arity104` = ?C22, `I103` = ?D22, `Item103` = ?E22, `Ms0` = "\[\]", `All105` = all, `Item108` = ?F22, `_#10` = ?G22, `Arity110` = ?H22, `I106` = ?I22, `H107` = ?J22, `Before109` = ?K22, `Ms` = "\[\]"

- `univ(all(struct('$md:pretty', 'beetle')), ['all', struct('$md:pretty', 'beetle')])`
- `univ(old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), ['old', struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `findall_sorted(X20, and(functor(all(struct('$md:pretty', 'beetle')), Y20, Z20), struct('amounts:upto', Z20, A21), arg(A21, all(struct('$md:pretty', 'beetle')), B21), struct('cases:helps', B21, X20), univ(C21, ['c', ...X20]), findall(1, and(functor(C21, D21, E21), struct('amounts:upto', E21, F21), arg(F21, C21, G21), functor(old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), H21, I21), struct('amounts:upto', I21, J21), arg(J21, old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), K21), identical(G21, K21)), [])), [])`
- `univ('all', ['all'])`
- `findall(L21, and(functor('all', M21, N21), struct('amounts:upto', N21, O21), arg(O21, 'all', L21), once(or(eq(O21, 1), and(is(P21, sub(O21, 1)), arg(P21, 'all', Q21), not_identical(L21, Q21))))), [])`
- `univ('set', ['set'])`
- `findall(B21, or(and(functor(old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), R21, S21), struct('amounts:upto', S21, A21), arg(A21, old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), B21)), and(functor(all(struct('$md:pretty', 'beetle')), T21, U21), struct('amounts:upto', U21, A21), arg(A21, all(struct('$md:pretty', 'beetle')), B21))), [struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:pretty', 'beetle')])`
- `univ(met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:pretty', 'beetle')), ['met', struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:pretty', 'beetle')])`
- `findall_sorted(V21, and(functor('set', W21, X21), struct('amounts:upto', X21, A21), arg(A21, 'set', X20), univ(C21, ['c', ...X20]), functor(C21, Y21, Z21), struct('amounts:upto', Z21, F21), arg(F21, C21, G21), once(or(unify(G21, never(V21)), and(not_unify(G21, never(A22)), unify(V21, never(G21))))), findall(1, and(functor(met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:pretty', 'beetle')), B22, C22), struct('amounts:upto', C22, D22), arg(D22, met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:pretty', 'beetle')), E22), identical(E22, V21)), [])), [])`
- `univ('all', ['all'])`
- `findall(F22, and(functor('all', G22, H22), struct('amounts:upto', H22, I22), arg(I22, 'all', F22), once(or(eq(I22, 1), and(is(J22, sub(I22, 1)), arg(J22, 'all', K22), not_identical(F22, K22))))), [])`
- cases:further("\[\]", \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle), pretty(beetle)\], "\[\]", "\[\]")

### question 4(beetle)

Clause 13, line 42:

?car = beetle

- certain never pretty(beetle)

### certain never pretty(beetle)

Clause 62:

`A` = pretty(beetle), `Cs` = \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\]

- cases:possible(pretty(beetle))
- cases:relevant(never pretty(beetle), \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], none)

### cases:relevant(never pretty(beetle), \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 45:

`L` = never pretty(beetle), `Cs` = \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], `M` = pretty(beetle), `_#0` = ?L22

- `once(or(unify(never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty', 'beetle'))), and(not_unify(never(struct('$md:pretty', 'beetle')), never(L22)), unify(struct('$md:pretty', 'beetle'), never(never(struct('$md:pretty', 'beetle')))))))`
- cases:gather(\[never pretty(beetle)\], \[pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[never pretty(beetle)\], \[pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 46:

`Ls` = \[never pretty(beetle)\], `Seen` = \[pretty(beetle)\], `Cs` = \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], `All` = `all(never(struct('$md:pretty', 'beetle')))`, `Old` = `old(struct('$md:pretty', 'beetle'))`, `C` = ?M22, `_#0` = ?N22, `Arity90` = ?O22, `I` = ?P22, `L` = ?Q22, `D` = ?R22, `_#1` = ?S22, `Arity91` = ?T22, `J` = ?U22, `K` = ?V22, `_#2` = ?W22, `Arity92` = ?X22, `H` = ?Y22, `S` = ?Z22, `Cs0` = \[\[beautiful(beetle), never pretty(beetle)\]\], `All93` = `all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `Item96` = ?A23, `_#3` = ?B23, `Arity98` = ?C23, `I94` = ?D23, `H95` = ?E23, `Before97` = ?F23, `New` = \[\[beautiful(beetle), never pretty(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `_#4` = ?G23, `Arity99` = ?H23, `_#5` = ?I23, `Arity100` = ?J23, `Next` = \[pretty(beetle), never pretty(beetle)\], `Met` = `met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')))`, `M` = ?K23, `_#6` = ?L23, `Arity101` = ?M23, `_#7` = ?N23, `Arity102` = ?O23, `_#8` = ?P23, `_#9` = ?Q23, `Arity104` = ?R23, `I103` = ?S23, `Item103` = ?T23, `Ms0` = \[never beautiful(beetle)\], `All105` = `all(never(struct('$md:beautiful', 'beetle')))`, `Item108` = ?U23, `_#10` = ?V23, `Arity110` = ?W23, `I106` = ?X23, `H107` = ?Y23, `Before109` = ?Z23, `Ms` = \[never beautiful(beetle)\]

- `univ(all(never(struct('$md:pretty', 'beetle'))), ['all', never(struct('$md:pretty', 'beetle'))])`
- `univ(old(struct('$md:pretty', 'beetle')), ['old', struct('$md:pretty', 'beetle')])`
- `findall_sorted(M22, and(functor(all(never(struct('$md:pretty', 'beetle'))), N22, O22), struct('amounts:upto', O22, P22), arg(P22, all(never(struct('$md:pretty', 'beetle'))), Q22), struct('cases:helps', Q22, M22), univ(R22, ['c', ...M22]), findall(1, and(functor(R22, S22, T22), struct('amounts:upto', T22, U22), arg(U22, R22, V22), functor(old(struct('$md:pretty', 'beetle')), W22, X22), struct('amounts:upto', X22, Y22), arg(Y22, old(struct('$md:pretty', 'beetle')), Z22), identical(V22, Z22)), [])), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ(all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['all', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(A23, and(functor(all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), B23, C23), struct('amounts:upto', C23, D23), arg(D23, all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), A23), once(or(eq(D23, 1), and(is(E23, sub(D23, 1)), arg(E23, all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), F23), not_identical(A23, F23))))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(Q22, or(and(functor(old(struct('$md:pretty', 'beetle')), G23, H23), struct('amounts:upto', H23, P22), arg(P22, old(struct('$md:pretty', 'beetle')), Q22)), and(functor(all(never(struct('$md:pretty', 'beetle'))), I23, J23), struct('amounts:upto', J23, P22), arg(P22, all(never(struct('$md:pretty', 'beetle'))), Q22))), [struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- `univ(met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle'))), ['met', struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- `findall_sorted(K23, and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), L23, M23), struct('amounts:upto', M23, P22), arg(P22, set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), M22), univ(R22, ['c', ...M22]), functor(R22, N23, O23), struct('amounts:upto', O23, U22), arg(U22, R22, V22), once(or(unify(V22, never(K23)), and(not_unify(V22, never(P23)), unify(K23, never(V22))))), findall(1, and(functor(met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle'))), Q23, R23), struct('amounts:upto', R23, S23), arg(S23, met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle'))), T23), identical(T23, K23)), [])), [never(struct('$md:beautiful', 'beetle'))])`
- `univ(all(never(struct('$md:beautiful', 'beetle'))), ['all', never(struct('$md:beautiful', 'beetle'))])`
- `findall(U23, and(functor(all(never(struct('$md:beautiful', 'beetle'))), V23, W23), struct('amounts:upto', W23, X23), arg(X23, all(never(struct('$md:beautiful', 'beetle'))), U23), once(or(eq(X23, 1), and(is(Y23, sub(X23, 1)), arg(Y23, all(never(struct('$md:beautiful', 'beetle'))), Z23), not_identical(U23, Z23))))), [never(struct('$md:beautiful', 'beetle'))])`
- cases:further(\[never beautiful(beetle)\], \[pretty(beetle), never pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:further(\[never beautiful(beetle)\], \[pretty(beetle), never pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 48:

`L` = never beautiful(beetle), `Ls` = "\[\]", `Seen` = \[pretty(beetle), never pretty(beetle)\], `New` = \[\[beautiful(beetle), never pretty(beetle)\]\], `Cs` = \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], `Rest` = \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])`, `More` = `more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `C` = ?A24, `_#0` = ?B24, `Arity111` = ?C24, `I` = ?D24, `_#1` = ?E24, `Arity112` = ?F24

- cases:gather(\[never beautiful(beetle)\], \[pretty(beetle), never pretty(beetle)\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ(more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['more', [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(A24, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), B24, C24), struct('amounts:upto', C24, D24), arg(D24, set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), A24)), and(functor(more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), E24, F24), struct('amounts:upto', F24, D24), arg(D24, more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), A24))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[never beautiful(beetle)\], \[pretty(beetle), never pretty(beetle)\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 46:

`Ls` = \[never beautiful(beetle)\], `Seen` = \[pretty(beetle), never pretty(beetle)\], `Cs` = \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], `All` = `all(never(struct('$md:beautiful', 'beetle')))`, `Old` = `old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')))`, `C` = ?G24, `_#0` = ?H24, `Arity90` = ?I24, `I` = ?J24, `L` = ?K24, `D` = ?L24, `_#1` = ?M24, `Arity91` = ?N24, `J` = ?O24, `K` = ?P24, `_#2` = ?Q24, `Arity92` = ?R24, `H` = ?S24, `S` = ?T24, `Cs0` = \[\[never beautiful(beetle)\]\], `All93` = `all([never(struct('$md:beautiful', 'beetle'))])`, `Item96` = ?U24, `_#3` = ?V24, `Arity98` = ?W24, `I94` = ?X24, `H95` = ?Y24, `Before97` = ?Z24, `New` = \[\[never beautiful(beetle)\]\], `Set` = `set([never(struct('$md:beautiful', 'beetle'))])`, `_#4` = ?A25, `Arity99` = ?B25, `_#5` = ?C25, `Arity100` = ?D25, `Next` = \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\], `Met` = `met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')))`, `M` = ?E25, `_#6` = ?F25, `Arity101` = ?G25, `_#7` = ?H25, `Arity102` = ?I25, `_#8` = ?J25, `_#9` = ?K25, `Arity104` = ?L25, `I103` = ?M25, `Item103` = ?N25, `Ms0` = \[beautiful(beetle)\], `All105` = `all(struct('$md:beautiful', 'beetle'))`, `Item108` = ?O25, `_#10` = ?P25, `Arity110` = ?Q25, `I106` = ?R25, `H107` = ?S25, `Before109` = ?T25, `Ms` = \[beautiful(beetle)\]

- `univ(all(never(struct('$md:beautiful', 'beetle'))), ['all', never(struct('$md:beautiful', 'beetle'))])`
- `univ(old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle'))), ['old', struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle'))])`
- `findall_sorted(G24, and(functor(all(never(struct('$md:beautiful', 'beetle'))), H24, I24), struct('amounts:upto', I24, J24), arg(J24, all(never(struct('$md:beautiful', 'beetle'))), K24), struct('cases:helps', K24, G24), univ(L24, ['c', ...G24]), findall(1, and(functor(L24, M24, N24), struct('amounts:upto', N24, O24), arg(O24, L24, P24), functor(old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle'))), Q24, R24), struct('amounts:upto', R24, S24), arg(S24, old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle'))), T24), identical(P24, T24)), [])), [[never(struct('$md:beautiful', 'beetle'))]])`
- `univ(all([never(struct('$md:beautiful', 'beetle'))]), ['all', [never(struct('$md:beautiful', 'beetle'))]])`
- `findall(U24, and(functor(all([never(struct('$md:beautiful', 'beetle'))]), V24, W24), struct('amounts:upto', W24, X24), arg(X24, all([never(struct('$md:beautiful', 'beetle'))]), U24), once(or(eq(X24, 1), and(is(Y24, sub(X24, 1)), arg(Y24, all([never(struct('$md:beautiful', 'beetle'))]), Z24), not_identical(U24, Z24))))), [[never(struct('$md:beautiful', 'beetle'))]])`
- `univ(set([never(struct('$md:beautiful', 'beetle'))]), ['set', [never(struct('$md:beautiful', 'beetle'))]])`
- `findall(K24, or(and(functor(old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle'))), A25, B25), struct('amounts:upto', B25, J24), arg(J24, old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle'))), K24)), and(functor(all(never(struct('$md:beautiful', 'beetle'))), C25, D25), struct('amounts:upto', D25, J24), arg(J24, all(never(struct('$md:beautiful', 'beetle'))), K24))), [struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle'))])`
- `univ(met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle'))), ['met', struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle'))])`
- `findall_sorted(E25, and(functor(set([never(struct('$md:beautiful', 'beetle'))]), F25, G25), struct('amounts:upto', G25, J24), arg(J24, set([never(struct('$md:beautiful', 'beetle'))]), G24), univ(L24, ['c', ...G24]), functor(L24, H25, I25), struct('amounts:upto', I25, O24), arg(O24, L24, P24), once(or(unify(P24, never(E25)), and(not_unify(P24, never(J25)), unify(E25, never(P24))))), findall(1, and(functor(met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle'))), K25, L25), struct('amounts:upto', L25, M25), arg(M25, met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle'))), N25), identical(N25, E25)), [])), [struct('$md:beautiful', 'beetle')])`
- `univ(all(struct('$md:beautiful', 'beetle')), ['all', struct('$md:beautiful', 'beetle')])`
- `findall(O25, and(functor(all(struct('$md:beautiful', 'beetle')), P25, Q25), struct('amounts:upto', Q25, R25), arg(R25, all(struct('$md:beautiful', 'beetle')), O25), once(or(eq(R25, 1), and(is(S25, sub(R25, 1)), arg(S25, all(struct('$md:beautiful', 'beetle')), T25), not_identical(O25, T25))))), [struct('$md:beautiful', 'beetle')])`
- cases:further(\[beautiful(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\], \[\[never beautiful(beetle)\]\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:further(\[beautiful(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\], \[\[never beautiful(beetle)\]\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 48:

`L` = beautiful(beetle), `Ls` = "\[\]", `Seen` = \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\], `New` = \[\[never beautiful(beetle)\]\], `Cs` = \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], `Rest` = \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], `Set` = `set([never(struct('$md:beautiful', 'beetle'))])`, `More` = `more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `C` = ?U25, `_#0` = ?V25, `Arity111` = ?W25, `I` = ?X25, `_#1` = ?Y25, `Arity112` = ?Z25

- cases:gather(\[beautiful(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])
- `univ(set([never(struct('$md:beautiful', 'beetle'))]), ['set', [never(struct('$md:beautiful', 'beetle'))]])`
- `univ(more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['more', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(U25, or(and(functor(set([never(struct('$md:beautiful', 'beetle'))]), V25, W25), struct('amounts:upto', W25, X25), arg(X25, set([never(struct('$md:beautiful', 'beetle'))]), U25)), and(functor(more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), Y25, Z25), struct('amounts:upto', Z25, X25), arg(X25, more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), U25))), [[never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[beautiful(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 46:

`Ls` = \[beautiful(beetle)\], `Seen` = \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\], `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], `All` = `all(struct('$md:beautiful', 'beetle'))`, `Old` = `old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')))`, `C` = ?A26, `_#0` = ?B26, `Arity90` = ?C26, `I` = ?D26, `L` = ?E26, `D` = ?F26, `_#1` = ?G26, `Arity91` = ?H26, `J` = ?I26, `K` = ?J26, `_#2` = ?K26, `Arity92` = ?L26, `H` = ?M26, `S` = ?N26, `Cs0` = \[\[beautiful(beetle), never blue(beetle)\]\], `All93` = `all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `Item96` = ?O26, `_#3` = ?P26, `Arity98` = ?Q26, `I94` = ?R26, `H95` = ?S26, `Before97` = ?T26, `New` = \[\[beautiful(beetle), never blue(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `_#4` = ?U26, `Arity99` = ?V26, `_#5` = ?W26, `Arity100` = ?X26, `Next` = \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\], `Met` = `met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))`, `M` = ?Y26, `_#6` = ?Z26, `Arity101` = ?A27, `_#7` = ?B27, `Arity102` = ?C27, `_#8` = ?D27, `_#9` = ?E27, `Arity104` = ?F27, `I103` = ?G27, `Item103` = ?H27, `Ms0` = \[blue(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'))`, `Item108` = ?I27, `_#10` = ?J27, `Arity110` = ?K27, `I106` = ?L27, `H107` = ?M27, `Before109` = ?N27, `Ms` = \[blue(beetle)\]

- `univ(all(struct('$md:beautiful', 'beetle')), ['all', struct('$md:beautiful', 'beetle')])`
- `univ(old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle'))), ['old', struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle'))])`
- `findall_sorted(A26, and(functor(all(struct('$md:beautiful', 'beetle')), B26, C26), struct('amounts:upto', C26, D26), arg(D26, all(struct('$md:beautiful', 'beetle')), E26), struct('cases:helps', E26, A26), univ(F26, ['c', ...A26]), findall(1, and(functor(F26, G26, H26), struct('amounts:upto', H26, I26), arg(I26, F26, J26), functor(old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle'))), K26, L26), struct('amounts:upto', L26, M26), arg(M26, old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle'))), N26), identical(J26, N26)), [])), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['all', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(O26, and(functor(all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), P26, Q26), struct('amounts:upto', Q26, R26), arg(R26, all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), O26), once(or(eq(R26, 1), and(is(S26, sub(R26, 1)), arg(S26, all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), T26), not_identical(O26, T26))))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(E26, or(and(functor(old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle'))), U26, V26), struct('amounts:upto', V26, D26), arg(D26, old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle'))), E26)), and(functor(all(struct('$md:beautiful', 'beetle')), W26, X26), struct('amounts:upto', X26, D26), arg(D26, all(struct('$md:beautiful', 'beetle')), E26))), [struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `univ(met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), ['met', struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `findall_sorted(Y26, and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), Z26, A27), struct('amounts:upto', A27, D26), arg(D26, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), A26), univ(F26, ['c', ...A26]), functor(F26, B27, C27), struct('amounts:upto', C27, I26), arg(I26, F26, J26), once(or(unify(J26, never(Y26)), and(not_unify(J26, never(D27)), unify(Y26, never(J26))))), findall(1, and(functor(met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), E27, F27), struct('amounts:upto', F27, G27), arg(G27, met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), H27), identical(H27, Y26)), [])), [struct('$md:blue', 'beetle')])`
- `univ(all(struct('$md:blue', 'beetle')), ['all', struct('$md:blue', 'beetle')])`
- `findall(I27, and(functor(all(struct('$md:blue', 'beetle')), J27, K27), struct('amounts:upto', K27, L27), arg(L27, all(struct('$md:blue', 'beetle')), I27), once(or(eq(L27, 1), and(is(M27, sub(L27, 1)), arg(M27, all(struct('$md:blue', 'beetle')), N27), not_identical(I27, N27))))), [struct('$md:blue', 'beetle')])`
- cases:further(\[blue(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:further(\[blue(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 48:

`L` = blue(beetle), `Ls` = "\[\]", `Seen` = \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\], `New` = \[\[beautiful(beetle), never blue(beetle)\]\], `Cs` = \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `C` = ?O27, `_#0` = ?P27, `Arity111` = ?Q27, `I` = ?R27, `_#1` = ?S27, `Arity112` = ?T27

- cases:gather(\[blue(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\]\])
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(O27, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), P27, Q27), struct('amounts:upto', Q27, R27), arg(R27, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), O27)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), S27, T27), struct('amounts:upto', T27, R27), arg(R27, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), O27))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[blue(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 46:

`Ls` = \[blue(beetle)\], `Seen` = \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\]\], `All` = `all(struct('$md:blue', 'beetle'))`, `Old` = `old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))`, `C` = ?U27, `_#0` = ?V27, `Arity90` = ?W27, `I` = ?X27, `L` = ?Y27, `D` = ?Z27, `_#1` = ?A28, `Arity91` = ?B28, `J` = ?C28, `K` = ?D28, `_#2` = ?E28, `Arity92` = ?F28, `H` = ?G28, `S` = ?H28, `Cs0` = \[\[green(beetle), blue(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `Item96` = ?I28, `_#3` = ?J28, `Arity98` = ?K28, `I94` = ?L28, `H95` = ?M28, `Before97` = ?N28, `New` = \[\[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `_#4` = ?O28, `Arity99` = ?P28, `_#5` = ?Q28, `Arity100` = ?R28, `Next` = \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\], `Met` = `met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'))`, `M` = ?S28, `_#6` = ?T28, `Arity101` = ?U28, `_#7` = ?V28, `Arity102` = ?W28, `_#8` = ?X28, `_#9` = ?Y28, `Arity104` = ?Z28, `I103` = ?A29, `Item103` = ?B29, `Ms0` = \[never blue(beetle), never green(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Item108` = ?C29, `_#10` = ?D29, `Arity110` = ?E29, `I106` = ?F29, `H107` = ?G29, `Before109` = ?H29, `Ms` = \[never blue(beetle), never green(beetle)\]

- `univ(all(struct('$md:blue', 'beetle')), ['all', struct('$md:blue', 'beetle')])`
- `univ(old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), ['old', struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')])`
- `findall_sorted(U27, and(functor(all(struct('$md:blue', 'beetle')), V27, W27), struct('amounts:upto', W27, X27), arg(X27, all(struct('$md:blue', 'beetle')), Y27), struct('cases:helps', Y27, U27), univ(Z27, ['c', ...U27]), findall(1, and(functor(Z27, A28, B28), struct('amounts:upto', B28, C28), arg(C28, Z27, D28), functor(old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), E28, F28), struct('amounts:upto', F28, G28), arg(G28, old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), H28), identical(D28, H28)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(I28, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), J28, K28), struct('amounts:upto', K28, L28), arg(L28, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), I28), once(or(eq(L28, 1), and(is(M28, sub(L28, 1)), arg(M28, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), N28), not_identical(I28, N28))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(Y27, or(and(functor(old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), O28, P28), struct('amounts:upto', P28, X27), arg(X27, old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle')), Y27)), and(functor(all(struct('$md:blue', 'beetle')), Q28, R28), struct('amounts:upto', R28, X27), arg(X27, all(struct('$md:blue', 'beetle')), Y27))), [struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')])`
- `univ(met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), ['met', struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')])`
- `findall_sorted(S28, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), T28, U28), struct('amounts:upto', U28, X27), arg(X27, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), U27), univ(Z27, ['c', ...U27]), functor(Z27, V28, W28), struct('amounts:upto', W28, C28), arg(C28, Z27, D28), once(or(unify(D28, never(S28)), and(not_unify(D28, never(X28)), unify(S28, never(D28))))), findall(1, and(functor(met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), Y28, Z28), struct('amounts:upto', Z28, A29), arg(A29, met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), B29), identical(B29, S28)), [])), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall(C29, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), D29, E29), struct('amounts:upto', E29, F29), arg(F29, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), C29), once(or(eq(F29, 1), and(is(G29, sub(F29, 1)), arg(G29, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), H29), not_identical(C29, H29))))), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- cases:further(\[never blue(beetle), never green(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

Clause 48:

`L` = never blue(beetle), `Ls` = \[never green(beetle)\], `Seen` = \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\], `New` = \[\[green(beetle), blue(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `More` = more, `C` = ?I29, `_#0` = ?J29, `Arity111` = ?K29, `I` = ?L29, `_#1` = ?M29, `Arity112` = ?N29

- cases:gather(\[never blue(beetle), never green(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(I29, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), J29, K29), struct('amounts:upto', K29, L29), arg(L29, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), I29)), and(functor('more', M29, N29), struct('amounts:upto', N29, L29), arg(L29, 'more', I29))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[never blue(beetle), never green(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\], "\[\]")

Clause 46:

`Ls` = \[never blue(beetle), never green(beetle)\], `Seen` = \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Old` = `old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'))`, `C` = ?O29, `_#0` = ?P29, `Arity90` = ?Q29, `I` = ?R29, `L` = ?S29, `D` = ?T29, `_#1` = ?U29, `Arity91` = ?V29, `J` = ?W29, `K` = ?X29, `_#2` = ?Y29, `Arity92` = ?Z29, `H` = ?A30, `S` = ?B30, `Cs0` = "\[\]", `All93` = all, `Item96` = ?C30, `_#3` = ?D30, `Arity98` = ?E30, `I94` = ?F30, `H95` = ?G30, `Before97` = ?H30, `New` = "\[\]", `Set` = set, `_#4` = ?I30, `Arity99` = ?J30, `_#5` = ?K30, `Arity100` = ?L30, `Next` = \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle), never blue(beetle), never green(beetle)\], `Met` = `met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `M` = ?M30, `_#6` = ?N30, `Arity101` = ?O30, `_#7` = ?P30, `Arity102` = ?Q30, `_#8` = ?R30, `_#9` = ?S30, `Arity104` = ?T30, `I103` = ?U30, `Item103` = ?V30, `Ms0` = "\[\]", `All105` = all, `Item108` = ?W30, `_#10` = ?X30, `Arity110` = ?Y30, `I106` = ?Z30, `H107` = ?A31, `Before109` = ?B31, `Ms` = "\[\]"

- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), ['old', struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')])`
- `findall_sorted(O29, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), P29, Q29), struct('amounts:upto', Q29, R29), arg(R29, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), S29), struct('cases:helps', S29, O29), univ(T29, ['c', ...O29]), findall(1, and(functor(T29, U29, V29), struct('amounts:upto', V29, W29), arg(W29, T29, X29), functor(old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), Y29, Z29), struct('amounts:upto', Z29, A30), arg(A30, old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), B30), identical(X29, B30)), [])), [])`
- `univ('all', ['all'])`
- `findall(C30, and(functor('all', D30, E30), struct('amounts:upto', E30, F30), arg(F30, 'all', C30), once(or(eq(F30, 1), and(is(G30, sub(F30, 1)), arg(G30, 'all', H30), not_identical(C30, H30))))), [])`
- `univ('set', ['set'])`
- `findall(S29, or(and(functor(old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), I30, J30), struct('amounts:upto', J30, R29), arg(R29, old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle')), S29)), and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), K30, L30), struct('amounts:upto', L30, R29), arg(R29, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), S29))), [struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['met', struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall_sorted(M30, and(functor('set', N30, O30), struct('amounts:upto', O30, R29), arg(R29, 'set', O29), univ(T29, ['c', ...O29]), functor(T29, P30, Q30), struct('amounts:upto', Q30, W29), arg(W29, T29, X29), once(or(unify(X29, never(M30)), and(not_unify(X29, never(R30)), unify(M30, never(X29))))), findall(1, and(functor(met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), S30, T30), struct('amounts:upto', T30, U30), arg(U30, met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), V30), identical(V30, M30)), [])), [])`
- `univ('all', ['all'])`
- `findall(W30, and(functor('all', X30, Y30), struct('amounts:upto', Y30, Z30), arg(Z30, 'all', W30), once(or(eq(Z30, 1), and(is(A31, sub(Z30, 1)), arg(A31, 'all', B31), not_identical(W30, B31))))), [])`
- cases:further("\[\]", \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle), never blue(beetle), never green(beetle)\], "\[\]", "\[\]")

### check 1 holds(beetle)

Clause 15, line 49:

?car = beetle

- car(beetle)
- certain green(beetle)
- certain never blue(beetle)
- certain nice(beetle)
- certain never pretty(beetle)

## Derived facts

### question 1(?C31)

- question 1(beetle)

### cases:possible(?C31)

- cases:possible(green(beetle))
- cases:possible(blue(beetle))
- cases:possible(nice(beetle))
- cases:possible(pretty(beetle))
- cases:possible(beautiful(beetle))

### cases:clause(?C31, ?D31)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(nice(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])
- cases:clause(pretty(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])
- cases:clause(never green(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])
- cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty(beetle)\])
- cases:clause(never pretty(beetle), \[beautiful(beetle), never pretty(beetle)\])
- cases:clause(never beautiful(beetle), \[never beautiful(beetle)\])

### beautiful(?C31)

No answers.

### question 2(?C31)

- question 2(beetle)

### question 3(?C31)

- question 3(beetle)

### question 4(?C31)

- question 4(beetle)

### check 1 holds(?C31)

- check 1 holds(beetle)

### check 1 fails(?C31)

No answers.

## Calls

### question 1(?A)

- question 1(beetle)

### certain green(?B)

- certain green(beetle)

### cases:possible(green(?C))

- cases:possible(green(beetle))

### cases:relevant(green(beetle), ?D)

- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?E)

- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### amounts:upto(1, ?F)

- amounts:upto(1, 1)

### cases:helps(green(beetle), ?G)

- cases:helps(green(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(green(beetle))

No.

### cases:clause(green(beetle), \[green(beetle)\])

No.

### cases:clause(green(beetle), ?H)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### amounts:upto(2, ?I)

- amounts:upto(2, 1)
- amounts:upto(2, 2)

### cases:settled(blue(beetle))

No.

### cases:clause(blue(beetle), \[blue(beetle)\])

No.

### cases:clause(never blue(beetle), ?_9)

- cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?K)

- cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], ?L)

- cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:helps(never blue(beetle), ?M)

- cases:helps(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(never blue(beetle), ?N)

- cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

### cases:settled(beautiful(beetle))

No.

### cases:clause(beautiful(beetle), \[beautiful(beetle)\])

No.

### cases:clause(never beautiful(beetle), ?_14)

- cases:clause(never beautiful(beetle), \[never beautiful(beetle)\])

### amounts:upto(3, ?P)

- amounts:upto(3, 1)
- amounts:upto(3, 2)
- amounts:upto(3, 3)

### cases:further(\[blue(beetle), never beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], ?Q)

- cases:further(\[blue(beetle), never beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:gather(\[blue(beetle), never beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], ?R)

- cases:gather(\[blue(beetle), never beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:helps(blue(beetle), ?S)

- cases:helps(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(blue(beetle), ?T)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(never green(beetle), ?_20)

- cases:clause(never green(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

### cases:helps(never beautiful(beetle), ?S)

- cases:helps(never beautiful(beetle), \[never beautiful(beetle)\])

### cases:settled(never beautiful(beetle))

Yes.

### cases:clause(never beautiful(beetle), \[never beautiful(beetle)\])

Yes.

### amounts:upto(5, ?V)

- amounts:upto(5, 1)
- amounts:upto(5, 2)
- amounts:upto(5, 3)
- amounts:upto(5, 4)
- amounts:upto(5, 5)

### amounts:upto(4, ?W)

- amounts:upto(4, 1)
- amounts:upto(4, 2)
- amounts:upto(4, 3)
- amounts:upto(4, 4)

### cases:further(\[beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\], \[\[never beautiful(beetle)\]\], ?X)

- cases:further(\[beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\], \[\[never beautiful(beetle)\]\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:gather(\[beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\], ?Y)

- cases:gather(\[beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\])

### cases:helps(beautiful(beetle), ?Z)

- cases:helps(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])
- cases:helps(beautiful(beetle), \[beautiful(beetle), never pretty(beetle)\])

### cases:clause(beautiful(beetle), ?A1)

- cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])
- cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty(beetle)\])

### cases:clause(blue(beetle), ?_27)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(never pretty(beetle))

No.

### cases:clause(never pretty(beetle), \[never pretty(beetle)\])

No.

### cases:clause(pretty(beetle), ?_27)

- cases:clause(pretty(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

### amounts:upto(6, ?C1)

- amounts:upto(6, 1)
- amounts:upto(6, 2)
- amounts:upto(6, 3)
- amounts:upto(6, 4)
- amounts:upto(6, 5)
- amounts:upto(6, 6)

### cases:further(\[pretty(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\], ?D1)

- cases:further(\[pretty(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\]\])

### cases:gather(\[pretty(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\], ?E1)

- cases:gather(\[pretty(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\], "\[\]")

### cases:helps(pretty(beetle), ?F1)

No answers.

### cases:settled(pretty(beetle))

No.

### cases:clause(pretty(beetle), \[pretty(beetle)\])

No.

### cases:clause(pretty(beetle), ?G1)

- cases:clause(pretty(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

### cases:settled(nice(beetle))

No.

### cases:clause(nice(beetle), \[nice(beetle)\])

No.

### cases:clause(never nice(beetle), ?_33)

No answers.

### cases:settled(never green(beetle))

No.

### cases:clause(never green(beetle), \[never green(beetle)\])

No.

### cases:clause(green(beetle), ?_33)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### amounts:upto(0, ?I1)

No answers.

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle), pretty(beetle)\], "\[\]", ?J1)

- cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle), pretty(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, none)

Yes.

### cases:step(\[never beautiful(beetle), never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, none)

Yes.

### cases:clash(\[never beautiful(beetle), never green(beetle)\])

No.

### cases:branch(\[never beautiful(beetle), never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, none)

Yes.

### cases:search(`set(c(struct('$md:blue', 'beetle')), c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))))`, ?K1)

- cases:search(`set(c(struct('$md:blue', 'beetle')), c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))))`, none)

### cases:step(\[blue(beetle), never blue(beetle), never pretty(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))))`, ?L1)

- cases:step(\[blue(beetle), never blue(beetle), never pretty(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))))`, none)

### cases:clash(\[blue(beetle), never blue(beetle), never pretty(beetle)\])

Yes.

### cases:record(none, \[never beautiful(beetle), never green(beetle)\], none)

Yes.

### cases:possible(blue(?M1))

- cases:possible(blue(beetle))

### cases:possible(pretty(?N1))

- cases:possible(pretty(beetle))

### beautiful(?O1)

No answers.

### question 2(?P1)

- question 2(beetle)

### certain nice(?Q1)

- certain nice(beetle)

### cases:possible(nice(?R1))

- cases:possible(nice(beetle))

### cases:relevant(nice(beetle), ?S1)

- cases:relevant(nice(beetle), \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:gather(\[nice(beetle)\], \[never nice(beetle)\], ?T1)

- cases:gather(\[nice(beetle)\], \[never nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:helps(nice(beetle), ?U1)

- cases:helps(nice(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

### cases:clause(nice(beetle), ?V1)

- cases:clause(nice(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

### cases:clause(never pretty(beetle), ?_48)

- cases:clause(never pretty(beetle), \[beautiful(beetle), never pretty(beetle)\])

### cases:further(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], ?X1)

- cases:further(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:gather(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], ?Y1)

- cases:gather(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:helps(never pretty(beetle), ?Z1)

- cases:helps(never pretty(beetle), \[beautiful(beetle), never pretty(beetle)\])

### cases:clause(never pretty(beetle), ?A2)

- cases:clause(never pretty(beetle), \[beautiful(beetle), never pretty(beetle)\])

### cases:further(\[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\], ?B2)

- cases:further(\[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:gather(\[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], ?C2)

- cases:gather(\[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:helps(never green(beetle), ?D2)

No answers.

### cases:clause(never green(beetle), ?E2)

- cases:clause(never green(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

### amounts:upto(8, ?F2)

- amounts:upto(8, 1)
- amounts:upto(8, 2)
- amounts:upto(8, 3)
- amounts:upto(8, 4)
- amounts:upto(8, 5)
- amounts:upto(8, 6)
- amounts:upto(8, 7)
- amounts:upto(8, 8)

### amounts:upto(7, ?G2)

- amounts:upto(7, 1)
- amounts:upto(7, 2)
- amounts:upto(7, 3)
- amounts:upto(7, 4)
- amounts:upto(7, 5)
- amounts:upto(7, 6)
- amounts:upto(7, 7)

### cases:further(\[beautiful(beetle), blue(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?H2)

- cases:further(\[beautiful(beetle), blue(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:gather(\[beautiful(beetle), blue(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], ?I2)

- cases:gather(\[beautiful(beetle), blue(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], "\[\]")

### cases:further("\[\]", \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle), beautiful(beetle), blue(beetle)\], "\[\]", ?J2)

- cases:further("\[\]", \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle), beautiful(beetle), blue(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(never(struct('$md:beautiful', 'beetle'))))`, none)

Yes.

### cases:step(\[never beautiful(beetle), never nice(beetle)\], `set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(never(struct('$md:beautiful', 'beetle'))))`, none)

Yes.

### cases:clash(\[never beautiful(beetle), never nice(beetle)\])

No.

### cases:branch(\[never beautiful(beetle), never nice(beetle)\], `set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(never(struct('$md:beautiful', 'beetle'))))`, none)

Yes.

### cases:search(`set(c(struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(never(struct('$md:blue', 'beetle'))))`, ?K2)

- cases:search(`set(c(struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(never(struct('$md:blue', 'beetle'))))`, none)

### cases:step(\[never blue(beetle), never pretty(beetle)\], `set(c(struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(never(struct('$md:blue', 'beetle'))))`, ?L2)

- cases:step(\[never blue(beetle), never pretty(beetle)\], `set(c(struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(never(struct('$md:blue', 'beetle'))))`, none)

### cases:clash(\[never blue(beetle), never pretty(beetle)\])

No.

### cases:branch(\[never blue(beetle), never pretty(beetle)\], `set(c(struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(never(struct('$md:blue', 'beetle'))))`, ?M2)

- cases:branch(\[never blue(beetle), never pretty(beetle)\], `set(c(struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(never(struct('$md:blue', 'beetle'))))`, none)

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle')))`, ?N2)

- cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle')))`, none)

### cases:step(\[green(beetle), never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle')))`, ?O2)

- cases:step(\[green(beetle), never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle')))`, none)

### cases:clash(\[green(beetle), never green(beetle)\])

Yes.

### cases:record(none, \[never blue(beetle), never pretty(beetle)\], ?P2)

- cases:record(none, \[never blue(beetle), never pretty(beetle)\], none)

### cases:record(none, \[never beautiful(beetle), never nice(beetle)\], none)

Yes.

### question 3(?Q2)

- question 3(beetle)

### certain never blue(?R2)

- certain never blue(beetle)

### cases:possible(never blue(?S2))

No answers.

### cases:relevant(never blue(beetle), ?T2)

- cases:relevant(never blue(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:gather(\[never blue(beetle)\], \[blue(beetle)\], ?U2)

- cases:gather(\[never blue(beetle)\], \[blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:further(\[never beautiful(beetle)\], \[blue(beetle), never blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], ?V2)

- cases:further(\[never beautiful(beetle)\], \[blue(beetle), never blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:gather(\[never beautiful(beetle)\], \[blue(beetle), never blue(beetle)\], ?W2)

- cases:gather(\[never beautiful(beetle)\], \[blue(beetle), never blue(beetle)\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:further(\[beautiful(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle)\], \[\[never beautiful(beetle)\]\], ?X2)

- cases:further(\[beautiful(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle)\], \[\[never beautiful(beetle)\]\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:gather(\[beautiful(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle)\], ?Y2)

- cases:gather(\[beautiful(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\])

### cases:further(\[pretty(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\], ?Z2)

- cases:further(\[pretty(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\]\])

### cases:gather(\[pretty(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\], ?A3)

- cases:gather(\[pretty(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\], "\[\]")

### cases:further("\[\]", \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle), pretty(beetle)\], "\[\]", ?B3)

- cases:further("\[\]", \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle), pretty(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], none)

Yes.

### cases:search(`set(c(struct('$md:blue', 'beetle')), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, none)

Yes.

### cases:step(\[blue(beetle), never beautiful(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, none)

Yes.

### cases:clash(\[blue(beetle), never beautiful(beetle)\])

No.

### cases:branch(\[blue(beetle), never beautiful(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))))`, none)

Yes.

### cases:search(`set('c', c(never(struct('$md:pretty', 'beetle'))))`, ?C3)

- cases:search(`set('c', c(never(struct('$md:pretty', 'beetle'))))`, none)

### cases:step(\[never pretty(beetle)\], `set('c', c(never(struct('$md:pretty', 'beetle'))))`, ?D3)

- cases:step(\[never pretty(beetle)\], `set('c', c(never(struct('$md:pretty', 'beetle'))))`, none)

### cases:clash(\[never pretty(beetle)\])

No.

### cases:record(none, \[blue(beetle), never beautiful(beetle)\], none)

Yes.

### question 4(?E3)

- question 4(beetle)

### certain never pretty(?F3)

- certain never pretty(beetle)

### cases:possible(never pretty(?G3))

No answers.

### cases:relevant(never pretty(beetle), ?H3)

- cases:relevant(never pretty(beetle), \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[never pretty(beetle)\], \[pretty(beetle)\], ?I3)

- cases:gather(\[never pretty(beetle)\], \[pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:further(\[never beautiful(beetle)\], \[pretty(beetle), never pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\], ?J3)

- cases:further(\[never beautiful(beetle)\], \[pretty(beetle), never pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[never beautiful(beetle)\], \[pretty(beetle), never pretty(beetle)\], ?K3)

- cases:gather(\[never beautiful(beetle)\], \[pretty(beetle), never pretty(beetle)\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:further(\[beautiful(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\], \[\[never beautiful(beetle)\]\], ?L3)

- cases:further(\[beautiful(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\], \[\[never beautiful(beetle)\]\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[beautiful(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\], ?M3)

- cases:gather(\[beautiful(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:further(\[blue(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], ?N3)

- cases:further(\[blue(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[blue(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\], ?O3)

- cases:gather(\[blue(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?P3)

- cases:further(\[never blue(beetle), never green(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[never blue(beetle), never green(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\], ?Q3)

- cases:gather(\[never blue(beetle), never green(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\], "\[\]")

### cases:further("\[\]", \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle), never blue(beetle), never green(beetle)\], "\[\]", ?R3)

- cases:further("\[\]", \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle), never blue(beetle), never green(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], none)

Yes.

### cases:search(`set(c(struct('$md:pretty', 'beetle')), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

Yes.

### cases:step(\[pretty(beetle), never beautiful(beetle)\], `set(c(struct('$md:pretty', 'beetle')), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

Yes.

### cases:clash(\[pretty(beetle), never beautiful(beetle)\])

No.

### cases:branch(\[pretty(beetle), never beautiful(beetle)\], `set(c(struct('$md:pretty', 'beetle')), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

Yes.

### cases:search(`set('c', c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?S3)

- cases:search(`set('c', c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

### cases:step(\[never blue(beetle)\], `set('c', c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?T3)

- cases:step(\[never blue(beetle)\], `set('c', c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

### cases:clash(\[never blue(beetle)\])

No.

### cases:record(none, \[pretty(beetle), never beautiful(beetle)\], none)

Yes.

### check 1 holds(?U3)

- check 1 holds(beetle)

### certain green(beetle)

Yes.

### cases:possible(green(beetle))

Yes.

### certain never blue(beetle)

Yes.

### cases:possible(never blue(beetle))

No.

### cases:possible(blue(beetle))

Yes.

### certain nice(beetle)

Yes.

### cases:possible(nice(beetle))

Yes.

### certain never pretty(beetle)

Yes.

### cases:possible(never pretty(beetle))

No.

### cases:possible(pretty(beetle))

Yes.

### check 1 fails(?V3)

No answers.

### check 1 holds(beetle)

Yes.

### certain beautiful(beetle)

No.

### cases:possible(beautiful(beetle))

Yes.

### cases:relevant(beautiful(beetle), ?W3)

- cases:relevant(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], ?X3)

- cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:further(\[blue(beetle), pretty(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], ?Y3)

- cases:further(\[blue(beetle), pretty(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[blue(beetle), pretty(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], ?Z3)

- cases:gather(\[blue(beetle), pretty(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?A4)

- cases:further(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle)\], ?B4)

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle)\], "\[\]")

### cases:further("\[\]", \[never beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), never blue(beetle), never green(beetle)\], "\[\]", ?C4)

- cases:further("\[\]", \[never beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), never blue(beetle), never green(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:step(\[never beautiful(beetle)\], `set(c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:clash(\[never beautiful(beetle)\])

No.

### cases:branch(\[never beautiful(beetle)\], `set(c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?D4)

- cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never blue(beetle), never pretty(beetle), green(beetle)\]))

### cases:step(\[never blue(beetle), never pretty(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?E4)

- cases:step(\[never blue(beetle), never pretty(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never blue(beetle), never pretty(beetle), green(beetle)\]))

### cases:branch(\[never blue(beetle), never pretty(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?F4)

- cases:branch(\[never blue(beetle), never pretty(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never blue(beetle), never pretty(beetle), green(beetle)\]))

### cases:search(`set(c(struct('$md:green', 'beetle')))`, ?G4)

- cases:search(`set(c(struct('$md:green', 'beetle')))`, cases:open(\[green(beetle)\]))

### cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, ?H4)

- cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, cases:open(\[green(beetle)\]))

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, ?I4)

- cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, cases:open(\[green(beetle)\]))

### cases:search(set, ?J4)

- cases:search(set, cases:open("\[\]"))

### cases:step("\[\]", set, ?K4)

- cases:step("\[\]", set, cases:open("\[\]"))

### cases:record(cases:open("\[\]"), \[green(beetle)\], ?L4)

- cases:record(cases:open("\[\]"), \[green(beetle)\], cases:open(\[green(beetle)\]))

### cases:record(cases:open(\[green(beetle)\]), \[never blue(beetle), never pretty(beetle)\], ?M4)

- cases:record(cases:open(\[green(beetle)\]), \[never blue(beetle), never pretty(beetle)\], cases:open(\[never blue(beetle), never pretty(beetle), green(beetle)\]))

### cases:record(cases:open(\[never blue(beetle), never pretty(beetle), green(beetle)\]), \[never beautiful(beetle)\], none)

No.

### certain pretty(beetle)

No.

### cases:relevant(pretty(beetle), ?N4)

- cases:relevant(pretty(beetle), "\[\]")

### cases:gather(\[pretty(beetle)\], \[never pretty(beetle)\], ?O4)

- cases:gather(\[pretty(beetle)\], \[never pretty(beetle)\], "\[\]")

### cases:further("\[\]", \[never pretty(beetle), pretty(beetle)\], "\[\]", ?P4)

- cases:further("\[\]", \[never pretty(beetle), pretty(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never pretty(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:pretty', 'beetle'))))`, none)

No.

### cases:step(\[never pretty(beetle)\], `set(c(never(struct('$md:pretty', 'beetle'))))`, none)

No.

### cases:branch(\[never pretty(beetle)\], `set(c(never(struct('$md:pretty', 'beetle'))))`, none)

No.

### cases:record(cases:open("\[\]"), \[never pretty(beetle)\], none)

No.

### certain blue(beetle)

No.

### cases:relevant(blue(beetle), ?Q4)

- cases:relevant(blue(beetle), \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[blue(beetle)\], \[never blue(beetle)\], ?R4)

- cases:gather(\[blue(beetle)\], \[never blue(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?S4)

- cases:further(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], ?T4)

- cases:gather(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], "\[\]")

### cases:further("\[\]", \[never blue(beetle), blue(beetle), never green(beetle)\], "\[\]", ?U4)

- cases:further("\[\]", \[never blue(beetle), blue(beetle), never green(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never blue(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:step(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:record(cases:open(\[green(beetle)\]), \[never blue(beetle)\], none)

No.
