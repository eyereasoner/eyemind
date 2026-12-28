# Proof in Logic Markdown

## Answers

### certain varnished(?car)

| car |
| --- |
| beetle |

### open matte(?car)

| car | open case |
| --- | --- |
| beetle | blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle) |

### open glossy(?car)

| car | open case |
| --- | --- |
| beetle | green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle) |

## Steps

### question 1(beetle)

Clause 7, line 47:

| ?car |
| --- |
| beetle |

- certain varnished(beetle)

### certain varnished(beetle)

Clause 55:

| `A` | `Cs` |
| --- | --- |
| varnished(beetle) | \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

- cases:possible(varnished(beetle))
- cases:relevant(varnished(beetle), \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

### cases:possible(varnished(beetle))

Clause 20, line 37:

| ?car |
| --- |
| beetle |

- cases:possible(matte(beetle))

### cases:possible(matte(beetle))

Clause 18, line 27:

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

### cases:relevant(varnished(beetle), \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 39:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| varnished(beetle) | \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | never varnished(beetle) | ?A |

- `once(or(unify(struct('$md:varnished', 'beetle'), never(never(struct('$md:varnished', 'beetle')))), and(not_unify(struct('$md:varnished', 'beetle'), never(A)), unify(never(struct('$md:varnished', 'beetle')), never(struct('$md:varnished', 'beetle'))))))`
- cases:gather(\[varnished(beetle)\], \[never varnished(beetle)\], \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[varnished(beetle)\], \[never varnished(beetle)\], \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[varnished(beetle)\] | \[never varnished(beetle)\] | \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | `all(struct('$md:varnished', 'beetle'))` | `old(never(struct('$md:varnished', 'beetle')))` | ?B | ?C | ?D | ?E | ?F | ?G | ?H | ?I | ?J | ?K | ?L | ?M | ?N | ?O | \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\] | `all([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))])` | ?P | ?Q | ?R | ?S | ?T | ?U | \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\] | `set([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))])` | ?V | ?W | ?X | ?Y | \[never varnished(beetle), varnished(beetle)\] | `met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'))` | ?Z | ?A1 | ?B1 | ?C1 | ?D1 | ?E1 | ?F1 | ?G1 | ?H1 | ?I1 | \[glossy(beetle), matte(beetle)\] | `all(struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'))` | ?J1 | ?K1 | ?L1 | ?M1 | ?N1 | ?O1 | \[glossy(beetle), matte(beetle)\] |

- `univ(all(struct('$md:varnished', 'beetle')), ['all', struct('$md:varnished', 'beetle')])`
- `univ(old(never(struct('$md:varnished', 'beetle'))), ['old', never(struct('$md:varnished', 'beetle'))])`
- `findall_sorted(B, and(functor(all(struct('$md:varnished', 'beetle')), C, D), struct('amounts:upto', D, E), arg(E, all(struct('$md:varnished', 'beetle')), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(never(struct('$md:varnished', 'beetle'))), L, M), struct('amounts:upto', M, N), arg(N, old(never(struct('$md:varnished', 'beetle'))), O), identical(K, O)), [])), [[struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]])`
- `univ(all([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]), ['all', [struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]])`
- `findall(P, and(functor(all([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]), Q, R), struct('amounts:upto', R, S), arg(S, all([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]), U), not_identical(P, U))))), [[struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]])`
- `univ(set([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]])`
- `findall(F, or(and(functor(old(never(struct('$md:varnished', 'beetle'))), V, W), struct('amounts:upto', W, E), arg(E, old(never(struct('$md:varnished', 'beetle'))), F)), and(functor(all(struct('$md:varnished', 'beetle')), X, Y), struct('amounts:upto', Y, E), arg(E, all(struct('$md:varnished', 'beetle')), F))), [never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle')])`
- `univ(met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle')), ['met', never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle')])`
- `findall_sorted(Z, and(functor(set([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle')), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle')), I1), identical(I1, Z)), [])), [struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')])`
- `univ(all(struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), ['all', struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall(J1, and(functor(all(struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), K1, L1), struct('amounts:upto', L1, M1), arg(M1, all(struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, all(struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), O1), not_identical(J1, O1))))), [struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')])`
- cases:further(\[glossy(beetle), matte(beetle)\], \[never varnished(beetle), varnished(beetle)\], \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\], \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:further(\[glossy(beetle), matte(beetle)\], \[never varnished(beetle), varnished(beetle)\], \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\], \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 42:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| glossy(beetle) | \[matte(beetle)\] | \[never varnished(beetle), varnished(beetle)\] | \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\] | \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | `set([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))])` | `more([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?P1 | ?Q1 | ?R1 | ?S1 | ?T1 | ?U1 |

- cases:gather(\[glossy(beetle), matte(beetle)\], \[never varnished(beetle), varnished(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])
- `univ(set([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]])`
- `univ(more([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['more', [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(P1, or(and(functor(set([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]), P1)), and(functor(more([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), P1))), [[struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))], [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[glossy(beetle), matte(beetle)\], \[never varnished(beetle), varnished(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[glossy(beetle), matte(beetle)\] | \[never varnished(beetle), varnished(beetle)\] | \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | `all(struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'))` | `old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'))` | ?V1 | ?W1 | ?X1 | ?Y1 | ?Z1 | ?A2 | ?B2 | ?C2 | ?D2 | ?E2 | ?F2 | ?G2 | ?H2 | ?I2 | \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\]\] | `all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?J2 | ?K2 | ?L2 | ?M2 | ?N2 | ?O2 | \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\]\] | `set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?P2 | ?Q2 | ?R2 | ?S2 | \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\] | `met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'))` | ?T2 | ?U2 | ?V2 | ?W2 | ?X2 | ?Y2 | ?Z2 | ?A3 | ?B3 | ?C3 | \[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\] | `all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')))` | ?D3 | ?E3 | ?F3 | ?G3 | ?H3 | ?I3 | \[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\] |

- `univ(all(struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), ['all', struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')])`
- `univ(old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle')), ['old', never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle')])`
- `findall_sorted(V1, and(functor(all(struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), W1, X1), struct('amounts:upto', X1, Y1), arg(Y1, all(struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), Z1), struct('cases:helps', Z1, V1), univ(A2, ['c', ...V1]), findall(1, and(functor(A2, B2, C2), struct('amounts:upto', C2, D2), arg(D2, A2, E2), functor(old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle')), F2, G2), struct('amounts:upto', G2, H2), arg(H2, old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle')), I2), identical(E2, I2)), [])), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), ['all', [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(J2, and(functor(all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), K2, L2), struct('amounts:upto', L2, M2), arg(M2, all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), J2), once(or(eq(M2, 1), and(is(N2, sub(M2, 1)), arg(N2, all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), O2), not_identical(J2, O2))))), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(Z1, or(and(functor(old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle')), P2, Q2), struct('amounts:upto', Q2, Y1), arg(Y1, old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle')), Z1)), and(functor(all(struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), R2, S2), struct('amounts:upto', S2, Y1), arg(Y1, all(struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), Z1))), [never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')])`
- `univ(met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), ['met', never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall_sorted(T2, and(functor(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), U2, V2), struct('amounts:upto', V2, Y1), arg(Y1, set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), V1), univ(A2, ['c', ...V1]), functor(A2, W2, X2), struct('amounts:upto', X2, D2), arg(D2, A2, E2), once(or(unify(E2, never(T2)), and(not_unify(E2, never(Y2)), unify(T2, never(E2))))), findall(1, and(functor(met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), Z2, A3), struct('amounts:upto', A3, B3), arg(B3, met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), C3), identical(C3, T2)), [])), [struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `univ(all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), ['all', struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `findall(D3, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), E3, F3), struct('amounts:upto', F3, G3), arg(G3, all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), D3), once(or(eq(G3, 1), and(is(H3, sub(G3, 1)), arg(H3, all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), I3), not_identical(D3, I3))))), [struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- cases:further(\[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\]\], \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:further(\[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\]\], \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 42:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[green(beetle), never glossy(beetle), never matte(beetle)\] | \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\] | \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\]\] | \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\]\] | `set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])` | `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?J3 | ?K3 | ?L3 | ?M3 | ?N3 | ?O3 |

- cases:gather(\[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\]\])
- `univ(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(J3, or(and(functor(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), J3)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), N3, O3), struct('amounts:upto', O3, M3), arg(M3, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), J3))), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\] | \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | `all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')))` | `old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'))` | ?P3 | ?Q3 | ?R3 | ?S3 | ?T3 | ?U3 | ?V3 | ?W3 | ?X3 | ?Y3 | ?Z3 | ?A4 | ?B4 | ?C4 | \[\[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?D4 | ?E4 | ?F4 | ?G4 | ?H4 | ?I4 | \[\[green(beetle), blue(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?J4 | ?K4 | ?L4 | ?M4 | \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\] | `met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')))` | ?N4 | ?O4 | ?P4 | ?Q4 | ?R4 | ?S4 | ?T4 | ?U4 | ?V4 | ?W4 | \[never blue(beetle), never green(beetle)\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?X4 | ?Y4 | ?Z4 | ?A5 | ?B5 | ?C5 | \[never blue(beetle), never green(beetle)\] |

- `univ(all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), ['all', struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `univ(old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), ['old', never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall_sorted(P3, and(functor(all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), Q3, R3), struct('amounts:upto', R3, S3), arg(S3, all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), T3), struct('cases:helps', T3, P3), univ(U3, ['c', ...P3]), findall(1, and(functor(U3, V3, W3), struct('amounts:upto', W3, X3), arg(X3, U3, Y3), functor(old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), Z3, A4), struct('amounts:upto', A4, B4), arg(B4, old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), C4), identical(Y3, C4)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(D4, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), E4, F4), struct('amounts:upto', F4, G4), arg(G4, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), D4), once(or(eq(G4, 1), and(is(H4, sub(G4, 1)), arg(H4, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), I4), not_identical(D4, I4))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(T3, or(and(functor(old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), J4, K4), struct('amounts:upto', K4, S3), arg(S3, old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle')), T3)), and(functor(all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), L4, M4), struct('amounts:upto', M4, S3), arg(S3, all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), T3))), [never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `univ(met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), ['met', never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `findall_sorted(N4, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), O4, P4), struct('amounts:upto', P4, S3), arg(S3, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), P3), univ(U3, ['c', ...P3]), functor(U3, Q4, R4), struct('amounts:upto', R4, X3), arg(X3, U3, Y3), once(or(unify(Y3, never(N4)), and(not_unify(Y3, never(S4)), unify(N4, never(Y3))))), findall(1, and(functor(met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), T4, U4), struct('amounts:upto', U4, V4), arg(V4, met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), W4), identical(W4, N4)), [])), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall(X4, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), Y4, Z4), struct('amounts:upto', Z4, A5), arg(A5, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), X4), once(or(eq(A5, 1), and(is(B5, sub(A5, 1)), arg(B5, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), C5), not_identical(X4, C5))))), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- cases:further(\[never blue(beetle), never green(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

Clause 42:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | \[never green(beetle)\] | \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\]\] | "\[\]" | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | more | ?D5 | ?E5 | ?F5 | ?G5 | ?H5 | ?I5 |

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(D5, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), E5, F5), struct('amounts:upto', F5, G5), arg(G5, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), D5)), and(functor('more', H5, I5), struct('amounts:upto', I5, G5), arg(G5, 'more', D5))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], "\[\]")

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle), never green(beetle)\] | \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\] | "\[\]" | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | `old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')))` | ?J5 | ?K5 | ?L5 | ?M5 | ?N5 | ?O5 | ?P5 | ?Q5 | ?R5 | ?S5 | ?T5 | ?U5 | ?V5 | ?W5 | "\[\]" | all | ?X5 | ?Y5 | ?Z5 | ?A6 | ?B6 | ?C6 | "\[\]" | set | ?D6 | ?E6 | ?F6 | ?G6 | \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle), never blue(beetle), never green(beetle)\] | `met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?H6 | ?I6 | ?J6 | ?K6 | ?L6 | ?M6 | ?N6 | ?O6 | ?P6 | ?Q6 | "\[\]" | all | ?R6 | ?S6 | ?T6 | ?U6 | ?V6 | ?W6 | "\[\]" |

- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), ['old', never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))])`
- `findall_sorted(J5, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), K5, L5), struct('amounts:upto', L5, M5), arg(M5, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), N5), struct('cases:helps', N5, J5), univ(O5, ['c', ...J5]), findall(1, and(functor(O5, P5, Q5), struct('amounts:upto', Q5, R5), arg(R5, O5, S5), functor(old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), T5, U5), struct('amounts:upto', U5, V5), arg(V5, old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), W5), identical(S5, W5)), [])), [])`
- `univ('all', ['all'])`
- `findall(X5, and(functor('all', Y5, Z5), struct('amounts:upto', Z5, A6), arg(A6, 'all', X5), once(or(eq(A6, 1), and(is(B6, sub(A6, 1)), arg(B6, 'all', C6), not_identical(X5, C6))))), [])`
- `univ('set', ['set'])`
- `findall(N5, or(and(functor(old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), D6, E6), struct('amounts:upto', E6, M5), arg(M5, old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle'))), N5)), and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), F6, G6), struct('amounts:upto', G6, M5), arg(M5, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), N5))), [never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['met', never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall_sorted(H6, and(functor('set', I6, J6), struct('amounts:upto', J6, M5), arg(M5, 'set', J5), univ(O5, ['c', ...J5]), functor(O5, K6, L6), struct('amounts:upto', L6, R5), arg(R5, O5, S5), once(or(unify(S5, never(H6)), and(not_unify(S5, never(M6)), unify(H6, never(S5))))), findall(1, and(functor(met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), N6, O6), struct('amounts:upto', O6, P6), arg(P6, met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), Q6), identical(Q6, H6)), [])), [])`
- `univ('all', ['all'])`
- `findall(R6, and(functor('all', S6, T6), struct('amounts:upto', T6, U6), arg(U6, 'all', R6), once(or(eq(U6, 1), and(is(V6, sub(U6, 1)), arg(V6, 'all', W6), not_identical(R6, W6))))), [])`
- cases:further("\[\]", \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle), never blue(beetle), never green(beetle)\], "\[\]", "\[\]")

