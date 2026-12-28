# Proof in Logic Markdown

## Answers

### certain beautiful(?car)

| car |
| --- |
| beetle |

### certain visible(?car)

| car |
| --- |
| beetle |

### open nice(?car)

| car | open case |
| --- | --- |
| beetle | beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle) |

## Steps

### question 1(beetle)

Clause 8, line 49:

| ?car |
| --- |
| beetle |

- certain beautiful(beetle)

### certain beautiful(beetle)

Clause 57:

| `A` | `Cs` |
| --- | --- |
| beautiful(beetle) | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] |

- cases:possible(beautiful(beetle))
- cases:relevant(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])
- cases:solve(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], none)

### cases:possible(beautiful(beetle))

Clause 20, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(nice(beetle))

### cases:possible(nice(beetle))

Clause 19, line 27:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:possible(green(beetle))

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:relevant(beautiful(beetle), \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

Clause 41:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| beautiful(beetle) | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] | never beautiful(beetle) | ?A |

- `once(or(unify(struct('$md:beautiful', 'beetle'), never(never(struct('$md:beautiful', 'beetle')))), and(not_unify(struct('$md:beautiful', 'beetle'), never(A)), unify(never(struct('$md:beautiful', 'beetle')), never(struct('$md:beautiful', 'beetle'))))))`
- cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[beautiful(beetle)\] | \[never beautiful(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] | `all(struct('$md:beautiful', 'beetle'))` | `old(never(struct('$md:beautiful', 'beetle')))` | ?B | ?C | ?D | ?E | ?F | ?G | ?H | ?I | ?J | ?K | ?L | ?M | ?N | ?O | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] | `all([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))])` | ?P | ?Q | ?R | ?S | ?T | ?U | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))])` | ?V | ?W | ?X | ?Y | \[never beautiful(beetle), beautiful(beetle)\] | `met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))` | ?Z | ?A1 | ?B1 | ?C1 | ?D1 | ?E1 | ?F1 | ?G1 | ?H1 | ?I1 | \[blue(beetle), nice(beetle)\] | `all(struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle'))` | ?J1 | ?K1 | ?L1 | ?M1 | ?N1 | ?O1 | \[blue(beetle), nice(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[nice(beetle)\] | \[never beautiful(beetle), beautiful(beetle)\] | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\] | \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] | `set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))])` | `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?P1 | ?Q1 | ?R1 | ?S1 | ?T1 | ?U1 |

- cases:gather(\[blue(beetle), nice(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])
- `univ(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]), ['set', [struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(P1, or(and(functor(set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))]), P1)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), P1))), [[struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`

### cases:gather(\[blue(beetle), nice(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle), nice(beetle)\] | \[never beautiful(beetle), beautiful(beetle)\] | \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] | `all(struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle'))` | `old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'))` | ?V1 | ?W1 | ?X1 | ?Y1 | ?Z1 | ?A2 | ?B2 | ?C2 | ?D2 | ?E2 | ?F2 | ?G2 | ?H2 | ?I2 | \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?J2 | ?K2 | ?L2 | ?M2 | ?N2 | ?O2 | \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?P2 | ?Q2 | ?R2 | ?S2 | \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\] | `met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle'))` | ?T2 | ?U2 | ?V2 | ?W2 | ?X2 | ?Y2 | ?Z2 | ?A3 | ?B3 | ?C3 | \[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\] | `all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle')))` | ?D3 | ?E3 | ?F3 | ?G3 | ?H3 | ?I3 | \[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[never blue(beetle), never green(beetle), never nice(beetle)\] | \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\] | \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] | "\[\]" | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])` | more | ?J3 | ?K3 | ?L3 | ?M3 | ?N3 | ?O3 |

- cases:gather(\[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(J3, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), J3)), and(functor('more', N3, O3), struct('amounts:upto', O3, M3), arg(M3, 'more', J3))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`

### cases:gather(\[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\], "\[\]")

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\] | \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\] | "\[\]" | `all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle')))` | `old(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle'))` | ?P3 | ?Q3 | ?R3 | ?S3 | ?T3 | ?U3 | ?V3 | ?W3 | ?X3 | ?Y3 | ?Z3 | ?A4 | ?B4 | ?C4 | "\[\]" | all | ?D4 | ?E4 | ?F4 | ?G4 | ?H4 | ?I4 | "\[\]" | set | ?J4 | ?K4 | ?L4 | ?M4 | \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle), green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\] | `met(never(struct('$md:beautiful', 'beetle')), struct('$md:beautiful', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle')))` | ?N4 | ?O4 | ?P4 | ?Q4 | ?R4 | ?S4 | ?T4 | ?U4 | ?V4 | ?W4 | "\[\]" | all | ?X4 | ?Y4 | ?Z4 | ?A5 | ?B5 | ?C5 | "\[\]" |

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

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(visible(beetle))

Clause 22, line 39:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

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

### cases:clause(nice(beetle), \[nice(beetle), never green(beetle)\])

Clause 19, line 27:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[nice(beetle), never green(beetle)\])

Clause 19, line 27:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never nice(beetle)\])

