# Proof in Logic Markdown

## Answers

### certain visible(?car)

- certain visible(beetle)

### certain heavy(?car)

No answers.

### open bright(?car)

- open bright(beetle): blue(beetle), visible(beetle), never bright(beetle), never green(beetle)

## Check results

### car(?car)

- [x] car(beetle)

## Steps

### question 1(beetle)

Clause 9, line 51:

?car = beetle

- certain visible(beetle)

### certain visible(beetle)

Clause 59:

`A` = visible(beetle), `Cs` = \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\]

- cases:possible(visible(beetle))
- cases:relevant(visible(beetle), \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])
- cases:solve(\[\[never visible(beetle)\], \[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], none)

### cases:possible(visible(beetle))

Clause 26, line 31:

?car = beetle

- cases:possible(bright(beetle))

### cases:possible(bright(beetle))

Clause 24, line 23:

?car = beetle

- cases:possible(green(beetle))

### cases:possible(green(beetle))

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:relevant(visible(beetle), \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

Clause 43:

`L` = visible(beetle), `Cs` = \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], `M` = never visible(beetle), `_#0` = ?A

- `once(or(unify(struct('$md:visible', 'beetle'), never(never(struct('$md:visible', 'beetle')))), and(not_unify(struct('$md:visible', 'beetle'), never(A)), unify(never(struct('$md:visible', 'beetle')), never(struct('$md:visible', 'beetle'))))))`
- cases:gather(\[visible(beetle)\], \[never visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

### cases:gather(\[visible(beetle)\], \[never visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

Clause 44:

`Ls` = \[visible(beetle)\], `Seen` = \[never visible(beetle)\], `Cs` = \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], `All` = `all(struct('$md:visible', 'beetle'))`, `Old` = `old(never(struct('$md:visible', 'beetle')))`, `C` = ?B, `_#0` = ?C, `Arity90` = ?D, `I` = ?E, `L` = ?F, `D` = ?G, `_#1` = ?H, `Arity91` = ?I, `J` = ?J, `K` = ?K, `_#2` = ?L, `Arity92` = ?M, `H` = ?N, `S` = ?O, `Cs0` = \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\], `All93` = `all([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))])`, `Item96` = ?P, `_#3` = ?Q, `Arity98` = ?R, `I94` = ?S, `H95` = ?T, `Before97` = ?U, `New` = \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\], `Set` = `set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))])`, `_#4` = ?V, `Arity99` = ?W, `_#5` = ?X, `Arity100` = ?Y, `Next` = \[never visible(beetle), visible(beetle)\], `Met` = `met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'))`, `M` = ?Z, `_#6` = ?A1, `Arity101` = ?B1, `_#7` = ?C1, `Arity102` = ?D1, `_#8` = ?E1, `_#9` = ?F1, `Arity104` = ?G1, `I103` = ?H1, `Item103` = ?I1, `Ms0` = \[blue(beetle), bright(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle'))`, `Item108` = ?J1, `_#10` = ?K1, `Arity110` = ?L1, `I106` = ?M1, `H107` = ?N1, `Before109` = ?O1, `Ms` = \[blue(beetle), bright(beetle)\]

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

Clause 46:

`L` = blue(beetle), `Ls` = \[bright(beetle)\], `Seen` = \[never visible(beetle), visible(beetle)\], `New` = \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\], `Cs` = \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], `Rest` = \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], `Set` = `set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))])`, `More` = `more([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))])`, `C` = ?P1, `_#0` = ?Q1, `Arity111` = ?R1, `I` = ?S1, `_#1` = ?T1, `Arity112` = ?U1

- cases:gather(\[blue(beetle), bright(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])
- `univ(set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]), ['set', [struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- `univ(more([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), ['more', [struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- `findall(P1, or(and(functor(set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))]), P1)), and(functor(more([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), P1))), [[struct('$md:visible', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle'))], [struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]])`

### cases:gather(\[blue(beetle), bright(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

Clause 44:

`Ls` = \[blue(beetle), bright(beetle)\], `Seen` = \[never visible(beetle), visible(beetle)\], `Cs` = \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], `All` = `all(struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle'))`, `Old` = `old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'))`, `C` = ?V1, `_#0` = ?W1, `Arity90` = ?X1, `I` = ?Y1, `L` = ?Z1, `D` = ?A2, `_#1` = ?B2, `Arity91` = ?C2, `J` = ?D2, `K` = ?E2, `_#2` = ?F2, `Arity92` = ?G2, `H` = ?H2, `S` = ?I2, `Cs0` = \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `All93` = `all([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `Item96` = ?J2, `_#3` = ?K2, `Arity98` = ?L2, `I94` = ?M2, `H95` = ?N2, `Before97` = ?O2, `New` = \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `_#4` = ?P2, `Arity99` = ?Q2, `_#5` = ?R2, `Arity100` = ?S2, `Next` = \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\], `Met` = `met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle'))`, `M` = ?T2, `_#6` = ?U2, `Arity101` = ?V2, `_#7` = ?W2, `Arity102` = ?X2, `_#8` = ?Y2, `_#9` = ?Z2, `Arity104` = ?A3, `I103` = ?B3, `Item103` = ?C3, `Ms0` = \[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], `All105` = `all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')))`, `Item108` = ?D3, `_#10` = ?E3, `Arity110` = ?F3, `I106` = ?G3, `H107` = ?H3, `Before109` = ?I3, `Ms` = \[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\]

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

Clause 46:

`L` = green(beetle), `Ls` = \[never blue(beetle), never bright(beetle), never green(beetle)\], `Seen` = \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\], `New` = \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `Cs` = \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], `Rest` = \[\[green(beetle), never bright(beetle)\]\], `Set` = `set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `More` = `more([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))])`, `C` = ?J3, `_#0` = ?K3, `Arity111` = ?L3, `I` = ?M3, `_#1` = ?N3, `Arity112` = ?O3

