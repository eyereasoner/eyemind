# Proof in Logic Markdown

## Answers

### certain green(?car)

| car |
| --- |
| beetle |

### certain nice(?car)

| car |
| --- |
| beetle |

### certain never blue(?car)

| car |
| --- |
| beetle |

### certain never pretty(?car)

| car |
| --- |
| beetle |

## Steps

### question 1(beetle)

Clause 7, line 43:

| ?car |
| --- |
| beetle |

- certain green(beetle)

### certain green(beetle)

Clause 57:

| `A` | `Cs` |
| --- | --- |
| green(beetle) | \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] |

- cases:possible(green(beetle))
- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])
- cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], none)

### cases:possible(green(beetle))

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 41:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| green(beetle) | \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] | never green(beetle) | ?A |

- `once(or(unify(struct('$md:green', 'beetle'), never(never(struct('$md:green', 'beetle')))), and(not_unify(struct('$md:green', 'beetle'), never(A)), unify(never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle'))))))`
- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[green(beetle)\] | \[never green(beetle)\] | \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] | `all(struct('$md:green', 'beetle'))` | `old(never(struct('$md:green', 'beetle')))` | ?B | ?C | ?D | ?E | ?F | ?G | ?H | ?I | ?J | ?K | ?L | ?M | ?N | ?O | \[\[green(beetle), blue(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?P | ?Q | ?R | ?S | ?T | ?U | \[\[green(beetle), blue(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?V | ?W | ?X | ?Y | \[never green(beetle), green(beetle)\] | `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'))` | ?Z | ?A1 | ?B1 | ?C1 | ?D1 | ?E1 | ?F1 | ?G1 | ?H1 | ?I1 | \[never blue(beetle)\] | `all(never(struct('$md:blue', 'beetle')))` | ?J1 | ?K1 | ?L1 | ?M1 | ?N1 | ?O1 | \[never blue(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | "\[\]" | \[never green(beetle), green(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | `more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])` | ?P1 | ?Q1 | ?R1 | ?S1 | ?T1 | ?U1 |

- cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['more', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(P1, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), P1)), and(functor(more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), P1))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle)\] | \[never green(beetle), green(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] | `all(never(struct('$md:blue', 'beetle')))` | `old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'))` | ?V1 | ?W1 | ?X1 | ?Y1 | ?Z1 | ?A2 | ?B2 | ?C2 | ?D2 | ?E2 | ?F2 | ?G2 | ?H2 | ?I2 | \[\[beautiful(beetle), never blue(beetle)\]\] | `all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?J2 | ?K2 | ?L2 | ?M2 | ?N2 | ?O2 | \[\[beautiful(beetle), never blue(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?P2 | ?Q2 | ?R2 | ?S2 | \[never green(beetle), green(beetle), never blue(beetle)\] | `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')))` | ?T2 | ?U2 | ?V2 | ?W2 | ?X2 | ?Y2 | ?Z2 | ?A3 | ?B3 | ?C3 | \[blue(beetle), never beautiful(beetle)\] | `all(struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')))` | ?D3 | ?E3 | ?F3 | ?G3 | ?H3 | ?I3 | \[blue(beetle), never beautiful(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[never beautiful(beetle)\] | \[never green(beetle), green(beetle), never blue(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\]\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] | \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])` | `more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])` | ?J3 | ?K3 | ?L3 | ?M3 | ?N3 | ?O3 |

- cases:gather(\[blue(beetle), never beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['more', [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(J3, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), J3)), and(functor(more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), N3, O3), struct('amounts:upto', O3, M3), arg(M3, more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), J3))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[blue(beetle), never beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle), never beautiful(beetle)\] | \[never green(beetle), green(beetle), never blue(beetle)\] | \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] | `all(struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')))` | `old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')))` | ?P3 | ?Q3 | ?R3 | ?S3 | ?T3 | ?U3 | ?V3 | ?W3 | ?X3 | ?Y3 | ?Z3 | ?A4 | ?B4 | ?C4 | \[\[never beautiful(beetle)\]\] | `all([never(struct('$md:beautiful', 'beetle'))])` | ?D4 | ?E4 | ?F4 | ?G4 | ?H4 | ?I4 | \[\[never beautiful(beetle)\]\] | `set([never(struct('$md:beautiful', 'beetle'))])` | ?J4 | ?K4 | ?L4 | ?M4 | \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\] | `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')))` | ?N4 | ?O4 | ?P4 | ?Q4 | ?R4 | ?S4 | ?T4 | ?U4 | ?V4 | ?W4 | \[beautiful(beetle)\] | `all(struct('$md:beautiful', 'beetle'))` | ?X4 | ?Y4 | ?Z4 | ?A5 | ?B5 | ?C5 | \[beautiful(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | "\[\]" | \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\] | \[\[never beautiful(beetle)\]\] | \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] | \[\[beautiful(beetle), never pretty(beetle)\]\] | `set([never(struct('$md:beautiful', 'beetle'))])` | `more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])` | ?D5 | ?E5 | ?F5 | ?G5 | ?H5 | ?I5 |

- cases:gather(\[beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\])
- `univ(set([never(struct('$md:beautiful', 'beetle'))]), ['set', [never(struct('$md:beautiful', 'beetle'))]])`
- `univ(more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['more', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(D5, or(and(functor(set([never(struct('$md:beautiful', 'beetle'))]), E5, F5), struct('amounts:upto', F5, G5), arg(G5, set([never(struct('$md:beautiful', 'beetle'))]), D5)), and(functor(more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), H5, I5), struct('amounts:upto', I5, G5), arg(G5, more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), D5))), [[never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[beautiful(beetle)\] | \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\]\] | `all(struct('$md:beautiful', 'beetle'))` | `old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')))` | ?J5 | ?K5 | ?L5 | ?M5 | ?N5 | ?O5 | ?P5 | ?Q5 | ?R5 | ?S5 | ?T5 | ?U5 | ?V5 | ?W5 | \[\[beautiful(beetle), never pretty(beetle)\]\] | `all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])` | ?X5 | ?Y5 | ?Z5 | ?A6 | ?B6 | ?C6 | \[\[beautiful(beetle), never pretty(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])` | ?D6 | ?E6 | ?F6 | ?G6 | \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\] | `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))` | ?H6 | ?I6 | ?J6 | ?K6 | ?L6 | ?M6 | ?N6 | ?O6 | ?P6 | ?Q6 | \[pretty(beetle)\] | `all(struct('$md:pretty', 'beetle'))` | ?R6 | ?S6 | ?T6 | ?U6 | ?V6 | ?W6 | \[pretty(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pretty(beetle) | "\[\]" | \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\]\] | \[\[beautiful(beetle), never pretty(beetle)\]\] | "\[\]" | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])` | more | ?X6 | ?Y6 | ?Z6 | ?A7 | ?B7 | ?C7 |

- cases:gather(\[pretty(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\], "\[\]")
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(X6, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), Y6, Z6), struct('amounts:upto', Z6, A7), arg(A7, set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), X6)), and(functor('more', B7, C7), struct('amounts:upto', C7, A7), arg(A7, 'more', X6))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[pretty(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\], "\[\]")

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[pretty(beetle)\] | \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\] | "\[\]" | `all(struct('$md:pretty', 'beetle'))` | `old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))` | ?D7 | ?E7 | ?F7 | ?G7 | ?H7 | ?I7 | ?J7 | ?K7 | ?L7 | ?M7 | ?N7 | ?O7 | ?P7 | ?Q7 | "\[\]" | all | ?R7 | ?S7 | ?T7 | ?U7 | ?V7 | ?W7 | "\[\]" | set | ?X7 | ?Y7 | ?Z7 | ?A8 | \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle), pretty(beetle)\] | `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:pretty', 'beetle'))` | ?B8 | ?C8 | ?D8 | ?E8 | ?F8 | ?G8 | ?H8 | ?I8 | ?J8 | ?K8 | "\[\]" | all | ?L8 | ?M8 | ?N8 | ?O8 | ?P8 | ?Q8 | "\[\]" |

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

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(nice(beetle))

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:possible(pretty(beetle))

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:possible(beautiful(beetle))