Clause 20, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(nice(beetle))

### cases:clause(never nice(beetle), \[beautiful(beetle), never nice(beetle)\])

Clause 20, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(nice(beetle))

### cases:clause(beautiful(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 21, line 35:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(never blue(beetle), \[beautiful(beetle), never blue(beetle)\])

Clause 21, line 35:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(visible(beetle), \[visible(beetle), never green(beetle)\])

Clause 22, line 39:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[visible(beetle), never green(beetle)\])

Clause 22, line 39:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(visible(beetle), \[visible(beetle), never blue(beetle)\])

Clause 23, line 43:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(never blue(beetle), \[visible(beetle), never blue(beetle)\])

Clause 23, line 43:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### question 2(beetle)

Clause 10, line 50:

| ?car |
| --- |
| beetle |

- certain visible(beetle)

### certain visible(beetle)

Clause 57:

| `A` | `Cs` |
| --- | --- |
| visible(beetle) | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] |

- cases:possible(visible(beetle))
- cases:relevant(visible(beetle), \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])
- cases:solve(\[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], none)

### cases:relevant(visible(beetle), \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

Clause 41:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| visible(beetle) | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] | never visible(beetle) | ?D5 |

- `once(or(unify(struct('$md:visible', 'beetle'), never(never(struct('$md:visible', 'beetle')))), and(not_unify(struct('$md:visible', 'beetle'), never(D5)), unify(never(struct('$md:visible', 'beetle')), never(struct('$md:visible', 'beetle'))))))`
- cases:gather(\[visible(beetle)\], \[never visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

### cases:gather(\[visible(beetle)\], \[never visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[visible(beetle)\] | \[never visible(beetle)\] | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] | `all(struct('$md:visible', 'beetle'))` | `old(never(struct('$md:visible', 'beetle')))` | ?E5 | ?F5 | ?G5 | ?H5 | ?I5 | ?J5 | ?K5 | ?L5 | ?M5 | ?N5 | ?O5 | ?P5 | ?Q5 | ?R5 | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\] | `all([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?S5 | ?T5 | ?U5 | ?V5 | ?W5 | ?X5 | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\] | `set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?Y5 | ?Z5 | ?A6 | ?B6 | \[never visible(beetle), visible(beetle)\] | `met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'))` | ?C6 | ?D6 | ?E6 | ?F6 | ?G6 | ?H6 | ?I6 | ?J6 | ?K6 | ?L6 | \[blue(beetle), green(beetle)\] | `all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'))` | ?M6 | ?N6 | ?O6 | ?P6 | ?Q6 | ?R6 | \[blue(beetle), green(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[green(beetle)\] | \[never visible(beetle), visible(beetle)\] | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\] | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] | `set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))])` | `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?S6 | ?T6 | ?U6 | ?V6 | ?W6 | ?X6 |

- cases:gather(\[blue(beetle), green(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])
- `univ(set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(S6, or(and(functor(set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]), T6, U6), struct('amounts:upto', U6, V6), arg(V6, set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))]), S6)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), W6, X6), struct('amounts:upto', X6, V6), arg(V6, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), S6))), [[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`

### cases:gather(\[blue(beetle), green(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle), green(beetle)\] | \[never visible(beetle), visible(beetle)\] | \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] | `all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'))` | `old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'))` | ?Y6 | ?Z6 | ?A7 | ?B7 | ?C7 | ?D7 | ?E7 | ?F7 | ?G7 | ?H7 | ?I7 | ?J7 | ?K7 | ?L7 | \[\[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?M7 | ?N7 | ?O7 | ?P7 | ?Q7 | ?R7 | \[\[green(beetle), blue(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?S7 | ?T7 | ?U7 | ?V7 | \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\] | `met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'))` | ?W7 | ?X7 | ?Y7 | ?Z7 | ?A8 | ?B8 | ?C8 | ?D8 | ?E8 | ?F8 | \[never blue(beetle), never green(beetle)\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?G8 | ?H8 | ?I8 | ?J8 | ?K8 | ?L8 | \[never blue(beetle), never green(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | \[never green(beetle)\] | \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] | \[\[nice(beetle), never green(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | `more([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?M8 | ?N8 | ?O8 | ?P8 | ?Q8 | ?R8 |

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\], \[\[nice(beetle), never green(beetle)\]\])
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(more([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['more', [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(M8, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), N8, O8), struct('amounts:upto', O8, P8), arg(P8, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), M8)), and(functor(more([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), Q8, R8), struct('amounts:upto', R8, P8), arg(P8, more([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), M8))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\], \[\[nice(beetle), never green(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle), never green(beetle)\] | \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\] | \[\[nice(beetle), never green(beetle)\]\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | `old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'))` | ?S8 | ?T8 | ?U8 | ?V8 | ?W8 | ?X8 | ?Y8 | ?Z8 | ?A9 | ?B9 | ?C9 | ?D9 | ?E9 | ?F9 | \[\[nice(beetle), never green(beetle)\]\] | `all([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?G9 | ?H9 | ?I9 | ?J9 | ?K9 | ?L9 | \[\[nice(beetle), never green(beetle)\]\] | `set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?M9 | ?N9 | ?O9 | ?P9 | \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\] | `met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?Q9 | ?R9 | ?S9 | ?T9 | ?U9 | ?V9 | ?W9 | ?X9 | ?Y9 | ?Z9 | \[never nice(beetle)\] | `all(never(struct('$md:nice', 'beetle')))` | ?A10 | ?B10 | ?C10 | ?D10 | ?E10 | ?F10 | \[never nice(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never nice(beetle) | "\[\]" | \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\] | \[\[nice(beetle), never green(beetle)\]\] | \[\[nice(beetle), never green(beetle)\]\] | "\[\]" | `set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])` | more | ?G10 | ?H10 | ?I10 | ?J10 | ?K10 | ?L10 |

- cases:gather(\[never nice(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]")
- `univ(set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(G10, or(and(functor(set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), H10, I10), struct('amounts:upto', I10, J10), arg(J10, set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), G10)), and(functor('more', K10, L10), struct('amounts:upto', L10, J10), arg(J10, 'more', G10))), [[struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`

### cases:gather(\[never nice(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]")

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never nice(beetle)\] | \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\] | "\[\]" | `all(never(struct('$md:nice', 'beetle')))` | `old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?M10 | ?N10 | ?O10 | ?P10 | ?Q10 | ?R10 | ?S10 | ?T10 | ?U10 | ?V10 | ?W10 | ?X10 | ?Y10 | ?Z10 | "\[\]" | all | ?A11 | ?B11 | ?C11 | ?D11 | ?E11 | ?F11 | "\[\]" | set | ?G11 | ?H11 | ?I11 | ?J11 | \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\] | `met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:nice', 'beetle')))` | ?K11 | ?L11 | ?M11 | ?N11 | ?O11 | ?P11 | ?Q11 | ?R11 | ?S11 | ?T11 | "\[\]" | all | ?U11 | ?V11 | ?W11 | ?X11 | ?Y11 | ?Z11 | "\[\]" |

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

Clause 12, line 51:

| ?car | `V1` |
| --- | --- |
| beetle | \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] |

- open nice(beetle)

### open nice(beetle)

Clause 59:

| `A` | `Case` | `Cs` | `Ls` |
| --- | --- | --- | --- |
| nice(beetle) | \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] | \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | \[never nice(beetle), never green(beetle), blue(beetle)\] |

- cases:possible(nice(beetle))
- cases:relevant(nice(beetle), \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(\[never nice(beetle), never green(beetle), blue(beetle)\]))
- cases:shown(\[never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

### cases:relevant(nice(beetle), \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 41:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| nice(beetle) | \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | never nice(beetle) | ?A12 |

- `once(or(unify(struct('$md:nice', 'beetle'), never(never(struct('$md:nice', 'beetle')))), and(not_unify(struct('$md:nice', 'beetle'), never(A12)), unify(never(struct('$md:nice', 'beetle')), never(struct('$md:nice', 'beetle'))))))`
- cases:gather(\[nice(beetle)\], \[never nice(beetle)\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[nice(beetle)\], \[never nice(beetle)\], \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[nice(beetle)\] | \[never nice(beetle)\] | \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | `all(struct('$md:nice', 'beetle'))` | `old(never(struct('$md:nice', 'beetle')))` | ?B12 | ?C12 | ?D12 | ?E12 | ?F12 | ?G12 | ?H12 | ?I12 | ?J12 | ?K12 | ?L12 | ?M12 | ?N12 | ?O12 | \[\[nice(beetle), never green(beetle)\]\] | `all([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?P12 | ?Q12 | ?R12 | ?S12 | ?T12 | ?U12 | \[\[nice(beetle), never green(beetle)\]\] | `set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?V12 | ?W12 | ?X12 | ?Y12 | \[never nice(beetle), nice(beetle)\] | `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'))` | ?Z12 | ?A13 | ?B13 | ?C13 | ?D13 | ?E13 | ?F13 | ?G13 | ?H13 | ?I13 | \[green(beetle)\] | `all(struct('$md:green', 'beetle'))` | ?J13 | ?K13 | ?L13 | ?M13 | ?N13 | ?O13 | \[green(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | "\[\]" | \[never nice(beetle), nice(beetle)\] | \[\[nice(beetle), never green(beetle)\]\] | \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\]\] | `set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))])` | `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?P13 | ?Q13 | ?R13 | ?S13 | ?T13 | ?U13 |

- cases:gather(\[green(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])
- `univ(set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(P13, or(and(functor(set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), Q13, R13), struct('amounts:upto', R13, S13), arg(S13, set([struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))]), P13)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), T13, U13), struct('amounts:upto', U13, S13), arg(S13, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), P13))), [[struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[green(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[green(beetle)\] | \[never nice(beetle), nice(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | `all(struct('$md:green', 'beetle'))` | `old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'))` | ?V13 | ?W13 | ?X13 | ?Y13 | ?Z13 | ?A14 | ?B14 | ?C14 | ?D14 | ?E14 | ?F14 | ?G14 | ?H14 | ?I14 | \[\[green(beetle), blue(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?J14 | ?K14 | ?L14 | ?M14 | ?N14 | ?O14 | \[\[green(beetle), blue(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?P14 | ?Q14 | ?R14 | ?S14 | \[never nice(beetle), nice(beetle), green(beetle)\] | `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'))` | ?T14 | ?U14 | ?V14 | ?W14 | ?X14 | ?Y14 | ?Z14 | ?A15 | ?B15 | ?C15 | \[never blue(beetle), never green(beetle)\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?D15 | ?E15 | ?F15 | ?G15 | ?H15 | ?I15 | \[never blue(beetle), never green(beetle)\] |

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

Clause 44:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | \[never green(beetle)\] | \[never nice(beetle), nice(beetle), green(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\]\] | "\[\]" | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | more | ?J15 | ?K15 | ?L15 | ?M15 | ?N15 | ?O15 |

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(J15, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), K15, L15), struct('amounts:upto', L15, M15), arg(M15, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), J15)), and(functor('more', N15, O15), struct('amounts:upto', O15, M15), arg(M15, 'more', J15))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle)\], "\[\]")

Clause 42:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle), never green(beetle)\] | \[never nice(beetle), nice(beetle), green(beetle)\] | "\[\]" | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | `old(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'))` | ?P15 | ?Q15 | ?R15 | ?S15 | ?T15 | ?U15 | ?V15 | ?W15 | ?X15 | ?Y15 | ?Z15 | ?A16 | ?B16 | ?C16 | "\[\]" | all | ?D16 | ?E16 | ?F16 | ?G16 | ?H16 | ?I16 | "\[\]" | set | ?J16 | ?K16 | ?L16 | ?M16 | \[never nice(beetle), nice(beetle), green(beetle), never blue(beetle), never green(beetle)\] | `met(never(struct('$md:nice', 'beetle')), struct('$md:nice', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?N16 | ?O16 | ?P16 | ?Q16 | ?R16 | ?S16 | ?T16 | ?U16 | ?V16 | ?W16 | "\[\]" | all | ?X16 | ?Y16 | ?Z16 | ?A17 | ?B17 | ?C17 | "\[\]" |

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

Clause 61:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never nice(beetle), never green(beetle), blue(beetle)\] | \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] | `old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))` | ?D17 | ?E17 | ?F17 | ?G17 | ?H17 | ?I17 | ?J17 | ?K17 | ?L17 | ?M17 | ?N17 | ?O17 | ?P17 | ?Q17 | ?R17 | ?S17 | ?T17 | ?U17 | ?V17 | ?W17 | ?X17 | ?Y17 | ?Z17 | ?A18 | ?B18 | ?C18 | \[beautiful(beetle), visible(beetle)\] | `all(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'))` | ?D18 | ?E18 | ?F18 | ?G18 | ?H18 | ?I18 | \[beautiful(beetle), visible(beetle)\] |

- `univ(old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall_sorted(D17, and(functor(old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), E17, F17), struct('amounts:upto', F17, G17), arg(G17, old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), H17), once(or(unify(H17, never(I17)), and(not_unify(H17, never(J17)), unify(I17, never(H17))))), struct('cases:clause', I17, K17), univ(L17, ['c', ...K17]), functor(L17, M17, N17), struct('amounts:upto', N17, O17), arg(O17, L17, D17), findall(1, and(functor(old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), P17, Q17), struct('amounts:upto', Q17, R17), arg(R17, old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), S17), identical(S17, D17)), []), findall(1, and(functor(L17, T17, U17), struct('amounts:upto', U17, V17), arg(V17, L17, W17), not_identical(W17, D17), once(or(unify(W17, never(X17)), and(not_unify(W17, never(Y17)), unify(X17, never(W17))))), findall(1, and(functor(old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), Z17, A18), struct('amounts:upto', A18, B18), arg(B18, old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), C18), identical(C18, X17)), []), not(struct('cases:settled', X17))), [])), [struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')])`
- `univ(all(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')), ['all', struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')])`
- `findall(D18, and(functor(all(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')), E18, F18), struct('amounts:upto', F18, G18), arg(G18, all(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')), D18), once(or(eq(G18, 1), and(is(H18, sub(G18, 1)), arg(H18, all(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')), I18), not_identical(D18, I18))))), [struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')])`
- cases:completed(\[beautiful(beetle), visible(beetle)\], \[never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

### cases:completed(\[beautiful(beetle), visible(beetle)\], \[never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

Clause 63:

| `K` | `Ks` | `Ls` | `Case` | `New` | `Old` | `L` | `_#0` | `Arity150` | `I` | `_#1` | `Arity151` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| beautiful(beetle) | \[visible(beetle)\] | \[never nice(beetle), never green(beetle), blue(beetle)\] | \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] | `struct('new', struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'))` | `old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))` | ?J18 | ?K18 | ?L18 | ?M18 | ?N18 | ?O18 | \[beautiful(beetle), visible(beetle), never nice(beetle), never green(beetle), blue(beetle)\] |

- `univ(struct('new', struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')), ['new', struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')])`
- `univ(old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall(J18, or(and(functor(struct('new', struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')), K18, L18), struct('amounts:upto', L18, M18), arg(M18, struct('new', struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle')), J18)), and(functor(old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), N18, O18), struct('amounts:upto', O18, M18), arg(M18, old(never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), J18))), [struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- cases:shown(\[beautiful(beetle), visible(beetle), never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

### cases:shown(\[beautiful(beetle), visible(beetle), never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

Clause 61:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[beautiful(beetle), visible(beetle), never nice(beetle), never green(beetle), blue(beetle)\] | \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] | `old(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))` | ?P18 | ?Q18 | ?R18 | ?S18 | ?T18 | ?U18 | ?V18 | ?W18 | ?X18 | ?Y18 | ?Z18 | ?A19 | ?B19 | ?C19 | ?D19 | ?E19 | ?F19 | ?G19 | ?H19 | ?I19 | ?J19 | ?K19 | ?L19 | ?M19 | ?N19 | ?O19 | "\[\]" | all | ?P19 | ?Q19 | ?R19 | ?S19 | ?T19 | ?U19 | "\[\]" |

- `univ(old(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall_sorted(P18, and(functor(old(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), Q18, R18), struct('amounts:upto', R18, S18), arg(S18, old(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), T18), once(or(unify(T18, never(U18)), and(not_unify(T18, never(V18)), unify(U18, never(T18))))), struct('cases:clause', U18, W18), univ(X18, ['c', ...W18]), functor(X18, Y18, Z18), struct('amounts:upto', Z18, A19), arg(A19, X18, P18), findall(1, and(functor(old(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), B19, C19), struct('amounts:upto', C19, D19), arg(D19, old(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), E19), identical(E19, P18)), []), findall(1, and(functor(X18, F19, G19), struct('amounts:upto', G19, H19), arg(H19, X18, I19), not_identical(I19, P18), once(or(unify(I19, never(J19)), and(not_unify(I19, never(K19)), unify(J19, never(I19))))), findall(1, and(functor(old(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), L19, M19), struct('amounts:upto', M19, N19), arg(N19, old(struct('$md:beautiful', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:nice', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), O19), identical(O19, J19)), []), not(struct('cases:settled', J19))), [])), [])`
- `univ('all', ['all'])`
- `findall(P19, and(functor('all', Q19, R19), struct('amounts:upto', R19, S19), arg(S19, 'all', P19), once(or(eq(S19, 1), and(is(T19, sub(S19, 1)), arg(T19, 'all', U19), not_identical(P19, U19))))), [])`
- cases:completed("\[\]", \[beautiful(beetle), visible(beetle), never nice(beetle), never green(beetle), blue(beetle)\], \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\])

## Derived facts

### question 1(?V19)

| ?V19 |
| --- |
| beetle |

### cases:possible(?V19)

| ?V19 |
| --- |
| green(beetle) |
| blue(beetle) |
| nice(beetle) |
| beautiful(beetle) |
| visible(beetle) |

### cases:clause(?V19, ?W19)

| ?V19 | ?W19 |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| nice(beetle) | \[nice(beetle), never green(beetle)\] |
| never green(beetle) | \[nice(beetle), never green(beetle)\] |
| beautiful(beetle) | \[beautiful(beetle), never nice(beetle)\] |
| never nice(beetle) | \[beautiful(beetle), never nice(beetle)\] |
| beautiful(beetle) | \[beautiful(beetle), never blue(beetle)\] |
| never blue(beetle) | \[beautiful(beetle), never blue(beetle)\] |
| visible(beetle) | \[visible(beetle), never green(beetle)\] |
| never green(beetle) | \[visible(beetle), never green(beetle)\] |
| visible(beetle) | \[visible(beetle), never blue(beetle)\] |
| never blue(beetle) | \[visible(beetle), never blue(beetle)\] |

### beautiful(?V19)

No answers.

### nice(?V19)

No answers.

### visible(?V19)

No answers.

### cases:denial(?V19)

No answers.

### question 2(?V19)

| ?V19 |
| --- |
| beetle |

### question 3(?V19, ?W19)

| ?V19 | ?W19 |
| --- | --- |
| beetle | \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] |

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
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] |

### cases:gather(\[beautiful(beetle)\], \[never beautiful(beetle)\], ?E)

| ?E |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] |

### amounts:upto(1, ?F)

| ?F |
| --- |
| 1 |

### cases:helps(beautiful(beetle), ?G)

| ?G |
| --- |
| \[beautiful(beetle), never nice(beetle)\] |
| \[beautiful(beetle), never blue(beetle)\] |

### cases:settled(beautiful(beetle))

No.

### cases:clause(beautiful(beetle), \[beautiful(beetle)\])

No.

### cases:clause(beautiful(beetle), ?H)

| ?H |
| --- |
| \[beautiful(beetle), never nice(beetle)\] |
| \[beautiful(beetle), never blue(beetle)\] |

### amounts:upto(2, ?I)

| ?I |
| --- |
| 1 |
| 2 |

### cases:settled(never nice(beetle))

No.

### cases:clause(never nice(beetle), \[never nice(beetle)\])

No.

### cases:clause(nice(beetle), ?_9)

| ?_9 |
| --- |
| \[nice(beetle), never green(beetle)\] |

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_9)

| ?_9 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:further(\[blue(beetle), nice(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\]\], ?K)

| ?K |
| --- |
| \[\[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] |

### cases:gather(\[blue(beetle), nice(beetle)\], \[never beautiful(beetle), beautiful(beetle)\], ?L)

| ?L |
| --- |
| \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] |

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
| \[nice(beetle), never green(beetle)\] |
| \[visible(beetle), never green(beetle)\] |

### cases:helps(nice(beetle), ?M)

| ?M |
| --- |
| \[nice(beetle), never green(beetle)\] |

### cases:settled(nice(beetle))

No.

### cases:clause(nice(beetle), \[nice(beetle)\])

No.

### cases:clause(nice(beetle), ?P)

| ?P |
| --- |
| \[nice(beetle), never green(beetle)\] |

### cases:settled(never green(beetle))

No.

### cases:clause(never green(beetle), \[never green(beetle)\])

No.

### cases:clause(green(beetle), ?_16)

| ?_16 |
| --- |
| \[green(beetle), blue(beetle)\] |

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

### cases:further(\[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\], \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], ?T)

| ?T |
| --- |
| \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] |

### cases:gather(\[green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle)\], ?U)

| ?U |
| --- |
| "\[\]" |

### cases:helps(green(beetle), ?V)

| ?V |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:clause(green(beetle), ?W)

| ?W |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:clause(never blue(beetle), ?_23)

| ?_23 |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |
| \[visible(beetle), never blue(beetle)\] |

### cases:helps(never blue(beetle), ?V)

No answers.

### cases:clause(never blue(beetle), ?Y)

| ?Y |
| --- |
| \[beautiful(beetle), never blue(beetle)\] |
| \[visible(beetle), never blue(beetle)\] |

### cases:clause(never beautiful(beetle), ?_25)

No answers.

### cases:settled(visible(beetle))

No.

### cases:clause(visible(beetle), \[visible(beetle)\])

No.

### cases:clause(never visible(beetle), ?_25)

No answers.

### cases:helps(never green(beetle), ?V)

| ?V |
| --- |
| \[nice(beetle), never green(beetle)\] |

### cases:clause(never green(beetle), ?A1)

| ?A1 |
| --- |
| \[nice(beetle), never green(beetle)\] |
| \[visible(beetle), never green(beetle)\] |

### cases:clause(never nice(beetle), ?_27)

| ?_27 |
| --- |
| \[beautiful(beetle), never nice(beetle)\] |

### cases:helps(never nice(beetle), ?V)

No answers.

### cases:clause(never nice(beetle), ?C1)

| ?C1 |
| --- |
| \[beautiful(beetle), never nice(beetle)\] |

### amounts:upto(0, ?D1)

No answers.

### cases:further("\[\]", \[never beautiful(beetle), beautiful(beetle), blue(beetle), nice(beetle), green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], "\[\]", ?E1)

| ?E1 |
| --- |
| "\[\]" |

### cases:solve(\[\[never beautiful(beetle)\], \[beautiful(beetle), never blue(beetle)\], \[beautiful(beetle), never nice(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\], none)

Yes.

### amounts:upto(5, ?F1)

| ?F1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |

### cases:search(`set(c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

Yes.

### cases:step(\[never beautiful(beetle)\], `set(c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

Yes.

### cases:clash(\[never beautiful(beetle)\])

No.

### cases:branch(\[never beautiful(beetle)\], `set(c(never(struct('$md:beautiful', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:beautiful', 'beetle'), never(struct('$md:nice', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:nice', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?G1)

| ?G1 |
| --- |
| none |

### cases:step(\[never blue(beetle), never nice(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:nice', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?H1)

| ?H1 |
| --- |
| none |

### cases:clash(\[never blue(beetle), never nice(beetle)\])

No.

### cases:branch(\[never blue(beetle), never nice(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:nice', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?I1)

| ?I1 |
| --- |
| none |

### cases:search(`set(c(struct('$md:green', 'beetle')), c(never(struct('$md:green', 'beetle'))))`, ?J1)

| ?J1 |
| --- |
| none |

### cases:step(\[green(beetle), never green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(never(struct('$md:green', 'beetle'))))`, ?K1)

| ?K1 |
| --- |
| none |

### cases:clash(\[green(beetle), never green(beetle)\])

Yes.

### cases:record(none, \[never blue(beetle), never nice(beetle)\], ?L1)

| ?L1 |
| --- |
| none |

### cases:record(none, \[never beautiful(beetle)\], none)

Yes.

### cases:possible(green(?M1))

| ?M1 |
| --- |
| beetle |

### cases:possible(nice(?N1))

| ?N1 |
| --- |
| beetle |

### cases:possible(blue(?O1))

| ?O1 |
| --- |
| beetle |

### beautiful(?P1)

No answers.

### nice(?Q1)

No answers.

### visible(?R1)

No answers.

### question 2(?S1)

| ?S1 |
| --- |
| beetle |

### certain visible(?T1)

| ?T1 |
| --- |
| beetle |

### cases:possible(visible(?U1))

| ?U1 |
| --- |
| beetle |

### cases:relevant(visible(beetle), ?V1)

| ?V1 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] |

### cases:gather(\[visible(beetle)\], \[never visible(beetle)\], ?W1)

| ?W1 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] |

### cases:helps(visible(beetle), ?X1)

| ?X1 |
| --- |
| \[visible(beetle), never green(beetle)\] |
| \[visible(beetle), never blue(beetle)\] |

### cases:clause(visible(beetle), ?Y1)

| ?Y1 |
| --- |
| \[visible(beetle), never green(beetle)\] |
| \[visible(beetle), never blue(beetle)\] |

### cases:further(\[blue(beetle), green(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\]\], ?Z1)

| ?Z1 |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] |

### cases:gather(\[blue(beetle), green(beetle)\], \[never visible(beetle), visible(beetle)\], ?A2)

| ?A2 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] |

### cases:further(\[never blue(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?B2)

| ?B2 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] |

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle)\], ?C2)

| ?C2 |
| --- |
| \[\[nice(beetle), never green(beetle)\]\] |

### amounts:upto(6, ?D2)

| ?D2 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |

### cases:further(\[never nice(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], \[\[nice(beetle), never green(beetle)\]\], ?E2)

| ?E2 |
| --- |
| \[\[nice(beetle), never green(beetle)\]\] |

### cases:gather(\[never nice(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle)\], ?F2)

| ?F2 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never visible(beetle), visible(beetle), blue(beetle), green(beetle), never blue(beetle), never green(beetle), never nice(beetle)\], "\[\]", ?G2)