### cases:possible(blue(beetle))

Clause 2, line 21:

| ?car |
| --- |
| beetle |

- car(beetle)

### cases:possible(glossy(beetle))

Clause 19, line 31:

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

### cases:clause(matte(beetle), \[matte(beetle), never green(beetle)\])

Clause 18, line 27:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[matte(beetle), never green(beetle)\])

Clause 18, line 27:

| ?car |
| --- |
| beetle |

- cases:possible(green(beetle))

### cases:clause(glossy(beetle), \[glossy(beetle), never blue(beetle)\])

Clause 19, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(never blue(beetle), \[glossy(beetle), never blue(beetle)\])

Clause 19, line 31:

| ?car |
| --- |
| beetle |

- cases:possible(blue(beetle))

### cases:clause(varnished(beetle), \[varnished(beetle), never matte(beetle)\])

Clause 20, line 37:

| ?car |
| --- |
| beetle |

- cases:possible(matte(beetle))

### cases:clause(never matte(beetle), \[varnished(beetle), never matte(beetle)\])

Clause 20, line 37:

| ?car |
| --- |
| beetle |

- cases:possible(matte(beetle))

### cases:clause(varnished(beetle), \[varnished(beetle), never glossy(beetle)\])

Clause 21, line 41:

| ?car |
| --- |
| beetle |

- cases:possible(glossy(beetle))

### cases:clause(never glossy(beetle), \[varnished(beetle), never glossy(beetle)\])

Clause 21, line 41:

| ?car |
| --- |
| beetle |

- cases:possible(glossy(beetle))

### question 2(beetle, \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

Clause 9, line 48:

| ?car | `V1` |
| --- | --- |
| beetle | \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] |

- open matte(beetle)

### open matte(beetle)

Clause 57:

| `A` | `Case` | `Cs` | `Ls` |
| --- | --- | --- | --- |
| matte(beetle) | \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] | \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] | \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\] |