Clause 22, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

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

### cases:clause(nice(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(pretty(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[nice(beetle), pretty(beetle), never green(beetle)\])

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 22, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 22, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never pretty(beetle)\])

Clause 23, line 35:

| ?car |
| --- |
| beetle |

- cases:possible(pretty(beetle))

### cases:clause(never pretty(beetle), \[beautiful(beetle), never pretty(beetle)\])

Clause 23, line 35:

| ?car |
| --- |
| beetle |

- cases:possible(pretty(beetle))

### never beautiful(beetle)

Clause 25:

| `A1` |
| --- |
| beetle |

- never beautiful(beetle)

### question 2(beetle)

Clause 9, line 44:

| ?car |
| --- |
| beetle |

- certain nice(beetle)

### certain nice(beetle)

Clause 57:

| `A` | `Cs` |
| --- | --- |
| nice(beetle) | \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

- cases:possible(nice(beetle))
- cases:relevant(nice(beetle), \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- cases:solve(\[\[never nice(beetle)\], \[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], none)

### cases:relevant(nice(beetle), \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 41:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| nice(beetle) | \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | never nice(beetle) | ?R8 |

- `once(or(unify(struct('$md:nice', 'beetle'), never(never(struct('$md:nice', 'beetle')))), and(not_unify(struct('$md:nice', 'beetle'), never(R8)), unify(never(struct('$md:nice', 'beetle')), never(struct('$md:nice', 'beetle'))))))`
- cases:gather(\[nice(beetle)\], \[never nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

### cases:gather(\[nice(beetle)\], \[never nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[nice(beetle)\] | \[never nice(beetle)\] | \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | `all(struct('$md:nice', 'beetle'))` | `old(never(struct('$md:nice', 'beetle')))` | ?S8 | ?T8 | ?U8 | ?V8 | ?W8 | ?X8 | ?Y8 | ?Z8 | ?A9 | ?B9 | ?C9 | ?D9 | ?E9 | ?F9 | \[\[nice(beetle), pretty(beetle), never green(beetle)\]\] | `all([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?G9 | ?H9 | ?I9 | ?J9 | ?K9 | ?L9 | \[\[nice(beetle), pretty(beetle), never green(beetle)\]\] | `set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?M9 | ?N9 | ?O9 | ?P9 | \[never nice(beetle), nice(beetle)\] | `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'))` | ?Q9 | ?R9 | ?S9 | ?T9 | ?U9 | ?V9 | ?W9 | ?X9 | ?Y9 | ?Z9 | \[green(beetle), never pretty(beetle)\] | `all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')))` | ?A10 | ?B10 | ?C10 | ?D10 | ?E10 | ?F10 | \[green(beetle), never pretty(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[never pretty(beetle)\] | \[never nice(beetle), nice(beetle)\] | \[\[nice(beetle), pretty(beetle), never green(beetle)\]\] | \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | `set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))])` | `more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))])` | ?G10 | ?H10 | ?I10 | ?J10 | ?K10 | ?L10 |

- cases:gather(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- `univ(set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), ['more', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- `findall(G10, or(and(functor(set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), H10, I10), struct('amounts:upto', I10, J10), arg(J10, set([struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))]), G10)), and(functor(more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), K10, L10), struct('amounts:upto', L10, J10), arg(J10, more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), G10))), [[struct('$md:nice', 'beetle'), struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`

### cases:gather(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[green(beetle), never pretty(beetle)\] | \[never nice(beetle), nice(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | `all(struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')))` | `old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'))` | ?M10 | ?N10 | ?O10 | ?P10 | ?Q10 | ?R10 | ?S10 | ?T10 | ?U10 | ?V10 | ?W10 | ?X10 | ?Y10 | ?Z10 | \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\] | `all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?A11 | ?B11 | ?C11 | ?D11 | ?E11 | ?F11 | \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?G11 | ?H11 | ?I11 | ?J11 | \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\] | `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')))` | ?K11 | ?L11 | ?M11 | ?N11 | ?O11 | ?P11 | ?Q11 | ?R11 | ?S11 | ?T11 | \[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\] | `all(struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?U11 | ?V11 | ?W11 | ?X11 | ?Y11 | ?Z11 | \[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pretty(beetle) | \[never beautiful(beetle), never blue(beetle), never green(beetle)\] | \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\] | \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | `more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))])` | ?A12 | ?B12 | ?C12 | ?D12 | ?E12 | ?F12 |

- cases:gather(\[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), ['more', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- `findall(A12, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), B12, C12), struct('amounts:upto', C12, D12), arg(D12, set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), A12)), and(functor(more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), E12, F12), struct('amounts:upto', F12, D12), arg(D12, more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), A12))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`

### cases:gather(\[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\] | \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | `all(struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | `old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')))` | ?G12 | ?H12 | ?I12 | ?J12 | ?K12 | ?L12 | ?M12 | ?N12 | ?O12 | ?P12 | ?Q12 | ?R12 | ?S12 | ?T12 | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | `all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))])` | ?U12 | ?V12 | ?W12 | ?X12 | ?Y12 | ?Z12 | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))])` | ?A13 | ?B13 | ?C13 | ?D13 | \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\] | `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?E13 | ?F13 | ?G13 | ?H13 | ?I13 | ?J13 | ?K13 | ?L13 | ?M13 | ?N13 | \[beautiful(beetle), blue(beetle)\] | `all(struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'))` | ?O13 | ?P13 | ?Q13 | ?R13 | ?S13 | ?T13 | \[beautiful(beetle), blue(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | \[blue(beetle)\] | \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] | "\[\]" | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))])` | more | ?U13 | ?V13 | ?W13 | ?X13 | ?Y13 | ?Z13 |

- cases:gather(\[beautiful(beetle), blue(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], "\[\]")
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(U13, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), V13, W13), struct('amounts:upto', W13, X13), arg(X13, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]), U13)), and(functor('more', Y13, Z13), struct('amounts:upto', Z13, X13), arg(X13, 'more', U13))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))]])`

