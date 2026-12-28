# Proof in Logic Markdown

## Answers

### certain accounted\_for(?car)

| car |
| --- |
| beetle |

### open green(?car)

| car | open case |
| --- | --- |
| beetle | accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle) |

### open inspect(?car)

| car | open case |
| --- | --- |
| beetle | accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle) |

## Steps

### question 1(beetle)

Clause 7, line 48:

| ?car |
| --- |
| beetle |

- certain accounted\_for(beetle)

### certain accounted\_for(beetle)

Clause 53:

| `A` | `Cs` |
| --- | --- |
| accounted\_for(beetle) | \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] |

- cases:possible(accounted\_for(beetle))
- cases:relevant(accounted\_for(beetle), \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])
- cases:solve(\[\[never accounted\_for(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], none)

### cases:possible(accounted\_for(beetle))

Clause 18, line 38:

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

### cases:relevant(accounted\_for(beetle), \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

Clause 37:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| accounted\_for(beetle) | \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | never accounted\_for(beetle) | ?A |

- `once(or(unify(struct('$md:accounted_for', 'beetle'), never(never(struct('$md:accounted_for', 'beetle')))), and(not_unify(struct('$md:accounted_for', 'beetle'), never(A)), unify(never(struct('$md:accounted_for', 'beetle')), never(struct('$md:accounted_for', 'beetle'))))))`
- cases:gather(\[accounted\_for(beetle)\], \[never accounted\_for(beetle)\], \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:gather(\[accounted\_for(beetle)\], \[never accounted\_for(beetle)\], \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

Clause 38:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[accounted\_for(beetle)\] | \[never accounted\_for(beetle)\] | \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | `all(struct('$md:accounted_for', 'beetle'))` | `old(never(struct('$md:accounted_for', 'beetle')))` | ?B | ?C | ?D | ?E | ?F | ?G | ?H | ?I | ?J | ?K | ?L | ?M | ?N | ?O | \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] | `all([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))])` | ?P | ?Q | ?R | ?S | ?T | ?U | \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] | `set([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))])` | ?V | ?W | ?X | ?Y | \[never accounted\_for(beetle), accounted\_for(beetle)\] | `met(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'))` | ?Z | ?A1 | ?B1 | ?C1 | ?D1 | ?E1 | ?F1 | ?G1 | ?H1 | ?I1 | \[green(beetle), inspect(beetle)\] | `all(struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'))` | ?J1 | ?K1 | ?L1 | ?M1 | ?N1 | ?O1 | \[green(beetle), inspect(beetle)\] |

- `univ(all(struct('$md:accounted_for', 'beetle')), ['all', struct('$md:accounted_for', 'beetle')])`
- `univ(old(never(struct('$md:accounted_for', 'beetle'))), ['old', never(struct('$md:accounted_for', 'beetle'))])`
- `findall_sorted(B, and(functor(all(struct('$md:accounted_for', 'beetle')), C, D), struct('amounts:upto', D, E), arg(E, all(struct('$md:accounted_for', 'beetle')), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(never(struct('$md:accounted_for', 'beetle'))), L, M), struct('amounts:upto', M, N), arg(N, old(never(struct('$md:accounted_for', 'beetle'))), O), identical(K, O)), [])), [[struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]])`
- `univ(all([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]), ['all', [struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]])`
- `findall(P, and(functor(all([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]), Q, R), struct('amounts:upto', R, S), arg(S, all([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]), U), not_identical(P, U))))), [[struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]])`
- `univ(set([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]), ['set', [struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]])`
- `findall(F, or(and(functor(old(never(struct('$md:accounted_for', 'beetle'))), V, W), struct('amounts:upto', W, E), arg(E, old(never(struct('$md:accounted_for', 'beetle'))), F)), and(functor(all(struct('$md:accounted_for', 'beetle')), X, Y), struct('amounts:upto', Y, E), arg(E, all(struct('$md:accounted_for', 'beetle')), F))), [never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle')])`
- `univ(met(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle')), ['met', never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle')])`
- `findall_sorted(Z, and(functor(set([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle')), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle')), I1), identical(I1, Z)), [])), [struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')])`
- `univ(all(struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), ['all', struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')])`
- `findall(J1, and(functor(all(struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), K1, L1), struct('amounts:upto', L1, M1), arg(M1, all(struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, all(struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), O1), not_identical(J1, O1))))), [struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')])`
- cases:further(\[green(beetle), inspect(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle)\], \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:further(\[green(beetle), inspect(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle)\], \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

Clause 40:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[inspect(beetle)\] | \[never accounted\_for(beetle), accounted\_for(beetle)\] | \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\] | \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | `set([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))])` | `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])` | ?P1 | ?Q1 | ?R1 | ?S1 | ?T1 | ?U1 |

- cases:gather(\[green(beetle), inspect(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])
- `univ(set([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]), ['set', [struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `findall(P1, or(and(functor(set([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]), P1)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), P1))), [[struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`

### cases:gather(\[green(beetle), inspect(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

Clause 38:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[green(beetle), inspect(beetle)\] | \[never accounted\_for(beetle), accounted\_for(beetle)\] | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | `all(struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'))` | `old(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'))` | ?V1 | ?W1 | ?X1 | ?Y1 | ?Z1 | ?A2 | ?B2 | ?C2 | ?D2 | ?E2 | ?F2 | ?G2 | ?H2 | ?I2 | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])` | ?J2 | ?K2 | ?L2 | ?M2 | ?N2 | ?O2 | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])` | ?P2 | ?Q2 | ?R2 | ?S2 | \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\] | `met(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'))` | ?T2 | ?U2 | ?V2 | ?W2 | ?X2 | ?Y2 | ?Z2 | ?A3 | ?B3 | ?C3 | \[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\] | `all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle')))` | ?D3 | ?E3 | ?F3 | ?G3 | ?H3 | ?I3 | \[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\] |

- `univ(all(struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), ['all', struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')])`
- `univ(old(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle')), ['old', never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle')])`
- `findall_sorted(V1, and(functor(all(struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), W1, X1), struct('amounts:upto', X1, Y1), arg(Y1, all(struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), Z1), struct('cases:helps', Z1, V1), univ(A2, ['c', ...V1]), findall(1, and(functor(A2, B2, C2), struct('amounts:upto', C2, D2), arg(D2, A2, E2), functor(old(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle')), F2, G2), struct('amounts:upto', G2, H2), arg(H2, old(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle')), I2), identical(E2, I2)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `findall(J2, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), K2, L2), struct('amounts:upto', L2, M2), arg(M2, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), J2), once(or(eq(M2, 1), and(is(N2, sub(M2, 1)), arg(N2, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), O2), not_identical(J2, O2))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `findall(Z1, or(and(functor(old(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle')), P2, Q2), struct('amounts:upto', Q2, Y1), arg(Y1, old(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle')), Z1)), and(functor(all(struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), R2, S2), struct('amounts:upto', S2, Y1), arg(Y1, all(struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), Z1))), [never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')])`
- `univ(met(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), ['met', never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')])`
- `findall_sorted(T2, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), U2, V2), struct('amounts:upto', V2, Y1), arg(Y1, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), V1), univ(A2, ['c', ...V1]), functor(A2, W2, X2), struct('amounts:upto', X2, D2), arg(D2, A2, E2), once(or(unify(E2, never(T2)), and(not_unify(E2, never(Y2)), unify(T2, never(E2))))), findall(1, and(functor(met(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), Z2, A3), struct('amounts:upto', A3, B3), arg(B3, met(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), C3), identical(C3, T2)), [])), [struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- `univ(all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))), ['all', struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- `findall(D3, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))), E3, F3), struct('amounts:upto', F3, G3), arg(G3, all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))), D3), once(or(eq(G3, 1), and(is(H3, sub(G3, 1)), arg(H3, all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))), I3), not_identical(D3, I3))))), [struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- cases:further(\[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:further(\[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

Clause 40:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\] | \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\] | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | "\[\]" | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])` | more | ?J3 | ?K3 | ?L3 | ?M3 | ?N3 | ?O3 |

- cases:gather(\[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(J3, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), J3)), and(functor('more', N3, O3), struct('amounts:upto', O3, M3), arg(M3, 'more', J3))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`

### cases:gather(\[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\], "\[\]")

Clause 38:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\] | \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\] | "\[\]" | `all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle')))` | `old(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'))` | ?P3 | ?Q3 | ?R3 | ?S3 | ?T3 | ?U3 | ?V3 | ?W3 | ?X3 | ?Y3 | ?Z3 | ?A4 | ?B4 | ?C4 | "\[\]" | all | ?D4 | ?E4 | ?F4 | ?G4 | ?H4 | ?I4 | "\[\]" | set | ?J4 | ?K4 | ?L4 | ?M4 | \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle), blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\] | `met(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle')))` | ?N4 | ?O4 | ?P4 | ?Q4 | ?R4 | ?S4 | ?T4 | ?U4 | ?V4 | ?W4 | "\[\]" | all | ?X4 | ?Y4 | ?Z4 | ?A5 | ?B5 | ?C5 | "\[\]" |

- `univ(all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))), ['all', struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- `univ(old(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), ['old', never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')])`
- `findall_sorted(P3, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))), Q3, R3), struct('amounts:upto', R3, S3), arg(S3, all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))), T3), struct('cases:helps', T3, P3), univ(U3, ['c', ...P3]), findall(1, and(functor(U3, V3, W3), struct('amounts:upto', W3, X3), arg(X3, U3, Y3), functor(old(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), Z3, A4), struct('amounts:upto', A4, B4), arg(B4, old(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), C4), identical(Y3, C4)), [])), [])`
- `univ('all', ['all'])`
- `findall(D4, and(functor('all', E4, F4), struct('amounts:upto', F4, G4), arg(G4, 'all', D4), once(or(eq(G4, 1), and(is(H4, sub(G4, 1)), arg(H4, 'all', I4), not_identical(D4, I4))))), [])`
- `univ('set', ['set'])`
- `findall(T3, or(and(functor(old(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), J4, K4), struct('amounts:upto', K4, S3), arg(S3, old(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle')), T3)), and(functor(all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))), L4, M4), struct('amounts:upto', M4, S3), arg(S3, all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))), T3))), [never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- `univ(met(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))), ['met', never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- `findall_sorted(N4, and(functor('set', O4, P4), struct('amounts:upto', P4, S3), arg(S3, 'set', P3), univ(U3, ['c', ...P3]), functor(U3, Q4, R4), struct('amounts:upto', R4, X3), arg(X3, U3, Y3), once(or(unify(Y3, never(N4)), and(not_unify(Y3, never(S4)), unify(N4, never(Y3))))), findall(1, and(functor(met(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))), T4, U4), struct('amounts:upto', U4, V4), arg(V4, met(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle'))), W4), identical(W4, N4)), [])), [])`
- `univ('all', ['all'])`
- `findall(X4, and(functor('all', Y4, Z4), struct('amounts:upto', Z4, A5), arg(A5, 'all', X4), once(or(eq(A5, 1), and(is(B5, sub(A5, 1)), arg(B5, 'all', C5), not_identical(X4, C5))))), [])`
- cases:further("\[\]", \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle), blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], "\[\]", "\[\]")

### cases:possible(blue(beetle))

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(striped(beetle))

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(inspect(beetle))

Clause 17, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(striped(beetle))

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

### cases:clause(green(beetle), \[green(beetle), striped(beetle)\])

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(striped(beetle), \[green(beetle), striped(beetle)\])

Clause 3, line 25:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

Clause 17, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(striped(beetle))

### cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

Clause 17, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(striped(beetle))

### cases:clause(never striped(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

Clause 17, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))
- cases:possible(striped(beetle))

