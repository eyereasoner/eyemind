# Proof in Logic Markdown

## Answers

### certain beautiful(?car)

| car |
| --- |
| beetle |

### open green(?car)

| car | open case |
| --- | --- |
| beetle | beautiful(beetle), blue(beetle), never green(beetle) |

## Steps

### question 1(beetle)

Clause 5, line 38:

| ?car |
| --- |
| beetle |

- certain beautiful(beetle)

### certain beautiful(beetle)

Clause 43:

| `A` | `Cs` |
| --- | --- |
| beautiful(beetle) | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:possible(beautiful(beetle))
- cases:relevant(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

### cases:possible(beautiful(beetle))

Clause 12, line 28:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:possible(green(beetle))

Clause 2, line 22:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:relevant(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 27:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| beautiful(beetle) | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | never beautiful(beetle) | ?A |

- `once(or(unify(struct('$md:beautiful', 'beetle'), never(never(struct('$md:beautiful', 'beetle')))), and(not_unify(struct('$md:beautiful', 'beetle'), never(A)), unify(never(struct('$md:beautiful', 'beetle')), never(struct('$md:beautiful', 'beetle'))))))`
- cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 28:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[beautiful(beetle)\] | \[never beautiful(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | `all(struct('$md:beautiful', 'beetle'))` | `old(never(struct('$md:beautiful', 'beetle')))` | ?B | ?C | ?D | ?E | ?F | ?G | ?H | ?I | ?J | ?K | ?L | ?M | ?N | ?O | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\] | `all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?P | ?Q | ?R | ?S | ?T | ?U | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?V | ?W | ?X | ?Y | \[never beautiful(beetle), beautiful(beetle)\] | `met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))` | ?Z | ?A1 | ?B1 | ?C1 | ?D1 | ?E1 | ?F1 | ?G1 | ?H1 | ?I1 | \[blue(beetle), green(beetle)\] | `all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'))` | ?J1 | ?K1 | ?L1 | ?M1 | ?N1 | ?O1 | \[blue(beetle), green(beetle)\] |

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

Clause 30:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[green(beetle)\] | \[never beautiful(beetle), beautiful(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\] | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))])` | `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?P1 | ?Q1 | ?R1 | ?S1 | ?T1 | ?U1 |