- cases:possible(matte(beetle))
- cases:relevant(matte(beetle), \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])
- cases:solve(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], cases:open(\[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\]))
- cases:shown(\[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

### cases:relevant(matte(beetle), \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

Clause 39:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| matte(beetle) | \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] | never matte(beetle) | ?X6 |

- `once(or(unify(struct('$md:matte', 'beetle'), never(never(struct('$md:matte', 'beetle')))), and(not_unify(struct('$md:matte', 'beetle'), never(X6)), unify(never(struct('$md:matte', 'beetle')), never(struct('$md:matte', 'beetle'))))))`
- cases:gather(\[matte(beetle)\], \[never matte(beetle)\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:gather(\[matte(beetle)\], \[never matte(beetle)\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[matte(beetle)\] | \[never matte(beetle)\] | \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] | `all(struct('$md:matte', 'beetle'))` | `old(never(struct('$md:matte', 'beetle')))` | ?Y6 | ?Z6 | ?A7 | ?B7 | ?C7 | ?D7 | ?E7 | ?F7 | ?G7 | ?H7 | ?I7 | ?J7 | ?K7 | ?L7 | \[\[matte(beetle), never green(beetle)\]\] | `all([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?M7 | ?N7 | ?O7 | ?P7 | ?Q7 | ?R7 | \[\[matte(beetle), never green(beetle)\]\] | `set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?S7 | ?T7 | ?U7 | ?V7 | \[never matte(beetle), matte(beetle)\] | `met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'))` | ?W7 | ?X7 | ?Y7 | ?Z7 | ?A8 | ?B8 | ?C8 | ?D8 | ?E8 | ?F8 | \[green(beetle)\] | `all(struct('$md:green', 'beetle'))` | ?G8 | ?H8 | ?I8 | ?J8 | ?K8 | ?L8 | \[green(beetle)\] |

- `univ(all(struct('$md:matte', 'beetle')), ['all', struct('$md:matte', 'beetle')])`
- `univ(old(never(struct('$md:matte', 'beetle'))), ['old', never(struct('$md:matte', 'beetle'))])`
- `findall_sorted(Y6, and(functor(all(struct('$md:matte', 'beetle')), Z6, A7), struct('amounts:upto', A7, B7), arg(B7, all(struct('$md:matte', 'beetle')), C7), struct('cases:helps', C7, Y6), univ(D7, ['c', ...Y6]), findall(1, and(functor(D7, E7, F7), struct('amounts:upto', F7, G7), arg(G7, D7, H7), functor(old(never(struct('$md:matte', 'beetle'))), I7, J7), struct('amounts:upto', J7, K7), arg(K7, old(never(struct('$md:matte', 'beetle'))), L7), identical(H7, L7)), [])), [[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(all([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), ['all', [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(M7, and(functor(all([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), N7, O7), struct('amounts:upto', O7, P7), arg(P7, all([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), M7), once(or(eq(P7, 1), and(is(Q7, sub(P7, 1)), arg(Q7, all([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), R7), not_identical(M7, R7))))), [[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(C7, or(and(functor(old(never(struct('$md:matte', 'beetle'))), S7, T7), struct('amounts:upto', T7, B7), arg(B7, old(never(struct('$md:matte', 'beetle'))), C7)), and(functor(all(struct('$md:matte', 'beetle')), U7, V7), struct('amounts:upto', V7, B7), arg(B7, all(struct('$md:matte', 'beetle')), C7))), [never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle')])`
- `univ(met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle')), ['met', never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle')])`
- `findall_sorted(W7, and(functor(set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), X7, Y7), struct('amounts:upto', Y7, B7), arg(B7, set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), Y6), univ(D7, ['c', ...Y6]), functor(D7, Z7, A8), struct('amounts:upto', A8, G7), arg(G7, D7, H7), once(or(unify(H7, never(W7)), and(not_unify(H7, never(B8)), unify(W7, never(H7))))), findall(1, and(functor(met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle')), C8, D8), struct('amounts:upto', D8, E8), arg(E8, met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle')), F8), identical(F8, W7)), [])), [struct('$md:green', 'beetle')])`
- `univ(all(struct('$md:green', 'beetle')), ['all', struct('$md:green', 'beetle')])`
- `findall(G8, and(functor(all(struct('$md:green', 'beetle')), H8, I8), struct('amounts:upto', I8, J8), arg(J8, all(struct('$md:green', 'beetle')), G8), once(or(eq(J8, 1), and(is(K8, sub(J8, 1)), arg(K8, all(struct('$md:green', 'beetle')), L8), not_identical(G8, L8))))), [struct('$md:green', 'beetle')])`
- cases:further(\[green(beetle)\], \[never matte(beetle), matte(beetle)\], \[\[matte(beetle), never green(beetle)\]\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:further(\[green(beetle)\], \[never matte(beetle), matte(beetle)\], \[\[matte(beetle), never green(beetle)\]\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

Clause 42:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | "\[\]" | \[never matte(beetle), matte(beetle)\] | \[\[matte(beetle), never green(beetle)\]\] | \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] | `set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])` | `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?M8 | ?N8 | ?O8 | ?P8 | ?Q8 | ?R8 |

- cases:gather(\[green(beetle)\], \[never matte(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])
- `univ(set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(M8, or(and(functor(set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), N8, O8), struct('amounts:upto', O8, P8), arg(P8, set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), M8)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), Q8, R8), struct('amounts:upto', R8, P8), arg(P8, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), M8))), [[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`

### cases:gather(\[green(beetle)\], \[never matte(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[green(beetle)\] | \[never matte(beetle), matte(beetle)\] | \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] | `all(struct('$md:green', 'beetle'))` | `old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'))` | ?S8 | ?T8 | ?U8 | ?V8 | ?W8 | ?X8 | ?Y8 | ?Z8 | ?A9 | ?B9 | ?C9 | ?D9 | ?E9 | ?F9 | \[\[green(beetle), blue(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?G9 | ?H9 | ?I9 | ?J9 | ?K9 | ?L9 | \[\[green(beetle), blue(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?M9 | ?N9 | ?O9 | ?P9 | \[never matte(beetle), matte(beetle), green(beetle)\] | `met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'))` | ?Q9 | ?R9 | ?S9 | ?T9 | ?U9 | ?V9 | ?W9 | ?X9 | ?Y9 | ?Z9 | \[never blue(beetle), never green(beetle)\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?A10 | ?B10 | ?C10 | ?D10 | ?E10 | ?F10 | \[never blue(beetle), never green(beetle)\] |

- `univ(all(struct('$md:green', 'beetle')), ['all', struct('$md:green', 'beetle')])`
- `univ(old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle')), ['old', never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle')])`
- `findall_sorted(S8, and(functor(all(struct('$md:green', 'beetle')), T8, U8), struct('amounts:upto', U8, V8), arg(V8, all(struct('$md:green', 'beetle')), W8), struct('cases:helps', W8, S8), univ(X8, ['c', ...S8]), findall(1, and(functor(X8, Y8, Z8), struct('amounts:upto', Z8, A9), arg(A9, X8, B9), functor(old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle')), C9, D9), struct('amounts:upto', D9, E9), arg(E9, old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle')), F9), identical(B9, F9)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(G9, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), H9, I9), struct('amounts:upto', I9, J9), arg(J9, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), G9), once(or(eq(J9, 1), and(is(K9, sub(J9, 1)), arg(K9, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), L9), not_identical(G9, L9))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(W8, or(and(functor(old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle')), M9, N9), struct('amounts:upto', N9, V8), arg(V8, old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle')), W8)), and(functor(all(struct('$md:green', 'beetle')), O9, P9), struct('amounts:upto', P9, V8), arg(V8, all(struct('$md:green', 'beetle')), W8))), [never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle')])`
- `univ(met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle')), ['met', never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle')])`
- `findall_sorted(Q9, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), R9, S9), struct('amounts:upto', S9, V8), arg(V8, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), S8), univ(X8, ['c', ...S8]), functor(X8, T9, U9), struct('amounts:upto', U9, A9), arg(A9, X8, B9), once(or(unify(B9, never(Q9)), and(not_unify(B9, never(V9)), unify(Q9, never(B9))))), findall(1, and(functor(met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle')), W9, X9), struct('amounts:upto', X9, Y9), arg(Y9, met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle')), Z9), identical(Z9, Q9)), [])), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall(A10, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), B10, C10), struct('amounts:upto', C10, D10), arg(D10, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), A10), once(or(eq(D10, 1), and(is(E10, sub(D10, 1)), arg(E10, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), F10), not_identical(A10, F10))))), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- cases:further(\[never blue(beetle), never green(beetle)\], \[never matte(beetle), matte(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle)\], \[never matte(beetle), matte(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

Clause 42:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | \[never green(beetle)\] | \[never matte(beetle), matte(beetle), green(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] | \[\[glossy(beetle), never blue(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | `more([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?G10 | ?H10 | ?I10 | ?J10 | ?K10 | ?L10 |

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never matte(beetle), matte(beetle), green(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\])
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(more([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['more', [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(G10, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), H10, I10), struct('amounts:upto', I10, J10), arg(J10, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), G10)), and(functor(more([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), K10, L10), struct('amounts:upto', L10, J10), arg(J10, more([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), G10))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never matte(beetle), matte(beetle), green(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\])

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle), never green(beetle)\] | \[never matte(beetle), matte(beetle), green(beetle)\] | \[\[glossy(beetle), never blue(beetle)\]\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | `old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'))` | ?M10 | ?N10 | ?O10 | ?P10 | ?Q10 | ?R10 | ?S10 | ?T10 | ?U10 | ?V10 | ?W10 | ?X10 | ?Y10 | ?Z10 | \[\[glossy(beetle), never blue(beetle)\]\] | `all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?A11 | ?B11 | ?C11 | ?D11 | ?E11 | ?F11 | \[\[glossy(beetle), never blue(beetle)\]\] | `set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?G11 | ?H11 | ?I11 | ?J11 | \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\] | `met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?K11 | ?L11 | ?M11 | ?N11 | ?O11 | ?P11 | ?Q11 | ?R11 | ?S11 | ?T11 | \[blue(beetle), never glossy(beetle)\] | `all(struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle')))` | ?U11 | ?V11 | ?W11 | ?X11 | ?Y11 | ?Z11 | \[blue(beetle), never glossy(beetle)\] |

- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle')), ['old', never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle')])`
- `findall_sorted(M10, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), N10, O10), struct('amounts:upto', O10, P10), arg(P10, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), Q10), struct('cases:helps', Q10, M10), univ(R10, ['c', ...M10]), findall(1, and(functor(R10, S10, T10), struct('amounts:upto', T10, U10), arg(U10, R10, V10), functor(old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle')), W10, X10), struct('amounts:upto', X10, Y10), arg(Y10, old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle')), Z10), identical(V10, Z10)), [])), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['all', [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(A11, and(functor(all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), B11, C11), struct('amounts:upto', C11, D11), arg(D11, all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), A11), once(or(eq(D11, 1), and(is(E11, sub(D11, 1)), arg(E11, all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), F11), not_identical(A11, F11))))), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(Q10, or(and(functor(old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle')), G11, H11), struct('amounts:upto', H11, P10), arg(P10, old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle')), Q10)), and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), I11, J11), struct('amounts:upto', J11, P10), arg(P10, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), Q10))), [never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['met', never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall_sorted(K11, and(functor(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), L11, M11), struct('amounts:upto', M11, P10), arg(P10, set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), M10), univ(R10, ['c', ...M10]), functor(R10, N11, O11), struct('amounts:upto', O11, U10), arg(U10, R10, V10), once(or(unify(V10, never(K11)), and(not_unify(V10, never(P11)), unify(K11, never(V10))))), findall(1, and(functor(met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), Q11, R11), struct('amounts:upto', R11, S11), arg(S11, met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), T11), identical(T11, K11)), [])), [struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))])`
- `univ(all(struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))), ['all', struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))])`
- `findall(U11, and(functor(all(struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))), V11, W11), struct('amounts:upto', W11, X11), arg(X11, all(struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))), U11), once(or(eq(X11, 1), and(is(Y11, sub(X11, 1)), arg(Y11, all(struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))), Z11), not_identical(U11, Z11))))), [struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))])`
- cases:further(\[blue(beetle), never glossy(beetle)\], \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\], \[\[glossy(beetle), never blue(beetle)\]\])

### cases:further(\[blue(beetle), never glossy(beetle)\], \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\], \[\[glossy(beetle), never blue(beetle)\]\])

Clause 42:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | \[never glossy(beetle)\] | \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\] | \[\[glossy(beetle), never blue(beetle)\]\] | \[\[glossy(beetle), never blue(beetle)\]\] | "\[\]" | `set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))])` | more | ?A12 | ?B12 | ?C12 | ?D12 | ?E12 | ?F12 |

- cases:gather(\[blue(beetle), never glossy(beetle)\], \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]")
- `univ(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(A12, or(and(functor(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), B12, C12), struct('amounts:upto', C12, D12), arg(D12, set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), A12)), and(functor('more', E12, F12), struct('amounts:upto', F12, D12), arg(D12, 'more', A12))), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`

### cases:gather(\[blue(beetle), never glossy(beetle)\], \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]")

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle), never glossy(beetle)\] | \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\] | "\[\]" | `all(struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle')))` | `old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?G12 | ?H12 | ?I12 | ?J12 | ?K12 | ?L12 | ?M12 | ?N12 | ?O12 | ?P12 | ?Q12 | ?R12 | ?S12 | ?T12 | "\[\]" | all | ?U12 | ?V12 | ?W12 | ?X12 | ?Y12 | ?Z12 | "\[\]" | set | ?A13 | ?B13 | ?C13 | ?D13 | \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle), blue(beetle), never glossy(beetle)\] | `met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle')))` | ?E13 | ?F13 | ?G13 | ?H13 | ?I13 | ?J13 | ?K13 | ?L13 | ?M13 | ?N13 | "\[\]" | all | ?O13 | ?P13 | ?Q13 | ?R13 | ?S13 | ?T13 | "\[\]" |

- `univ(all(struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))), ['all', struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))])`
- `univ(old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['old', never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall_sorted(G12, and(functor(all(struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))), H12, I12), struct('amounts:upto', I12, J12), arg(J12, all(struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))), K12), struct('cases:helps', K12, G12), univ(L12, ['c', ...G12]), findall(1, and(functor(L12, M12, N12), struct('amounts:upto', N12, O12), arg(O12, L12, P12), functor(old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), Q12, R12), struct('amounts:upto', R12, S12), arg(S12, old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), T12), identical(P12, T12)), [])), [])`
- `univ('all', ['all'])`
- `findall(U12, and(functor('all', V12, W12), struct('amounts:upto', W12, X12), arg(X12, 'all', U12), once(or(eq(X12, 1), and(is(Y12, sub(X12, 1)), arg(Y12, 'all', Z12), not_identical(U12, Z12))))), [])`
- `univ('set', ['set'])`
- `findall(K12, or(and(functor(old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), A13, B13), struct('amounts:upto', B13, J12), arg(J12, old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), K12)), and(functor(all(struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))), C13, D13), struct('amounts:upto', D13, J12), arg(J12, all(struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))), K12))), [never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))])`
- `univ(met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))), ['met', never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))])`
- `findall_sorted(E13, and(functor('set', F13, G13), struct('amounts:upto', G13, J12), arg(J12, 'set', G12), univ(L12, ['c', ...G12]), functor(L12, H13, I13), struct('amounts:upto', I13, O12), arg(O12, L12, P12), once(or(unify(P12, never(E13)), and(not_unify(P12, never(J13)), unify(E13, never(P12))))), findall(1, and(functor(met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))), K13, L13), struct('amounts:upto', L13, M13), arg(M13, met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle'))), N13), identical(N13, E13)), [])), [])`
- `univ('all', ['all'])`
- `findall(O13, and(functor('all', P13, Q13), struct('amounts:upto', Q13, R13), arg(R13, 'all', O13), once(or(eq(R13, 1), and(is(S13, sub(R13, 1)), arg(S13, 'all', T13), not_identical(O13, T13))))), [])`
- cases:further("\[\]", \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle), blue(beetle), never glossy(beetle)\], "\[\]", "\[\]")