### cases:clause(accounted\_for(beetle), \[accounted\_for(beetle), never green(beetle)\])

Clause 18, line 38:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[accounted\_for(beetle), never green(beetle)\])

Clause 18, line 38:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(accounted\_for(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

Clause 19, line 42:

| ?car |
| --- |
| beetle |

- cases:possible(inspect(beetle))

### cases:clause(never inspect(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

Clause 19, line 42:

| ?car |
| --- |
| beetle |

- cases:possible(inspect(beetle))

### question 2(beetle, \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

Clause 9, line 49:

| ?car | `V1` |
| --- | --- |
| beetle | \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] |

- open green(beetle)

### open green(beetle)

Clause 55:

| `A` | `Case` | `Cs` | `Ls` |
| --- | --- | --- | --- |
| green(beetle) | \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\] |

- cases:possible(green(beetle))
- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])
- cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], cases:open(\[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\]))
- cases:shown(\[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

### cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

Clause 37:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| green(beetle) | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | never green(beetle) | ?D5 |

- `once(or(unify(struct('$md:green', 'beetle'), never(never(struct('$md:green', 'beetle')))), and(not_unify(struct('$md:green', 'beetle'), never(D5)), unify(never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle'))))))`
- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

Clause 38:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[green(beetle)\] | \[never green(beetle)\] | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | `all(struct('$md:green', 'beetle'))` | `old(never(struct('$md:green', 'beetle')))` | ?E5 | ?F5 | ?G5 | ?H5 | ?I5 | ?J5 | ?K5 | ?L5 | ?M5 | ?N5 | ?O5 | ?P5 | ?Q5 | ?R5 | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')])` | ?S5 | ?T5 | ?U5 | ?V5 | ?W5 | ?X5 | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')])` | ?Y5 | ?Z5 | ?A6 | ?B6 | \[never green(beetle), green(beetle)\] | `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'))` | ?C6 | ?D6 | ?E6 | ?F6 | ?G6 | ?H6 | ?I6 | ?J6 | ?K6 | ?L6 | \[never blue(beetle), never striped(beetle)\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle')))` | ?M6 | ?N6 | ?O6 | ?P6 | ?Q6 | ?R6 | \[never blue(beetle), never striped(beetle)\] |

- `univ(all(struct('$md:green', 'beetle')), ['all', struct('$md:green', 'beetle')])`
- `univ(old(never(struct('$md:green', 'beetle'))), ['old', never(struct('$md:green', 'beetle'))])`
- `findall_sorted(E5, and(functor(all(struct('$md:green', 'beetle')), F5, G5), struct('amounts:upto', G5, H5), arg(H5, all(struct('$md:green', 'beetle')), I5), struct('cases:helps', I5, E5), univ(J5, ['c', ...E5]), findall(1, and(functor(J5, K5, L5), struct('amounts:upto', L5, M5), arg(M5, J5, N5), functor(old(never(struct('$md:green', 'beetle'))), O5, P5), struct('amounts:upto', P5, Q5), arg(Q5, old(never(struct('$md:green', 'beetle'))), R5), identical(N5, R5)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- `findall(S5, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), T5, U5), struct('amounts:upto', U5, V5), arg(V5, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), S5), once(or(eq(V5, 1), and(is(W5, sub(V5, 1)), arg(W5, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), X5), not_identical(S5, X5))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- `findall(I5, or(and(functor(old(never(struct('$md:green', 'beetle'))), Y5, Z5), struct('amounts:upto', Z5, H5), arg(H5, old(never(struct('$md:green', 'beetle'))), I5)), and(functor(all(struct('$md:green', 'beetle')), A6, B6), struct('amounts:upto', B6, H5), arg(H5, all(struct('$md:green', 'beetle')), I5))), [never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')])`
- `univ(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), ['met', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')])`
- `findall_sorted(C6, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), D6, E6), struct('amounts:upto', E6, H5), arg(H5, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), E5), univ(J5, ['c', ...E5]), functor(J5, F6, G6), struct('amounts:upto', G6, M5), arg(M5, J5, N5), once(or(unify(N5, never(C6)), and(not_unify(N5, never(H6)), unify(C6, never(N5))))), findall(1, and(functor(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), I6, J6), struct('amounts:upto', J6, K6), arg(K6, met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), L6), identical(L6, C6)), [])), [never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- `findall(M6, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), N6, O6), struct('amounts:upto', O6, P6), arg(P6, all(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), M6), once(or(eq(P6, 1), and(is(Q6, sub(P6, 1)), arg(Q6, all(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), R6), not_identical(M6, R6))))), [never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- cases:further(\[never blue(beetle), never striped(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:further(\[never blue(beetle), never striped(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

Clause 40:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | \[never striped(beetle)\] | \[never green(beetle), green(beetle)\] | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')])` | `more([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])` | ?S6 | ?T6 | ?U6 | ?V6 | ?W6 | ?X6 |

- cases:gather(\[never blue(beetle), never striped(beetle)\], \[never green(beetle), green(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\])
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- `univ(more([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), ['more', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `findall(S6, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), T6, U6), struct('amounts:upto', U6, V6), arg(V6, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), S6)), and(functor(more([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), W6, X6), struct('amounts:upto', X6, V6), arg(V6, more([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), S6))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`

### cases:gather(\[never blue(beetle), never striped(beetle)\], \[never green(beetle), green(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

Clause 38:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle), never striped(beetle)\] | \[never green(beetle), green(beetle)\] | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle')))` | `old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'))` | ?Y6 | ?Z6 | ?A7 | ?B7 | ?C7 | ?D7 | ?E7 | ?F7 | ?G7 | ?H7 | ?I7 | ?J7 | ?K7 | ?L7 | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | `all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])` | ?M7 | ?N7 | ?O7 | ?P7 | ?Q7 | ?R7 | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])` | ?S7 | ?T7 | ?U7 | ?V7 | \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\] | `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle')))` | ?W7 | ?X7 | ?Y7 | ?Z7 | ?A8 | ?B8 | ?C8 | ?D8 | ?E8 | ?F8 | \[blue(beetle), striped(beetle), never inspect(beetle)\] | `all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle')))` | ?G8 | ?H8 | ?I8 | ?J8 | ?K8 | ?L8 | \[blue(beetle), striped(beetle), never inspect(beetle)\] |

- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), ['old', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')])`
- `findall_sorted(Y6, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), Z6, A7), struct('amounts:upto', A7, B7), arg(B7, all(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), C7), struct('cases:helps', C7, Y6), univ(D7, ['c', ...Y6]), findall(1, and(functor(D7, E7, F7), struct('amounts:upto', F7, G7), arg(G7, D7, H7), functor(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), I7, J7), struct('amounts:upto', J7, K7), arg(K7, old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), L7), identical(H7, L7)), [])), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `univ(all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), ['all', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `findall(M7, and(functor(all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), N7, O7), struct('amounts:upto', O7, P7), arg(P7, all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), M7), once(or(eq(P7, 1), and(is(Q7, sub(P7, 1)), arg(Q7, all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), R7), not_identical(M7, R7))))), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `findall(C7, or(and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), S7, T7), struct('amounts:upto', T7, B7), arg(B7, old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle')), C7)), and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), U7, V7), struct('amounts:upto', V7, B7), arg(B7, all(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), C7))), [never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- `univ(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), ['met', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- `findall_sorted(W7, and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), X7, Y7), struct('amounts:upto', Y7, B7), arg(B7, set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), Y6), univ(D7, ['c', ...Y6]), functor(D7, Z7, A8), struct('amounts:upto', A8, G7), arg(G7, D7, H7), once(or(unify(H7, never(W7)), and(not_unify(H7, never(B8)), unify(W7, never(H7))))), findall(1, and(functor(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), C8, D8), struct('amounts:upto', D8, E8), arg(E8, met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), F8), identical(F8, W7)), [])), [struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))])`
- `univ(all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))), ['all', struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))])`
- `findall(G8, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))), H8, I8), struct('amounts:upto', I8, J8), arg(J8, all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))), G8), once(or(eq(J8, 1), and(is(K8, sub(J8, 1)), arg(K8, all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))), L8), not_identical(G8, L8))))), [struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))])`
- cases:further(\[blue(beetle), striped(beetle), never inspect(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:further(\[blue(beetle), striped(beetle), never inspect(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

Clause 40:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[striped(beetle), never inspect(beetle)\] | \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\] | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | "\[\]" | `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])` | more | ?M8 | ?N8 | ?O8 | ?P8 | ?Q8 | ?R8 |

- cases:gather(\[blue(beetle), striped(beetle), never inspect(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\], "\[\]")
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(M8, or(and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), N8, O8), struct('amounts:upto', O8, P8), arg(P8, set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), M8)), and(functor('more', Q8, R8), struct('amounts:upto', R8, P8), arg(P8, 'more', M8))), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`

### cases:gather(\[blue(beetle), striped(beetle), never inspect(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\], "\[\]")

Clause 38:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle), striped(beetle), never inspect(beetle)\] | \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\] | "\[\]" | `all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle')))` | `old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle')))` | ?S8 | ?T8 | ?U8 | ?V8 | ?W8 | ?X8 | ?Y8 | ?Z8 | ?A9 | ?B9 | ?C9 | ?D9 | ?E9 | ?F9 | "\[\]" | all | ?G9 | ?H9 | ?I9 | ?J9 | ?K9 | ?L9 | "\[\]" | set | ?M9 | ?N9 | ?O9 | ?P9 | \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle), blue(beetle), striped(beetle), never inspect(beetle)\] | `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle')))` | ?Q9 | ?R9 | ?S9 | ?T9 | ?U9 | ?V9 | ?W9 | ?X9 | ?Y9 | ?Z9 | "\[\]" | all | ?A10 | ?B10 | ?C10 | ?D10 | ?E10 | ?F10 | "\[\]" |

- `univ(all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))), ['all', struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))])`
- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), ['old', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- `findall_sorted(S8, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))), T8, U8), struct('amounts:upto', U8, V8), arg(V8, all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))), W8), struct('cases:helps', W8, S8), univ(X8, ['c', ...S8]), findall(1, and(functor(X8, Y8, Z8), struct('amounts:upto', Z8, A9), arg(A9, X8, B9), functor(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), C9, D9), struct('amounts:upto', D9, E9), arg(E9, old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), F9), identical(B9, F9)), [])), [])`
- `univ('all', ['all'])`
- `findall(G9, and(functor('all', H9, I9), struct('amounts:upto', I9, J9), arg(J9, 'all', G9), once(or(eq(J9, 1), and(is(K9, sub(J9, 1)), arg(K9, 'all', L9), not_identical(G9, L9))))), [])`
- `univ('set', ['set'])`
- `findall(W8, or(and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), M9, N9), struct('amounts:upto', N9, V8), arg(V8, old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), W8)), and(functor(all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))), O9, P9), struct('amounts:upto', P9, V8), arg(V8, all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))), W8))), [never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))])`
- `univ(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))), ['met', never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))])`
- `findall_sorted(Q9, and(functor('set', R9, S9), struct('amounts:upto', S9, V8), arg(V8, 'set', S8), univ(X8, ['c', ...S8]), functor(X8, T9, U9), struct('amounts:upto', U9, A9), arg(A9, X8, B9), once(or(unify(B9, never(Q9)), and(not_unify(B9, never(V9)), unify(Q9, never(B9))))), findall(1, and(functor(met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))), W9, X9), struct('amounts:upto', X9, Y9), arg(Y9, met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle'))), Z9), identical(Z9, Q9)), [])), [])`
- `univ('all', ['all'])`
- `findall(A10, and(functor('all', B10, C10), struct('amounts:upto', C10, D10), arg(D10, 'all', A10), once(or(eq(D10, 1), and(is(E10, sub(D10, 1)), arg(E10, 'all', F10), not_identical(A10, F10))))), [])`
- cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle), blue(beetle), striped(beetle), never inspect(beetle)\], "\[\]", "\[\]")

### cases:shown(\[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

Clause 57:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\] | \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] | `old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle'))` | ?G10 | ?H10 | ?I10 | ?J10 | ?K10 | ?L10 | ?M10 | ?N10 | ?O10 | ?P10 | ?Q10 | ?R10 | ?S10 | ?T10 | ?U10 | ?V10 | ?W10 | ?X10 | ?Y10 | ?Z10 | ?A11 | ?B11 | ?C11 | ?D11 | ?E11 | ?F11 | \[accounted\_for(beetle)\] | `all(struct('$md:accounted_for', 'beetle'))` | ?G11 | ?H11 | ?I11 | ?J11 | ?K11 | ?L11 | \[accounted\_for(beetle)\] |

- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), ['old', never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')])`
- `findall_sorted(G10, and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), H10, I10), struct('amounts:upto', I10, J10), arg(J10, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), K10), once(or(unify(K10, never(L10)), and(not_unify(K10, never(M10)), unify(L10, never(K10))))), struct('cases:clause', L10, N10), univ(O10, ['c', ...N10]), functor(O10, P10, Q10), struct('amounts:upto', Q10, R10), arg(R10, O10, G10), findall(1, and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), S10, T10), struct('amounts:upto', T10, U10), arg(U10, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), V10), identical(V10, G10)), []), findall(1, and(functor(O10, W10, X10), struct('amounts:upto', X10, Y10), arg(Y10, O10, Z10), not_identical(Z10, G10), once(or(unify(Z10, never(A11)), and(not_unify(Z10, never(B11)), unify(A11, never(Z10))))), findall(1, and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), C11, D11), struct('amounts:upto', D11, E11), arg(E11, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), F11), identical(F11, A11)), []), not(struct('cases:settled', A11))), [])), [struct('$md:accounted_for', 'beetle')])`
- `univ(all(struct('$md:accounted_for', 'beetle')), ['all', struct('$md:accounted_for', 'beetle')])`
- `findall(G11, and(functor(all(struct('$md:accounted_for', 'beetle')), H11, I11), struct('amounts:upto', I11, J11), arg(J11, all(struct('$md:accounted_for', 'beetle')), G11), once(or(eq(J11, 1), and(is(K11, sub(J11, 1)), arg(K11, all(struct('$md:accounted_for', 'beetle')), L11), not_identical(G11, L11))))), [struct('$md:accounted_for', 'beetle')])`
- cases:completed(\[accounted\_for(beetle)\], \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

### cases:completed(\[accounted\_for(beetle)\], \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

Clause 59:

| `K` | `Ks` | `Ls` | `Case` | `New` | `Old` | `L` | `_#0` | `Arity150` | `I` | `_#1` | `Arity151` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| accounted\_for(beetle) | "\[\]" | \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\] | \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] | `struct('new', struct('$md:accounted_for', 'beetle'))` | `old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle'))` | ?M11 | ?N11 | ?O11 | ?P11 | ?Q11 | ?R11 | \[accounted\_for(beetle), never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\] |

- `univ(struct('new', struct('$md:accounted_for', 'beetle')), ['new', struct('$md:accounted_for', 'beetle')])`
- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), ['old', never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')])`
- `findall(M11, or(and(functor(struct('new', struct('$md:accounted_for', 'beetle')), N11, O11), struct('amounts:upto', O11, P11), arg(P11, struct('new', struct('$md:accounted_for', 'beetle')), M11)), and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), Q11, R11), struct('amounts:upto', R11, P11), arg(P11, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), M11))), [struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')])`
- cases:shown(\[accounted\_for(beetle), never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

### cases:shown(\[accounted\_for(beetle), never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

Clause 57:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[accounted\_for(beetle), never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\] | \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] | `old(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle'))` | ?S11 | ?T11 | ?U11 | ?V11 | ?W11 | ?X11 | ?Y11 | ?Z11 | ?A12 | ?B12 | ?C12 | ?D12 | ?E12 | ?F12 | ?G12 | ?H12 | ?I12 | ?J12 | ?K12 | ?L12 | ?M12 | ?N12 | ?O12 | ?P12 | ?Q12 | ?R12 | "\[\]" | all | ?S12 | ?T12 | ?U12 | ?V12 | ?W12 | ?X12 | "\[\]" |

- `univ(old(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), ['old', struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')])`
- `findall_sorted(S11, and(functor(old(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), T11, U11), struct('amounts:upto', U11, V11), arg(V11, old(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), W11), once(or(unify(W11, never(X11)), and(not_unify(W11, never(Y11)), unify(X11, never(W11))))), struct('cases:clause', X11, Z11), univ(A12, ['c', ...Z11]), functor(A12, B12, C12), struct('amounts:upto', C12, D12), arg(D12, A12, S11), findall(1, and(functor(old(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), E12, F12), struct('amounts:upto', F12, G12), arg(G12, old(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), H12), identical(H12, S11)), []), findall(1, and(functor(A12, I12, J12), struct('amounts:upto', J12, K12), arg(K12, A12, L12), not_identical(L12, S11), once(or(unify(L12, never(M12)), and(not_unify(L12, never(N12)), unify(M12, never(L12))))), findall(1, and(functor(old(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), O12, P12), struct('amounts:upto', P12, Q12), arg(Q12, old(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), R12), identical(R12, M12)), []), not(struct('cases:settled', M12))), [])), [])`
- `univ('all', ['all'])`
- `findall(S12, and(functor('all', T12, U12), struct('amounts:upto', U12, V12), arg(V12, 'all', S12), once(or(eq(V12, 1), and(is(W12, sub(V12, 1)), arg(W12, 'all', X12), not_identical(S12, X12))))), [])`
- cases:completed("\[\]", \[accounted\_for(beetle), never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

### question 3(beetle, \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

Clause 11, line 50:

| ?car | `V1` |
| --- | --- |
| beetle | \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] |

- open inspect(beetle)

### open inspect(beetle)

Clause 55:

| `A` | `Case` | `Cs` | `Ls` |
| --- | --- | --- | --- |
| inspect(beetle) | \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | \[never inspect(beetle), never blue(beetle), green(beetle)\] |

- cases:possible(inspect(beetle))
- cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])
- cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], cases:open(\[never inspect(beetle), never blue(beetle), green(beetle)\]))
- cases:shown(\[never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

### cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 37:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| inspect(beetle) | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | never inspect(beetle) | ?Y12 |

- `once(or(unify(struct('$md:inspect', 'beetle'), never(never(struct('$md:inspect', 'beetle')))), and(not_unify(struct('$md:inspect', 'beetle'), never(Y12)), unify(never(struct('$md:inspect', 'beetle')), never(struct('$md:inspect', 'beetle'))))))`
- cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 38:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[inspect(beetle)\] | \[never inspect(beetle)\] | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | `all(struct('$md:inspect', 'beetle'))` | `old(never(struct('$md:inspect', 'beetle')))` | ?Z12 | ?A13 | ?B13 | ?C13 | ?D13 | ?E13 | ?F13 | ?G13 | ?H13 | ?I13 | ?J13 | ?K13 | ?L13 | ?M13 | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | `all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])` | ?N13 | ?O13 | ?P13 | ?Q13 | ?R13 | ?S13 | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])` | ?T13 | ?U13 | ?V13 | ?W13 | \[never inspect(beetle), inspect(beetle)\] | `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))` | ?X13 | ?Y13 | ?Z13 | ?A14 | ?B14 | ?C14 | ?D14 | ?E14 | ?F14 | ?G14 | \[blue(beetle), striped(beetle)\] | `all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'))` | ?H14 | ?I14 | ?J14 | ?K14 | ?L14 | ?M14 | \[blue(beetle), striped(beetle)\] |