- cases:gather(\[blue(beetle), green(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\]\])
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(P1, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))]), P1)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), P1))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[blue(beetle), green(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 28:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle), green(beetle)\] | \[never beautiful(beetle), beautiful(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | `all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'))` | `old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))` | ?V1 | ?W1 | ?X1 | ?Y1 | ?Z1 | ?A2 | ?B2 | ?C2 | ?D2 | ?E2 | ?F2 | ?G2 | ?H2 | ?I2 | \[\[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?J2 | ?K2 | ?L2 | ?M2 | ?N2 | ?O2 | \[\[green(beetle), blue(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?P2 | ?Q2 | ?R2 | ?S2 | \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\] | `met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'))` | ?T2 | ?U2 | ?V2 | ?W2 | ?X2 | ?Y2 | ?Z2 | ?A3 | ?B3 | ?C3 | \[never blue(beetle), never green(beetle)\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?D3 | ?E3 | ?F3 | ?G3 | ?H3 | ?I3 | \[never blue(beetle), never green(beetle)\] |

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

Clause 30:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | \[never green(beetle)\] | \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\]\] | "\[\]" | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | more | ?J3 | ?K3 | ?L3 | ?M3 | ?N3 | ?O3 |

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(J3, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), J3)), and(functor('more', N3, O3), struct('amounts:upto', O3, M3), arg(M3, 'more', J3))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\], "\[\]")

Clause 28:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle), never green(beetle)\] | \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\] | "\[\]" | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | `old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'))` | ?P3 | ?Q3 | ?R3 | ?S3 | ?T3 | ?U3 | ?V3 | ?W3 | ?X3 | ?Y3 | ?Z3 | ?A4 | ?B4 | ?C4 | "\[\]" | all | ?D4 | ?E4 | ?F4 | ?G4 | ?H4 | ?I4 | "\[\]" | set | ?J4 | ?K4 | ?L4 | ?M4 | \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\] | `met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?N4 | ?O4 | ?P4 | ?Q4 | ?R4 | ?S4 | ?T4 | ?U4 | ?V4 | ?W4 | "\[\]" | all | ?X4 | ?Y4 | ?Z4 | ?A5 | ?B5 | ?C5 | "\[\]" |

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

Clause 2, line 22:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 22:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 22:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(beautiful(beetle), \[beautiful(beetle), never green(beetle)\])

Clause 12, line 28:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[beautiful(beetle), never green(beetle)\])

Clause 12, line 28:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 13, line 32:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 13, line 32:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### question 2(beetle, \[beautiful(beetle), blue(beetle), never green(beetle)\])

Clause 7, line 39:

| ?car | `V1` |
| --- | --- |
| beetle | \[beautiful(beetle), blue(beetle), never green(beetle)\] |

- open green(beetle)

### open green(beetle)

Clause 45:

| `A` | `Case` | `Cs` | `Ls` |
| --- | --- | --- | --- |
| green(beetle) | \[beautiful(beetle), blue(beetle), never green(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | \[never green(beetle), blue(beetle)\] |

- cases:possible(green(beetle))
- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(\[never green(beetle), blue(beetle)\]))
- cases:shown(\[never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

### cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\]\])

Clause 27:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| green(beetle) | \[\[green(beetle), blue(beetle)\]\] | never green(beetle) | ?D5 |

- `once(or(unify(struct('$md:green', 'beetle'), never(never(struct('$md:green', 'beetle')))), and(not_unify(struct('$md:green', 'beetle'), never(D5)), unify(never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle'))))))`
- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 28:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[green(beetle)\] | \[never green(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | `all(struct('$md:green', 'beetle'))` | `old(never(struct('$md:green', 'beetle')))` | ?E5 | ?F5 | ?G5 | ?H5 | ?I5 | ?J5 | ?K5 | ?L5 | ?M5 | ?N5 | ?O5 | ?P5 | ?Q5 | ?R5 | \[\[green(beetle), blue(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?S5 | ?T5 | ?U5 | ?V5 | ?W5 | ?X5 | \[\[green(beetle), blue(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?Y5 | ?Z5 | ?A6 | ?B6 | \[never green(beetle), green(beetle)\] | `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'))` | ?C6 | ?D6 | ?E6 | ?F6 | ?G6 | ?H6 | ?I6 | ?J6 | ?K6 | ?L6 | \[never blue(beetle)\] | `all(never(struct('$md:blue', 'beetle')))` | ?M6 | ?N6 | ?O6 | ?P6 | ?Q6 | ?R6 | \[never blue(beetle)\] |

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

Clause 30:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | "\[\]" | \[never green(beetle), green(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\]\] | "\[\]" | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | more | ?S6 | ?T6 | ?U6 | ?V6 | ?W6 | ?X6 |

- cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(S6, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), T6, U6), struct('amounts:upto', U6, V6), arg(V6, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), S6)), and(functor('more', W6, X6), struct('amounts:upto', X6, V6), arg(V6, 'more', S6))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], "\[\]")

Clause 28:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle)\] | \[never green(beetle), green(beetle)\] | "\[\]" | `all(never(struct('$md:blue', 'beetle')))` | `old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'))` | ?Y6 | ?Z6 | ?A7 | ?B7 | ?C7 | ?D7 | ?E7 | ?F7 | ?G7 | ?H7 | ?I7 | ?J7 | ?K7 | ?L7 | "\[\]" | all | ?M7 | ?N7 | ?O7 | ?P7 | ?Q7 | ?R7 | "\[\]" | set | ?S7 | ?T7 | ?U7 | ?V7 | \[never green(beetle), green(beetle), never blue(beetle)\] | `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')))` | ?W7 | ?X7 | ?Y7 | ?Z7 | ?A8 | ?B8 | ?C8 | ?D8 | ?E8 | ?F8 | "\[\]" | all | ?G8 | ?H8 | ?I8 | ?J8 | ?K8 | ?L8 | "\[\]" |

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

Clause 47:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never green(beetle), blue(beetle)\] | \[beautiful(beetle), blue(beetle), never green(beetle)\] | `old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))` | ?M8 | ?N8 | ?O8 | ?P8 | ?Q8 | ?R8 | ?S8 | ?T8 | ?U8 | ?V8 | ?W8 | ?X8 | ?Y8 | ?Z8 | ?A9 | ?B9 | ?C9 | ?D9 | ?E9 | ?F9 | ?G9 | ?H9 | ?I9 | ?J9 | ?K9 | ?L9 | \[beautiful(beetle)\] | `all(struct('$md:beautiful', 'beetle'))` | ?M9 | ?N9 | ?O9 | ?P9 | ?Q9 | ?R9 | \[beautiful(beetle)\] |

- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall_sorted(M8, and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), N8, O8), struct('amounts:upto', O8, P8), arg(P8, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), Q8), once(or(unify(Q8, never(R8)), and(not_unify(Q8, never(S8)), unify(R8, never(Q8))))), struct('cases:clause', R8, T8), univ(U8, ['c', ...T8]), functor(U8, V8, W8), struct('amounts:upto', W8, X8), arg(X8, U8, M8), findall(1, and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), Y8, Z8), struct('amounts:upto', Z8, A9), arg(A9, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), B9), identical(B9, M8)), []), findall(1, and(functor(U8, C9, D9), struct('amounts:upto', D9, E9), arg(E9, U8, F9), not_identical(F9, M8), once(or(unify(F9, never(G9)), and(not_unify(F9, never(H9)), unify(G9, never(F9))))), findall(1, and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), I9, J9), struct('amounts:upto', J9, K9), arg(K9, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), L9), identical(L9, G9)), []), not(struct('cases:settled', G9))), [])), [struct('$md:beautiful', 'beetle')])`
- `univ(all(struct('$md:beautiful', 'beetle')), ['all', struct('$md:beautiful', 'beetle')])`
- `findall(M9, and(functor(all(struct('$md:beautiful', 'beetle')), N9, O9), struct('amounts:upto', O9, P9), arg(P9, all(struct('$md:beautiful', 'beetle')), M9), once(or(eq(P9, 1), and(is(Q9, sub(P9, 1)), arg(Q9, all(struct('$md:beautiful', 'beetle')), R9), not_identical(M9, R9))))), [struct('$md:beautiful', 'beetle')])`
- cases:completed(\[beautiful(beetle)\], \[never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

### cases:completed(\[beautiful(beetle)\], \[never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

Clause 49:

| `K` | `Ks` | `Ls` | `Case` | `New` | `Old` | `L` | `_#0` | `Arity150` | `I` | `_#1` | `Arity151` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | "\[\]" | \[never green(beetle), blue(beetle)\] | \[beautiful(beetle), blue(beetle), never green(beetle)\] | `struct('new', struct('$md:beautiful', 'beetle'))` | `old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))` | ?S9 | ?T9 | ?U9 | ?V9 | ?W9 | ?X9 | \[beautiful(beetle), never green(beetle), blue(beetle)\] |