### cases:shown(\[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

Clause 59:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\] | \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] | `old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'))` | ?U13 | ?V13 | ?W13 | ?X13 | ?Y13 | ?Z13 | ?A14 | ?B14 | ?C14 | ?D14 | ?E14 | ?F14 | ?G14 | ?H14 | ?I14 | ?J14 | ?K14 | ?L14 | ?M14 | ?N14 | ?O14 | ?P14 | ?Q14 | ?R14 | ?S14 | ?T14 | \[varnished(beetle)\] | `all(struct('$md:varnished', 'beetle'))` | ?U14 | ?V14 | ?W14 | ?X14 | ?Y14 | ?Z14 | \[varnished(beetle)\] |

- `univ(old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), ['old', never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')])`
- `findall_sorted(U13, and(functor(old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), V13, W13), struct('amounts:upto', W13, X13), arg(X13, old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), Y13), once(or(unify(Y13, never(Z13)), and(not_unify(Y13, never(A14)), unify(Z13, never(Y13))))), struct('cases:clause', Z13, B14), univ(C14, ['c', ...B14]), functor(C14, D14, E14), struct('amounts:upto', E14, F14), arg(F14, C14, U13), findall(1, and(functor(old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), G14, H14), struct('amounts:upto', H14, I14), arg(I14, old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), J14), identical(J14, U13)), []), findall(1, and(functor(C14, K14, L14), struct('amounts:upto', L14, M14), arg(M14, C14, N14), not_identical(N14, U13), once(or(unify(N14, never(O14)), and(not_unify(N14, never(P14)), unify(O14, never(N14))))), findall(1, and(functor(old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), Q14, R14), struct('amounts:upto', R14, S14), arg(S14, old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), T14), identical(T14, O14)), []), not(struct('cases:settled', O14))), [])), [struct('$md:varnished', 'beetle')])`
- `univ(all(struct('$md:varnished', 'beetle')), ['all', struct('$md:varnished', 'beetle')])`
- `findall(U14, and(functor(all(struct('$md:varnished', 'beetle')), V14, W14), struct('amounts:upto', W14, X14), arg(X14, all(struct('$md:varnished', 'beetle')), U14), once(or(eq(X14, 1), and(is(Y14, sub(X14, 1)), arg(Y14, all(struct('$md:varnished', 'beetle')), Z14), not_identical(U14, Z14))))), [struct('$md:varnished', 'beetle')])`
- cases:completed(\[varnished(beetle)\], \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

### cases:completed(\[varnished(beetle)\], \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

Clause 61:

| `K` | `Ks` | `Ls` | `Case` | `New` | `Old` | `L` | `_#0` | `Arity150` | `I` | `_#1` | `Arity151` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| varnished(beetle) | "\[\]" | \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\] | \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] | `struct('new', struct('$md:varnished', 'beetle'))` | `old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'))` | ?A15 | ?B15 | ?C15 | ?D15 | ?E15 | ?F15 | \[varnished(beetle), never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\] |

- `univ(struct('new', struct('$md:varnished', 'beetle')), ['new', struct('$md:varnished', 'beetle')])`
- `univ(old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), ['old', never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')])`
- `findall(A15, or(and(functor(struct('new', struct('$md:varnished', 'beetle')), B15, C15), struct('amounts:upto', C15, D15), arg(D15, struct('new', struct('$md:varnished', 'beetle')), A15)), and(functor(old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), E15, F15), struct('amounts:upto', F15, D15), arg(D15, old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), A15))), [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')])`
- cases:shown(\[varnished(beetle), never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

### cases:shown(\[varnished(beetle), never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

Clause 59:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[varnished(beetle), never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\] | \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] | `old(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'))` | ?G15 | ?H15 | ?I15 | ?J15 | ?K15 | ?L15 | ?M15 | ?N15 | ?O15 | ?P15 | ?Q15 | ?R15 | ?S15 | ?T15 | ?U15 | ?V15 | ?W15 | ?X15 | ?Y15 | ?Z15 | ?A16 | ?B16 | ?C16 | ?D16 | ?E16 | ?F16 | "\[\]" | all | ?G16 | ?H16 | ?I16 | ?J16 | ?K16 | ?L16 | "\[\]" |

- `univ(old(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), ['old', struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')])`
- `findall_sorted(G15, and(functor(old(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), H15, I15), struct('amounts:upto', I15, J15), arg(J15, old(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), K15), once(or(unify(K15, never(L15)), and(not_unify(K15, never(M15)), unify(L15, never(K15))))), struct('cases:clause', L15, N15), univ(O15, ['c', ...N15]), functor(O15, P15, Q15), struct('amounts:upto', Q15, R15), arg(R15, O15, G15), findall(1, and(functor(old(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), S15, T15), struct('amounts:upto', T15, U15), arg(U15, old(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), V15), identical(V15, G15)), []), findall(1, and(functor(O15, W15, X15), struct('amounts:upto', X15, Y15), arg(Y15, O15, Z15), not_identical(Z15, G15), once(or(unify(Z15, never(A16)), and(not_unify(Z15, never(B16)), unify(A16, never(Z15))))), findall(1, and(functor(old(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), C16, D16), struct('amounts:upto', D16, E16), arg(E16, old(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), F16), identical(F16, A16)), []), not(struct('cases:settled', A16))), [])), [])`
- `univ('all', ['all'])`
- `findall(G16, and(functor('all', H16, I16), struct('amounts:upto', I16, J16), arg(J16, 'all', G16), once(or(eq(J16, 1), and(is(K16, sub(J16, 1)), arg(K16, 'all', L16), not_identical(G16, L16))))), [])`
- cases:completed("\[\]", \[varnished(beetle), never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

### question 3(beetle, \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

Clause 11, line 49:

| ?car | `V1` |
| --- | --- |
| beetle | \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] |

- open glossy(beetle)

### open glossy(beetle)

Clause 57:

| `A` | `Case` | `Cs` | `Ls` |
| --- | --- | --- | --- |
| glossy(beetle) | \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] | \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] | \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\] |