- `univ(all(struct('$md:inspect', 'beetle')), ['all', struct('$md:inspect', 'beetle')])`
- `univ(old(never(struct('$md:inspect', 'beetle'))), ['old', never(struct('$md:inspect', 'beetle'))])`
- `findall_sorted(Z12, and(functor(all(struct('$md:inspect', 'beetle')), A13, B13), struct('amounts:upto', B13, C13), arg(C13, all(struct('$md:inspect', 'beetle')), D13), struct('cases:helps', D13, Z12), univ(E13, ['c', ...Z12]), findall(1, and(functor(E13, F13, G13), struct('amounts:upto', G13, H13), arg(H13, E13, I13), functor(old(never(struct('$md:inspect', 'beetle'))), J13, K13), struct('amounts:upto', K13, L13), arg(L13, old(never(struct('$md:inspect', 'beetle'))), M13), identical(I13, M13)), [])), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `univ(all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), ['all', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `findall(N13, and(functor(all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), O13, P13), struct('amounts:upto', P13, Q13), arg(Q13, all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), N13), once(or(eq(Q13, 1), and(is(R13, sub(Q13, 1)), arg(R13, all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), S13), not_identical(N13, S13))))), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `findall(D13, or(and(functor(old(never(struct('$md:inspect', 'beetle'))), T13, U13), struct('amounts:upto', U13, C13), arg(C13, old(never(struct('$md:inspect', 'beetle'))), D13)), and(functor(all(struct('$md:inspect', 'beetle')), V13, W13), struct('amounts:upto', W13, C13), arg(C13, all(struct('$md:inspect', 'beetle')), D13))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `findall_sorted(X13, and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), Y13, Z13), struct('amounts:upto', Z13, C13), arg(C13, set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), Z12), univ(E13, ['c', ...Z12]), functor(E13, A14, B14), struct('amounts:upto', B14, H13), arg(H13, E13, I13), once(or(unify(I13, never(X13)), and(not_unify(I13, never(C14)), unify(X13, never(I13))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), D14, E14), struct('amounts:upto', E14, F14), arg(F14, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), G14), identical(G14, X13)), [])), [struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')])`
- `univ(all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')])`
- `findall(H14, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), I14, J14), struct('amounts:upto', J14, K14), arg(K14, all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), H14), once(or(eq(K14, 1), and(is(L14, sub(K14, 1)), arg(L14, all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), M14), not_identical(H14, M14))))), [struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')])`
- cases:further(\[blue(beetle), striped(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:further(\[blue(beetle), striped(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 40:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[striped(beetle)\] | \[never inspect(beetle), inspect(beetle)\] | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\] | \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])` | `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')])` | ?N14 | ?O14 | ?P14 | ?Q14 | ?R14 | ?S14 |

- cases:gather(\[blue(beetle), striped(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- `findall(N14, or(and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), O14, P14), struct('amounts:upto', P14, Q14), arg(Q14, set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), N14)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), R14, S14), struct('amounts:upto', S14, Q14), arg(Q14, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), N14))), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`

### cases:gather(\[blue(beetle), striped(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 38:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle), striped(beetle)\] | \[never inspect(beetle), inspect(beetle)\] | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | `all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'))` | `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))` | ?T14 | ?U14 | ?V14 | ?W14 | ?X14 | ?Y14 | ?Z14 | ?A15 | ?B15 | ?C15 | ?D15 | ?E15 | ?F15 | ?G15 | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')])` | ?H15 | ?I15 | ?J15 | ?K15 | ?L15 | ?M15 | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')])` | ?N15 | ?O15 | ?P15 | ?Q15 | \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\] | `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'))` | ?R15 | ?S15 | ?T15 | ?U15 | ?V15 | ?W15 | ?X15 | ?Y15 | ?Z15 | ?A16 | \[never blue(beetle), never green(beetle), never green(beetle), never striped(beetle)\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle')))` | ?B16 | ?C16 | ?D16 | ?E16 | ?F16 | ?G16 | \[never blue(beetle), never green(beetle), never striped(beetle)\] |

- `univ(all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), ['all', struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')])`
- `univ(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), ['old', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')])`
- `findall_sorted(T14, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), U14, V14), struct('amounts:upto', V14, W14), arg(W14, all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), X14), struct('cases:helps', X14, T14), univ(Y14, ['c', ...T14]), findall(1, and(functor(Y14, Z14, A15), struct('amounts:upto', A15, B15), arg(B15, Y14, C15), functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), D15, E15), struct('amounts:upto', E15, F15), arg(F15, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), G15), identical(C15, G15)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- `findall(H15, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), I15, J15), struct('amounts:upto', J15, K15), arg(K15, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), H15), once(or(eq(K15, 1), and(is(L15, sub(K15, 1)), arg(L15, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), M15), not_identical(H15, M15))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- `findall(X14, or(and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), N15, O15), struct('amounts:upto', O15, W14), arg(W14, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle')), X14)), and(functor(all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), P15, Q15), struct('amounts:upto', Q15, W14), arg(W14, all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), X14))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')])`
- `findall_sorted(R15, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), S15, T15), struct('amounts:upto', T15, W14), arg(W14, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), T14), univ(Y14, ['c', ...T14]), functor(Y14, U15, V15), struct('amounts:upto', V15, B15), arg(B15, Y14, C15), once(or(unify(C15, never(R15)), and(not_unify(C15, never(W15)), unify(R15, never(C15))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), X15, Y15), struct('amounts:upto', Y15, Z15), arg(Z15, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), A16), identical(A16, R15)), [])), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- `findall(B16, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))), C16, D16), struct('amounts:upto', D16, E16), arg(E16, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))), B16), once(or(eq(E16, 1), and(is(F16, sub(E16, 1)), arg(F16, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))), G16), not_identical(B16, G16))))), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- cases:further(\[never blue(beetle), never green(beetle), never striped(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle), never striped(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 40:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | \[never green(beetle), never striped(beetle)\] | \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\] | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] | "\[\]" | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')])` | more | ?H16 | ?I16 | ?J16 | ?K16 | ?L16 | ?M16 |

- cases:gather(\[never blue(beetle), never green(beetle), never striped(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(H16, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), I16, J16), struct('amounts:upto', J16, K16), arg(K16, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), H16)), and(functor('more', L16, M16), struct('amounts:upto', M16, K16), arg(K16, 'more', H16))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`

### cases:gather(\[never blue(beetle), never green(beetle), never striped(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\], "\[\]")

Clause 38:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle), never green(beetle), never striped(beetle)\] | \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\] | "\[\]" | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle')))` | `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'))` | ?N16 | ?O16 | ?P16 | ?Q16 | ?R16 | ?S16 | ?T16 | ?U16 | ?V16 | ?W16 | ?X16 | ?Y16 | ?Z16 | ?A17 | "\[\]" | all | ?B17 | ?C17 | ?D17 | ?E17 | ?F17 | ?G17 | "\[\]" | set | ?H17 | ?I17 | ?J17 | ?K17 | \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never striped(beetle)\] | `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle')))` | ?L17 | ?M17 | ?N17 | ?O17 | ?P17 | ?Q17 | ?R17 | ?S17 | ?T17 | ?U17 | "\[\]" | all | ?V17 | ?W17 | ?X17 | ?Y17 | ?Z17 | ?A18 | "\[\]" |

- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- `univ(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), ['old', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')])`
- `findall_sorted(N16, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))), O16, P16), struct('amounts:upto', P16, Q16), arg(Q16, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))), R16), struct('cases:helps', R16, N16), univ(S16, ['c', ...N16]), findall(1, and(functor(S16, T16, U16), struct('amounts:upto', U16, V16), arg(V16, S16, W16), functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), X16, Y16), struct('amounts:upto', Y16, Z16), arg(Z16, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), A17), identical(W16, A17)), [])), [])`
- `univ('all', ['all'])`
- `findall(B17, and(functor('all', C17, D17), struct('amounts:upto', D17, E17), arg(E17, 'all', B17), once(or(eq(E17, 1), and(is(F17, sub(E17, 1)), arg(F17, 'all', G17), not_identical(B17, G17))))), [])`
- `univ('set', ['set'])`
- `findall(R16, or(and(functor(old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), H17, I17), struct('amounts:upto', I17, Q16), arg(Q16, old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle')), R16)), and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))), J17, K17), struct('amounts:upto', K17, Q16), arg(Q16, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))), R16))), [never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- `univ(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))), ['met', never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))])`
- `findall_sorted(L17, and(functor('set', M17, N17), struct('amounts:upto', N17, Q16), arg(Q16, 'set', N16), univ(S16, ['c', ...N16]), functor(S16, O17, P17), struct('amounts:upto', P17, V16), arg(V16, S16, W16), once(or(unify(W16, never(L17)), and(not_unify(W16, never(Q17)), unify(L17, never(W16))))), findall(1, and(functor(met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))), R17, S17), struct('amounts:upto', S17, T17), arg(T17, met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle'))), U17), identical(U17, L17)), [])), [])`
- `univ('all', ['all'])`
- `findall(V17, and(functor('all', W17, X17), struct('amounts:upto', X17, Y17), arg(Y17, 'all', V17), once(or(eq(Y17, 1), and(is(Z17, sub(Y17, 1)), arg(Z17, 'all', A18), not_identical(V17, A18))))), [])`
- cases:further("\[\]", \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never striped(beetle)\], "\[\]", "\[\]")

### cases:shown(\[never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

Clause 57:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never inspect(beetle), never blue(beetle), green(beetle)\] | \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] | `old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'))` | ?B18 | ?C18 | ?D18 | ?E18 | ?F18 | ?G18 | ?H18 | ?I18 | ?J18 | ?K18 | ?L18 | ?M18 | ?N18 | ?O18 | ?P18 | ?Q18 | ?R18 | ?S18 | ?T18 | ?U18 | ?V18 | ?W18 | ?X18 | ?Y18 | ?Z18 | ?A19 | \[accounted\_for(beetle)\] | `all(struct('$md:accounted_for', 'beetle'))` | ?B19 | ?C19 | ?D19 | ?E19 | ?F19 | ?G19 | \[accounted\_for(beetle)\] |