- cases:gather(\[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\], \[\[green(beetle), never bright(beetle)\]\])
- `univ(set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(more([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]])`
- `findall(J3, or(and(functor(set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), J3)), and(functor(more([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), N3, O3), struct('amounts:upto', O3, M3), arg(M3, more([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]), J3))), [[struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))]])`

### cases:gather(\[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\], \[\[green(beetle), never bright(beetle)\]\])

Clause 44:

`Ls` = \[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], `Seen` = \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\], `Cs` = \[\[green(beetle), never bright(beetle)\]\], `All` = `all(struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')))`, `Old` = `old(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle'))`, `C` = ?P3, `_#0` = ?Q3, `Arity90` = ?R3, `I` = ?S3, `L` = ?T3, `D` = ?U3, `_#1` = ?V3, `Arity91` = ?W3, `J` = ?X3, `K` = ?Y3, `_#2` = ?Z3, `Arity92` = ?A4, `H` = ?B4, `S` = ?C4, `Cs0` = \[\[green(beetle), never bright(beetle)\], \[green(beetle), never bright(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))], [struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))])`, `Item96` = ?D4, `_#3` = ?E4, `Arity98` = ?F4, `I94` = ?G4, `H95` = ?H4, `Before97` = ?I4, `New` = \[\[green(beetle), never bright(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))])`, `_#4` = ?J4, `Arity99` = ?K4, `_#5` = ?L4, `Arity100` = ?M4, `Next` = \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle), green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], `Met` = `met(never(struct('$md:visible', 'beetle')), struct('$md:visible', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')))`, `M` = ?N4, `_#6` = ?O4, `Arity101` = ?P4, `_#7` = ?Q4, `Arity102` = ?R4, `_#8` = ?S4, `_#9` = ?T4, `Arity104` = ?U4, `I103` = ?V4, `Item103` = ?W4, `Ms0` = "\[\]", `All105` = all, `Item108` = ?X4, `_#10` = ?Y4, `Arity110` = ?Z4, `I106` = ?A5, `H107` = ?B5, `Before109` = ?C5, `Ms` = "\[\]"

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

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:clause(bright(beetle), \[bright(beetle), never green(beetle)\])

Clause 24, line 23:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[bright(beetle), never green(beetle)\])

Clause 24, line 23:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(green(beetle), \[green(beetle), never bright(beetle)\])

Clause 25, line 27:

?car = beetle

- cases:possible(bright(beetle))

### cases:clause(never bright(beetle), \[green(beetle), never bright(beetle)\])

Clause 25, line 27:

?car = beetle

- cases:possible(bright(beetle))

### cases:clause(visible(beetle), \[visible(beetle), never bright(beetle)\])

Clause 26, line 31:

?car = beetle

- cases:possible(bright(beetle))

### cases:clause(never bright(beetle), \[visible(beetle), never bright(beetle)\])

Clause 26, line 31:

?car = beetle

- cases:possible(bright(beetle))

### cases:clause(visible(beetle), \[visible(beetle), never blue(beetle)\])

Clause 27, line 35:

?car = beetle

- cases:possible(blue(beetle))

### cases:clause(never blue(beetle), \[visible(beetle), never blue(beetle)\])

Clause 27, line 35:

?car = beetle

- cases:possible(blue(beetle))

### question 3(beetle, \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

Clause 13, line 53:

?car = beetle, `V1` = \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\]

- open bright(beetle)

### open bright(beetle)

Clause 61:

`A` = bright(beetle), `Case` = \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\], `Cs` = \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `Ls` = \[never bright(beetle), never green(beetle), blue(beetle)\]