- `univ(struct('new', struct('$md:beautiful', 'beetle')), ['new', struct('$md:beautiful', 'beetle')])`
- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall(S9, or(and(functor(struct('new', struct('$md:beautiful', 'beetle')), T9, U9), struct('amounts:upto', U9, V9), arg(V9, struct('new', struct('$md:beautiful', 'beetle')), S9)), and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), W9, X9), struct('amounts:upto', X9, V9), arg(V9, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), S9))), [struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- cases:shown(\[beautiful(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

### cases:shown(\[beautiful(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

Clause 47:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[beautiful(beetle), never green(beetle), blue(beetle)\] | \[beautiful(beetle), blue(beetle), never green(beetle)\] | `old(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))` | ?Y9 | ?Z9 | ?A10 | ?B10 | ?C10 | ?D10 | ?E10 | ?F10 | ?G10 | ?H10 | ?I10 | ?J10 | ?K10 | ?L10 | ?M10 | ?N10 | ?O10 | ?P10 | ?Q10 | ?R10 | ?S10 | ?T10 | ?U10 | ?V10 | ?W10 | ?X10 | "\[\]" | all | ?Y10 | ?Z10 | ?A11 | ?B11 | ?C11 | ?D11 | "\[\]" |

- `univ(old(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall_sorted(Y9, and(functor(old(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), Z9, A10), struct('amounts:upto', A10, B10), arg(B10, old(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), C10), once(or(unify(C10, never(D10)), and(not_unify(C10, never(E10)), unify(D10, never(C10))))), struct('cases:clause', D10, F10), univ(G10, ['c', ...F10]), functor(G10, H10, I10), struct('amounts:upto', I10, J10), arg(J10, G10, Y9), findall(1, and(functor(old(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), K10, L10), struct('amounts:upto', L10, M10), arg(M10, old(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), N10), identical(N10, Y9)), []), findall(1, and(functor(G10, O10, P10), struct('amounts:upto', P10, Q10), arg(Q10, G10, R10), not_identical(R10, Y9), once(or(unify(R10, never(S10)), and(not_unify(R10, never(T10)), unify(S10, never(R10))))), findall(1, and(functor(old(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), U10, V10), struct('amounts:upto', V10, W10), arg(W10, old(struct('$md:beautiful', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), X10), identical(X10, S10)), []), not(struct('cases:settled', S10))), [])), [])`
- `univ('all', ['all'])`
- `findall(Y10, and(functor('all', Z10, A11), struct('amounts:upto', A11, B11), arg(B11, 'all', Y10), once(or(eq(B11, 1), and(is(C11, sub(B11, 1)), arg(C11, 'all', D11), not_identical(Y10, D11))))), [])`
- cases:completed("\[\]", \[beautiful(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), never green(beetle)\])

## Derived facts

### question 1(?E11)

| ?E11 |
| --- |
| beetle |

### cases:possible(?E11)

| ?E11 |
| --- |
| green(beetle) |
| blue(beetle) |
| beautiful(beetle) |

### cases:clause(?E11, ?F11)

| ?E11 | ?F11 |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| beautiful(beetle) | \[beautiful(beetle), never green(beetle)\] |
| never green(beetle) | \[beautiful(beetle), never green(beetle)\] |
| beautiful(beetle) | \[beautiful(beetle), never blue(beetle)\] |
| never blue(beetle) | \[beautiful(beetle), never blue(beetle)\] |

### beautiful(?E11)

No answers.

### question 2(?E11, ?F11)

| ?E11 | ?F11 |
| --- | --- |
| beetle | \[beautiful(beetle), blue(beetle), never green(beetle)\] |

## Calls

### question 1(?A)

| ?A |
| --- |
| beetle |

### certain beautiful(?B)

| ?B |
| --- |
| beetle |

### cases:possible(beautiful(?C))

| ?C |
| --- |
| beetle |

### cases:relevant(beautiful(beetle), ?D)

| ?D |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], ?E)

| ?E |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### amounts:upto(1, ?F)

| ?F |
| --- |
| 1 |

### cases:helps(beautiful(beetle), ?G)

| ?G |
| --- |
| \[beautiful(beetle), never green(beetle)\] |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:settled(beautiful(beetle))

No.

### cases:clause(beautiful(beetle), \[beautiful(beetle)\])

No.

### cases:clause(beautiful(beetle), ?H)

| ?H |
| --- |
| \[beautiful(beetle), never green(beetle)\] |
| \[beautiful(beetle), never blue(beetle)\] |

### amounts:upto(2, ?I)

| ?I |
| --- |
| 1 |
| 2 |

### cases:settled(never green(beetle))

No.

### cases:clause(never green(beetle), \[never green(beetle)\])

No.

### cases:clause(green(beetle), ?_9)

| ?_9 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_9)

| ?_9 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:further(\[blue(beetle), green(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\]\], ?K)

| ?K |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:gather(\[blue(beetle), green(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], ?L)

| ?L |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:helps(blue(beetle), ?M)

| ?M |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(blue(beetle))

No.

### cases:clause(blue(beetle), \[blue(beetle)\])

No.

### cases:clause(blue(beetle), ?N)

| ?N |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(green(beetle))

No.

### cases:clause(green(beetle), \[green(beetle)\])

No.

### cases:clause(never green(beetle), ?_14)

| ?_14 |
| --- |
| \[beautiful(beetle), never green(beetle)\] |

### cases:helps(green(beetle), ?M)

| ?M |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:clause(green(beetle), ?P)

| ?P |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:clause(never blue(beetle), ?_16)

| ?_16 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### amounts:upto(4, ?R)

| ?R |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |

### amounts:upto(3, ?S)

| ?S |
| --- |
| 1 |
| 2 |
| 3 |

### cases:further(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?T)

| ?T |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle)\], ?U)