| ?G2 |
| --- |
| "\[\]" |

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

| ?H2 |
| --- |
| none |

### cases:step(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?I2)

| ?I2 |
| --- |
| none |

### cases:clash(\[never blue(beetle), never green(beetle)\])

No.

### cases:branch(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?J2)

| ?J2 |
| --- |
| none |

### cases:search(`set('c')`, ?K2)

| ?K2 |
| --- |
| none |

### cases:step("\[\]", `set('c')`, ?L2)

| ?L2 |
| --- |
| none |

### cases:record(none, \[never blue(beetle), never green(beetle)\], ?M2)

| ?M2 |
| --- |
| none |

### cases:record(none, \[never visible(beetle)\], none)

Yes.

### question 3(?N2, ?O2)

| ?N2 | ?O2 |
| --- | --- |
| beetle | \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] |

### `open_case(struct('$md:nice', P2), Q2)`

| ?P2 | ?Q2 |
| --- | --- |
| beetle | \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] |

### cases:relevant(nice(beetle), ?R2)

| ?R2 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:gather(\[nice(beetle)\], \[never nice(beetle)\], ?S2)

| ?S2 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:further(\[green(beetle)\], \[never nice(beetle), nice(beetle)\], \[\[nice(beetle), never green(beetle)\]\], ?T2)