### cases:gather(\[beautiful(beetle), blue(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], "\[\]")

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[beautiful(beetle), blue(beetle)\] | \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\] | "\[\]" | `all(struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'))` | `old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?A14 | ?B14 | ?C14 | ?D14 | ?E14 | ?F14 | ?G14 | ?H14 | ?I14 | ?J14 | ?K14 | ?L14 | ?M14 | ?N14 | "\[\]" | all | ?O14 | ?P14 | ?Q14 | ?R14 | ?S14 | ?T14 | "\[\]" | set | ?U14 | ?V14 | ?W14 | ?X14 | \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle), beautiful(beetle), blue(beetle)\] | `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:pretty', 'beetle')), struct('$md:pretty', 'beetle'), never(struct('$md:beautiful', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'))` | ?Y14 | ?Z14 | ?A15 | ?B15 | ?C15 | ?D15 | ?E15 | ?F15 | ?G15 | ?H15 | "\[\]" | all | ?I15 | ?J15 | ?K15 | ?L15 | ?M15 | ?N15 | "\[\]" |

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

Clause 11, line 45:

| ?car |
| --- |
| beetle |

- certain never blue(beetle)

### certain never blue(beetle)

Clause 58:

| `A` | `Cs` |
| --- | --- |
| blue(beetle) | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] |

- cases:possible(blue(beetle))
- cases:relevant(never blue(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])
- cases:solve(\[\[blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], none)

### cases:relevant(never blue(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 41:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| never blue(beetle) | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] | blue(beetle) | ?O15 |

- `once(or(unify(never(struct('$md:blue', 'beetle')), never(struct('$md:blue', 'beetle'))), and(not_unify(never(struct('$md:blue', 'beetle')), never(O15)), unify(struct('$md:blue', 'beetle'), never(never(struct('$md:blue', 'beetle')))))))`
- cases:gather(\[never blue(beetle)\], \[blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

### cases:gather(\[never blue(beetle)\], \[blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle)\] | \[blue(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] | `all(never(struct('$md:blue', 'beetle')))` | `old(struct('$md:blue', 'beetle'))` | ?P15 | ?Q15 | ?R15 | ?S15 | ?T15 | ?U15 | ?V15 | ?W15 | ?X15 | ?Y15 | ?Z15 | ?A16 | ?B16 | ?C16 | \[\[beautiful(beetle), never blue(beetle)\]\] | `all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?D16 | ?E16 | ?F16 | ?G16 | ?H16 | ?I16 | \[\[beautiful(beetle), never blue(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?J16 | ?K16 | ?L16 | ?M16 | \[blue(beetle), never blue(beetle)\] | `met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')))` | ?N16 | ?O16 | ?P16 | ?Q16 | ?R16 | ?S16 | ?T16 | ?U16 | ?V16 | ?W16 | \[never beautiful(beetle)\] | `all(never(struct('$md:beautiful', 'beetle')))` | ?X16 | ?Y16 | ?Z16 | ?A17 | ?B17 | ?C17 | \[never beautiful(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never beautiful(beetle) | "\[\]" | \[blue(beetle), never blue(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\]\] | \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] | \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])` | `more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])` | ?D17 | ?E17 | ?F17 | ?G17 | ?H17 | ?I17 |

- cases:gather(\[never beautiful(beetle)\], \[blue(beetle), never blue(beetle)\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['more', [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(D17, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), E17, F17), struct('amounts:upto', F17, G17), arg(G17, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), D17)), and(functor(more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), H17, I17), struct('amounts:upto', I17, G17), arg(G17, more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), D17))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[never beautiful(beetle)\], \[blue(beetle), never blue(beetle)\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never beautiful(beetle)\] | \[blue(beetle), never blue(beetle)\] | \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] | `all(never(struct('$md:beautiful', 'beetle')))` | `old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')))` | ?J17 | ?K17 | ?L17 | ?M17 | ?N17 | ?O17 | ?P17 | ?Q17 | ?R17 | ?S17 | ?T17 | ?U17 | ?V17 | ?W17 | \[\[never beautiful(beetle)\]\] | `all([never(struct('$md:beautiful', 'beetle'))])` | ?X17 | ?Y17 | ?Z17 | ?A18 | ?B18 | ?C18 | \[\[never beautiful(beetle)\]\] | `set([never(struct('$md:beautiful', 'beetle'))])` | ?D18 | ?E18 | ?F18 | ?G18 | \[blue(beetle), never blue(beetle), never beautiful(beetle)\] | `met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')))` | ?H18 | ?I18 | ?J18 | ?K18 | ?L18 | ?M18 | ?N18 | ?O18 | ?P18 | ?Q18 | \[beautiful(beetle)\] | `all(struct('$md:beautiful', 'beetle'))` | ?R18 | ?S18 | ?T18 | ?U18 | ?V18 | ?W18 | \[beautiful(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | "\[\]" | \[blue(beetle), never blue(beetle), never beautiful(beetle)\] | \[\[never beautiful(beetle)\]\] | \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] | \[\[beautiful(beetle), never pretty(beetle)\]\] | `set([never(struct('$md:beautiful', 'beetle'))])` | `more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])` | ?X18 | ?Y18 | ?Z18 | ?A19 | ?B19 | ?C19 |

- cases:gather(\[beautiful(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\])
- `univ(set([never(struct('$md:beautiful', 'beetle'))]), ['set', [never(struct('$md:beautiful', 'beetle'))]])`
- `univ(more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['more', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `findall(X18, or(and(functor(set([never(struct('$md:beautiful', 'beetle'))]), Y18, Z18), struct('amounts:upto', Z18, A19), arg(A19, set([never(struct('$md:beautiful', 'beetle'))]), X18)), and(functor(more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), B19, C19), struct('amounts:upto', C19, A19), arg(A19, more([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), X18))), [[never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[beautiful(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[beautiful(beetle)\] | \[blue(beetle), never blue(beetle), never beautiful(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\]\] | `all(struct('$md:beautiful', 'beetle'))` | `old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')))` | ?D19 | ?E19 | ?F19 | ?G19 | ?H19 | ?I19 | ?J19 | ?K19 | ?L19 | ?M19 | ?N19 | ?O19 | ?P19 | ?Q19 | \[\[beautiful(beetle), never pretty(beetle)\]\] | `all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])` | ?R19 | ?S19 | ?T19 | ?U19 | ?V19 | ?W19 | \[\[beautiful(beetle), never pretty(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])` | ?X19 | ?Y19 | ?Z19 | ?A20 | \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\] | `met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))` | ?B20 | ?C20 | ?D20 | ?E20 | ?F20 | ?G20 | ?H20 | ?I20 | ?J20 | ?K20 | \[pretty(beetle)\] | `all(struct('$md:pretty', 'beetle'))` | ?L20 | ?M20 | ?N20 | ?O20 | ?P20 | ?Q20 | \[pretty(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| pretty(beetle) | "\[\]" | \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\]\] | \[\[beautiful(beetle), never pretty(beetle)\]\] | "\[\]" | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])` | more | ?R20 | ?S20 | ?T20 | ?U20 | ?V20 | ?W20 |

- cases:gather(\[pretty(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\], "\[\]")
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(R20, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), S20, T20), struct('amounts:upto', T20, U20), arg(U20, set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), R20)), and(functor('more', V20, W20), struct('amounts:upto', W20, U20), arg(U20, 'more', R20))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`

### cases:gather(\[pretty(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\], "\[\]")

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[pretty(beetle)\] | \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\] | "\[\]" | `all(struct('$md:pretty', 'beetle'))` | `old(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))` | ?X20 | ?Y20 | ?Z20 | ?A21 | ?B21 | ?C21 | ?D21 | ?E21 | ?F21 | ?G21 | ?H21 | ?I21 | ?J21 | ?K21 | "\[\]" | all | ?L21 | ?M21 | ?N21 | ?O21 | ?P21 | ?Q21 | "\[\]" | set | ?R21 | ?S21 | ?T21 | ?U21 | \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle), pretty(beetle)\] | `met(struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:pretty', 'beetle'))` | ?V21 | ?W21 | ?X21 | ?Y21 | ?Z21 | ?A22 | ?B22 | ?C22 | ?D22 | ?E22 | "\[\]" | all | ?F22 | ?G22 | ?H22 | ?I22 | ?J22 | ?K22 | "\[\]" |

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

Clause 13, line 46:

| ?car |
| --- |
| beetle |

- certain never pretty(beetle)

### certain never pretty(beetle)

Clause 58:

| `A` | `Cs` |
| --- | --- |
| pretty(beetle) | \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:possible(pretty(beetle))
- cases:relevant(never pretty(beetle), \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[pretty(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\], none)

### cases:relevant(never pretty(beetle), \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 41:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| never pretty(beetle) | \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | pretty(beetle) | ?L22 |

- `once(or(unify(never(struct('$md:pretty', 'beetle')), never(struct('$md:pretty', 'beetle'))), and(not_unify(never(struct('$md:pretty', 'beetle')), never(L22)), unify(struct('$md:pretty', 'beetle'), never(never(struct('$md:pretty', 'beetle')))))))`
- cases:gather(\[never pretty(beetle)\], \[pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[never pretty(beetle)\], \[pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never pretty(beetle)\] | \[pretty(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | `all(never(struct('$md:pretty', 'beetle')))` | `old(struct('$md:pretty', 'beetle'))` | ?M22 | ?N22 | ?O22 | ?P22 | ?Q22 | ?R22 | ?S22 | ?T22 | ?U22 | ?V22 | ?W22 | ?X22 | ?Y22 | ?Z22 | \[\[beautiful(beetle), never pretty(beetle)\]\] | `all([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])` | ?A23 | ?B23 | ?C23 | ?D23 | ?E23 | ?F23 | \[\[beautiful(beetle), never pretty(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])` | ?G23 | ?H23 | ?I23 | ?J23 | \[pretty(beetle), never pretty(beetle)\] | `met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')))` | ?K23 | ?L23 | ?M23 | ?N23 | ?O23 | ?P23 | ?Q23 | ?R23 | ?S23 | ?T23 | \[never beautiful(beetle)\] | `all(never(struct('$md:beautiful', 'beetle')))` | ?U23 | ?V23 | ?W23 | ?X23 | ?Y23 | ?Z23 | \[never beautiful(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never beautiful(beetle) | "\[\]" | \[pretty(beetle), never pretty(beetle)\] | \[\[beautiful(beetle), never pretty(beetle)\]\] | \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))])` | `more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?A24 | ?B24 | ?C24 | ?D24 | ?E24 | ?F24 |

- cases:gather(\[never beautiful(beetle)\], \[pretty(beetle), never pretty(beetle)\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]])`
- `univ(more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['more', [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(A24, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), B24, C24), struct('amounts:upto', C24, D24), arg(D24, set([struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))]), A24)), and(functor(more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), E24, F24), struct('amounts:upto', F24, D24), arg(D24, more([never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), A24))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:pretty', 'beetle'))], [never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[never beautiful(beetle)\], \[pretty(beetle), never pretty(beetle)\], \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never beautiful(beetle)\] | \[pretty(beetle), never pretty(beetle)\] | \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | `all(never(struct('$md:beautiful', 'beetle')))` | `old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')))` | ?G24 | ?H24 | ?I24 | ?J24 | ?K24 | ?L24 | ?M24 | ?N24 | ?O24 | ?P24 | ?Q24 | ?R24 | ?S24 | ?T24 | \[\[never beautiful(beetle)\]\] | `all([never(struct('$md:beautiful', 'beetle'))])` | ?U24 | ?V24 | ?W24 | ?X24 | ?Y24 | ?Z24 | \[\[never beautiful(beetle)\]\] | `set([never(struct('$md:beautiful', 'beetle'))])` | ?A25 | ?B25 | ?C25 | ?D25 | \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\] | `met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')))` | ?E25 | ?F25 | ?G25 | ?H25 | ?I25 | ?J25 | ?K25 | ?L25 | ?M25 | ?N25 | \[beautiful(beetle)\] | `all(struct('$md:beautiful', 'beetle'))` | ?O25 | ?P25 | ?Q25 | ?R25 | ?S25 | ?T25 | \[beautiful(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | "\[\]" | \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\] | \[\[never beautiful(beetle)\]\] | \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | `set([never(struct('$md:beautiful', 'beetle'))])` | `more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?U25 | ?V25 | ?W25 | ?X25 | ?Y25 | ?Z25 |

- cases:gather(\[beautiful(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])
- `univ(set([never(struct('$md:beautiful', 'beetle'))]), ['set', [never(struct('$md:beautiful', 'beetle'))]])`
- `univ(more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['more', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(U25, or(and(functor(set([never(struct('$md:beautiful', 'beetle'))]), V25, W25), struct('amounts:upto', W25, X25), arg(X25, set([never(struct('$md:beautiful', 'beetle'))]), U25)), and(functor(more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), Y25, Z25), struct('amounts:upto', Z25, X25), arg(X25, more([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), U25))), [[never(struct('$md:beautiful', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[beautiful(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[beautiful(beetle)\] | \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | `all(struct('$md:beautiful', 'beetle'))` | `old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')))` | ?A26 | ?B26 | ?C26 | ?D26 | ?E26 | ?F26 | ?G26 | ?H26 | ?I26 | ?J26 | ?K26 | ?L26 | ?M26 | ?N26 | \[\[beautiful(beetle), never blue(beetle)\]\] | `all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?O26 | ?P26 | ?Q26 | ?R26 | ?S26 | ?T26 | \[\[beautiful(beetle), never blue(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?U26 | ?V26 | ?W26 | ?X26 | \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\] | `met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))` | ?Y26 | ?Z26 | ?A27 | ?B27 | ?C27 | ?D27 | ?E27 | ?F27 | ?G27 | ?H27 | \[blue(beetle)\] | `all(struct('$md:blue', 'beetle'))` | ?I27 | ?J27 | ?K27 | ?L27 | ?M27 | ?N27 | \[blue(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | "\[\]" | \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\]\] | \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))])` | `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?O27 | ?P27 | ?Q27 | ?R27 | ?S27 | ?T27 |

- cases:gather(\[blue(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\]\])
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(O27, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), P27, Q27), struct('amounts:upto', Q27, R27), arg(R27, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))]), O27)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), S27, T27), struct('amounts:upto', T27, R27), arg(R27, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), O27))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[blue(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle)\] | \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | `all(struct('$md:blue', 'beetle'))` | `old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))` | ?U27 | ?V27 | ?W27 | ?X27 | ?Y27 | ?Z27 | ?A28 | ?B28 | ?C28 | ?D28 | ?E28 | ?F28 | ?G28 | ?H28 | \[\[green(beetle), blue(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?I28 | ?J28 | ?K28 | ?L28 | ?M28 | ?N28 | \[\[green(beetle), blue(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?O28 | ?P28 | ?Q28 | ?R28 | \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\] | `met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'))` | ?S28 | ?T28 | ?U28 | ?V28 | ?W28 | ?X28 | ?Y28 | ?Z28 | ?A29 | ?B29 | \[never blue(beetle), never green(beetle)\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?C29 | ?D29 | ?E29 | ?F29 | ?G29 | ?H29 | \[never blue(beetle), never green(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | \[never green(beetle)\] | \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\]\] | "\[\]" | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | more | ?I29 | ?J29 | ?K29 | ?L29 | ?M29 | ?N29 |

- cases:gather(\[never blue(beetle), never green(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(I29, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), J29, K29), struct('amounts:upto', K29, L29), arg(L29, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), I29)), and(functor('more', M29, N29), struct('amounts:upto', N29, L29), arg(L29, 'more', I29))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[never blue(beetle), never green(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\], "\[\]")

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle), never green(beetle)\] | \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\] | "\[\]" | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | `old(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'))` | ?O29 | ?P29 | ?Q29 | ?R29 | ?S29 | ?T29 | ?U29 | ?V29 | ?W29 | ?X29 | ?Y29 | ?Z29 | ?A30 | ?B30 | "\[\]" | all | ?C30 | ?D30 | ?E30 | ?F30 | ?G30 | ?H30 | "\[\]" | set | ?I30 | ?J30 | ?K30 | ?L30 | \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle), never blue(beetle), never green(beetle)\] | `met(struct('$md:pretty', 'beetle'), never(struct('$md:pretty', 'beetle')), never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?M30 | ?N30 | ?O30 | ?P30 | ?Q30 | ?R30 | ?S30 | ?T30 | ?U30 | ?V30 | "\[\]" | all | ?W30 | ?X30 | ?Y30 | ?Z30 | ?A31 | ?B31 | "\[\]" |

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

## Derived facts

### question 1(?C31)

| ?C31 |
| --- |
| beetle |

### cases:possible(?C31)

| ?C31 |
| --- |
| green(beetle) |
| blue(beetle) |
| nice(beetle) |
| pretty(beetle) |
| beautiful(beetle) |

### cases:clause(?C31, ?D31)

| ?C31 | ?D31 |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| nice(beetle) | \[nice(beetle), pretty(beetle), never green(beetle)\] |
| pretty(beetle) | \[nice(beetle), pretty(beetle), never green(beetle)\] |
| never green(beetle) | \[nice(beetle), pretty(beetle), never green(beetle)\] |
| beautiful(beetle) | \[beautiful(beetle), never blue(beetle)\] |
| never blue(beetle) | \[beautiful(beetle), never blue(beetle)\] |
| beautiful(beetle) | \[beautiful(beetle), never pretty(beetle)\] |
| never pretty(beetle) | \[beautiful(beetle), never pretty(beetle)\] |
| never beautiful(beetle) | \[never beautiful(beetle)\] |

### beautiful(?C31)

No answers.

### question 2(?C31)

| ?C31 |
| --- |
| beetle |

### question 3(?C31)

| ?C31 |
| --- |
| beetle |

### question 4(?C31)

| ?C31 |
| --- |
| beetle |

## Calls

### question 1(?A)

| ?A |
| --- |
| beetle |

### certain green(?B)

| ?B |
| --- |
| beetle |

### cases:possible(green(?C))

| ?C |
| --- |
| beetle |

### cases:relevant(green(beetle), ?D)

| ?D |
| --- |
| \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] |

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?E)

| ?E |
| --- |
| \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] |

### amounts:upto(1, ?F)

| ?F |
| --- |
| 1 |

### cases:helps(green(beetle), ?G)

| ?G |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(green(beetle))

No.

### cases:clause(green(beetle), \[green(beetle)\])

No.

### cases:clause(green(beetle), ?H)

| ?H |
| --- |
| \[green(beetle), blue(beetle)\] |

### amounts:upto(2, ?I)

| ?I |
| --- |
| 1 |
| 2 |

### cases:settled(blue(beetle))

No.

### cases:clause(blue(beetle), \[blue(beetle)\])

No.

### cases:clause(never blue(beetle), ?_9)

| ?_9 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?K)

| ?K |
| --- |
| \[\[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] |

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], ?L)

| ?L |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] |

### cases:helps(never blue(beetle), ?M)

| ?M |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(never blue(beetle), ?N)

| ?N |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:settled(beautiful(beetle))

No.

### cases:clause(beautiful(beetle), \[beautiful(beetle)\])

No.

### cases:clause(never beautiful(beetle), ?_14)

| ?_14 |
| --- |
| \[never beautiful(beetle)\] |

### amounts:upto(3, ?P)

| ?P |
| --- |
| 1 |
| 2 |
| 3 |

### cases:further(\[blue(beetle), never beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], ?Q)

| ?Q |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] |

### cases:gather(\[blue(beetle), never beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], ?R)

| ?R |
| --- |
| \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] |

### cases:helps(blue(beetle), ?S)

| ?S |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:clause(blue(beetle), ?T)

| ?T |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:clause(never green(beetle), ?_20)

| ?_20 |
| --- |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |

### cases:helps(never beautiful(beetle), ?S)

| ?S |
| --- |
| \[never beautiful(beetle)\] |

### cases:settled(never beautiful(beetle))

Yes.

### cases:clause(never beautiful(beetle), \[never beautiful(beetle)\])

Yes.

### amounts:upto(5, ?V)

| ?V |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |

### amounts:upto(4, ?W)

| ?W |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |

### cases:further(\[beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\], \[\[never beautiful(beetle)\]\], ?X)

| ?X |
| --- |
| \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] |

### cases:gather(\[beautiful(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle)\], ?Y)

| ?Y |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\]\] |

### cases:helps(beautiful(beetle), ?Z)

| ?Z |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:clause(beautiful(beetle), ?A1)

| ?A1 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:clause(blue(beetle), ?_27)

| ?_27 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(never pretty(beetle))

No.

### cases:clause(never pretty(beetle), \[never pretty(beetle)\])

No.

### cases:clause(pretty(beetle), ?_27)

| ?_27 |
| --- |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |

### amounts:upto(6, ?C1)

| ?C1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |

### cases:further(\[pretty(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\], ?D1)

| ?D1 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\]\] |

### cases:gather(\[pretty(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle)\], ?E1)

| ?E1 |
| --- |
| "\[\]" |

### cases:helps(pretty(beetle), ?F1)

No answers.

### cases:settled(pretty(beetle))

No.

### cases:clause(pretty(beetle), \[pretty(beetle)\])

No.

### cases:clause(pretty(beetle), ?G1)

| ?G1 |
| --- |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |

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

| ?_33 |
| --- |
| \[green(beetle), blue(beetle)\] |

### amounts:upto(0, ?I1)

No answers.

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never beautiful(beetle), beautiful(beetle), pretty(beetle)\], "\[\]", ?J1)

| ?J1 |
| --- |
| "\[\]" |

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

| ?K1 |
| --- |
| none |

### cases:step(\[blue(beetle), never blue(beetle), never pretty(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))))`, ?L1)