| ?U |
| --- |
| "\[\]" |

### cases:helps(never blue(beetle), ?V)

No answers.

### cases:clause(never blue(beetle), ?W)

| ?W |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:clause(never beautiful(beetle), ?_23)

No answers.

### cases:helps(never green(beetle), ?V)

No answers.

### cases:clause(never green(beetle), ?Y)

| ?Y |
| --- |
| \[beautiful(beetle), never green(beetle)\] |

### amounts:upto(0, ?Z)

No answers.

### cases:further("\[\]", \[never beautiful(beetle), beautiful(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]", ?A1)

| ?A1 |
| --- |
| "\[\]" |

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

| ?B1 |
| --- |
| none |

### cases:step(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?C1)

| ?C1 |
| --- |
| none |

### cases:clash(\[never blue(beetle), never green(beetle)\])

No.

### cases:branch(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?D1)

| ?D1 |
| --- |
| none |

### cases:search(`set('c')`, ?E1)

| ?E1 |
| --- |
| none |

### cases:step("\[\]", `set('c')`, ?F1)

| ?F1 |
| --- |
| none |

### cases:record(none, \[never blue(beetle), never green(beetle)\], ?G1)

| ?G1 |
| --- |
| none |

### cases:record(none, \[never beautiful(beetle)\], none)