| ?T2 |
| --- |
| \[\[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:gather(\[green(beetle)\], \[never nice(beetle), nice(beetle)\], ?U2)

| ?U2 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:further(\[never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?V2)

| ?V2 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never nice(beetle), nice(beetle), green(beetle)\], ?W2)

| ?W2 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never nice(beetle), nice(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]", ?X2)

| ?X2 |
| --- |
| "\[\]" |

### cases:solve(\[\[never nice(beetle)\], \[nice(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(?Y2))

| ?Y2 |
| --- |
| \[never nice(beetle), never green(beetle), blue(beetle)\] |

### cases:search(`set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?Z2))

| ?Z2 |
| --- |
| \[never nice(beetle), never green(beetle), blue(beetle)\] |

### cases:step(\[never nice(beetle)\], `set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?A3))

| ?A3 |
| --- |
| \[never nice(beetle), never green(beetle), blue(beetle)\] |

### cases:clash(\[never nice(beetle)\])

No.

### cases:branch(\[never nice(beetle)\], `set(c(never(struct('$md:nice', 'beetle'))), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?B3))

| ?B3 |
| --- |
| \[never nice(beetle), never green(beetle), blue(beetle)\] |

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?C3)

| ?C3 |
| --- |
| cases:open(\[never green(beetle), blue(beetle)\]) |

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?D3)