- cases:possible(glossy(beetle))
- cases:relevant(glossy(beetle), \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])
- cases:solve(\[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], cases:open(\[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\]))
- cases:shown(\[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

### cases:relevant(glossy(beetle), \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

Clause 39:

| `L` | `Cs` | `M` | `_#0` |
| --- | --- | --- | --- |
| glossy(beetle) | \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] | never glossy(beetle) | ?M16 |

- `once(or(unify(struct('$md:glossy', 'beetle'), never(never(struct('$md:glossy', 'beetle')))), and(not_unify(struct('$md:glossy', 'beetle'), never(M16)), unify(never(struct('$md:glossy', 'beetle')), never(struct('$md:glossy', 'beetle'))))))`
- cases:gather(\[glossy(beetle)\], \[never glossy(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

### cases:gather(\[glossy(beetle)\], \[never glossy(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[glossy(beetle)\] | \[never glossy(beetle)\] | \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] | `all(struct('$md:glossy', 'beetle'))` | `old(never(struct('$md:glossy', 'beetle')))` | ?N16 | ?O16 | ?P16 | ?Q16 | ?R16 | ?S16 | ?T16 | ?U16 | ?V16 | ?W16 | ?X16 | ?Y16 | ?Z16 | ?A17 | \[\[glossy(beetle), never blue(beetle)\]\] | `all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?B17 | ?C17 | ?D17 | ?E17 | ?F17 | ?G17 | \[\[glossy(beetle), never blue(beetle)\]\] | `set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))])` | ?H17 | ?I17 | ?J17 | ?K17 | \[never glossy(beetle), glossy(beetle)\] | `met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'))` | ?L17 | ?M17 | ?N17 | ?O17 | ?P17 | ?Q17 | ?R17 | ?S17 | ?T17 | ?U17 | \[blue(beetle)\] | `all(struct('$md:blue', 'beetle'))` | ?V17 | ?W17 | ?X17 | ?Y17 | ?Z17 | ?A18 | \[blue(beetle)\] |

- `univ(all(struct('$md:glossy', 'beetle')), ['all', struct('$md:glossy', 'beetle')])`
- `univ(old(never(struct('$md:glossy', 'beetle'))), ['old', never(struct('$md:glossy', 'beetle'))])`
- `findall_sorted(N16, and(functor(all(struct('$md:glossy', 'beetle')), O16, P16), struct('amounts:upto', P16, Q16), arg(Q16, all(struct('$md:glossy', 'beetle')), R16), struct('cases:helps', R16, N16), univ(S16, ['c', ...N16]), findall(1, and(functor(S16, T16, U16), struct('amounts:upto', U16, V16), arg(V16, S16, W16), functor(old(never(struct('$md:glossy', 'beetle'))), X16, Y16), struct('amounts:upto', Y16, Z16), arg(Z16, old(never(struct('$md:glossy', 'beetle'))), A17), identical(W16, A17)), [])), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['all', [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(B17, and(functor(all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), C17, D17), struct('amounts:upto', D17, E17), arg(E17, all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), B17), once(or(eq(E17, 1), and(is(F17, sub(E17, 1)), arg(F17, all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), G17), not_identical(B17, G17))))), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(R16, or(and(functor(old(never(struct('$md:glossy', 'beetle'))), H17, I17), struct('amounts:upto', I17, Q16), arg(Q16, old(never(struct('$md:glossy', 'beetle'))), R16)), and(functor(all(struct('$md:glossy', 'beetle')), J17, K17), struct('amounts:upto', K17, Q16), arg(Q16, all(struct('$md:glossy', 'beetle')), R16))), [never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle')])`
- `univ(met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle')), ['met', never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle')])`
- `findall_sorted(L17, and(functor(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), M17, N17), struct('amounts:upto', N17, Q16), arg(Q16, set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), N16), univ(S16, ['c', ...N16]), functor(S16, O17, P17), struct('amounts:upto', P17, V16), arg(V16, S16, W16), once(or(unify(W16, never(L17)), and(not_unify(W16, never(Q17)), unify(L17, never(W16))))), findall(1, and(functor(met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle')), R17, S17), struct('amounts:upto', S17, T17), arg(T17, met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle')), U17), identical(U17, L17)), [])), [struct('$md:blue', 'beetle')])`
- `univ(all(struct('$md:blue', 'beetle')), ['all', struct('$md:blue', 'beetle')])`
- `findall(V17, and(functor(all(struct('$md:blue', 'beetle')), W17, X17), struct('amounts:upto', X17, Y17), arg(Y17, all(struct('$md:blue', 'beetle')), V17), once(or(eq(Y17, 1), and(is(Z17, sub(Y17, 1)), arg(Z17, all(struct('$md:blue', 'beetle')), A18), not_identical(V17, A18))))), [struct('$md:blue', 'beetle')])`
- cases:further(\[blue(beetle)\], \[never glossy(beetle), glossy(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\], \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

### cases:further(\[blue(beetle)\], \[never glossy(beetle), glossy(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\], \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

Clause 42:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| blue(beetle) | "\[\]" | \[never glossy(beetle), glossy(beetle)\] | \[\[glossy(beetle), never blue(beetle)\]\] | \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] | `set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))])` | `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?B18 | ?C18 | ?D18 | ?E18 | ?F18 | ?G18 |

- cases:gather(\[blue(beetle)\], \[never glossy(beetle), glossy(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])
- `univ(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(B18, or(and(functor(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), C18, D18), struct('amounts:upto', D18, E18), arg(E18, set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), B18)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), F18, G18), struct('amounts:upto', G18, E18), arg(E18, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), B18))), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`

### cases:gather(\[blue(beetle)\], \[never glossy(beetle), glossy(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[blue(beetle)\] | \[never glossy(beetle), glossy(beetle)\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] | `all(struct('$md:blue', 'beetle'))` | `old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'))` | ?H18 | ?I18 | ?J18 | ?K18 | ?L18 | ?M18 | ?N18 | ?O18 | ?P18 | ?Q18 | ?R18 | ?S18 | ?T18 | ?U18 | \[\[green(beetle), blue(beetle)\]\] | `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?V18 | ?W18 | ?X18 | ?Y18 | ?Z18 | ?A19 | \[\[green(beetle), blue(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | ?B19 | ?C19 | ?D19 | ?E19 | \[never glossy(beetle), glossy(beetle), blue(beetle)\] | `met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'))` | ?F19 | ?G19 | ?H19 | ?I19 | ?J19 | ?K19 | ?L19 | ?M19 | ?N19 | ?O19 | \[never blue(beetle), never green(beetle)\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?P19 | ?Q19 | ?R19 | ?S19 | ?T19 | ?U19 | \[never blue(beetle), never green(beetle)\] |

- `univ(all(struct('$md:blue', 'beetle')), ['all', struct('$md:blue', 'beetle')])`
- `univ(old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle')), ['old', never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle')])`
- `findall_sorted(H18, and(functor(all(struct('$md:blue', 'beetle')), I18, J18), struct('amounts:upto', J18, K18), arg(K18, all(struct('$md:blue', 'beetle')), L18), struct('cases:helps', L18, H18), univ(M18, ['c', ...H18]), findall(1, and(functor(M18, N18, O18), struct('amounts:upto', O18, P18), arg(P18, M18, Q18), functor(old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle')), R18, S18), struct('amounts:upto', S18, T18), arg(T18, old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle')), U18), identical(Q18, U18)), [])), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['all', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(V18, and(functor(all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), W18, X18), struct('amounts:upto', X18, Y18), arg(Y18, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), V18), once(or(eq(Y18, 1), and(is(Z18, sub(Y18, 1)), arg(Z18, all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), A19), not_identical(V18, A19))))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(L18, or(and(functor(old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle')), B19, C19), struct('amounts:upto', C19, K18), arg(K18, old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle')), L18)), and(functor(all(struct('$md:blue', 'beetle')), D19, E19), struct('amounts:upto', E19, K18), arg(K18, all(struct('$md:blue', 'beetle')), L18))), [never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle')])`
- `univ(met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle')), ['met', never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle')])`
- `findall_sorted(F19, and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), G19, H19), struct('amounts:upto', H19, K18), arg(K18, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), H18), univ(M18, ['c', ...H18]), functor(M18, I19, J19), struct('amounts:upto', J19, P18), arg(P18, M18, Q18), once(or(unify(Q18, never(F19)), and(not_unify(Q18, never(K19)), unify(F19, never(Q18))))), findall(1, and(functor(met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle')), L19, M19), struct('amounts:upto', M19, N19), arg(N19, met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle')), O19), identical(O19, F19)), [])), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall(P19, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), Q19, R19), struct('amounts:upto', R19, S19), arg(S19, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), P19), once(or(eq(S19, 1), and(is(T19, sub(S19, 1)), arg(T19, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), U19), not_identical(P19, U19))))), [never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- cases:further(\[never blue(beetle), never green(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

Clause 42:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| never blue(beetle) | \[never green(beetle)\] | \[never glossy(beetle), glossy(beetle), blue(beetle)\] | \[\[green(beetle), blue(beetle)\]\] | \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] | \[\[matte(beetle), never green(beetle)\]\] | `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])` | `more([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?V19 | ?W19 | ?X19 | ?Y19 | ?Z19 | ?A20 |

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle)\], \[\[matte(beetle), never green(beetle)\]\])
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(more([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), ['more', [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(V19, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), W19, X19), struct('amounts:upto', X19, Y19), arg(Y19, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), V19)), and(functor(more([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), Z19, A20), struct('amounts:upto', A20, Y19), arg(Y19, more([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), V19))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle)\], \[\[matte(beetle), never green(beetle)\]\])

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never blue(beetle), never green(beetle)\] | \[never glossy(beetle), glossy(beetle), blue(beetle)\] | \[\[matte(beetle), never green(beetle)\]\] | `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | `old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'))` | ?B20 | ?C20 | ?D20 | ?E20 | ?F20 | ?G20 | ?H20 | ?I20 | ?J20 | ?K20 | ?L20 | ?M20 | ?N20 | ?O20 | \[\[matte(beetle), never green(beetle)\]\] | `all([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?P20 | ?Q20 | ?R20 | ?S20 | ?T20 | ?U20 | \[\[matte(beetle), never green(beetle)\]\] | `set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])` | ?V20 | ?W20 | ?X20 | ?Y20 | \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\] | `met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?Z20 | ?A21 | ?B21 | ?C21 | ?D21 | ?E21 | ?F21 | ?G21 | ?H21 | ?I21 | \[green(beetle), never matte(beetle)\] | `all(struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')))` | ?J21 | ?K21 | ?L21 | ?M21 | ?N21 | ?O21 | \[green(beetle), never matte(beetle)\] |

- `univ(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['all', never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle')), ['old', never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle')])`
- `findall_sorted(B20, and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), C20, D20), struct('amounts:upto', D20, E20), arg(E20, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), F20), struct('cases:helps', F20, B20), univ(G20, ['c', ...B20]), findall(1, and(functor(G20, H20, I20), struct('amounts:upto', I20, J20), arg(J20, G20, K20), functor(old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle')), L20, M20), struct('amounts:upto', M20, N20), arg(N20, old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle')), O20), identical(K20, O20)), [])), [[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(all([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), ['all', [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(P20, and(functor(all([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), Q20, R20), struct('amounts:upto', R20, S20), arg(S20, all([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), P20), once(or(eq(S20, 1), and(is(T20, sub(S20, 1)), arg(T20, all([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), U20), not_identical(P20, U20))))), [[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(F20, or(and(functor(old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle')), V20, W20), struct('amounts:upto', W20, E20), arg(E20, old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle')), F20)), and(functor(all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), X20, Y20), struct('amounts:upto', Y20, E20), arg(E20, all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), F20))), [never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `univ(met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['met', never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall_sorted(Z20, and(functor(set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), A21, B21), struct('amounts:upto', B21, E20), arg(E20, set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), B20), univ(G20, ['c', ...B20]), functor(G20, C21, D21), struct('amounts:upto', D21, J20), arg(J20, G20, K20), once(or(unify(K20, never(Z20)), and(not_unify(K20, never(E21)), unify(Z20, never(K20))))), findall(1, and(functor(met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), F21, G21), struct('amounts:upto', G21, H21), arg(H21, met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), I21), identical(I21, Z20)), [])), [struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))])`
- `univ(all(struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))), ['all', struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))])`
- `findall(J21, and(functor(all(struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))), K21, L21), struct('amounts:upto', L21, M21), arg(M21, all(struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))), J21), once(or(eq(M21, 1), and(is(N21, sub(M21, 1)), arg(N21, all(struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))), O21), not_identical(J21, O21))))), [struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))])`
- cases:further(\[green(beetle), never matte(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\], \[\[matte(beetle), never green(beetle)\]\], \[\[matte(beetle), never green(beetle)\]\])

### cases:further(\[green(beetle), never matte(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\], \[\[matte(beetle), never green(beetle)\]\], \[\[matte(beetle), never green(beetle)\]\])

Clause 42:

| `L` | `Ls` | `Seen` | `New` | `Cs` | `Rest` | `Set` | `More` | `C` | `_#0` | `Arity111` | `I` | `_#1` | `Arity112` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| green(beetle) | \[never matte(beetle)\] | \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\] | \[\[matte(beetle), never green(beetle)\]\] | \[\[matte(beetle), never green(beetle)\]\] | "\[\]" | `set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])` | more | ?P21 | ?Q21 | ?R21 | ?S21 | ?T21 | ?U21 |

- cases:gather(\[green(beetle), never matte(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\], "\[\]")
- `univ(set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(P21, or(and(functor(set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), Q21, R21), struct('amounts:upto', R21, S21), arg(S21, set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), P21)), and(functor('more', T21, U21), struct('amounts:upto', U21, S21), arg(S21, 'more', P21))), [[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`

### cases:gather(\[green(beetle), never matte(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\], "\[\]")

Clause 40:

| `Ls` | `Seen` | `Cs` | `All` | `Old` | `C` | `_#0` | `Arity90` | `I` | `L` | `D` | `_#1` | `Arity91` | `J` | `K` | `_#2` | `Arity92` | `H` | `S` | `Cs0` | `All93` | `Item96` | `_#3` | `Arity98` | `I94` | `H95` | `Before97` | `New` | `Set` | `_#4` | `Arity99` | `_#5` | `Arity100` | `Next` | `Met` | `M` | `_#6` | `Arity101` | `_#7` | `Arity102` | `_#8` | `_#9` | `Arity104` | `I103` | `Item103` | `Ms0` | `All105` | `Item108` | `_#10` | `Arity110` | `I106` | `H107` | `Before109` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[green(beetle), never matte(beetle)\] | \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\] | "\[\]" | `all(struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')))` | `old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))` | ?V21 | ?W21 | ?X21 | ?Y21 | ?Z21 | ?A22 | ?B22 | ?C22 | ?D22 | ?E22 | ?F22 | ?G22 | ?H22 | ?I22 | "\[\]" | all | ?J22 | ?K22 | ?L22 | ?M22 | ?N22 | ?O22 | "\[\]" | set | ?P22 | ?Q22 | ?R22 | ?S22 | \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle), green(beetle), never matte(beetle)\] | `met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')))` | ?T22 | ?U22 | ?V22 | ?W22 | ?X22 | ?Y22 | ?Z22 | ?A23 | ?B23 | ?C23 | "\[\]" | all | ?D23 | ?E23 | ?F23 | ?G23 | ?H23 | ?I23 | "\[\]" |

- `univ(all(struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))), ['all', struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))])`
- `univ(old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), ['old', never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))])`
- `findall_sorted(V21, and(functor(all(struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))), W21, X21), struct('amounts:upto', X21, Y21), arg(Y21, all(struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))), Z21), struct('cases:helps', Z21, V21), univ(A22, ['c', ...V21]), findall(1, and(functor(A22, B22, C22), struct('amounts:upto', C22, D22), arg(D22, A22, E22), functor(old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), F22, G22), struct('amounts:upto', G22, H22), arg(H22, old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), I22), identical(E22, I22)), [])), [])`
- `univ('all', ['all'])`
- `findall(J22, and(functor('all', K22, L22), struct('amounts:upto', L22, M22), arg(M22, 'all', J22), once(or(eq(M22, 1), and(is(N22, sub(M22, 1)), arg(N22, 'all', O22), not_identical(J22, O22))))), [])`
- `univ('set', ['set'])`
- `findall(Z21, or(and(functor(old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), P22, Q22), struct('amounts:upto', Q22, Y21), arg(Y21, old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle'))), Z21)), and(functor(all(struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))), R22, S22), struct('amounts:upto', S22, Y21), arg(Y21, all(struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))), Z21))), [never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))])`
- `univ(met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))), ['met', never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))])`
- `findall_sorted(T22, and(functor('set', U22, V22), struct('amounts:upto', V22, Y21), arg(Y21, 'set', V21), univ(A22, ['c', ...V21]), functor(A22, W22, X22), struct('amounts:upto', X22, D22), arg(D22, A22, E22), once(or(unify(E22, never(T22)), and(not_unify(E22, never(Y22)), unify(T22, never(E22))))), findall(1, and(functor(met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))), Z22, A23), struct('amounts:upto', A23, B23), arg(B23, met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle'))), C23), identical(C23, T22)), [])), [])`
- `univ('all', ['all'])`
- `findall(D23, and(functor('all', E23, F23), struct('amounts:upto', F23, G23), arg(G23, 'all', D23), once(or(eq(G23, 1), and(is(H23, sub(G23, 1)), arg(H23, 'all', I23), not_identical(D23, I23))))), [])`
- cases:further("\[\]", \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle), green(beetle), never matte(beetle)\], "\[\]", "\[\]")

### cases:shown(\[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

Clause 59:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\] | \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] | `old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))` | ?J23 | ?K23 | ?L23 | ?M23 | ?N23 | ?O23 | ?P23 | ?Q23 | ?R23 | ?S23 | ?T23 | ?U23 | ?V23 | ?W23 | ?X23 | ?Y23 | ?Z23 | ?A24 | ?B24 | ?C24 | ?D24 | ?E24 | ?F24 | ?G24 | ?H24 | ?I24 | \[varnished(beetle)\] | `all(struct('$md:varnished', 'beetle'))` | ?J24 | ?K24 | ?L24 | ?M24 | ?N24 | ?O24 | \[varnished(beetle)\] |

- `univ(old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), ['old', never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall_sorted(J23, and(functor(old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), K23, L23), struct('amounts:upto', L23, M23), arg(M23, old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), N23), once(or(unify(N23, never(O23)), and(not_unify(N23, never(P23)), unify(O23, never(N23))))), struct('cases:clause', O23, Q23), univ(R23, ['c', ...Q23]), functor(R23, S23, T23), struct('amounts:upto', T23, U23), arg(U23, R23, J23), findall(1, and(functor(old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), V23, W23), struct('amounts:upto', W23, X23), arg(X23, old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), Y23), identical(Y23, J23)), []), findall(1, and(functor(R23, Z23, A24), struct('amounts:upto', A24, B24), arg(B24, R23, C24), not_identical(C24, J23), once(or(unify(C24, never(D24)), and(not_unify(C24, never(E24)), unify(D24, never(C24))))), findall(1, and(functor(old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), F24, G24), struct('amounts:upto', G24, H24), arg(H24, old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), I24), identical(I24, D24)), []), not(struct('cases:settled', D24))), [])), [struct('$md:varnished', 'beetle')])`
- `univ(all(struct('$md:varnished', 'beetle')), ['all', struct('$md:varnished', 'beetle')])`
- `findall(J24, and(functor(all(struct('$md:varnished', 'beetle')), K24, L24), struct('amounts:upto', L24, M24), arg(M24, all(struct('$md:varnished', 'beetle')), J24), once(or(eq(M24, 1), and(is(N24, sub(M24, 1)), arg(N24, all(struct('$md:varnished', 'beetle')), O24), not_identical(J24, O24))))), [struct('$md:varnished', 'beetle')])`
- cases:completed(\[varnished(beetle)\], \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

### cases:completed(\[varnished(beetle)\], \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

Clause 61:

| `K` | `Ks` | `Ls` | `Case` | `New` | `Old` | `L` | `_#0` | `Arity150` | `I` | `_#1` | `Arity151` | `Ms` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| varnished(beetle) | "\[\]" | \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\] | \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] | `struct('new', struct('$md:varnished', 'beetle'))` | `old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))` | ?P24 | ?Q24 | ?R24 | ?S24 | ?T24 | ?U24 | \[varnished(beetle), never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\] |

- `univ(struct('new', struct('$md:varnished', 'beetle')), ['new', struct('$md:varnished', 'beetle')])`
- `univ(old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), ['old', never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall(P24, or(and(functor(struct('new', struct('$md:varnished', 'beetle')), Q24, R24), struct('amounts:upto', R24, S24), arg(S24, struct('new', struct('$md:varnished', 'beetle')), P24)), and(functor(old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), T24, U24), struct('amounts:upto', U24, S24), arg(S24, old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), P24))), [struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- cases:shown(\[varnished(beetle), never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

### cases:shown(\[varnished(beetle), never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

Clause 59:

| `Ls` | `Case` | `Old` | `K` | `_#0` | `Arity136` | `I` | `L` | `M` | `_#1` | `C` | `D` | `_#2` | `Arity137` | `J` | `_#3` | `Arity139` | `I138` | `Item138` | `_#4` | `Arity140` | `H` | `N` | `P` | `_#5` | `_#6` | `Arity142` | `I141` | `Item141` | `Ks0` | `All143` | `Item146` | `_#7` | `Arity148` | `I144` | `H145` | `Before147` | `Ks` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| \[varnished(beetle), never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\] | \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] | `old(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))` | ?V24 | ?W24 | ?X24 | ?Y24 | ?Z24 | ?A25 | ?B25 | ?C25 | ?D25 | ?E25 | ?F25 | ?G25 | ?H25 | ?I25 | ?J25 | ?K25 | ?L25 | ?M25 | ?N25 | ?O25 | ?P25 | ?Q25 | ?R25 | ?S25 | ?T25 | ?U25 | "\[\]" | all | ?V25 | ?W25 | ?X25 | ?Y25 | ?Z25 | ?A26 | "\[\]" |

- `univ(old(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), ['old', struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall_sorted(V24, and(functor(old(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), W24, X24), struct('amounts:upto', X24, Y24), arg(Y24, old(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), Z24), once(or(unify(Z24, never(A25)), and(not_unify(Z24, never(B25)), unify(A25, never(Z24))))), struct('cases:clause', A25, C25), univ(D25, ['c', ...C25]), functor(D25, E25, F25), struct('amounts:upto', F25, G25), arg(G25, D25, V24), findall(1, and(functor(old(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), H25, I25), struct('amounts:upto', I25, J25), arg(J25, old(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), K25), identical(K25, V24)), []), findall(1, and(functor(D25, L25, M25), struct('amounts:upto', M25, N25), arg(N25, D25, O25), not_identical(O25, V24), once(or(unify(O25, never(P25)), and(not_unify(O25, never(Q25)), unify(P25, never(O25))))), findall(1, and(functor(old(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), R25, S25), struct('amounts:upto', S25, T25), arg(T25, old(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), U25), identical(U25, P25)), []), not(struct('cases:settled', P25))), [])), [])`
- `univ('all', ['all'])`
- `findall(V25, and(functor('all', W25, X25), struct('amounts:upto', X25, Y25), arg(Y25, 'all', V25), once(or(eq(Y25, 1), and(is(Z25, sub(Y25, 1)), arg(Z25, 'all', A26), not_identical(V25, A26))))), [])`
- cases:completed("\[\]", \[varnished(beetle), never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

## Derived facts

### question 1(?B26)

| ?B26 |
| --- |
| beetle |

### cases:possible(?B26)

| ?B26 |
| --- |
| green(beetle) |
| blue(beetle) |
| matte(beetle) |
| glossy(beetle) |
| varnished(beetle) |

### cases:clause(?B26, ?C26)

| ?B26 | ?C26 |
| --- | --- |
| green(beetle) | \[green(beetle), blue(beetle)\] |
| blue(beetle) | \[green(beetle), blue(beetle)\] |
| matte(beetle) | \[matte(beetle), never green(beetle)\] |
| never green(beetle) | \[matte(beetle), never green(beetle)\] |
| glossy(beetle) | \[glossy(beetle), never blue(beetle)\] |
| never blue(beetle) | \[glossy(beetle), never blue(beetle)\] |
| varnished(beetle) | \[varnished(beetle), never matte(beetle)\] |
| never matte(beetle) | \[varnished(beetle), never matte(beetle)\] |
| varnished(beetle) | \[varnished(beetle), never glossy(beetle)\] |
| never glossy(beetle) | \[varnished(beetle), never glossy(beetle)\] |

### glossy(?B26)

No answers.

### matte(?B26)

No answers.

### varnished(?B26)

No answers.

### question 2(?B26, ?C26)

| ?B26 | ?C26 |
| --- | --- |
| beetle | \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] |

### question 3(?B26, ?C26)

| ?B26 | ?C26 |
| --- | --- |
| beetle | \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] |

## Calls

### question 1(?A)

| ?A |
| --- |
| beetle |

### certain varnished(?B)

| ?B |
| --- |
| beetle |

### cases:possible(varnished(?C))

| ?C |
| --- |
| beetle |

### cases:relevant(varnished(beetle), ?D)

| ?D |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:gather(\[varnished(beetle)\], \[never varnished(beetle)\], ?E)

| ?E |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### amounts:upto(1, ?F)

| ?F |
| --- |
| 1 |

### cases:helps(varnished(beetle), ?G)

| ?G |
| --- |
| \[varnished(beetle), never matte(beetle)\] |
| \[varnished(beetle), never glossy(beetle)\] |

### cases:settled(varnished(beetle))

No.

### cases:clause(varnished(beetle), \[varnished(beetle)\])

No.

### cases:clause(varnished(beetle), ?H)

| ?H |
| --- |
| \[varnished(beetle), never matte(beetle)\] |
| \[varnished(beetle), never glossy(beetle)\] |

### amounts:upto(2, ?I)

| ?I |
| --- |
| 1 |
| 2 |

### cases:settled(never matte(beetle))

No.

### cases:clause(never matte(beetle), \[never matte(beetle)\])

No.

### cases:clause(matte(beetle), ?_9)

| ?_9 |
| --- |
| \[matte(beetle), never green(beetle)\] |

### cases:settled(never glossy(beetle))

No.

### cases:clause(never glossy(beetle), \[never glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?_9)

| ?_9 |
| --- |
| \[glossy(beetle), never blue(beetle)\] |

### cases:further(\[glossy(beetle), matte(beetle)\], \[never varnished(beetle), varnished(beetle)\], \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\], ?K)

| ?K |
| --- |
| \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:gather(\[glossy(beetle), matte(beetle)\], \[never varnished(beetle), varnished(beetle)\], ?L)

| ?L |
| --- |
| \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:helps(glossy(beetle), ?M)

| ?M |
| --- |
| \[glossy(beetle), never blue(beetle)\] |

### cases:settled(glossy(beetle))

No.

### cases:clause(glossy(beetle), \[glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?N)

| ?N |
| --- |
| \[glossy(beetle), never blue(beetle)\] |

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_14)

| ?_14 |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:helps(matte(beetle), ?M)

| ?M |
| --- |
| \[matte(beetle), never green(beetle)\] |

### cases:settled(matte(beetle))

No.

### cases:clause(matte(beetle), \[matte(beetle)\])

No.

### cases:clause(matte(beetle), ?P)

| ?P |
| --- |
| \[matte(beetle), never green(beetle)\] |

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

### cases:further(\[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\]\], ?T)

| ?T |
| --- |
| \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\] |

### cases:gather(\[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\], ?U)

| ?U |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:helps(blue(beetle), ?V)

| ?V |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(blue(beetle))

No.

### cases:clause(blue(beetle), \[blue(beetle)\])

No.

### cases:clause(blue(beetle), ?W)

| ?W |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:settled(green(beetle))

No.

### cases:clause(green(beetle), \[green(beetle)\])

No.

### cases:clause(never green(beetle), ?_23)

| ?_23 |
| --- |
| \[matte(beetle), never green(beetle)\] |

### cases:helps(green(beetle), ?V)

| ?V |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:clause(green(beetle), ?Y)

| ?Y |
| --- |
| \[green(beetle), blue(beetle)\] |

### cases:clause(never blue(beetle), ?_25)

| ?_25 |
| --- |
| \[glossy(beetle), never blue(beetle)\] |

### cases:helps(never glossy(beetle), ?V)

No answers.

### cases:clause(never glossy(beetle), ?A1)

| ?A1 |
| --- |
| \[varnished(beetle), never glossy(beetle)\] |

### cases:clause(never varnished(beetle), ?_27)

No answers.

### cases:helps(never matte(beetle), ?V)

No answers.

### cases:clause(never matte(beetle), ?C1)

| ?C1 |
| --- |
| \[varnished(beetle), never matte(beetle)\] |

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

### cases:further(\[never blue(beetle), never green(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?H1)

| ?H1 |
| --- |
| \[\[green(beetle), blue(beetle)\]\] |

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], ?I1)