| ?L1 |
| --- |
| none |

### cases:clash(\[blue(beetle), never blue(beetle), never pretty(beetle)\])

Yes.

### cases:record(none, \[never beautiful(beetle), never green(beetle)\], none)

Yes.

### cases:possible(blue(?M1))

| ?M1 |
| --- |
| beetle |

### cases:possible(pretty(?N1))

| ?N1 |
| --- |
| beetle |

### beautiful(?O1)

No answers.

### question 2(?P1)

| ?P1 |
| --- |
| beetle |

### certain nice(?Q1)

| ?Q1 |
| --- |
| beetle |

### cases:possible(nice(?R1))

| ?R1 |
| --- |
| beetle |

### cases:relevant(nice(beetle), ?S1)

| ?S1 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:gather(\[nice(beetle)\], \[never nice(beetle)\], ?T1)

| ?T1 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:helps(nice(beetle), ?U1)

| ?U1 |
| --- |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |

### cases:clause(nice(beetle), ?V1)

| ?V1 |
| --- |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |

### cases:clause(never pretty(beetle), ?_48)

| ?_48 |
| --- |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:further(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[nice(beetle), pretty(beetle), never green(beetle)\]\], ?X1)

| ?X1 |
| --- |
| \[\[nice(beetle), pretty(beetle), never green(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:gather(\[green(beetle), never pretty(beetle)\], \[never nice(beetle), nice(beetle)\], ?Y1)

| ?Y1 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:helps(never pretty(beetle), ?Z1)

| ?Z1 |
| --- |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:clause(never pretty(beetle), ?A2)

| ?A2 |
| --- |
| \[beautiful(beetle), never pretty(beetle)\] |

### cases:further(\[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\], ?B2)

| ?B2 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:gather(\[pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle)\], ?C2)

| ?C2 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:helps(never green(beetle), ?D2)

No answers.

### cases:clause(never green(beetle), ?E2)

| ?E2 |
| --- |
| \[nice(beetle), pretty(beetle), never green(beetle)\] |

### amounts:upto(8, ?F2)

| ?F2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |

### amounts:upto(7, ?G2)

| ?G2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |

### cases:further(\[beautiful(beetle), blue(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\], ?H2)

| ?H2 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\]\] |