| ?D3 |
| --- |
| cases:open(\[never green(beetle), blue(beetle)\]) |

### cases:clash(\[never green(beetle)\])

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?E3)

| ?E3 |
| --- |
| cases:open(\[never green(beetle), blue(beetle)\]) |

### cases:search(`set(c(struct('$md:blue', 'beetle')))`, ?F3)

| ?F3 |
| --- |
| cases:open(\[blue(beetle)\]) |

### cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?G3)

| ?G3 |
| --- |
| cases:open(\[blue(beetle)\]) |

### cases:clash(\[blue(beetle)\])

No.

### cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?H3)

| ?H3 |
| --- |
| cases:open(\[blue(beetle)\]) |

### cases:search(set, ?I3)

| ?I3 |
| --- |
| cases:open("\[\]") |

### cases:step("\[\]", set, ?J3)

| ?J3 |
| --- |
| cases:open("\[\]") |

### cases:record(cases:open("\[\]"), \[blue(beetle)\], ?K3)

| ?K3 |
| --- |
| cases:open(\[blue(beetle)\]) |

### cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], ?L3)

| ?L3 |
| --- |
| cases:open(\[never green(beetle), blue(beetle)\]) |

### cases:record(cases:open(\[never green(beetle), blue(beetle)\]), \[never nice(beetle)\], cases:open(?M3))