- `univ(old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), ['old', never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')])`
- `findall_sorted(B18, and(functor(old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), C18, D18), struct('amounts:upto', D18, E18), arg(E18, old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), F18), once(or(unify(F18, never(G18)), and(not_unify(F18, never(H18)), unify(G18, never(F18))))), struct('cases:clause', G18, I18), univ(J18, ['c', ...I18]), functor(J18, K18, L18), struct('amounts:upto', L18, M18), arg(M18, J18, B18), findall(1, and(functor(old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), N18, O18), struct('amounts:upto', O18, P18), arg(P18, old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), Q18), identical(Q18, B18)), []), findall(1, and(functor(J18, R18, S18), struct('amounts:upto', S18, T18), arg(T18, J18, U18), not_identical(U18, B18), once(or(unify(U18, never(V18)), and(not_unify(U18, never(W18)), unify(V18, never(U18))))), findall(1, and(functor(old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), X18, Y18), struct('amounts:upto', Y18, Z18), arg(Z18, old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), A19), identical(A19, V18)), []), not(struct('cases:settled', V18))), [])), [struct('$md:accounted_for', 'beetle')])`
- `univ(all(struct('$md:accounted_for', 'beetle')), ['all', struct('$md:accounted_for', 'beetle')])`
- `findall(B19, and(functor(all(struct('$md:accounted_for', 'beetle')), C19, D19), struct('amounts:upto', D19, E19), arg(E19, all(struct('$md:accounted_for', 'beetle')), B19), once(or(eq(E19, 1), and(is(F19, sub(E19, 1)), arg(F19, all(struct('$md:accounted_for', 'beetle')), G19), not_identical(B19, G19))))), [struct('$md:accounted_for', 'beetle')])`
- cases:completed(\[accounted\_for(beetle)\], \[never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

### cases:completed(\[accounted\_for(beetle)\], \[never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

Clause 59:

| `K` | `Ks` | `Ls` | `Case` | `New` | `Old` | `L` | `_#0` | `Arity150` | `I` | `_#1` | `Arity151` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| accounted\_for(beetle) | "\[\]" | \[never inspect(beetle), never blue(beetle), green(beetle)\] | \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] | `struct('new', struct('$md:accounted_for', 'beetle'))` | `old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'))` | ?H19 | ?I19 | ?J19 | ?K19 | ?L19 | ?M19 | \[accounted\_for(beetle), never inspect(beetle), never blue(beetle), green(beetle)\] |

- `univ(struct('new', struct('$md:accounted_for', 'beetle')), ['new', struct('$md:accounted_for', 'beetle')])`
- `univ(old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), ['old', never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')])`
- `findall(H19, or(and(functor(struct('new', struct('$md:accounted_for', 'beetle')), I19, J19), struct('amounts:upto', J19, K19), arg(K19, struct('new', struct('$md:accounted_for', 'beetle')), H19)), and(functor(old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), L19, M19), struct('amounts:upto', M19, K19), arg(K19, old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), H19))), [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')])`
- cases:shown(\[accounted\_for(beetle), never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

### cases:shown(\[accounted\_for(beetle), never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

Clause 57:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[accounted\_for(beetle), never inspect(beetle), never blue(beetle), green(beetle)\] | \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] | `old(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'))` | ?N19 | ?O19 | ?P19 | ?Q19 | ?R19 | ?S19 | ?T19 | ?U19 | ?V19 | ?W19 | ?X19 | ?Y19 | ?Z19 | ?A20 | ?B20 | ?C20 | ?D20 | ?E20 | ?F20 | ?G20 | ?H20 | ?I20 | ?J20 | ?K20 | ?L20 | ?M20 | "\[\]" | all | ?N20 | ?O20 | ?P20 | ?Q20 | ?R20 | ?S20 | "\[\]" |

- `univ(old(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), ['old', struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')])`
- `findall_sorted(N19, and(functor(old(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), O19, P19), struct('amounts:upto', P19, Q19), arg(Q19, old(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), R19), once(or(unify(R19, never(S19)), and(not_unify(R19, never(T19)), unify(S19, never(R19))))), struct('cases:clause', S19, U19), univ(V19, ['c', ...U19]), functor(V19, W19, X19), struct('amounts:upto', X19, Y19), arg(Y19, V19, N19), findall(1, and(functor(old(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), Z19, A20), struct('amounts:upto', A20, B20), arg(B20, old(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), C20), identical(C20, N19)), []), findall(1, and(functor(V19, D20, E20), struct('amounts:upto', E20, F20), arg(F20, V19, G20), not_identical(G20, N19), once(or(unify(G20, never(H20)), and(not_unify(G20, never(I20)), unify(H20, never(G20))))), findall(1, and(functor(old(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), J20, K20), struct('amounts:upto', K20, L20), arg(L20, old(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), M20), identical(M20, H20)), []), not(struct('cases:settled', H20))), [])), [])`
- `univ('all', ['all'])`
- `findall(N20, and(functor('all', O20, P20), struct('amounts:upto', P20, Q20), arg(Q20, 'all', N20), once(or(eq(Q20, 1), and(is(R20, sub(Q20, 1)), arg(R20, 'all', S20), not_identical(N20, S20))))), [])`
- cases:completed("\[\]", \[accounted\_for(beetle), never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

## Derived facts

### question 1(?T20)

| ?T20 |
| --- |
| beetle |

### cases:possible(?T20)

| ?T20 |
| --- |
| green(beetle) |
| blue(beetle) |
| striped(beetle) |
| inspect(beetle) |
| accounted\_for(beetle) |

### cases:clause(?T20, ?U20)

| ?T20 | ?U20 |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| green(beetle) | \[green(beetle), striped(beetle)\] |
| striped(beetle) | \[green(beetle), striped(beetle)\] |
| inspect(beetle) | \[inspect(beetle), never blue(beetle), never striped(beetle)\] |
| never blue(beetle) | \[inspect(beetle), never blue(beetle), never striped(beetle)\] |
| never striped(beetle) | \[inspect(beetle), never blue(beetle), never striped(beetle)\] |
| accounted\_for(beetle) | \[accounted\_for(beetle), never green(beetle)\] |
| never green(beetle) | \[accounted\_for(beetle), never green(beetle)\] |
| accounted\_for(beetle) | \[accounted\_for(beetle), never inspect(beetle)\] |
| never inspect(beetle) | \[accounted\_for(beetle), never inspect(beetle)\] |

### accounted\_for(?T20)

No answers.

### inspect(?T20)

No answers.

### cases:denial(?T20)

No answers.

### question 2(?T20, ?U20)

| ?T20 | ?U20 |
| --- | --- |
| beetle | \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] |

### question 3(?T20, ?U20)

| ?T20 | ?U20 |
| --- | --- |
| beetle | \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] |

## Calls

### question 1(?A)

| ?A |
| --- |
| beetle |

### certain accounted\_for(?B)

| ?B |
| --- |
| beetle |

### cases:possible(accounted\_for(?C))

| ?C |
| --- |
| beetle |

### cases:relevant(accounted\_for(beetle), ?D)

| ?D |
| --- |
| \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] |

### cases:gather(\[accounted\_for(beetle)\], \[never accounted\_for(beetle)\], ?E)

| ?E |
| --- |
| \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] |

