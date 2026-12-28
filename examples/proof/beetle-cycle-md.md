# Proof in Logic Markdown

## Answers

### certain visible(?car)

| car |
| --- |
| beetle |

### certain heavy(?car)

No answers.

### open bright(?car)

| car | open case |
| --- | --- |
| beetle | blue(beetle), visible(beetle), never bright(beetle), never green(beetle) |

## Steps

### question 1(beetle)

Clause 9, line 55:

| ?car |
| --- |
| beetle |

- certain visible(beetle)

### certain visible(beetle)

Clause 55:

| `A` | `Cs` |
| --- | --- |
| visible(beetle) | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] |

- cases:possible(visible(beetle))
- cases:relevant(visible(beetle), \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])
- cases:solve(\[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], none)

### cases:possible(visible(beetle))

Clause 22, line 35:

| ?car |
| --- |
| beetle |

- cases:possible(bright(beetle))

### cases:possible(bright(beetle))

Clause 20, line 27:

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

### cases:relevant(visible(beetle), \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

Clause 39:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| visible(beetle) | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] | never visible(beetle) | ?A |

- `once(or(unify(struct('$md:visible', 'beetle'), never(never(struct('$md:visible', 'beetle')))), and(not_unify(struct('$md:visible', 'beetle'), never(A)), unify(never(struct('$md:visible', 'beetle')), never(struct('$md:visible', 'beetle'))))))`
- cases:gather(\[visible(beetle)\], \[never visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

### cases:gather(\[visible(beetle)\], \[never visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[visible(beetle)\] | \[never visible(beetle)\] | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] | `all(struct('$md:visible', 'beetle'))` | `old(never(struct('$md:visible', 'beetle')))` | ?B | ?C | ?D | ?E | ?F | ?G | ?H | ?I | ?J | ?K | ?L | ?M | ?N | ?O | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\] | `all([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))])` | ?P | ?Q | ?R | ?S | ?T | ?U | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\] | `set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))])` | ?V | ?W | ?X | ?Y | \[never visible(beetle), visible(beetle)\] | `met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'))` | ?Z | ?A1 | ?B1 | ?C1 | ?D1 | ?E1 | ?F1 | ?G1 | ?H1 | ?I1 | \[blue(beetle), bright(beetle)\] | `all(struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle'))` | ?J1 | ?K1 | ?L1 | ?M1 | ?N1 | ?O1 | \[blue(beetle), bright(beetle)\] |

- `univ(all(struct('$md:visible', 'beetle')), ['all', struct('$md:visible', 'beetle')])`
- `univ(old(never(struct('$md:visible', 'beetle'))), ['old', never(struct('$md:visible', 'beetle'))])`
- `findall_sorted(B, and(functor(all(struct('$md:visible', 'beetle')), C, D), struct('amounts:upto', D, E), arg(E, all(struct('$md:visible', 'beetle')), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(never(struct('$md:visible', 'beetle'))), L, M), struct('amounts:upto', M, N), arg(N, old(never(struct('$md:visible', 'beetle'))), O), identical(K, O)), [])), [[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- `univ(all([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]), ['all', [struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- `findall(P, and(functor(all([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]), Q, R), struct('amounts:upto', R, S), arg(S, all([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]), U), not_identical(P, U))))), [[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- `univ(set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]), ['set', [struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- `findall(F, or(and(functor(old(never(struct('$md:visible', 'beetle'))), V, W), struct('amounts:upto', W, E), arg(E, old(never(struct('$md:visible', 'beetle'))), F)), and(functor(all(struct('$md:visible', 'beetle')), X, Y), struct('amounts:upto', Y, E), arg(E, all(struct('$md:visible', 'beetle')), F))), [never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')])`
- `univ(met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')), ['met', never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')])`
- `findall_sorted(Z, and(functor(set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')), I1), identical(I1, Z)), [])), [struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')])`
- `univ(all(struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')])`
- `findall(J1, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), K1, L1), struct('amounts:upto', L1, M1), arg(M1, all(struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, all(struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), O1), not_identical(J1, O1))))), [struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')])`
- cases:further(\[blue(beetle), bright(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

### cases:further(\[blue(beetle), bright(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

Clause 42:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[bright(beetle)\] | \[never visible(beetle), visible(beetle)\] | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\] | \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] | \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] | `set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))])` | `more([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))])` | ?P1 | ?Q1 | ?R1 | ?S1 | ?T1 | ?U1 |

- cases:gather(\[blue(beetle), bright(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])
- `univ(set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]), ['set', [struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- `univ(more([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), ['more', [struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- `findall(P1, or(and(functor(set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]), P1)), and(functor(more([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), P1))), [[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))], [struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]])`

### cases:gather(\[blue(beetle), bright(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle), bright(beetle)\] | \[never visible(beetle), visible(beetle)\] | \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] | `all(struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle'))` | `old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'))` | ?V1 | ?W1 | ?X1 | ?Y1 | ?Z1 | ?A2 | ?B2 | ?C2 | ?D2 | ?E2 | ?F2 | ?G2 | ?H2 | ?I2 | \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | `all([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?J2 | ?K2 | ?L2 | ?M2 | ?N2 | ?O2 | \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | `set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?P2 | ?Q2 | ?R2 | ?S2 | \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\] | `met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle'))` | ?T2 | ?U2 | ?V2 | ?W2 | ?X2 | ?Y2 | ?Z2 | ?A3 | ?B3 | ?C3 | \[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\] | `all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')))` | ?D3 | ?E3 | ?F3 | ?G3 | ?H3 | ?I3 | \[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\] |

- `univ(all(struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')])`
- `univ(old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')), ['old', never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')])`
- `findall_sorted(V1, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), W1, X1), struct('amounts:upto', X1, Y1), arg(Y1, all(struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), Z1), struct('cases:helps', Z1, V1), univ(A2, ['c', ...V1]), findall(1, and(functor(A2, B2, C2), struct('amounts:upto', C2, D2), arg(D2, A2, E2), functor(old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')), F2, G2), struct('amounts:upto', G2, H2), arg(H2, old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')), I2), identical(E2, I2)), [])), [[struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(all([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['all', [struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(J2, and(functor(all([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), K2, L2), struct('amounts:upto', L2, M2), arg(M2, all([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), J2), once(or(eq(M2, 1), and(is(N2, sub(M2, 1)), arg(N2, all([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), O2), not_identical(J2, O2))))), [[struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(Z1, or(and(functor(old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')), P2, Q2), struct('amounts:upto', Q2, Y1), arg(Y1, old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle')), Z1)), and(functor(all(struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), R2, S2), struct('amounts:upto', S2, Y1), arg(Y1, all(struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), Z1))), [never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')])`
- `univ(met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), ['met', never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')])`
- `findall_sorted(T2, and(functor(set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), U2, V2), struct('amounts:upto', V2, Y1), arg(Y1, set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), V1), univ(A2, ['c', ...V1]), functor(A2, W2, X2), struct('amounts:upto', X2, D2), arg(D2, A2, E2), once(or(unify(E2, never(T2)), and(not_unify(E2, never(Y2)), unify(T2, never(E2))))), findall(1, and(functor(met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), Z2, A3), struct('amounts:upto', A3, B3), arg(B3, met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), C3), identical(C3, T2)), [])), [struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall(D3, and(functor(all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))), E3, F3), struct('amounts:upto', F3, G3), arg(G3, all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))), D3), once(or(eq(G3, 1), and(is(H3, sub(G3, 1)), arg(H3, all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))), I3), not_identical(D3, I3))))), [struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))])`
- cases:further(\[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

### cases:further(\[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

Clause 42:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[never blue(beetle), never bright(beetle), never green(beetle)\] | \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\] | \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] | \[\[green(beetle), never bright(beetle)\]\] | `set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | `more([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))])` | ?J3 | ?K3 | ?L3 | ?M3 | ?N3 | ?O3 |

- cases:gather(\[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\], \[\[green(beetle), never bright(beetle)\]\])
- `univ(set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(more([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- `findall(J3, or(and(functor(set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), J3)), and(functor(more([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), N3, O3), struct('amounts:upto', O3, M3), arg(M3, more([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), J3))), [[struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]])`

### cases:gather(\[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\], \[\[green(beetle), never bright(beetle)\]\])

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\] | \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\] | \[\[green(beetle), never bright(beetle)\]\] | `all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')))` | `old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle'))` | ?P3 | ?Q3 | ?R3 | ?S3 | ?T3 | ?U3 | ?V3 | ?W3 | ?X3 | ?Y3 | ?Z3 | ?A4 | ?B4 | ?C4 | \[\[green(beetle), never bright(beetle)\], \[green(beetle), never bright(beetle)\]\] | `all([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))])` | ?D4 | ?E4 | ?F4 | ?G4 | ?H4 | ?I4 | \[\[green(beetle), never bright(beetle)\]\] | `set([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))])` | ?J4 | ?K4 | ?L4 | ?M4 | \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle), green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\] | `met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')))` | ?N4 | ?O4 | ?P4 | ?Q4 | ?R4 | ?S4 | ?T4 | ?U4 | ?V4 | ?W4 | "\[\]" | all | ?X4 | ?Y4 | ?Z4 | ?A5 | ?B5 | ?C5 | "\[\]" |

- `univ(all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), ['old', never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')])`
- `findall_sorted(P3, and(functor(all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))), Q3, R3), struct('amounts:upto', R3, S3), arg(S3, all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))), T3), struct('cases:helps', T3, P3), univ(U3, ['c', ...P3]), findall(1, and(functor(U3, V3, W3), struct('amounts:upto', W3, X3), arg(X3, U3, Y3), functor(old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), Z3, A4), struct('amounts:upto', A4, B4), arg(B4, old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), C4), identical(Y3, C4)), [])), [[struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- `univ(all([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), ['all', [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- `findall(D4, and(functor(all([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), E4, F4), struct('amounts:upto', F4, G4), arg(G4, all([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), D4), once(or(eq(G4, 1), and(is(H4, sub(G4, 1)), arg(H4, all([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), I4), not_identical(D4, I4))))), [[struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- `univ(set([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- `findall(T3, or(and(functor(old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), J4, K4), struct('amounts:upto', K4, S3), arg(S3, old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle')), T3)), and(functor(all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))), L4, M4), struct('amounts:upto', M4, S3), arg(S3, all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))), T3))), [never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))), ['met', never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall_sorted(N4, and(functor(set([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), O4, P4), struct('amounts:upto', P4, S3), arg(S3, set([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), P3), univ(U3, ['c', ...P3]), functor(U3, Q4, R4), struct('amounts:upto', R4, X3), arg(X3, U3, Y3), once(or(unify(Y3, never(N4)), and(not_unify(Y3, never(S4)), unify(N4, never(Y3))))), findall(1, and(functor(met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))), T4, U4), struct('amounts:upto', U4, V4), arg(V4, met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))), W4), identical(W4, N4)), [])), [])`
- `univ('all', ['all'])`
- `findall(X4, and(functor('all', Y4, Z4), struct('amounts:upto', Z4, A5), arg(A5, 'all', X4), once(or(eq(A5, 1), and(is(B5, sub(A5, 1)), arg(B5, 'all', C5), not_identical(X4, C5))))), [])`
- cases:further("\[\]", \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle), green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], \[\[green(beetle), never bright(beetle)\]\], \[\[green(beetle), never bright(beetle)\]\])

### cases:possible(blue(beetle))

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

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

### cases:clause(bright(beetle), \[bright(beetle), never green(beetle)\])

Clause 20, line 27:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[bright(beetle), never green(beetle)\])

Clause 20, line 27:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(green(beetle), \[green(beetle), never bright(beetle)\])

Clause 21, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(bright(beetle))

### cases:clause(never bright(beetle), \[green(beetle), never bright(beetle)\])

Clause 21, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(bright(beetle))

### cases:clause(visible(beetle), \[visible(beetle), never bright(beetle)\])

Clause 22, line 35:

| ?car |
| --- |
| beetle |

- cases:possible(bright(beetle))

### cases:clause(never bright(beetle), \[visible(beetle), never bright(beetle)\])

Clause 22, line 35:

| ?car |
| --- |
| beetle |

- cases:possible(bright(beetle))

### cases:clause(visible(beetle), \[visible(beetle), never blue(beetle)\])

Clause 23, line 39:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(never blue(beetle), \[visible(beetle), never blue(beetle)\])

Clause 23, line 39:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### question 3(beetle, \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

Clause 13, line 57:

| ?car | `V1` |
| --- | --- |
| beetle | \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] |

- open bright(beetle)

### open bright(beetle)

Clause 57:

| `A` | `Case` | `Cs` | `Ls` |
| --- | --- | --- | --- |
| bright(beetle) | \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] | \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | \[never bright(beetle), never green(beetle), blue(beetle)\] |

- cases:possible(bright(beetle))
- cases:relevant(bright(beetle), \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(\[never bright(beetle), never green(beetle), blue(beetle)\]))
- cases:shown(\[never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

### cases:relevant(bright(beetle), \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 39:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| bright(beetle) | \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | never bright(beetle) | ?D5 |

- `once(or(unify(struct('$md:bright', 'beetle'), never(never(struct('$md:bright', 'beetle')))), and(not_unify(struct('$md:bright', 'beetle'), never(D5)), unify(never(struct('$md:bright', 'beetle')), never(struct('$md:bright', 'beetle'))))))`
- cases:gather(\[bright(beetle)\], \[never bright(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[bright(beetle)\], \[never bright(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[bright(beetle)\] | \[never bright(beetle)\] | \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | `all(struct('$md:bright', 'beetle'))` | `old(never(struct('$md:bright', 'beetle')))` | ?E5 | ?F5 | ?G5 | ?H5 | ?I5 | ?J5 | ?K5 | ?L5 | ?M5 | ?N5 | ?O5 | ?P5 | ?Q5 | ?R5 | \[\[bright(beetle), never green(beetle)\]\] | `all([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?S5 | ?T5 | ?U5 | ?V5 | ?W5 | ?X5 | \[\[bright(beetle), never green(beetle)\]\] | `set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?Y5 | ?Z5 | ?A6 | ?B6 | \[never bright(beetle), bright(beetle)\] | `met(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'))` | ?C6 | ?D6 | ?E6 | ?F6 | ?G6 | ?H6 | ?I6 | ?J6 | ?K6 | ?L6 | \[green(beetle)\] | `all(struct('$md:green', 'beetle'))` | ?M6 | ?N6 | ?O6 | ?P6 | ?Q6 | ?R6 | \[green(beetle)\] |

- `univ(all(struct('$md:bright', 'beetle')), ['all', struct('$md:bright', 'beetle')])`
- `univ(old(never(struct('$md:bright', 'beetle'))), ['old', never(struct('$md:bright', 'beetle'))])`
- `findall_sorted(E5, and(functor(all(struct('$md:bright', 'beetle')), F5, G5), struct('amounts:upto', G5, H5), arg(H5, all(struct('$md:bright', 'beetle')), I5), struct('cases:helps', I5, E5), univ(J5, ['c', ...E5]), findall(1, and(functor(J5, K5, L5), struct('amounts:upto', L5, M5), arg(M5, J5, N5), functor(old(never(struct('$md:bright', 'beetle'))), O5, P5), struct('amounts:upto', P5, Q5), arg(Q5, old(never(struct('$md:bright', 'beetle'))), R5), identical(N5, R5)), [])), [[struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(all([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]), ['all', [struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(S5, and(functor(all([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]), T5, U5), struct('amounts:upto', U5, V5), arg(V5, all([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]), S5), once(or(eq(V5, 1), and(is(W5, sub(V5, 1)), arg(W5, all([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]), X5), not_identical(S5, X5))))), [[struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(I5, or(and(functor(old(never(struct('$md:bright', 'beetle'))), Y5, Z5), struct('amounts:upto', Z5, H5), arg(H5, old(never(struct('$md:bright', 'beetle'))), I5)), and(functor(all(struct('$md:bright', 'beetle')), A6, B6), struct('amounts:upto', B6, H5), arg(H5, all(struct('$md:bright', 'beetle')), I5))), [never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle')])`
- `univ(met(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle')), ['met', never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle')])`
- `findall_sorted(C6, and(functor(set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]), D6, E6), struct('amounts:upto', E6, H5), arg(H5, set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]), E5), univ(J5, ['c', ...E5]), functor(J5, F6, G6), struct('amounts:upto', G6, M5), arg(M5, J5, N5), once(or(unify(N5, never(C6)), and(not_unify(N5, never(H6)), unify(C6, never(N5))))), findall(1, and(functor(met(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle')), I6, J6), struct('amounts:upto', J6, K6), arg(K6, met(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle')), L6), identical(L6, C6)), [])), [struct('$md:green', 'beetle')])`
- `univ(all(struct('$md:green', 'beetle')), ['all', struct('$md:green', 'beetle')])`
- `findall(M6, and(functor(all(struct('$md:green', 'beetle')), N6, O6), struct('amounts:upto', O6, P6), arg(P6, all(struct('$md:green', 'beetle')), M6), once(or(eq(P6, 1), and(is(Q6, sub(P6, 1)), arg(Q6, all(struct('$md:green', 'beetle')), R6), not_identical(M6, R6))))), [struct('$md:green', 'beetle')])`
- cases:further(\[green(beetle)\], \[never bright(beetle), bright(beetle)\], \[\[bright(beetle), never green(beetle)\]\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:further(\[green(beetle)\], \[never bright(beetle), bright(beetle)\], \[\[bright(beetle), never green(beetle)\]\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 42:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | "\[\]" | \[never bright(beetle), bright(beetle)\] | \[\[bright(beetle), never green(beetle)\]\] | \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\]\] | `set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))])` | `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?S6 | ?T6 | ?U6 | ?V6 | ?W6 | ?X6 |

- cases:gather(\[green(beetle)\], \[never bright(beetle), bright(beetle)\], \[\[green(beetle), blue(beetle)\]\])
- `univ(set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(S6, or(and(functor(set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]), T6, U6), struct('amounts:upto', U6, V6), arg(V6, set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]), S6)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), W6, X6), struct('amounts:upto', X6, V6), arg(V6, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), S6))), [[struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[green(beetle)\], \[never bright(beetle), bright(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[green(beetle)\] | \[never bright(beetle), bright(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | `all(struct('$md:green', 'beetle'))` | `old(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'))` | ?Y6 | ?Z6 | ?A7 | ?B7 | ?C7 | ?D7 | ?E7 | ?F7 | ?G7 | ?H7 | ?I7 | ?J7 | ?K7 | ?L7 | \[\[green(beetle), blue(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?M7 | ?N7 | ?O7 | ?P7 | ?Q7 | ?R7 | \[\[green(beetle), blue(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?S7 | ?T7 | ?U7 | ?V7 | \[never bright(beetle), bright(beetle), green(beetle)\] | `met(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'))` | ?W7 | ?X7 | ?Y7 | ?Z7 | ?A8 | ?B8 | ?C8 | ?D8 | ?E8 | ?F8 | \[never blue(beetle), never green(beetle)\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?G8 | ?H8 | ?I8 | ?J8 | ?K8 | ?L8 | \[never blue(beetle), never green(beetle)\] |

- `univ(all(struct('$md:green', 'beetle')), ['all', struct('$md:green', 'beetle')])`
- `univ(old(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle')), ['old', never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle')])`
- `findall_sorted(Y6, and(functor(all(struct('$md:green', 'beetle')), Z6, A7), struct('amounts:upto', A7, B7), arg(B7, all(struct('$md:green', 'beetle')), C7), struct('cases:helps', C7, Y6), univ(D7, ['c', ...Y6]), findall(1, and(functor(D7, E7, F7), struct('amounts:upto', F7, G7), arg(G7, D7, H7), functor(old(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle')), I7, J7), struct('amounts:upto', J7, K7), arg(K7, old(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle')), L7), identical(H7, L7)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(M7, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), N7, O7), struct('amounts:upto', O7, P7), arg(P7, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), M7), once(or(eq(P7, 1), and(is(Q7, sub(P7, 1)), arg(Q7, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), R7), not_identical(M7, R7))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(C7, or(and(functor(old(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle')), S7, T7), struct('amounts:upto', T7, B7), arg(B7, old(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle')), C7)), and(functor(all(struct('$md:green', 'beetle')), U7, V7), struct('amounts:upto', V7, B7), arg(B7, all(struct('$md:green', 'beetle')), C7))), [never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle')])`
- `univ(met(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle')), ['met', never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle')])`
- `findall_sorted(W7, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), X7, Y7), struct('amounts:upto', Y7, B7), arg(B7, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), Y6), univ(D7, ['c', ...Y6]), functor(D7, Z7, A8), struct('amounts:upto', A8, G7), arg(G7, D7, H7), once(or(unify(H7, never(W7)), and(not_unify(H7, never(B8)), unify(W7, never(H7))))), findall(1, and(functor(met(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle')), C8, D8), struct('amounts:upto', D8, E8), arg(E8, met(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle')), F8), identical(F8, W7)), [])), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall(G8, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), H8, I8), struct('amounts:upto', I8, J8), arg(J8, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), G8), once(or(eq(J8, 1), and(is(K8, sub(J8, 1)), arg(K8, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), L8), not_identical(G8, L8))))), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- cases:further(\[never blue(beetle), never green(beetle)\], \[never bright(beetle), bright(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle)\], \[never bright(beetle), bright(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

Clause 42:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | \[never green(beetle)\] | \[never bright(beetle), bright(beetle), green(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\]\] | "\[\]" | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | more | ?M8 | ?N8 | ?O8 | ?P8 | ?Q8 | ?R8 |

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never bright(beetle), bright(beetle), green(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(M8, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), N8, O8), struct('amounts:upto', O8, P8), arg(P8, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), M8)), and(functor('more', Q8, R8), struct('amounts:upto', R8, P8), arg(P8, 'more', M8))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never bright(beetle), bright(beetle), green(beetle)\], "\[\]")

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle), never green(beetle)\] | \[never bright(beetle), bright(beetle), green(beetle)\] | "\[\]" | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | `old(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'))` | ?S8 | ?T8 | ?U8 | ?V8 | ?W8 | ?X8 | ?Y8 | ?Z8 | ?A9 | ?B9 | ?C9 | ?D9 | ?E9 | ?F9 | "\[\]" | all | ?G9 | ?H9 | ?I9 | ?J9 | ?K9 | ?L9 | "\[\]" | set | ?M9 | ?N9 | ?O9 | ?P9 | \[never bright(beetle), bright(beetle), green(beetle), never blue(beetle), never green(beetle)\] | `met(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?Q9 | ?R9 | ?S9 | ?T9 | ?U9 | ?V9 | ?W9 | ?X9 | ?Y9 | ?Z9 | "\[\]" | all | ?A10 | ?B10 | ?C10 | ?D10 | ?E10 | ?F10 | "\[\]" |

- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(old(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle')), ['old', never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle')])`
- `findall_sorted(S8, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), T8, U8), struct('amounts:upto', U8, V8), arg(V8, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), W8), struct('cases:helps', W8, S8), univ(X8, ['c', ...S8]), findall(1, and(functor(X8, Y8, Z8), struct('amounts:upto', Z8, A9), arg(A9, X8, B9), functor(old(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle')), C9, D9), struct('amounts:upto', D9, E9), arg(E9, old(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle')), F9), identical(B9, F9)), [])), [])`
- `univ('all', ['all'])`
- `findall(G9, and(functor('all', H9, I9), struct('amounts:upto', I9, J9), arg(J9, 'all', G9), once(or(eq(J9, 1), and(is(K9, sub(J9, 1)), arg(K9, 'all', L9), not_identical(G9, L9))))), [])`
- `univ('set', ['set'])`
- `findall(W8, or(and(functor(old(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle')), M9, N9), struct('amounts:upto', N9, V8), arg(V8, old(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle')), W8)), and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), O9, P9), struct('amounts:upto', P9, V8), arg(V8, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), W8))), [never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(met(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['met', never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall_sorted(Q9, and(functor('set', R9, S9), struct('amounts:upto', S9, V8), arg(V8, 'set', S8), univ(X8, ['c', ...S8]), functor(X8, T9, U9), struct('amounts:upto', U9, A9), arg(A9, X8, B9), once(or(unify(B9, never(Q9)), and(not_unify(B9, never(V9)), unify(Q9, never(B9))))), findall(1, and(functor(met(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), W9, X9), struct('amounts:upto', X9, Y9), arg(Y9, met(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), Z9), identical(Z9, Q9)), [])), [])`
- `univ('all', ['all'])`
- `findall(A10, and(functor('all', B10, C10), struct('amounts:upto', C10, D10), arg(D10, 'all', A10), once(or(eq(D10, 1), and(is(E10, sub(D10, 1)), arg(E10, 'all', F10), not_identical(A10, F10))))), [])`
- cases:further("\[\]", \[never bright(beetle), bright(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]", "\[\]")

### cases:shown(\[never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

Clause 59:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never bright(beetle), never green(beetle), blue(beetle)\] | \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] | `old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))` | ?G10 | ?H10 | ?I10 | ?J10 | ?K10 | ?L10 | ?M10 | ?N10 | ?O10 | ?P10 | ?Q10 | ?R10 | ?S10 | ?T10 | ?U10 | ?V10 | ?W10 | ?X10 | ?Y10 | ?Z10 | ?A11 | ?B11 | ?C11 | ?D11 | ?E11 | ?F11 | \[visible(beetle)\] | `all(struct('$md:visible', 'beetle'))` | ?G11 | ?H11 | ?I11 | ?J11 | ?K11 | ?L11 | \[visible(beetle)\] |

- `univ(old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall_sorted(G10, and(functor(old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), H10, I10), struct('amounts:upto', I10, J10), arg(J10, old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), K10), once(or(unify(K10, never(L10)), and(not_unify(K10, never(M10)), unify(L10, never(K10))))), struct('cases:clause', L10, N10), univ(O10, ['c', ...N10]), functor(O10, P10, Q10), struct('amounts:upto', Q10, R10), arg(R10, O10, G10), findall(1, and(functor(old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), S10, T10), struct('amounts:upto', T10, U10), arg(U10, old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), V10), identical(V10, G10)), []), findall(1, and(functor(O10, W10, X10), struct('amounts:upto', X10, Y10), arg(Y10, O10, Z10), not_identical(Z10, G10), once(or(unify(Z10, never(A11)), and(not_unify(Z10, never(B11)), unify(A11, never(Z10))))), findall(1, and(functor(old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), C11, D11), struct('amounts:upto', D11, E11), arg(E11, old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), F11), identical(F11, A11)), []), not(struct('cases:settled', A11))), [])), [struct('$md:visible', 'beetle')])`
- `univ(all(struct('$md:visible', 'beetle')), ['all', struct('$md:visible', 'beetle')])`
- `findall(G11, and(functor(all(struct('$md:visible', 'beetle')), H11, I11), struct('amounts:upto', I11, J11), arg(J11, all(struct('$md:visible', 'beetle')), G11), once(or(eq(J11, 1), and(is(K11, sub(J11, 1)), arg(K11, all(struct('$md:visible', 'beetle')), L11), not_identical(G11, L11))))), [struct('$md:visible', 'beetle')])`
- cases:completed(\[visible(beetle)\], \[never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

### cases:completed(\[visible(beetle)\], \[never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

Clause 61:

| `K` | `Ks` | `Ls` | `Case` | `New` | `Old` | `L` | `_#0` | `Arity150` | `I` | `_#1` | `Arity151` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| visible(beetle) | "\[\]" | \[never bright(beetle), never green(beetle), blue(beetle)\] | \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] | `struct('new', struct('$md:visible', 'beetle'))` | `old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))` | ?M11 | ?N11 | ?O11 | ?P11 | ?Q11 | ?R11 | \[visible(beetle), never bright(beetle), never green(beetle), blue(beetle)\] |

- `univ(struct('new', struct('$md:visible', 'beetle')), ['new', struct('$md:visible', 'beetle')])`
- `univ(old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall(M11, or(and(functor(struct('new', struct('$md:visible', 'beetle')), N11, O11), struct('amounts:upto', O11, P11), arg(P11, struct('new', struct('$md:visible', 'beetle')), M11)), and(functor(old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), Q11, R11), struct('amounts:upto', R11, P11), arg(P11, old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), M11))), [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- cases:shown(\[visible(beetle), never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

### cases:shown(\[visible(beetle), never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

Clause 59:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[visible(beetle), never bright(beetle), never green(beetle), blue(beetle)\] | \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] | `old(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))` | ?S11 | ?T11 | ?U11 | ?V11 | ?W11 | ?X11 | ?Y11 | ?Z11 | ?A12 | ?B12 | ?C12 | ?D12 | ?E12 | ?F12 | ?G12 | ?H12 | ?I12 | ?J12 | ?K12 | ?L12 | ?M12 | ?N12 | ?O12 | ?P12 | ?Q12 | ?R12 | "\[\]" | all | ?S12 | ?T12 | ?U12 | ?V12 | ?W12 | ?X12 | "\[\]" |

- `univ(old(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall_sorted(S11, and(functor(old(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), T11, U11), struct('amounts:upto', U11, V11), arg(V11, old(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), W11), once(or(unify(W11, never(X11)), and(not_unify(W11, never(Y11)), unify(X11, never(W11))))), struct('cases:clause', X11, Z11), univ(A12, ['c', ...Z11]), functor(A12, B12, C12), struct('amounts:upto', C12, D12), arg(D12, A12, S11), findall(1, and(functor(old(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), E12, F12), struct('amounts:upto', F12, G12), arg(G12, old(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), H12), identical(H12, S11)), []), findall(1, and(functor(A12, I12, J12), struct('amounts:upto', J12, K12), arg(K12, A12, L12), not_identical(L12, S11), once(or(unify(L12, never(M12)), and(not_unify(L12, never(N12)), unify(M12, never(L12))))), findall(1, and(functor(old(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), O12, P12), struct('amounts:upto', P12, Q12), arg(Q12, old(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), R12), identical(R12, M12)), []), not(struct('cases:settled', M12))), [])), [])`
- `univ('all', ['all'])`
- `findall(S12, and(functor('all', T12, U12), struct('amounts:upto', U12, V12), arg(V12, 'all', S12), once(or(eq(V12, 1), and(is(W12, sub(V12, 1)), arg(W12, 'all', X12), not_identical(S12, X12))))), [])`
- cases:completed("\[\]", \[visible(beetle), never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

## Derived facts

### question 1(?Y12)

| ?Y12 |
| --- |
| beetle |

### cases:possible(?Y12)

| ?Y12 |
| --- |
| green(beetle) |
| blue(beetle) |
| bright(beetle) |
| visible(beetle) |

### cases:clause(?Y12, ?Z12)

| ?Y12 | ?Z12 |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| bright(beetle) | \[bright(beetle), never green(beetle)\] |
| never green(beetle) | \[bright(beetle), never green(beetle)\] |
| green(beetle) | \[green(beetle), never bright(beetle)\] |
| never bright(beetle) | \[green(beetle), never bright(beetle)\] |
| visible(beetle) | \[visible(beetle), never bright(beetle)\] |
| never bright(beetle) | \[visible(beetle), never bright(beetle)\] |
| visible(beetle) | \[visible(beetle), never blue(beetle)\] |
| never blue(beetle) | \[visible(beetle), never blue(beetle)\] |

### bright(?Y12)

No answers.

### green(?Y12)

No answers.

### visible(?Y12)

No answers.

### cases:denial(?Y12)

No answers.

### question 2(?Y12)

No answers.

### heavy(?Y12)

No answers.

### large(?Y12)

No answers.

### question 3(?Y12, ?Z12)

| ?Y12 | ?Z12 |
| --- | --- |
| beetle | \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] |

## Calls

### question 1(?A)

| ?A |
| --- |
| beetle |

### certain visible(?B)

| ?B |
| --- |
| beetle |

### cases:possible(visible(?C))

| ?C |
| --- |
| beetle |

### cases:relevant(visible(beetle), ?D)

| ?D |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] |

### cases:gather(\[visible(beetle)\], \[never visible(beetle)\], ?E)

| ?E |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] |

### amounts:upto(1, ?F)

| ?F |
| --- |
| 1 |

### cases:helps(visible(beetle), ?G)

| ?G |
| --- |
| \[visible(beetle), never bright(beetle)\] |
| \[visible(beetle), never blue(beetle)\] |

### cases:settled(visible(beetle))

No.

### cases:clause(visible(beetle), \[visible(beetle)\])

No.

### cases:clause(visible(beetle), ?H)

| ?H |
| --- |
| \[visible(beetle), never bright(beetle)\] |
| \[visible(beetle), never blue(beetle)\] |

### amounts:upto(2, ?I)

| ?I |
| --- |
| 1 |
| 2 |

### cases:settled(never bright(beetle))

No.

### cases:clause(never bright(beetle), \[never bright(beetle)\])

No.

### cases:clause(bright(beetle), ?_9)

| ?_9 |
| --- |
| \[bright(beetle), never green(beetle)\] |

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_9)

| ?_9 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:further(\[blue(beetle), bright(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\], ?K)

| ?K |
| --- |
| \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] |

### cases:gather(\[blue(beetle), bright(beetle)\], \[never visible(beetle), visible(beetle)\], ?L)

| ?L |
| --- |
| \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] |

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
| \[bright(beetle), never green(beetle)\] |

### cases:helps(bright(beetle), ?M)

| ?M |
| --- |
| \[bright(beetle), never green(beetle)\] |

### cases:settled(bright(beetle))

No.

### cases:clause(bright(beetle), \[bright(beetle)\])

No.

### cases:clause(bright(beetle), ?P)

| ?P |
| --- |
| \[bright(beetle), never green(beetle)\] |

### cases:settled(never green(beetle))

No.

### cases:clause(never green(beetle), \[never green(beetle)\])

No.

### cases:clause(green(beetle), ?_16)

| ?_16 |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[green(beetle), never bright(beetle)\] |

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

### cases:further(\[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?T)

| ?T |
| --- |
| \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] |

### cases:gather(\[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\], ?U)

| ?U |
| --- |
| \[\[green(beetle), never bright(beetle)\]\] |

### cases:helps(green(beetle), ?V)

| ?V |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[green(beetle), never bright(beetle)\] |

### cases:clause(green(beetle), ?W)

| ?W |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[green(beetle), never bright(beetle)\] |

### cases:clause(never blue(beetle), ?_23)

| ?_23 |
| --- |
| \[visible(beetle), never blue(beetle)\] |

### cases:helps(never blue(beetle), ?V)

No answers.

### cases:clause(never blue(beetle), ?Y)

| ?Y |
| --- |
| \[visible(beetle), never blue(beetle)\] |

### cases:clause(never visible(beetle), ?_25)

No answers.

### cases:helps(never bright(beetle), ?V)

| ?V |
| --- |
| \[green(beetle), never bright(beetle)\] |

### cases:clause(never bright(beetle), ?A1)

| ?A1 |
| --- |
| \[green(beetle), never bright(beetle)\] |
| \[visible(beetle), never bright(beetle)\] |

### cases:helps(never green(beetle), ?V)

| ?V |
| --- |
| \[bright(beetle), never green(beetle)\] |

### cases:clause(never green(beetle), ?B1)

| ?B1 |
| --- |
| \[bright(beetle), never green(beetle)\] |

### cases:clause(never bright(beetle), ?_28)

| ?_28 |
| --- |
| \[green(beetle), never bright(beetle)\] |
| \[visible(beetle), never bright(beetle)\] |

### amounts:upto(8, ?D1)

| ?D1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |

### amounts:upto(7, ?E1)

| ?E1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |

### amounts:upto(6, ?F1)

| ?F1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |

### amounts:upto(5, ?G1)

| ?G1 |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |

### amounts:upto(0, ?H1)

No answers.

### cases:further("\[\]", \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle), green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], \[\[green(beetle), never bright(beetle)\]\], ?I1)

| ?I1 |
| --- |
| \[\[green(beetle), never bright(beetle)\]\] |

### cases:solve(\[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:visible', 'beetle'))), c(struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, none)

Yes.

### cases:step(\[never visible(beetle)\], `set(c(never(struct('$md:visible', 'beetle'))), c(struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, none)

Yes.

### cases:clash(\[never visible(beetle)\])

No.

### cases:branch(\[never visible(beetle)\], `set(c(never(struct('$md:visible', 'beetle'))), c(struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, ?J1)

| ?J1 |
| --- |
| none |

### cases:step(\[never blue(beetle), never bright(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, ?K1)

| ?K1 |
| --- |
| none |

### cases:clash(\[never blue(beetle), never bright(beetle)\])

No.

### cases:branch(\[never blue(beetle), never bright(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, ?L1)

| ?L1 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle')))`, ?M1)

| ?M1 |
| --- |
| none |

### cases:step(\[green(beetle), never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle')))`, ?N1)

| ?N1 |
| --- |
| none |

### cases:clash(\[green(beetle), never green(beetle)\])

Yes.

### cases:record(none, \[never blue(beetle), never bright(beetle)\], ?O1)

| ?O1 |
| --- |
| none |

### cases:record(none, \[never visible(beetle)\], none)

Yes.

### cases:possible(green(?P1))

| ?P1 |
| --- |
| beetle |

### cases:possible(bright(?Q1))

| ?Q1 |
| --- |
| beetle |

### cases:possible(blue(?R1))

| ?R1 |
| --- |
| beetle |

### bright(?S1)

No answers.

### green(?T1)

No answers.

### visible(?U1)

No answers.

### question 2(?V1)

No answers.

### certain heavy(?W1)

No answers.

### cases:possible(heavy(?X1))

No answers.

### heavy(?Y1)

No answers.

### large(?Z1)

No answers.

### question 3(?A2, ?B2)

| ?A2 | ?B2 |
| --- | --- |
| beetle | \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] |

### `open_case(struct('$md:bright', C2), D2)`

| ?C2 | ?D2 |
| --- | --- |
| beetle | \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] |

### cases:relevant(bright(beetle), ?E2)

| ?E2 |
| --- |
| \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:gather(\[bright(beetle)\], \[never bright(beetle)\], ?F2)

| ?F2 |
| --- |
| \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:further(\[green(beetle)\], \[never bright(beetle), bright(beetle)\], \[\[bright(beetle), never green(beetle)\]\], ?G2)

| ?G2 |
| --- |
| \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:gather(\[green(beetle)\], \[never bright(beetle), bright(beetle)\], ?H2)

| ?H2 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:further(\[never blue(beetle), never green(beetle)\], \[never bright(beetle), bright(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?I2)

| ?I2 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never bright(beetle), bright(beetle), green(beetle)\], ?J2)

| ?J2 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never bright(beetle), bright(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]", ?K2)

| ?K2 |
| --- |
| "\[\]" |

### cases:solve(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(?L2))

| ?L2 |
| --- |
| \[never bright(beetle), never green(beetle), blue(beetle)\] |

### cases:search(`set(c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?M2))

| ?M2 |
| --- |
| \[never bright(beetle), never green(beetle), blue(beetle)\] |

### cases:step(\[never bright(beetle)\], `set(c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?N2))

| ?N2 |
| --- |
| \[never bright(beetle), never green(beetle), blue(beetle)\] |

### cases:clash(\[never bright(beetle)\])

No.

### cases:branch(\[never bright(beetle)\], `set(c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?O2))

| ?O2 |
| --- |
| \[never bright(beetle), never green(beetle), blue(beetle)\] |

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?P2)

| ?P2 |
| --- |
| cases:open(\[never green(beetle), blue(beetle)\]) |

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?Q2)

| ?Q2 |
| --- |
| cases:open(\[never green(beetle), blue(beetle)\]) |

### cases:clash(\[never green(beetle)\])

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?R2)

| ?R2 |
| --- |
| cases:open(\[never green(beetle), blue(beetle)\]) |

### cases:search(`set(c(struct('$md:blue', 'beetle')))`, ?S2)

| ?S2 |
| --- |
| cases:open(\[blue(beetle)\]) |

### cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?T2)

| ?T2 |
| --- |
| cases:open(\[blue(beetle)\]) |

### cases:clash(\[blue(beetle)\])

No.

### cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?U2)

| ?U2 |
| --- |
| cases:open(\[blue(beetle)\]) |

### cases:search(set, ?V2)

| ?V2 |
| --- |
| cases:open("\[\]") |

### cases:step("\[\]", set, ?W2)

| ?W2 |
| --- |
| cases:open("\[\]") |

### cases:record(cases:open("\[\]"), \[blue(beetle)\], ?X2)

| ?X2 |
| --- |
| cases:open(\[blue(beetle)\]) |

### cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], ?Y2)

| ?Y2 |
| --- |
| cases:open(\[never green(beetle), blue(beetle)\]) |

### cases:record(cases:open(\[never green(beetle), blue(beetle)\]), \[never bright(beetle)\], cases:open(?Z2))

| ?Z2 |
| --- |
| \[never bright(beetle), never green(beetle), blue(beetle)\] |

### cases:shown(\[never bright(beetle), never green(beetle), blue(beetle)\], ?A3)

| ?A3 |
| --- |
| \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] |

### cases:settled(never visible(beetle))

No.

### cases:clause(never visible(beetle), \[never visible(beetle)\])

No.

### cases:completed(\[visible(beetle)\], \[never bright(beetle), never green(beetle), blue(beetle)\], ?B3)

| ?B3 |
| --- |
| \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] |

### cases:shown(\[visible(beetle), never bright(beetle), never green(beetle), blue(beetle)\], ?C3)

| ?C3 |
| --- |
| \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] |

### cases:clause(never visible(beetle), ?D3)

No answers.

### cases:completed("\[\]", \[visible(beetle), never bright(beetle), never green(beetle), blue(beetle)\], ?E3)

| ?E3 |
| --- |
| \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\] |

### certain visible(beetle)

Yes.

### cases:possible(visible(beetle))

Yes.

### certain bright(beetle)

No.

### cases:possible(bright(beetle))

Yes.

### cases:solve(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:step(\[never bright(beetle)\], `set(c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:branch(\[never bright(beetle)\], `set(c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

No.

### cases:record(cases:open(\[never green(beetle), blue(beetle)\]), \[never bright(beetle)\], none)

No.

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:relevant(green(beetle), ?F3)

| ?F3 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] |

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?G3)

| ?G3 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] |

### cases:further(\[bright(beetle), never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], ?H3)

| ?H3 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\] |

### cases:gather(\[bright(beetle), never blue(beetle)\], \[never green(beetle), green(beetle)\], ?I3)

| ?I3 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never green(beetle), green(beetle), bright(beetle), never blue(beetle)\], "\[\]", ?J3)

| ?J3 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, none)

No.

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, none)

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, none)