| ?I1 |
| --- |
| "\[\]" |

### cases:helps(never blue(beetle), ?J1)

| ?J1 |
| --- |
| \[glossy(beetle), never blue(beetle)\] |

### cases:clause(never blue(beetle), ?K1)

| ?K1 |
| --- |
| \[glossy(beetle), never blue(beetle)\] |

### cases:clause(never glossy(beetle), ?_37)

| ?_37 |
| --- |
| \[varnished(beetle), never glossy(beetle)\] |

### cases:helps(never green(beetle), ?J1)

| ?J1 |
| --- |
| \[matte(beetle), never green(beetle)\] |

### cases:clause(never green(beetle), ?M1)

| ?M1 |
| --- |
| \[matte(beetle), never green(beetle)\] |

### cases:clause(never matte(beetle), ?_39)

| ?_39 |
| --- |
| \[varnished(beetle), never matte(beetle)\] |

### amounts:upto(0, ?O1)

No answers.

### cases:further("\[\]", \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle), never blue(beetle), never green(beetle)\], "\[\]", ?P1)

| ?P1 |
| --- |
| "\[\]" |

### cases:solve(\[\[never varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:varnished', 'beetle'))), c(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

Yes.

### cases:step(\[never varnished(beetle)\], `set(c(never(struct('$md:varnished', 'beetle'))), c(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