### amounts:upto(1, ?F)

| ?F |
| --- |
| 1 |

### cases:helps(accounted\_for(beetle), ?G)

| ?G |
| --- |
| \[accounted\_for(beetle), never green(beetle)\] |
| \[accounted\_for(beetle), never inspect(beetle)\] |

### cases:settled(accounted\_for(beetle))

No.

### cases:clause(accounted\_for(beetle), \[accounted\_for(beetle)\])

No.

### cases:clause(accounted\_for(beetle), ?H)

| ?H |
| --- |
| \[accounted\_for(beetle), never green(beetle)\] |
| \[accounted\_for(beetle), never inspect(beetle)\] |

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
| \[green(beetle), striped(beetle)\] |

### cases:settled(never inspect(beetle))

No.

### cases:clause(never inspect(beetle), \[never inspect(beetle)\])

No.

### cases:clause(inspect(beetle), ?_9)

| ?_9 |
| --- |
| \[inspect(beetle), never blue(beetle), never striped(beetle)\] |

### cases:further(\[green(beetle), inspect(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle)\], \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], ?K)

| ?K |
| --- |
| \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] |

### cases:gather(\[green(beetle), inspect(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle)\], ?L)

| ?L |
| --- |
| \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] |

### cases:helps(green(beetle), ?M)