Yes.

### cases:possible(green(?H1))

| ?H1 |
| --- |
| beetle |

### cases:possible(blue(?I1))

| ?I1 |
| --- |
| beetle |

### beautiful(?J1)

No answers.

### question 2(?K1, ?L1)

| ?K1 | ?L1 |
| --- | --- |
| beetle | \[beautiful(beetle), blue(beetle), never green(beetle)\] |

### `open_case(struct('$md:green', M1), N1)`

| ?M1 | ?N1 |
| --- | --- |
| beetle | \[beautiful(beetle), blue(beetle), never green(beetle)\] |

### cases:relevant(green(beetle), ?O1)

| ?O1 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?P1)

| ?P1 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?Q1)

| ?Q1 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], ?R1)

| ?R1 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]", ?S1)

| ?S1 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(?T1))

| ?T1 |
| --- |
| \[never green(beetle), blue(beetle)\] |

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?U1))

| ?U1 |
| --- |
| \[never green(beetle), blue(beetle)\] |

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?V1))

| ?V1 |
| --- |
| \[never green(beetle), blue(beetle)\] |

### cases:clash(\[never green(beetle)\])

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?W1))

| ?W1 |
| --- |
| \[never green(beetle), blue(beetle)\] |

### cases:search(`set(c(struct('$md:blue', 'beetle')))`, ?X1)

| ?X1 |
| --- |
| cases:open(\[blue(beetle)\]) |

### cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?Y1)

| ?Y1 |
| --- |
| cases:open(\[blue(beetle)\]) |

### cases:clash(\[blue(beetle)\])

No.

### cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?Z1)

| ?Z1 |
| --- |
| cases:open(\[blue(beetle)\]) |

### cases:search(set, ?A2)

| ?A2 |
| --- |
| cases:open("\[\]") |

### cases:step("\[\]", set, ?B2)

| ?B2 |
| --- |
| cases:open("\[\]") |

### cases:record(cases:open("\[\]"), \[blue(beetle)\], ?C2)

| ?C2 |
| --- |
| cases:open(\[blue(beetle)\]) |

### cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], cases:open(?D2))

| ?D2 |
| --- |
| \[never green(beetle), blue(beetle)\] |

### cases:shown(\[never green(beetle), blue(beetle)\], ?E2)

| ?E2 |
| --- |
| \[beautiful(beetle), blue(beetle), never green(beetle)\] |

### cases:settled(never beautiful(beetle))

No.

### cases:clause(never beautiful(beetle), \[never beautiful(beetle)\])

No.

### cases:completed(\[beautiful(beetle)\], \[never green(beetle), blue(beetle)\], ?F2)

| ?F2 |
| --- |
| \[beautiful(beetle), blue(beetle), never green(beetle)\] |

### cases:shown(\[beautiful(beetle), never green(beetle), blue(beetle)\], ?G2)

| ?G2 |
| --- |
| \[beautiful(beetle), blue(beetle), never green(beetle)\] |

### cases:clause(never beautiful(beetle), ?H2)

No answers.

### cases:completed("\[\]", \[beautiful(beetle), never green(beetle), blue(beetle)\], ?I2)

| ?I2 |
| --- |
| \[beautiful(beetle), blue(beetle), never green(beetle)\] |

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

### cases:relevant(blue(beetle), ?J2)

| ?J2 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:gather(\[blue(beetle)\], \[never blue(beetle)\], ?K2)

| ?K2 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:further(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?L2)

| ?L2 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:gather(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], ?M2)

| ?M2 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never blue(beetle), blue(beetle), never green(beetle)\], "\[\]", ?N2)

| ?N2 |
| --- |
| "\[\]" |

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

### cases:search(`set(c(struct('$md:green', 'beetle')))`, ?O2)

| ?O2 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, ?P2)

| ?P2 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, ?Q2)

| ?Q2 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:record(cases:open("\[\]"), \[green(beetle)\], ?R2)

| ?R2 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:record(cases:open(\[green(beetle)\]), \[never blue(beetle)\], none)

No.