Yes.

### cases:clash(\[never varnished(beetle)\])

No.

### cases:branch(\[never varnished(beetle)\], `set(c(never(struct('$md:varnished', 'beetle'))), c(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))), c(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?Q1)

| ?Q1 |
| --- |
| none |

### cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?R1)

| ?R1 |
| --- |
| none |

### cases:clash(\[never glossy(beetle), never matte(beetle)\])

No.

### cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?S1)

| ?S1 |
| --- |
| none |

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?T1)

| ?T1 |
| --- |
| none |

### cases:step(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?U1)

| ?U1 |
| --- |
| none |

### cases:clash(\[never blue(beetle), never green(beetle)\])

No.

### cases:branch(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?V1)

| ?V1 |
| --- |
| none |

### cases:search(`set('c')`, ?W1)

| ?W1 |
| --- |
| none |

### cases:step("\[\]", `set('c')`, ?X1)

| ?X1 |
| --- |
| none |

### cases:record(none, \[never blue(beetle), never green(beetle)\], ?Y1)

| ?Y1 |
| --- |
| none |

### cases:record(none, \[never glossy(beetle), never matte(beetle)\], ?Z1)

| ?Z1 |
| --- |
| none |

### cases:record(none, \[never varnished(beetle)\], none)

Yes.

### cases:possible(green(?A2))

| ?A2 |
| --- |
| beetle |

### cases:possible(blue(?B2))

| ?B2 |
| --- |
| beetle |

### cases:possible(matte(?C2))

| ?C2 |
| --- |
| beetle |

### cases:possible(glossy(?D2))

| ?D2 |
| --- |
| beetle |

### glossy(?E2)

No answers.

### matte(?F2)

No answers.

### varnished(?G2)

No answers.

### question 2(?H2, ?I2)

| ?H2 | ?I2 |
| --- | --- |
| beetle | \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] |

### `open_case(struct('$md:matte', J2), K2)`

| ?J2 | ?K2 |
| --- | --- |
| beetle | \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] |

### cases:relevant(matte(beetle), ?L2)

| ?L2 |
| --- |
| \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:gather(\[matte(beetle)\], \[never matte(beetle)\], ?M2)

| ?M2 |
| --- |
| \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:further(\[green(beetle)\], \[never matte(beetle), matte(beetle)\], \[\[matte(beetle), never green(beetle)\]\], ?N2)

| ?N2 |
| --- |
| \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:gather(\[green(beetle)\], \[never matte(beetle), matte(beetle)\], ?O2)

| ?O2 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:further(\[never blue(beetle), never green(beetle)\], \[never matte(beetle), matte(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?P2)

| ?P2 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never matte(beetle), matte(beetle), green(beetle)\], ?Q2)

| ?Q2 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\]\] |

### cases:further(\[blue(beetle), never glossy(beetle)\], \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\], ?R2)

| ?R2 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\]\] |

### cases:gather(\[blue(beetle), never glossy(beetle)\], \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\], ?S2)