- cases:possible(bright(beetle))
- cases:relevant(bright(beetle), \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(\[never bright(beetle), never green(beetle), blue(beetle)\]))
- cases:shown(\[never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

### cases:relevant(bright(beetle), \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 43:

`L` = bright(beetle), `Cs` = \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `M` = never bright(beetle), `_#0` = ?D5

- `once(or(unify(struct('$md:bright', 'beetle'), never(never(struct('$md:bright', 'beetle')))), and(not_unify(struct('$md:bright', 'beetle'), never(D5)), unify(never(struct('$md:bright', 'beetle')), never(struct('$md:bright', 'beetle'))))))`
- cases:gather(\[bright(beetle)\], \[never bright(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[bright(beetle)\], \[never bright(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 44:

`Ls` = \[bright(beetle)\], `Seen` = \[never bright(beetle)\], `Cs` = \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `All` = `all(struct('$md:bright', 'beetle'))`, `Old` = `old(never(struct('$md:bright', 'beetle')))`, `C` = ?E5, `_#0` = ?F5, `Arity90` = ?G5, `I` = ?H5, `L` = ?I5, `D` = ?J5, `_#1` = ?K5, `Arity91` = ?L5, `J` = ?M5, `K` = ?N5, `_#2` = ?O5, `Arity92` = ?P5, `H` = ?Q5, `S` = ?R5, `Cs0` = \[\[bright(beetle), never green(beetle)\]\], `All93` = `all([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))])`, `Item96` = ?S5, `_#3` = ?T5, `Arity98` = ?U5, `I94` = ?V5, `H95` = ?W5, `Before97` = ?X5, `New` = \[\[bright(beetle), never green(beetle)\]\], `Set` = `set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))])`, `_#4` = ?Y5, `Arity99` = ?Z5, `_#5` = ?A6, `Arity100` = ?B6, `Next` = \[never bright(beetle), bright(beetle)\], `Met` = `met(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'))`, `M` = ?C6, `_#6` = ?D6, `Arity101` = ?E6, `_#7` = ?F6, `Arity102` = ?G6, `_#8` = ?H6, `_#9` = ?I6, `Arity104` = ?J6, `I103` = ?K6, `Item103` = ?L6, `Ms0` = \[green(beetle)\], `All105` = `all(struct('$md:green', 'beetle'))`, `Item108` = ?M6, `_#10` = ?N6, `Arity110` = ?O6, `I106` = ?P6, `H107` = ?Q6, `Before109` = ?R6, `Ms` = \[green(beetle)\]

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

Clause 46:

`L` = green(beetle), `Ls` = "\[\]", `Seen` = \[never bright(beetle), bright(beetle)\], `New` = \[\[bright(beetle), never green(beetle)\]\], `Cs` = \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `C` = ?S6, `_#0` = ?T6, `Arity111` = ?U6, `I` = ?V6, `_#1` = ?W6, `Arity112` = ?X6

- cases:gather(\[green(beetle)\], \[never bright(beetle), bright(beetle)\], \[\[green(beetle), blue(beetle)\]\])
- `univ(set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(S6, or(and(functor(set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]), T6, U6), struct('amounts:upto', U6, V6), arg(V6, set([struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))]), S6)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), W6, X6), struct('amounts:upto', X6, V6), arg(V6, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), S6))), [[struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[green(beetle)\], \[never bright(beetle), bright(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 44:

`Ls` = \[green(beetle)\], `Seen` = \[never bright(beetle), bright(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\]\], `All` = `all(struct('$md:green', 'beetle'))`, `Old` = `old(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'))`, `C` = ?Y6, `_#0` = ?Z6, `Arity90` = ?A7, `I` = ?B7, `L` = ?C7, `D` = ?D7, `_#1` = ?E7, `Arity91` = ?F7, `J` = ?G7, `K` = ?H7, `_#2` = ?I7, `Arity92` = ?J7, `H` = ?K7, `S` = ?L7, `Cs0` = \[\[green(beetle), blue(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `Item96` = ?M7, `_#3` = ?N7, `Arity98` = ?O7, `I94` = ?P7, `H95` = ?Q7, `Before97` = ?R7, `New` = \[\[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `_#4` = ?S7, `Arity99` = ?T7, `_#5` = ?U7, `Arity100` = ?V7, `Next` = \[never bright(beetle), bright(beetle), green(beetle)\], `Met` = `met(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'))`, `M` = ?W7, `_#6` = ?X7, `Arity101` = ?Y7, `_#7` = ?Z7, `Arity102` = ?A8, `_#8` = ?B8, `_#9` = ?C8, `Arity104` = ?D8, `I103` = ?E8, `Item103` = ?F8, `Ms0` = \[never blue(beetle), never green(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Item108` = ?G8, `_#10` = ?H8, `Arity110` = ?I8, `I106` = ?J8, `H107` = ?K8, `Before109` = ?L8, `Ms` = \[never blue(beetle), never green(beetle)\]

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

Clause 46:

`L` = never blue(beetle), `Ls` = \[never green(beetle)\], `Seen` = \[never bright(beetle), bright(beetle), green(beetle)\], `New` = \[\[green(beetle), blue(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `More` = more, `C` = ?M8, `_#0` = ?N8, `Arity111` = ?O8, `I` = ?P8, `_#1` = ?Q8, `Arity112` = ?R8

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never bright(beetle), bright(beetle), green(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(M8, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), N8, O8), struct('amounts:upto', O8, P8), arg(P8, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), M8)), and(functor('more', Q8, R8), struct('amounts:upto', R8, P8), arg(P8, 'more', M8))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never bright(beetle), bright(beetle), green(beetle)\], "\[\]")

Clause 44:

`Ls` = \[never blue(beetle), never green(beetle)\], `Seen` = \[never bright(beetle), bright(beetle), green(beetle)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Old` = `old(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'))`, `C` = ?S8, `_#0` = ?T8, `Arity90` = ?U8, `I` = ?V8, `L` = ?W8, `D` = ?X8, `_#1` = ?Y8, `Arity91` = ?Z8, `J` = ?A9, `K` = ?B9, `_#2` = ?C9, `Arity92` = ?D9, `H` = ?E9, `S` = ?F9, `Cs0` = "\[\]", `All93` = all, `Item96` = ?G9, `_#3` = ?H9, `Arity98` = ?I9, `I94` = ?J9, `H95` = ?K9, `Before97` = ?L9, `New` = "\[\]", `Set` = set, `_#4` = ?M9, `Arity99` = ?N9, `_#5` = ?O9, `Arity100` = ?P9, `Next` = \[never bright(beetle), bright(beetle), green(beetle), never blue(beetle), never green(beetle)\], `Met` = `met(never(struct('$md:bright', 'beetle')), struct('$md:bright', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `M` = ?Q9, `_#6` = ?R9, `Arity101` = ?S9, `_#7` = ?T9, `Arity102` = ?U9, `_#8` = ?V9, `_#9` = ?W9, `Arity104` = ?X9, `I103` = ?Y9, `Item103` = ?Z9, `Ms0` = "\[\]", `All105` = all, `Item108` = ?A10, `_#10` = ?B10, `Arity110` = ?C10, `I106` = ?D10, `H107` = ?E10, `Before109` = ?F10, `Ms` = "\[\]"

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

Clause 63:

`Ls` = \[never bright(beetle), never green(beetle), blue(beetle)\], `Case` = \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\], `Old` = `old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))`, `K` = ?G10, `_#0` = ?H10, `Arity136` = ?I10, `I` = ?J10, `L` = ?K10, `M` = ?L10, `_#1` = ?M10, `C` = ?N10, `D` = ?O10, `_#2` = ?P10, `Arity137` = ?Q10, `J` = ?R10, `_#3` = ?S10, `Arity139` = ?T10, `I138` = ?U10, `Item138` = ?V10, `_#4` = ?W10, `Arity140` = ?X10, `H` = ?Y10, `N` = ?Z10, `P` = ?A11, `_#5` = ?B11, `_#6` = ?C11, `Arity142` = ?D11, `I141` = ?E11, `Item141` = ?F11, `Ks0` = \[visible(beetle)\], `All143` = `all(struct('$md:visible', 'beetle'))`, `Item146` = ?G11, `_#7` = ?H11, `Arity148` = ?I11, `I144` = ?J11, `H145` = ?K11, `Before147` = ?L11, `Ks` = \[visible(beetle)\]

- `univ(old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall_sorted(G10, and(functor(old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), H10, I10), struct('amounts:upto', I10, J10), arg(J10, old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), K10), once(or(unify(K10, never(L10)), and(not_unify(K10, never(M10)), unify(L10, never(K10))))), struct('cases:clause', L10, N10), univ(O10, ['c', ...N10]), functor(O10, P10, Q10), struct('amounts:upto', Q10, R10), arg(R10, O10, G10), findall(1, and(functor(old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), S10, T10), struct('amounts:upto', T10, U10), arg(U10, old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), V10), identical(V10, G10)), []), findall(1, and(functor(O10, W10, X10), struct('amounts:upto', X10, Y10), arg(Y10, O10, Z10), not_identical(Z10, G10), once(or(unify(Z10, never(A11)), and(not_unify(Z10, never(B11)), unify(A11, never(Z10))))), findall(1, and(functor(old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), C11, D11), struct('amounts:upto', D11, E11), arg(E11, old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), F11), identical(F11, A11)), []), not(struct('cases:settled', A11))), [])), [struct('$md:visible', 'beetle')])`
- `univ(all(struct('$md:visible', 'beetle')), ['all', struct('$md:visible', 'beetle')])`
- `findall(G11, and(functor(all(struct('$md:visible', 'beetle')), H11, I11), struct('amounts:upto', I11, J11), arg(J11, all(struct('$md:visible', 'beetle')), G11), once(or(eq(J11, 1), and(is(K11, sub(J11, 1)), arg(K11, all(struct('$md:visible', 'beetle')), L11), not_identical(G11, L11))))), [struct('$md:visible', 'beetle')])`
- cases:completed(\[visible(beetle)\], \[never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

### cases:completed(\[visible(beetle)\], \[never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

Clause 65:

`K` = visible(beetle), `Ks` = "\[\]", `Ls` = \[never bright(beetle), never green(beetle), blue(beetle)\], `Case` = \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\], `New` = `struct('new', struct('$md:visible', 'beetle'))`, `Old` = `old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))`, `L` = ?M11, `_#0` = ?N11, `Arity150` = ?O11, `I` = ?P11, `_#1` = ?Q11, `Arity151` = ?R11, `Ms` = \[visible(beetle), never bright(beetle), never green(beetle), blue(beetle)\]

- `univ(struct('new', struct('$md:visible', 'beetle')), ['new', struct('$md:visible', 'beetle')])`
- `univ(old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall(M11, or(and(functor(struct('new', struct('$md:visible', 'beetle')), N11, O11), struct('amounts:upto', O11, P11), arg(P11, struct('new', struct('$md:visible', 'beetle')), M11)), and(functor(old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), Q11, R11), struct('amounts:upto', R11, P11), arg(P11, old(never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), M11))), [struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- cases:shown(\[visible(beetle), never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

### cases:shown(\[visible(beetle), never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

Clause 63:

`Ls` = \[visible(beetle), never bright(beetle), never green(beetle), blue(beetle)\], `Case` = \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\], `Old` = `old(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'))`, `K` = ?S11, `_#0` = ?T11, `Arity136` = ?U11, `I` = ?V11, `L` = ?W11, `M` = ?X11, `_#1` = ?Y11, `C` = ?Z11, `D` = ?A12, `_#2` = ?B12, `Arity137` = ?C12, `J` = ?D12, `_#3` = ?E12, `Arity139` = ?F12, `I138` = ?G12, `Item138` = ?H12, `_#4` = ?I12, `Arity140` = ?J12, `H` = ?K12, `N` = ?L12, `P` = ?M12, `_#5` = ?N12, `_#6` = ?O12, `Arity142` = ?P12, `I141` = ?Q12, `Item141` = ?R12, `Ks0` = "\[\]", `All143` = all, `Item146` = ?S12, `_#7` = ?T12, `Arity148` = ?U12, `I144` = ?V12, `H145` = ?W12, `Before147` = ?X12, `Ks` = "\[\]"

- `univ(old(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), ['old', struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')])`
- `findall_sorted(S11, and(functor(old(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), T11, U11), struct('amounts:upto', U11, V11), arg(V11, old(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), W11), once(or(unify(W11, never(X11)), and(not_unify(W11, never(Y11)), unify(X11, never(W11))))), struct('cases:clause', X11, Z11), univ(A12, ['c', ...Z11]), functor(A12, B12, C12), struct('amounts:upto', C12, D12), arg(D12, A12, S11), findall(1, and(functor(old(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), E12, F12), struct('amounts:upto', F12, G12), arg(G12, old(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), H12), identical(H12, S11)), []), findall(1, and(functor(A12, I12, J12), struct('amounts:upto', J12, K12), arg(K12, A12, L12), not_identical(L12, S11), once(or(unify(L12, never(M12)), and(not_unify(L12, never(N12)), unify(M12, never(L12))))), findall(1, and(functor(old(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), O12, P12), struct('amounts:upto', P12, Q12), arg(Q12, old(struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle')), R12), identical(R12, M12)), []), not(struct('cases:settled', M12))), [])), [])`
- `univ('all', ['all'])`
- `findall(S12, and(functor('all', T12, U12), struct('amounts:upto', U12, V12), arg(V12, 'all', S12), once(or(eq(V12, 1), and(is(W12, sub(V12, 1)), arg(W12, 'all', X12), not_identical(S12, X12))))), [])`
- cases:completed("\[\]", \[visible(beetle), never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

### check 1 holds(beetle)

Clause 15, line 59:

?car = beetle

- car(beetle)
- certain visible(beetle)
- not certain large(beetle)
- not certain heavy(beetle)

## Derived facts

### question 1(?Y12)

- question 1(beetle)

### cases:possible(?Y12)

- cases:possible(green(beetle))
- cases:possible(blue(beetle))
- cases:possible(bright(beetle))
- cases:possible(visible(beetle))

### cases:clause(?Y12, ?Z12)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(bright(beetle), \[bright(beetle), never green(beetle)\])
- cases:clause(never green(beetle), \[bright(beetle), never green(beetle)\])
- cases:clause(green(beetle), \[green(beetle), never bright(beetle)\])
- cases:clause(never bright(beetle), \[green(beetle), never bright(beetle)\])
- cases:clause(visible(beetle), \[visible(beetle), never bright(beetle)\])
- cases:clause(never bright(beetle), \[visible(beetle), never bright(beetle)\])
- cases:clause(visible(beetle), \[visible(beetle), never blue(beetle)\])
- cases:clause(never blue(beetle), \[visible(beetle), never blue(beetle)\])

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

- question 3(beetle, \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

### check 1 holds(?Y12)

- check 1 holds(beetle)

### check 1 fails(?Y12)

No answers.

## Calls

### question 1(?A)

- question 1(beetle)

### certain visible(?B)

- certain visible(beetle)

### cases:possible(visible(?C))

- cases:possible(visible(beetle))

### cases:relevant(visible(beetle), ?D)

- cases:relevant(visible(beetle), \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

### cases:gather(\[visible(beetle)\], \[never visible(beetle)\], ?E)

- cases:gather(\[visible(beetle)\], \[never visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

### amounts:upto(1, ?F)

- amounts:upto(1, 1)

### cases:helps(visible(beetle), ?G)

- cases:helps(visible(beetle), \[visible(beetle), never bright(beetle)\])
- cases:helps(visible(beetle), \[visible(beetle), never blue(beetle)\])

### cases:settled(visible(beetle))

No.

### cases:clause(visible(beetle), \[visible(beetle)\])

No.

### cases:clause(visible(beetle), ?H)

- cases:clause(visible(beetle), \[visible(beetle), never bright(beetle)\])
- cases:clause(visible(beetle), \[visible(beetle), never blue(beetle)\])

### amounts:upto(2, ?I)

- amounts:upto(2, 1)
- amounts:upto(2, 2)

### cases:settled(never bright(beetle))

No.

### cases:clause(never bright(beetle), \[never bright(beetle)\])

No.

### cases:clause(bright(beetle), ?_9)

- cases:clause(bright(beetle), \[bright(beetle), never green(beetle)\])

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_9)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:further(\[blue(beetle), bright(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\], ?K)

- cases:further(\[blue(beetle), bright(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\]\], \[\[visible(beetle), never blue(beetle)\], \[visible(beetle), never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

### cases:gather(\[blue(beetle), bright(beetle)\], \[never visible(beetle), visible(beetle)\], ?L)

- cases:gather(\[blue(beetle), bright(beetle)\], \[never visible(beetle), visible(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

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

- cases:clause(never green(beetle), \[bright(beetle), never green(beetle)\])

### cases:helps(bright(beetle), ?M)

- cases:helps(bright(beetle), \[bright(beetle), never green(beetle)\])

### cases:settled(bright(beetle))

No.

### cases:clause(bright(beetle), \[bright(beetle)\])

No.

### cases:clause(bright(beetle), ?P)

- cases:clause(bright(beetle), \[bright(beetle), never green(beetle)\])

### cases:settled(never green(beetle))

No.

### cases:clause(never green(beetle), \[never green(beetle)\])

No.

### cases:clause(green(beetle), ?_16)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(green(beetle), \[green(beetle), never bright(beetle)\])

### amounts:upto(4, ?R)

- amounts:upto(4, 1)
- amounts:upto(4, 2)
- amounts:upto(4, 3)
- amounts:upto(4, 4)

### amounts:upto(3, ?S)

- amounts:upto(3, 1)
- amounts:upto(3, 2)
- amounts:upto(3, 3)

### cases:further(\[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], ?T)

- cases:further(\[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

### cases:gather(\[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\], ?U)

- cases:gather(\[green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle)\], \[\[green(beetle), never bright(beetle)\]\])

### cases:helps(green(beetle), ?V)

- cases:helps(green(beetle), \[green(beetle), blue(beetle)\])
- cases:helps(green(beetle), \[green(beetle), never bright(beetle)\])

### cases:clause(green(beetle), ?W)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(green(beetle), \[green(beetle), never bright(beetle)\])

### cases:clause(never blue(beetle), ?_23)

- cases:clause(never blue(beetle), \[visible(beetle), never blue(beetle)\])

### cases:helps(never blue(beetle), ?V)

No answers.

### cases:clause(never blue(beetle), ?Y)

- cases:clause(never blue(beetle), \[visible(beetle), never blue(beetle)\])

### cases:clause(never visible(beetle), ?_25)

No answers.

### cases:helps(never bright(beetle), ?V)

- cases:helps(never bright(beetle), \[green(beetle), never bright(beetle)\])

### cases:clause(never bright(beetle), ?A1)

- cases:clause(never bright(beetle), \[green(beetle), never bright(beetle)\])
- cases:clause(never bright(beetle), \[visible(beetle), never bright(beetle)\])

### cases:helps(never green(beetle), ?V)

- cases:helps(never green(beetle), \[bright(beetle), never green(beetle)\])

### cases:clause(never green(beetle), ?B1)

- cases:clause(never green(beetle), \[bright(beetle), never green(beetle)\])

### cases:clause(never bright(beetle), ?_28)

- cases:clause(never bright(beetle), \[green(beetle), never bright(beetle)\])
- cases:clause(never bright(beetle), \[visible(beetle), never bright(beetle)\])

### amounts:upto(8, ?D1)

- amounts:upto(8, 1)
- amounts:upto(8, 2)
- amounts:upto(8, 3)
- amounts:upto(8, 4)
- amounts:upto(8, 5)
- amounts:upto(8, 6)
- amounts:upto(8, 7)
- amounts:upto(8, 8)

### amounts:upto(7, ?E1)

- amounts:upto(7, 1)
- amounts:upto(7, 2)
- amounts:upto(7, 3)
- amounts:upto(7, 4)
- amounts:upto(7, 5)
- amounts:upto(7, 6)
- amounts:upto(7, 7)

### amounts:upto(6, ?F1)

- amounts:upto(6, 1)
- amounts:upto(6, 2)
- amounts:upto(6, 3)
- amounts:upto(6, 4)
- amounts:upto(6, 5)
- amounts:upto(6, 6)

### amounts:upto(5, ?G1)

- amounts:upto(5, 1)
- amounts:upto(5, 2)
- amounts:upto(5, 3)
- amounts:upto(5, 4)
- amounts:upto(5, 5)

### amounts:upto(0, ?H1)

No answers.

### cases:further("\[\]", \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle), green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], \[\[green(beetle), never bright(beetle)\]\], ?I1)

- cases:further("\[\]", \[never visible(beetle), visible(beetle), blue(beetle), bright(beetle), green(beetle), never blue(beetle), never bright(beetle), never green(beetle)\], \[\[green(beetle), never bright(beetle)\]\], \[\[green(beetle), never bright(beetle)\]\])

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

- cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, none)

### cases:step(\[never blue(beetle), never bright(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, ?K1)

- cases:step(\[never blue(beetle), never bright(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, none)

### cases:clash(\[never blue(beetle), never bright(beetle)\])

No.

### cases:branch(\[never blue(beetle), never bright(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, ?L1)

- cases:branch(\[never blue(beetle), never bright(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, none)

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle')))`, ?M1)

- cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle')))`, none)

### cases:step(\[green(beetle), never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle')))`, ?N1)

- cases:step(\[green(beetle), never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle')))`, none)

### cases:clash(\[green(beetle), never green(beetle)\])

Yes.

### cases:record(none, \[never blue(beetle), never bright(beetle)\], ?O1)

- cases:record(none, \[never blue(beetle), never bright(beetle)\], none)

### cases:record(none, \[never visible(beetle)\], none)

Yes.

### cases:possible(green(?P1))

- cases:possible(green(beetle))

### cases:possible(bright(?Q1))

- cases:possible(bright(beetle))

### cases:possible(blue(?R1))

- cases:possible(blue(beetle))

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

- question 3(beetle, \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

### `open_case(struct('$md:bright', C2), D2)`

- `open_case(struct('$md:bright', 'beetle'), [struct('$md:blue', 'beetle'), struct('$md:visible', 'beetle'), never(struct('$md:bright', 'beetle')), never(struct('$md:green', 'beetle'))])`

### cases:relevant(bright(beetle), ?E2)

- cases:relevant(bright(beetle), \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[bright(beetle)\], \[never bright(beetle)\], ?F2)

- cases:gather(\[bright(beetle)\], \[never bright(beetle)\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:further(\[green(beetle)\], \[never bright(beetle), bright(beetle)\], \[\[bright(beetle), never green(beetle)\]\], ?G2)

- cases:further(\[green(beetle)\], \[never bright(beetle), bright(beetle)\], \[\[bright(beetle), never green(beetle)\]\], \[\[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never bright(beetle), bright(beetle)\], ?H2)

- cases:gather(\[green(beetle)\], \[never bright(beetle), bright(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle)\], \[never bright(beetle), bright(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?I2)

- cases:further(\[never blue(beetle), never green(beetle)\], \[never bright(beetle), bright(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never bright(beetle), bright(beetle), green(beetle)\], ?J2)

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never bright(beetle), bright(beetle), green(beetle)\], "\[\]")

### cases:further("\[\]", \[never bright(beetle), bright(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]", ?K2)

- cases:further("\[\]", \[never bright(beetle), bright(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(?L2))

- cases:solve(\[\[never bright(beetle)\], \[bright(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], cases:open(\[never bright(beetle), never green(beetle), blue(beetle)\]))

### cases:search(`set(c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?M2))

- cases:search(`set(c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never bright(beetle), never green(beetle), blue(beetle)\]))

### cases:step(\[never bright(beetle)\], `set(c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?N2))

- cases:step(\[never bright(beetle)\], `set(c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never bright(beetle), never green(beetle), blue(beetle)\]))

### cases:clash(\[never bright(beetle)\])

No.

### cases:branch(\[never bright(beetle)\], `set(c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(?O2))

- cases:branch(\[never bright(beetle)\], `set(c(never(struct('$md:bright', 'beetle'))), c(struct('$md:bright', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never bright(beetle), never green(beetle), blue(beetle)\]))

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?P2)

- cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never green(beetle), blue(beetle)\]))

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?Q2)

- cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never green(beetle), blue(beetle)\]))

### cases:clash(\[never green(beetle)\])

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?R2)

- cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, cases:open(\[never green(beetle), blue(beetle)\]))

### cases:search(`set(c(struct('$md:blue', 'beetle')))`, ?S2)

- cases:search(`set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?T2)

- cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:clash(\[blue(beetle)\])

No.

### cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, ?U2)

- cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')))`, cases:open(\[blue(beetle)\]))

### cases:search(set, ?V2)

- cases:search(set, cases:open("\[\]"))

### cases:step("\[\]", set, ?W2)

- cases:step("\[\]", set, cases:open("\[\]"))

### cases:record(cases:open("\[\]"), \[blue(beetle)\], ?X2)

- cases:record(cases:open("\[\]"), \[blue(beetle)\], cases:open(\[blue(beetle)\]))

### cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], ?Y2)

- cases:record(cases:open(\[blue(beetle)\]), \[never green(beetle)\], cases:open(\[never green(beetle), blue(beetle)\]))

### cases:record(cases:open(\[never green(beetle), blue(beetle)\]), \[never bright(beetle)\], cases:open(?Z2))

- cases:record(cases:open(\[never green(beetle), blue(beetle)\]), \[never bright(beetle)\], cases:open(\[never bright(beetle), never green(beetle), blue(beetle)\]))

### cases:shown(\[never bright(beetle), never green(beetle), blue(beetle)\], ?A3)

- cases:shown(\[never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

### cases:settled(never visible(beetle))

No.

### cases:clause(never visible(beetle), \[never visible(beetle)\])

No.

### cases:completed(\[visible(beetle)\], \[never bright(beetle), never green(beetle), blue(beetle)\], ?B3)

- cases:completed(\[visible(beetle)\], \[never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

### cases:shown(\[visible(beetle), never bright(beetle), never green(beetle), blue(beetle)\], ?C3)

- cases:shown(\[visible(beetle), never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

### cases:clause(never visible(beetle), ?D3)

No answers.

### cases:completed("\[\]", \[visible(beetle), never bright(beetle), never green(beetle), blue(beetle)\], ?E3)

- cases:completed("\[\]", \[visible(beetle), never bright(beetle), never green(beetle), blue(beetle)\], \[blue(beetle), visible(beetle), never bright(beetle), never green(beetle)\])

### check 1 holds(?F3)

- check 1 holds(beetle)

### certain visible(beetle)

Yes.

### cases:possible(visible(beetle))

Yes.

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

### check 1 fails(?G3)

No answers.

### check 1 holds(beetle)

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

### cases:relevant(green(beetle), ?H3)

- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?I3)

- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

### cases:further(\[bright(beetle), never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], ?J3)

- cases:further(\[bright(beetle), never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\])

### cases:gather(\[bright(beetle), never blue(beetle)\], \[never green(beetle), green(beetle)\], ?K3)

- cases:gather(\[bright(beetle), never blue(beetle)\], \[never green(beetle), green(beetle)\], "\[\]")

### cases:further("\[\]", \[never green(beetle), green(beetle), bright(beetle), never blue(beetle)\], "\[\]", ?L3)

- cases:further("\[\]", \[never green(beetle), green(beetle), bright(beetle), never blue(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), never bright(beetle)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, none)

No.

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, none)

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), never(struct('$md:bright', 'beetle'))))`, none)

No.

### cases:search(`set(c(struct('$md:blue', 'beetle')), c(never(struct('$md:bright', 'beetle'))))`, ?M3)

- cases:search(`set(c(struct('$md:blue', 'beetle')), c(never(struct('$md:bright', 'beetle'))))`, cases:open(\[blue(beetle), never bright(beetle)\]))

### cases:step(\[blue(beetle), never bright(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(never(struct('$md:bright', 'beetle'))))`, ?N3)

- cases:step(\[blue(beetle), never bright(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(never(struct('$md:bright', 'beetle'))))`, cases:open(\[blue(beetle), never bright(beetle)\]))

### cases:clash(\[blue(beetle), never bright(beetle)\])

No.

### cases:branch(\[blue(beetle), never bright(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(never(struct('$md:bright', 'beetle'))))`, ?O3)

- cases:branch(\[blue(beetle), never bright(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(never(struct('$md:bright', 'beetle'))))`, cases:open(\[blue(beetle), never bright(beetle)\]))

### cases:record(cases:open("\[\]"), \[blue(beetle), never bright(beetle)\], ?P3)

- cases:record(cases:open("\[\]"), \[blue(beetle), never bright(beetle)\], cases:open(\[blue(beetle), never bright(beetle)\]))

### cases:record(cases:open(\[blue(beetle), never bright(beetle)\]), \[never green(beetle)\], none)

No.