| ?M3 |
| --- |
| \[never nice(beetle), never green(beetle), blue(beetle)\] |

### cases:shown(\[never nice(beetle), never green(beetle), blue(beetle)\], ?N3)

| ?N3 |
| --- |
| \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] |

### cases:settled(never beautiful(beetle))

No.

### cases:clause(never beautiful(beetle), \[never beautiful(beetle)\])

No.

### cases:settled(never visible(beetle))

No.

### cases:clause(never visible(beetle), \[never visible(beetle)\])

No.

### cases:completed(\[beautiful(beetle), visible(beetle)\], \[never nice(beetle), never green(beetle), blue(beetle)\], ?O3)

| ?O3 |
| --- |
| \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] |

### cases:shown(\[beautiful(beetle), visible(beetle), never nice(beetle), never green(beetle), blue(beetle)\], ?P3)

| ?P3 |
| --- |
| \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] |

### cases:clause(never beautiful(beetle), ?Q3)

No answers.

### cases:clause(never visible(beetle), ?Q3)

No answers.

### cases:completed("\[\]", \[beautiful(beetle), visible(beetle), never nice(beetle), never green(beetle), blue(beetle)\], ?R3)

| ?R3 |
| --- |
| \[beautiful(beetle), blue(beetle), visible(beetle), never green(beetle), never nice(beetle)\] |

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

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:relevant(green(beetle), ?S3)