| ?S2 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle), blue(beetle), never glossy(beetle)\], "\[\]", ?T2)

| ?T2 |
| --- |
| "\[\]" |

### cases:solve(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], cases:open(?U2))

| ?U2 |
| --- |
| \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\] |

### cases:search(`set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(?V2))

| ?V2 |
| --- |
| \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\] |

### cases:step(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(?W2))

| ?W2 |
| --- |
| \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\] |

### cases:clash(\[never matte(beetle)\])

No.

### cases:branch(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(?X2))

| ?X2 |
| --- |
| \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\] |

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?Y2)

| ?Y2 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), glossy(beetle)\]) |

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?Z2)

| ?Z2 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), glossy(beetle)\]) |

### cases:clash(\[never green(beetle)\])

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?A3)

| ?A3 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), glossy(beetle)\]) |

### cases:search(`set(c(struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?B3)

| ?B3 |
| --- |
| cases:open(\[blue(beetle), glossy(beetle)\]) |

### cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?C3)

| ?C3 |
| --- |
| cases:open(\[blue(beetle), glossy(beetle)\]) |

### cases:clash(\[blue(beetle)\])

No.

### cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?D3)

| ?D3 |
| --- |
| cases:open(\[blue(beetle), glossy(beetle)\]) |

### cases:search(`set(c(struct('$md:glossy', 'beetle')))`, ?E3)

| ?E3 |
| --- |
| cases:open(\[glossy(beetle)\]) |

### cases:step(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, ?F3)

| ?F3 |
| --- |
| cases:open(\[glossy(beetle)\]) |

### cases:clash(\[glossy(beetle)\])

No.

### cases:branch(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, ?G3)

| ?G3 |
| --- |
| cases:open(\[glossy(beetle)\]) |

### cases:search(set, ?H3)

| ?H3 |
| --- |
| cases:open("\[\]") |

### cases:step("\[\]", set, ?I3)

| ?I3 |
| --- |
| cases:open("\[\]") |

### cases:record(cases:open("\[\]"), \[glossy(beetle)\], ?J3)

| ?J3 |
| --- |
| cases:open(\[glossy(beetle)\]) |

### cases:record(cases:open(\[glossy(beetle)\]), \[blue(beetle)\], ?K3)

| ?K3 |
| --- |
| cases:open(\[blue(beetle), glossy(beetle)\]) |

### cases:record(cases:open(\[blue(beetle), glossy(beetle)\]), \[never green(beetle)\], ?L3)

| ?L3 |
| --- |
| cases:open(\[never green(beetle), blue(beetle), glossy(beetle)\]) |

### cases:record(cases:open(\[never green(beetle), blue(beetle), glossy(beetle)\]), \[never matte(beetle)\], cases:open(?M3))

| ?M3 |
| --- |
| \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\] |

### cases:shown(\[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], ?N3)

| ?N3 |
| --- |
| \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] |

### cases:settled(never varnished(beetle))

No.

### cases:clause(never varnished(beetle), \[never varnished(beetle)\])

No.

### cases:completed(\[varnished(beetle)\], \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], ?O3)

| ?O3 |
| --- |
| \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] |

### cases:shown(\[varnished(beetle), never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], ?P3)

| ?P3 |
| --- |
| \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] |

### cases:clause(never varnished(beetle), ?Q3)

No answers.

### cases:completed("\[\]", \[varnished(beetle), never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], ?R3)

| ?R3 |
| --- |
| \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\] |

### question 3(?S3, ?T3)

| ?S3 | ?T3 |
| --- | --- |
| beetle | \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] |

### `open_case(struct('$md:glossy', U3), V3)`

| ?U3 | ?V3 |
| --- | --- |
| beetle | \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] |

### cases:relevant(glossy(beetle), ?W3)

| ?W3 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] |

### cases:gather(\[glossy(beetle)\], \[never glossy(beetle)\], ?X3)

| ?X3 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] |

### cases:further(\[blue(beetle)\], \[never glossy(beetle), glossy(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\], ?Y3)

| ?Y3 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] |

### cases:gather(\[blue(beetle)\], \[never glossy(beetle), glossy(beetle)\], ?Z3)

| ?Z3 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] |

### cases:further(\[never blue(beetle), never green(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?A4)

| ?A4 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] |

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle)\], ?B4)

| ?B4 |
| --- |
| \[\[matte(beetle), never green(beetle)\]\] |

### cases:further(\[green(beetle), never matte(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\], \[\[matte(beetle), never green(beetle)\]\], ?C4)

| ?C4 |
| --- |
| \[\[matte(beetle), never green(beetle)\]\] |

### cases:gather(\[green(beetle), never matte(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\], ?D4)

| ?D4 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle), green(beetle), never matte(beetle)\], "\[\]", ?E4)

| ?E4 |
| --- |
| "\[\]" |

### cases:solve(\[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], cases:open(?F4))

| ?F4 |
| --- |
| \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\] |

### cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(?G4))

| ?G4 |
| --- |
| \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\] |

### cases:step(\[never glossy(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(?H4))

| ?H4 |
| --- |
| \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\] |

### cases:clash(\[never glossy(beetle)\])

No.

### cases:branch(\[never glossy(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(?I4))

| ?I4 |
| --- |
| \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\] |

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?J4)

| ?J4 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), matte(beetle)\]) |

### cases:step(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?K4)

| ?K4 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), matte(beetle)\]) |

### cases:clash(\[never blue(beetle)\])

No.

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?L4)

| ?L4 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), matte(beetle)\]) |

### cases:search(`set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?M4)

| ?M4 |
| --- |
| cases:open(\[green(beetle), matte(beetle)\]) |

### cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?N4)

| ?N4 |
| --- |
| cases:open(\[green(beetle), matte(beetle)\]) |

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?O4)

| ?O4 |
| --- |
| cases:open(\[green(beetle), matte(beetle)\]) |

### cases:search(`set(c(struct('$md:matte', 'beetle')))`, ?P4)

| ?P4 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:step(\[matte(beetle)\], `set(c(struct('$md:matte', 'beetle')))`, ?Q4)

| ?Q4 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:clash(\[matte(beetle)\])

No.

### cases:branch(\[matte(beetle)\], `set(c(struct('$md:matte', 'beetle')))`, ?R4)

| ?R4 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:record(cases:open("\[\]"), \[matte(beetle)\], ?S4)

| ?S4 |
| --- |
| cases:open(\[matte(beetle)\]) |

### cases:record(cases:open(\[matte(beetle)\]), \[green(beetle)\], ?T4)

| ?T4 |
| --- |
| cases:open(\[green(beetle), matte(beetle)\]) |

### cases:record(cases:open(\[green(beetle), matte(beetle)\]), \[never blue(beetle)\], ?U4)

| ?U4 |
| --- |
| cases:open(\[never blue(beetle), green(beetle), matte(beetle)\]) |

### cases:record(cases:open(\[never blue(beetle), green(beetle), matte(beetle)\]), \[never glossy(beetle)\], cases:open(?V4))

| ?V4 |
| --- |
| \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\] |

### cases:shown(\[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], ?W4)

| ?W4 |
| --- |
| \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] |

### cases:completed(\[varnished(beetle)\], \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], ?X4)

| ?X4 |
| --- |
| \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] |

### cases:shown(\[varnished(beetle), never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], ?Y4)

| ?Y4 |
| --- |
| \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] |

### cases:completed("\[\]", \[varnished(beetle), never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], ?Z4)

| ?Z4 |
| --- |
| \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\] |

### certain varnished(beetle)

Yes.

### cases:possible(varnished(beetle))

Yes.

### certain matte(beetle)

No.

### cases:possible(matte(beetle))

Yes.

### cases:solve(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

No.

### cases:step(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

No.

### cases:branch(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

No.

### cases:record(cases:open(\[never green(beetle), blue(beetle), glossy(beetle)\]), \[never matte(beetle)\], none)

No.

### certain glossy(beetle)

No.

### cases:possible(glossy(beetle))

Yes.

### cases:solve(\[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

No.

### cases:step(\[never glossy(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

No.

### cases:branch(\[never glossy(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

No.

### cases:record(cases:open(\[never blue(beetle), green(beetle), matte(beetle)\]), \[never glossy(beetle)\], none)

No.

### certain green(beetle)

No.

### cases:possible(green(beetle))

Yes.

### cases:relevant(green(beetle), ?A5)

| ?A5 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?B5)

| ?B5 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?C5)

| ?C5 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\] |

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], ?D5)

| ?D5 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\]\] |

### cases:further(\[blue(beetle), never glossy(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\], ?E5)

| ?E5 |
| --- |
| \[\[glossy(beetle), never blue(beetle)\]\] |

### cases:gather(\[blue(beetle), never glossy(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], ?F5)

| ?F5 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never glossy(beetle)\], "\[\]", ?G5)

| ?G5 |
| --- |
| "\[\]" |

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

No.

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, none)

No.

### cases:record(cases:open(\[blue(beetle), glossy(beetle)\]), \[never green(beetle)\], none)

No.

### certain blue(beetle)

No.

### cases:possible(blue(beetle))

Yes.

### cases:relevant(blue(beetle), ?H5)

| ?H5 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] |

### cases:gather(\[blue(beetle)\], \[never blue(beetle)\], ?I5)

| ?I5 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] |

### cases:further(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?J5)

| ?J5 |
| --- |
| \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\] |

### cases:gather(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], ?K5)

| ?K5 |
| --- |
| \[\[matte(beetle), never green(beetle)\]\] |

### cases:further(\[green(beetle), never matte(beetle)\], \[never blue(beetle), blue(beetle), never green(beetle)\], \[\[matte(beetle), never green(beetle)\]\], ?L5)

| ?L5 |
| --- |
| \[\[matte(beetle), never green(beetle)\]\] |

### cases:gather(\[green(beetle), never matte(beetle)\], \[never blue(beetle), blue(beetle), never green(beetle)\], ?M5)

| ?M5 |
| --- |
| "\[\]" |

### cases:further("\[\]", \[never blue(beetle), blue(beetle), never green(beetle), green(beetle), never matte(beetle)\], "\[\]", ?N5)

| ?N5 |
| --- |
| "\[\]" |

### cases:solve(\[\[never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

No.

### cases:step(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

No.

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, none)

No.

### cases:record(cases:open(\[green(beetle), matte(beetle)\]), \[never blue(beetle)\], none)

No.