### cases:gather(\[beautiful(beetle), blue(beetle)\], \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle)\], ?I2)

| ?I2 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never nice(beetle), nice(beetle), green(beetle), never pretty(beetle), pretty(beetle), never beautiful(beetle), never blue(beetle), never green(beetle), beautiful(beetle), blue(beetle)\], "\[\]", ?J2)

| ?J2 |
| --- |
| "\[\]" |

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

| ?K2 |
| --- |
| none |

### cases:step(\[never blue(beetle), never pretty(beetle)\], `set(c(struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(never(struct('$md:blue', 'beetle'))))`, ?L2)

| ?L2 |
| --- |
| none |

### cases:clash(\[never blue(beetle), never pretty(beetle)\])

No.

### cases:branch(\[never blue(beetle), never pretty(beetle)\], `set(c(struct('$md:pretty', 'beetle'), never(struct('$md:green', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(never(struct('$md:blue', 'beetle'))))`, ?M2)

| ?M2 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle')))`, ?N2)

| ?N2 |
| --- |
| none |

### cases:step(\[green(beetle), never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle')))`, ?O2)

| ?O2 |
| --- |
| none |

### cases:clash(\[green(beetle), never green(beetle)\])

Yes.

### cases:record(none, \[never blue(beetle), never pretty(beetle)\], ?P2)