| ?S3 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?T3)

| ?T3 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?U3)

| ?U3 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], ?V3)

| ?V3 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]", ?W3)

| ?W3 |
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

### cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], none)

No.

### certain blue(beetle)

No.

### cases:possible(blue(beetle))

Yes.

### cases:relevant(blue(beetle), ?X3)

| ?X3 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] |

### cases:gather(\[blue(beetle)\], \[never blue(beetle)\], ?Y3)

| ?Y3 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] |

### cases:further(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?Z3)

| ?Z3 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[nice(beetle), never green(beetle)\]\] |

### cases:gather(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], ?A4)

| ?A4 |
| --- |
| \[\[nice(beetle), never green(beetle)\]\] |

### cases:further(\[green(beetle), never nice(beetle)\], \[never blue(beetle), blue(beetle), never green(beetle)\], \[\[nice(beetle), never green(beetle)\]\], ?B4)

| ?B4 |
| --- |
| \[\[nice(beetle), never green(beetle)\]\] |

### cases:gather(\[green(beetle), never nice(beetle)\], \[never blue(beetle), blue(beetle), never green(beetle)\], ?C4)

| ?C4 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never blue(beetle), blue(beetle), never green(beetle), green(beetle), never nice(beetle)\], "\[\]", ?D4)

| ?D4 |
| --- |
| "\[\]" |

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