| ?M |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[green(beetle), striped(beetle)\] |

### cases:settled(green(beetle))

No.

### cases:clause(green(beetle), \[green(beetle)\])

No.

### cases:clause(green(beetle), ?N)

| ?N |
| --- |
| \[green(beetle), blue(beetle)\] |
| \[green(beetle), striped(beetle)\] |

### cases:settled(blue(beetle))

No.

### cases:clause(blue(beetle), \[blue(beetle)\])

No.

### cases:clause(never blue(beetle), ?_14)

| ?_14 |
| --- |
| \[inspect(beetle), never blue(beetle), never striped(beetle)\] |

### cases:settled(striped(beetle))

No.

### cases:clause(striped(beetle), \[striped(beetle)\])

No.

### cases:clause(never striped(beetle), ?_14)

| ?_14 |
| --- |
| \[inspect(beetle), never blue(beetle), never striped(beetle)\] |

### cases:helps(inspect(beetle), ?M)

| ?M |
| --- |
| \[inspect(beetle), never blue(beetle), never striped(beetle)\] |

### cases:settled(inspect(beetle))

No.

### cases:clause(inspect(beetle), \[inspect(beetle)\])

No.

### cases:clause(inspect(beetle), ?P)

| ?P |
| --- |
| \[inspect(beetle), never blue(beetle), never striped(beetle)\] |

### amounts:upto(3, ?Q)

| ?Q |
| --- |
| 1 |
| 2 |
| 3 |

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_17)

| ?_17 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(never striped(beetle))

No.

### cases:clause(never striped(beetle), \[never striped(beetle)\])

No.

### cases:clause(striped(beetle), ?_17)

| ?_17 |
| --- |
| \[green(beetle), striped(beetle)\] |

### amounts:upto(4, ?S)

| ?S |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |

### amounts:upto(7, ?T)

| ?T |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |

### amounts:upto(6, ?U)

| ?U |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |

### amounts:upto(5, ?V)

| ?V |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |

### cases:further(\[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], ?W)

| ?W |
| --- |
| \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] |

### cases:gather(\[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\], ?X)

| ?X |
| --- |
| "\[\]" |

### cases:helps(blue(beetle), ?Y)

| ?Y |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:clause(blue(beetle), ?Z)

| ?Z |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:clause(never green(beetle), ?_26)

| ?_26 |
| --- |
| \[accounted\_for(beetle), never green(beetle)\] |

### cases:helps(striped(beetle), ?Y)

| ?Y |
| --- |
| \[green(beetle), striped(beetle)\] |

### cases:clause(striped(beetle), ?B1)

| ?B1 |
| --- |
| \[green(beetle), striped(beetle)\] |

### cases:helps(never blue(beetle), ?Y)

| ?Y |
| --- |
| \[inspect(beetle), never blue(beetle), never striped(beetle)\] |

### cases:clause(never blue(beetle), ?C1)

| ?C1 |
| --- |
| \[inspect(beetle), never blue(beetle), never striped(beetle)\] |

### cases:clause(never inspect(beetle), ?_29)

| ?_29 |
| --- |
| \[accounted\_for(beetle), never inspect(beetle)\] |

### cases:helps(never green(beetle), ?Y)

No answers.

### cases:clause(never green(beetle), ?E1)

| ?E1 |
| --- |
| \[accounted\_for(beetle), never green(beetle)\] |

### cases:clause(never accounted\_for(beetle), ?_31)

No answers.

### cases:helps(never inspect(beetle), ?Y)

No answers.

### cases:clause(never inspect(beetle), ?G1)

| ?G1 |
| --- |
| \[accounted\_for(beetle), never inspect(beetle)\] |

### cases:helps(never striped(beetle), ?Y)

| ?Y |
| --- |
| \[inspect(beetle), never blue(beetle), never striped(beetle)\] |

### cases:clause(never striped(beetle), ?H1)

| ?H1 |
| --- |
| \[inspect(beetle), never blue(beetle), never striped(beetle)\] |

### amounts:upto(0, ?I1)

No answers.

### cases:further("\[\]", \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle), blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], "\[\]", ?J1)

| ?J1 |
| --- |
| "\[\]" |

### cases:solve(\[\[never accounted\_for(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:accounted_for', 'beetle'))), c(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, none)

Yes.

### cases:step(\[never accounted\_for(beetle)\], `set(c(never(struct('$md:accounted_for', 'beetle'))), c(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, none)

Yes.

### cases:clash(\[never accounted\_for(beetle)\])

No.

### cases:branch(\[never accounted\_for(beetle)\], `set(c(never(struct('$md:accounted_for', 'beetle'))), c(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?K1)

| ?K1 |
| --- |
| none |

### cases:step(\[never green(beetle), never inspect(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?L1)

| ?L1 |
| --- |
| none |

### cases:clash(\[never green(beetle), never inspect(beetle)\])

No.

### cases:branch(\[never green(beetle), never inspect(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?M1)

| ?M1 |
| --- |
| none |

### cases:search(`set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?N1)

| ?N1 |
| --- |
| none |

### cases:step(\[blue(beetle), striped(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?O1)

| ?O1 |
| --- |
| none |

### cases:clash(\[blue(beetle), striped(beetle)\])

No.

### cases:branch(\[blue(beetle), striped(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?P1)

| ?P1 |
| --- |
| none |

### cases:search(`set('c')`, ?Q1)

| ?Q1 |
| --- |
| none |

### cases:step("\[\]", `set('c')`, ?R1)

| ?R1 |
| --- |
| none |

### cases:record(none, \[blue(beetle), striped(beetle)\], ?S1)

| ?S1 |
| --- |
| none |

### cases:record(none, \[never green(beetle), never inspect(beetle)\], ?T1)

| ?T1 |
| --- |
| none |

### cases:record(none, \[never accounted\_for(beetle)\], none)

Yes.

### cases:possible(blue(?U1))

| ?U1 |
| --- |
| beetle |

### cases:possible(striped(beetle))

Yes.

### cases:possible(green(?V1))

| ?V1 |
| --- |
| beetle |

### cases:possible(inspect(?W1))

| ?W1 |
| --- |
| beetle |

### accounted\_for(?X1)

No answers.

### inspect(?Y1)

No answers.

### question 2(?Z1, ?A2)

| ?Z1 | ?A2 |
| --- | --- |
| beetle | \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] |

### `open_case(struct('$md:green', B2), C2)`

| ?B2 | ?C2 |
| --- | --- |
| beetle | \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] |

### cases:relevant(green(beetle), ?D2)

| ?D2 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] |

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?E2)

| ?E2 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] |

### cases:further(\[never blue(beetle), never striped(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], ?F2)

| ?F2 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\] |

### cases:gather(\[never blue(beetle), never striped(beetle)\], \[never green(beetle), green(beetle)\], ?G2)

| ?G2 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\] |

### cases:further(\[blue(beetle), striped(beetle), never inspect(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], ?H2)

| ?H2 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\] |

### cases:gather(\[blue(beetle), striped(beetle), never inspect(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\], ?I2)

| ?I2 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle), blue(beetle), striped(beetle), never inspect(beetle)\], "\[\]", ?J2)

| ?J2 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], cases:open(?K2))

| ?K2 |
| --- |
| \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\] |

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, cases:open(?L2))

| ?L2 |
| --- |
| \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\] |

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, cases:open(?M2))

| ?M2 |
| --- |
| \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\] |

### cases:clash(\[never green(beetle)\])

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, cases:open(?N2))

| ?N2 |
| --- |
| \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\] |

### cases:search(`set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?O2)