| ?P2 |
| --- |
| none |

### cases:record(none, \[never beautiful(beetle), never nice(beetle)\], none)

Yes.

### question 3(?Q2)

| ?Q2 |
| --- |
| beetle |

### certain never blue(?R2)

| ?R2 |
| --- |
| beetle |

### cases:possible(never blue(?S2))

No answers.

### cases:relevant(never blue(beetle), ?T2)

| ?T2 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] |

### cases:gather(\[never blue(beetle)\], \[blue(beetle)\], ?U2)

| ?U2 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] |

### cases:further(\[never beautiful(beetle)\], \[blue(beetle), never blue(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], ?V2)

| ?V2 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] |

### cases:gather(\[never beautiful(beetle)\], \[blue(beetle), never blue(beetle)\], ?W2)

| ?W2 |
| --- |
| \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] |

### cases:further(\[beautiful(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle)\], \[\[never beautiful(beetle)\]\], ?X2)

| ?X2 |
| --- |
| \[\[never beautiful(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\] |

### cases:gather(\[beautiful(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle)\], ?Y2)

| ?Y2 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\]\] |

### cases:further(\[pretty(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\], ?Z2)

| ?Z2 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\]\] |

### cases:gather(\[pretty(beetle)\], \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle)\], ?A3)

| ?A3 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[blue(beetle), never blue(beetle), never beautiful(beetle), beautiful(beetle), pretty(beetle)\], "\[\]", ?B3)