### cases:search(`set(c(struct('$md:green', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?E4)

| ?E4 |
| --- |
| cases:open(\[green(beetle), nice(beetle)\]) |

### cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?F4)

| ?F4 |
| --- |
| cases:open(\[green(beetle), nice(beetle)\]) |

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:nice', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?G4)

| ?G4 |
| --- |
| cases:open(\[green(beetle), nice(beetle)\]) |

### cases:search(`set(c(struct('$md:nice', 'beetle')))`, ?H4)

| ?H4 |
| --- |
| cases:open(\[nice(beetle)\]) |

### cases:step(\[nice(beetle)\], `set(c(struct('$md:nice', 'beetle')))`, ?I4)

| ?I4 |
| --- |
| cases:open(\[nice(beetle)\]) |

### cases:clash(\[nice(beetle)\])

No.

### cases:branch(\[nice(beetle)\], `set(c(struct('$md:nice', 'beetle')))`, ?J4)

| ?J4 |
| --- |
| cases:open(\[nice(beetle)\]) |

### cases:record(cases:open("\[\]"), \[nice(beetle)\], ?K4)

| ?K4 |
| --- |
| cases:open(\[nice(beetle)\]) |

### cases:record(cases:open(\[nice(beetle)\]), \[green(beetle)\], ?L4)

| ?L4 |
| --- |
| cases:open(\[green(beetle), nice(beetle)\]) |

### cases:record(cases:open(\[green(beetle), nice(beetle)\]), \[never blue(beetle)\], none)

No.