| ?O2 |
| --- |
| cases:open(\[blue(beetle), striped(beetle), inspect(beetle)\]) |

### cases:step(\[blue(beetle), striped(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?P2)

| ?P2 |
| --- |
| cases:open(\[blue(beetle), striped(beetle), inspect(beetle)\]) |

### cases:branch(\[blue(beetle), striped(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?Q2)

| ?Q2 |
| --- |
| cases:open(\[blue(beetle), striped(beetle), inspect(beetle)\]) |

### cases:search(`set(c(struct('$md:inspect', 'beetle')))`, ?R2)

| ?R2 |
| --- |
| cases:open(\[inspect(beetle)\]) |

### cases:step(\[inspect(beetle)\], `set(c(struct('$md:inspect', 'beetle')))`, ?S2)

| ?S2 |
| --- |
| cases:open(\[inspect(beetle)\]) |

### cases:clash(\[inspect(beetle)\])

No.

### cases:branch(\[inspect(beetle)\], `set(c(struct('$md:inspect', 'beetle')))`, ?T2)

| ?T2 |
| --- |
| cases:open(\[inspect(beetle)\]) |

### cases:search(set, ?U2)

| ?U2 |
| --- |
| cases:open("\[\]") |

### cases:step("\[\]", set, ?V2)

| ?V2 |
| --- |
| cases:open("\[\]") |

### cases:record(cases:open("\[\]"), \[inspect(beetle)\], ?W2)

| ?W2 |
| --- |
| cases:open(\[inspect(beetle)\]) |

### cases:record(cases:open(\[inspect(beetle)\]), \[blue(beetle), striped(beetle)\], ?X2)

| ?X2 |
| --- |
| cases:open(\[blue(beetle), striped(beetle), inspect(beetle)\]) |

### cases:record(cases:open(\[blue(beetle), striped(beetle), inspect(beetle)\]), \[never green(beetle)\], cases:open(?Y2))

| ?Y2 |
| --- |
| \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\] |

### cases:shown(\[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], ?Z2)

| ?Z2 |
| --- |
| \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] |

### cases:settled(never accounted\_for(beetle))

No.

### cases:clause(never accounted\_for(beetle), \[never accounted\_for(beetle)\])

No.

### cases:completed(\[accounted\_for(beetle)\], \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], ?A3)

| ?A3 |
| --- |
| \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] |

### cases:shown(\[accounted\_for(beetle), never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], ?B3)

| ?B3 |
| --- |
| \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] |

### cases:clause(never accounted\_for(beetle), ?C3)

No answers.

### cases:completed("\[\]", \[accounted\_for(beetle), never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], ?D3)

| ?D3 |
| --- |
| \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\] |

### question 3(?E3, ?F3)

| ?E3 | ?F3 |
| --- | --- |
| beetle | \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] |

### `open_case(struct('$md:inspect', G3), H3)`

| ?G3 | ?H3 |
| --- | --- |
| beetle | \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] |

### cases:relevant(inspect(beetle), ?I3)

| ?I3 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], ?J3)

| ?J3 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:further(\[blue(beetle), striped(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], ?K3)

| ?K3 |
| --- |
| \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:gather(\[blue(beetle), striped(beetle)\], \[never inspect(beetle), inspect(beetle)\], ?L3)

| ?L3 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:further(\[never blue(beetle), never green(beetle), never striped(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], ?M3)

| ?M3 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\] |

### cases:gather(\[never blue(beetle), never green(beetle), never striped(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\], ?N3)

| ?N3 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never striped(beetle)\], "\[\]", ?O3)

| ?O3 |
| --- |
| "\[\]" |

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], cases:open(?P3))

| ?P3 |
| --- |
| \[never inspect(beetle), never blue(beetle), green(beetle)\] |

### cases:search(`set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, cases:open(?Q3))

| ?Q3 |
| --- |
| \[never inspect(beetle), never blue(beetle), green(beetle)\] |

### cases:step(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, cases:open(?R3))

| ?R3 |
| --- |
| \[never inspect(beetle), never blue(beetle), green(beetle)\] |

### cases:clash(\[never inspect(beetle)\])

No.

### cases:branch(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, cases:open(?S3))

| ?S3 |
| --- |
| \[never inspect(beetle), never blue(beetle), green(beetle)\] |

### cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, ?T3)

| ?T3 |
| --- |
| cases:open(\[never blue(beetle), green(beetle)\]) |

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, ?U3)

| ?U3 |
| --- |
| cases:open(\[never blue(beetle), green(beetle)\]) |

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, ?V3)

| ?V3 |
| --- |
| cases:open(\[never blue(beetle), green(beetle)\]) |

### cases:search(`set(c(struct('$md:green', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, ?W3)

| ?W3 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, ?X3)

| ?X3 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, ?Y3)

| ?Y3 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:record(cases:open("\[\]"), \[green(beetle)\], ?Z3)

| ?Z3 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:record(cases:open(\[green(beetle)\]), \[never blue(beetle)\], ?A4)

| ?A4 |
| --- |
| cases:open(\[never blue(beetle), green(beetle)\]) |

### cases:otherwise(cases:open(\[never blue(beetle), green(beetle)\]), never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, ?B4)

| ?B4 |
| --- |
| cases:open(\[never blue(beetle), green(beetle)\]) |

### cases:record(cases:open(\[never blue(beetle), green(beetle)\]), \[never inspect(beetle)\], cases:open(?C4))

| ?C4 |
| --- |
| \[never inspect(beetle), never blue(beetle), green(beetle)\] |

### cases:shown(\[never inspect(beetle), never blue(beetle), green(beetle)\], ?D4)

| ?D4 |
| --- |
| \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] |

### cases:completed(\[accounted\_for(beetle)\], \[never inspect(beetle), never blue(beetle), green(beetle)\], ?E4)

| ?E4 |
| --- |
| \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] |

### cases:shown(\[accounted\_for(beetle), never inspect(beetle), never blue(beetle), green(beetle)\], ?F4)

| ?F4 |
| --- |
| \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] |

### cases:completed("\[\]", \[accounted\_for(beetle), never inspect(beetle), never blue(beetle), green(beetle)\], ?G4)

| ?G4 |
| --- |
| \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\] |

### certain accounted\_for(beetle)

Yes.

### cases:possible(accounted\_for(beetle))

Yes.

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, none)

No.

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, none)

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, none)

No.

### cases:record(cases:open(\[blue(beetle), striped(beetle), inspect(beetle)\]), \[never green(beetle)\], none)

No.

### certain inspect(beetle)

No.

### cases:possible(inspect(beetle))

Yes.

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, none)

No.

### cases:step(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, none)

No.

### cases:branch(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, none)

No.

### cases:record(cases:open(\[never blue(beetle), green(beetle)\]), \[never inspect(beetle)\], none)

No.

### certain striped(beetle)

No.

### cases:relevant(striped(beetle), ?H4)

| ?H4 |
| --- |
| \[\[green(beetle), striped(beetle)\]\] |

### cases:gather(\[striped(beetle)\], \[never striped(beetle)\], ?I4)

| ?I4 |
| --- |
| \[\[green(beetle), striped(beetle)\]\] |

### cases:further(\[never green(beetle)\], \[never striped(beetle), striped(beetle)\], \[\[green(beetle), striped(beetle)\]\], ?J4)

| ?J4 |
| --- |
| \[\[green(beetle), striped(beetle)\]\] |

### cases:gather(\[never green(beetle)\], \[never striped(beetle), striped(beetle)\], ?K4)

| ?K4 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never striped(beetle), striped(beetle), never green(beetle)\], "\[\]", ?L4)

| ?L4 |
| --- |
| "\[\]" |

### cases:solve(\[\[never striped(beetle)\], \[green(beetle), striped(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, none)

No.

### cases:step(\[never striped(beetle)\], `set(c(never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, none)

No.

### cases:clash(\[never striped(beetle)\])

No.

### cases:branch(\[never striped(beetle)\], `set(c(never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, none)

No.

### cases:search(`set(c(struct('$md:green', 'beetle')))`, ?M4)

| ?M4 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, ?N4)

| ?N4 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, ?O4)

| ?O4 |
| --- |
| cases:open(\[green(beetle)\]) |

### cases:record(cases:open(\[green(beetle)\]), \[never striped(beetle)\], none)

No.