| ?B3 |
| --- |
| "\[\]" |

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

| ?C3 |
| --- |
| none |

### cases:step(\[never pretty(beetle)\], `set('c', c(never(struct('$md:pretty', 'beetle'))))`, ?D3)

| ?D3 |
| --- |
| none |

### cases:clash(\[never pretty(beetle)\])

No.

### cases:record(none, \[blue(beetle), never beautiful(beetle)\], none)

Yes.

### question 4(?E3)

| ?E3 |
| --- |
| beetle |

### certain never pretty(?F3)

| ?F3 |
| --- |
| beetle |

### cases:possible(never pretty(?G3))

No answers.

### cases:relevant(never pretty(beetle), ?H3)

| ?H3 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:gather(\[never pretty(beetle)\], \[pretty(beetle)\], ?I3)

| ?I3 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:further(\[never beautiful(beetle)\], \[pretty(beetle), never pretty(beetle)\], \[\[beautiful(beetle), never pretty(beetle)\]\], ?J3)

| ?J3 |
| --- |
| \[\[beautiful(beetle), never pretty(beetle)\], \[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:gather(\[never beautiful(beetle)\], \[pretty(beetle), never pretty(beetle)\], ?K3)

| ?K3 |
| --- |
| \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:further(\[beautiful(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\], \[\[never beautiful(beetle)\]\], ?L3)

| ?L3 |
| --- |
| \[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:gather(\[beautiful(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle)\], ?M3)

| ?M3 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:further(\[blue(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\]\], ?N3)

| ?N3 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:gather(\[blue(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle)\], ?O3)

| ?O3 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:further(\[never blue(beetle), never green(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?P3)

| ?P3 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:gather(\[never blue(beetle), never green(beetle)\], \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle)\], ?Q3)

| ?Q3 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[pretty(beetle), never pretty(beetle), never beautiful(beetle), beautiful(beetle), blue(beetle), never blue(beetle), never green(beetle)\], "\[\]", ?R3)

| ?R3 |
| --- |
| "\[\]" |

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

| ?S3 |
| --- |
| none |

### cases:step(\[never blue(beetle)\], `set('c', c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?T3)

| ?T3 |
| --- |
| none |

### cases:clash(\[never blue(beetle)\])

No.

### cases:record(none, \[pretty(beetle), never beautiful(beetle)\], none)

Yes.

### certain green(beetle)

Yes.

### cases:possible(green(beetle))

Yes.

### certain nice(beetle)

Yes.

### cases:possible(nice(beetle))

Yes.

### certain never blue(beetle)

Yes.

### cases:possible(never blue(beetle))

No.

### cases:possible(blue(beetle))

Yes.

### certain never pretty(beetle)

Yes.

### cases:possible(never pretty(beetle))

No.

### cases:possible(pretty(beetle))

Yes.

### certain beautiful(beetle)

No.

### cases:possible(beautiful(beetle))

Yes.

### cases:relevant(beautiful(beetle), ?U3)

| ?U3 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], ?V3)

| ?V3 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:further(\[blue(beetle), pretty(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\]\], ?W3)

| ?W3 |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never pretty(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:gather(\[blue(beetle), pretty(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], ?X3)

| ?X3 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:further(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?Y3)

| ?Y3 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle)\], ?Z3)