No.

### cases:search(`set(c(struct('$md:blue', 'beetle')), c(never(struct('$md:bright', 'beetle'))))`, ?K3)

| ?K3 |
| --- |
| cases:open(\[blue(beetle), never bright(beetle)\]) |

### cases:step(\[blue(beetle), never bright(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(never(struct('$md:bright', 'beetle'))))`, ?L3)

| ?L3 |
| --- |
| cases:open(\[blue(beetle), never bright(beetle)\]) |

### cases:clash(\[blue(beetle), never bright(beetle)\])

No.

### cases:branch(\[blue(beetle), never bright(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(never(struct('$md:bright', 'beetle'))))`, ?M3)

| ?M3 |
| --- |
| cases:open(\[blue(beetle), never bright(beetle)\]) |

### cases:record(cases:open("\[\]"), \[blue(beetle), never bright(beetle)\], ?N3)

| ?N3 |
| --- |
| cases:open(\[blue(beetle), never bright(beetle)\]) |

### cases:record(cases:open(\[blue(beetle), never bright(beetle)\]), \[never green(beetle)\], none)

No.

### certain large(beetle)

No.

### cases:possible(large(beetle))

No.

### large(beetle)

No.

### certain heavy(beetle)

No.

### cases:possible(heavy(beetle))

No.

### heavy(beetle)

No.