| ?Z3 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never beautiful(beetle), beautiful(beetle), blue(beetle), pretty(beetle), never blue(beetle), never green(beetle)\], "\[\]", ?A4)

| ?A4 |
| --- |
| "\[\]" |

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

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?B4)

| ?B4 |
| --- |
| cases:open(\[never blue(beetle), never pretty(beetle), green(beetle)\]) |

### cases:step(\[never blue(beetle), never pretty(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?C4)

| ?C4 |
| --- |
| cases:open(\[never blue(beetle), never pretty(beetle), green(beetle)\]) |

### cases:branch(\[never blue(beetle), never pretty(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:pretty', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?D4)

| ?D4 |
| --- |
| cases:open(\[never blue(beetle), never pretty(beetle), green(beetle)\]) |

### cases:search(`set(c(struct('$md:green', 'beetle')))`, ?E4)

| ?E4 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, ?F4)

| ?F4 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, ?G4)

| ?G4 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:search(set, ?H4)

| ?H4 |
| --- |
| cases:open("\[\]") |

### cases:step("\[\]", set, ?I4)

| ?I4 |
| --- |
| cases:open("\[\]") |

### cases:record(cases:open("\[\]"), \[green(beetle)\], ?J4)

| ?J4 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:record(cases:open(\[green(beetle)\]), \[never blue(beetle), never pretty(beetle)\], ?K4)

| ?K4 |
| --- |
| cases:open(\[never blue(beetle), never pretty(beetle), green(beetle)\]) |

### cases:record(cases:open(\[never blue(beetle), never pretty(beetle), green(beetle)\]), \[never beautiful(beetle)\], none)

No.

### certain pretty(beetle)

No.

### cases:relevant(pretty(beetle), ?L4)

| ?L4 |
| --- |
| "\[\]" |

### cases:gather(\[pretty(beetle)\], \[never pretty(beetle)\], ?M4)

| ?M4 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never pretty(beetle), pretty(beetle)\], "\[\]", ?N4)

| ?N4 |
| --- |
| "\[\]" |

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

### cases:relevant(blue(beetle), ?O4)

| ?O4 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:gather(\[blue(beetle)\], \[never blue(beetle)\], ?P4)

| ?P4 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:further(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?Q4)

| ?Q4 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:gather(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], ?R4)

| ?R4 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never blue(beetle), blue(beetle), never green(beetle)\], "\[\]", ?S4)

| ?S4 |
| --- |
| "\[\]" |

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
