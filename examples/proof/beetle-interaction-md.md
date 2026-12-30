# Proof in Logic Markdown

## Answers

### certain accounted\_for(?car)

- certain accounted\_for(beetle)

### open green(?car)

- open green(beetle): accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)

### open inspect(?car)

- open inspect(beetle): accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)

## Check results

### car(?car)

- [x] car(beetle)

## Steps

### question 1(beetle)

Clause 7, line 44:

?car = beetle

- certain accounted\_for(beetle)

### certain accounted\_for(beetle)

Clause 57:

`A` = accounted\_for(beetle), `Cs` = \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\]

- cases:possible(accounted\_for(beetle))
- cases:relevant(accounted\_for(beetle), \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])
- cases:solve(\[\[never accounted\_for(beetle)\], \[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], none)

### cases:possible(accounted\_for(beetle))

Clause 22, line 34:

?car = beetle

- cases:possible(green(beetle))

### cases:possible(green(beetle))

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:relevant(accounted\_for(beetle), \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

Clause 41:

`L` = accounted\_for(beetle), `Cs` = \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `M` = never accounted\_for(beetle), `_#0` = ?A

- `once(or(unify(struct('$md:accounted_for', 'beetle'), never(never(struct('$md:accounted_for', 'beetle')))), and(not_unify(struct('$md:accounted_for', 'beetle'), never(A)), unify(never(struct('$md:accounted_for', 'beetle')), never(struct('$md:accounted_for', 'beetle'))))))`
- cases:gather(\[accounted\_for(beetle)\], \[never accounted\_for(beetle)\], \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:gather(\[accounted\_for(beetle)\], \[never accounted\_for(beetle)\], \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

Clause 42:

`Ls` = \[accounted\_for(beetle)\], `Seen` = \[never accounted\_for(beetle)\], `Cs` = \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `All` = `all(struct('$md:accounted_for', 'beetle'))`, `Old` = `old(never(struct('$md:accounted_for', 'beetle')))`, `C` = ?B, `_#0` = ?C, `Arity90` = ?D, `I` = ?E, `L` = ?F, `D` = ?G, `_#1` = ?H, `Arity91` = ?I, `J` = ?J, `K` = ?K, `_#2` = ?L, `Arity92` = ?M, `H` = ?N, `S` = ?O, `Cs0` = \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], `All93` = `all([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))])`, `Item96` = ?P, `_#3` = ?Q, `Arity98` = ?R, `I94` = ?S, `H95` = ?T, `Before97` = ?U, `New` = \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], `Set` = `set([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))])`, `_#4` = ?V, `Arity99` = ?W, `_#5` = ?X, `Arity100` = ?Y, `Next` = \[never accounted\_for(beetle), accounted\_for(beetle)\], `Met` = `met(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'))`, `M` = ?Z, `_#6` = ?A1, `Arity101` = ?B1, `_#7` = ?C1, `Arity102` = ?D1, `_#8` = ?E1, `_#9` = ?F1, `Arity104` = ?G1, `I103` = ?H1, `Item103` = ?I1, `Ms0` = \[green(beetle), inspect(beetle)\], `All105` = `all(struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'))`, `Item108` = ?J1, `_#10` = ?K1, `Arity110` = ?L1, `I106` = ?M1, `H107` = ?N1, `Before109` = ?O1, `Ms` = \[green(beetle), inspect(beetle)\]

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

Clause 44:

`L` = green(beetle), `Ls` = \[inspect(beetle)\], `Seen` = \[never accounted\_for(beetle), accounted\_for(beetle)\], `New` = \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], `Cs` = \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `Set` = `set([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`, `C` = ?P1, `_#0` = ?Q1, `Arity111` = ?R1, `I` = ?S1, `_#1` = ?T1, `Arity112` = ?U1

- cases:gather(\[green(beetle), inspect(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])
- `univ(set([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]), ['set', [struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `findall(P1, or(and(functor(set([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))]), P1)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), P1))), [[struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`

### cases:gather(\[green(beetle), inspect(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

Clause 42:

`Ls` = \[green(beetle), inspect(beetle)\], `Seen` = \[never accounted\_for(beetle), accounted\_for(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `All` = `all(struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'))`, `Old` = `old(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'))`, `C` = ?V1, `_#0` = ?W1, `Arity90` = ?X1, `I` = ?Y1, `L` = ?Z1, `D` = ?A2, `_#1` = ?B2, `Arity91` = ?C2, `J` = ?D2, `K` = ?E2, `_#2` = ?F2, `Arity92` = ?G2, `H` = ?H2, `S` = ?I2, `Cs0` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`, `Item96` = ?J2, `_#3` = ?K2, `Arity98` = ?L2, `I94` = ?M2, `H95` = ?N2, `Before97` = ?O2, `New` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`, `_#4` = ?P2, `Arity99` = ?Q2, `_#5` = ?R2, `Arity100` = ?S2, `Next` = \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\], `Met` = `met(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'))`, `M` = ?T2, `_#6` = ?U2, `Arity101` = ?V2, `_#7` = ?W2, `Arity102` = ?X2, `_#8` = ?Y2, `_#9` = ?Z2, `Arity104` = ?A3, `I103` = ?B3, `Item103` = ?C3, `Ms0` = \[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle')))`, `Item108` = ?D3, `_#10` = ?E3, `Arity110` = ?F3, `I106` = ?G3, `H107` = ?H3, `Before109` = ?I3, `Ms` = \[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\]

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

Clause 44:

`L` = blue(beetle), `Ls` = \[striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], `Seen` = \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\], `New` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`, `More` = more, `C` = ?J3, `_#0` = ?K3, `Arity111` = ?L3, `I` = ?M3, `_#1` = ?N3, `Arity112` = ?O3

- cases:gather(\[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(J3, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), J3)), and(functor('more', N3, O3), struct('amounts:upto', O3, M3), arg(M3, 'more', J3))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`

### cases:gather(\[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\], "\[\]")

Clause 42:

`Ls` = \[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], `Seen` = \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\], `Cs` = "\[\]", `All` = `all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle')))`, `Old` = `old(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'))`, `C` = ?P3, `_#0` = ?Q3, `Arity90` = ?R3, `I` = ?S3, `L` = ?T3, `D` = ?U3, `_#1` = ?V3, `Arity91` = ?W3, `J` = ?X3, `K` = ?Y3, `_#2` = ?Z3, `Arity92` = ?A4, `H` = ?B4, `S` = ?C4, `Cs0` = "\[\]", `All93` = all, `Item96` = ?D4, `_#3` = ?E4, `Arity98` = ?F4, `I94` = ?G4, `H95` = ?H4, `Before97` = ?I4, `New` = "\[\]", `Set` = set, `_#4` = ?J4, `Arity99` = ?K4, `_#5` = ?L4, `Arity100` = ?M4, `Next` = \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle), blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], `Met` = `met(never(struct('$md:accounted_for', 'beetle')), struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:inspect', 'beetle')), never(struct('$md:striped', 'beetle')))`, `M` = ?N4, `_#6` = ?O4, `Arity101` = ?P4, `_#7` = ?Q4, `Arity102` = ?R4, `_#8` = ?S4, `_#9` = ?T4, `Arity104` = ?U4, `I103` = ?V4, `Item103` = ?W4, `Ms0` = "\[\]", `All105` = all, `Item108` = ?X4, `_#10` = ?Y4, `Arity110` = ?Z4, `I106` = ?A5, `H107` = ?B5, `Before109` = ?C5, `Ms` = "\[\]"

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

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:possible(striped(beetle))

Clause 3, line 21:

?car = beetle

- car(beetle)

### cases:possible(inspect(beetle))

Clause 21, line 27:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(striped(beetle))

### cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:clause(green(beetle), \[green(beetle), striped(beetle)\])

Clause 3, line 21:

?car = beetle

- car(beetle)

### cases:clause(striped(beetle), \[green(beetle), striped(beetle)\])

Clause 3, line 21:

?car = beetle

- car(beetle)

### cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

Clause 21, line 27:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(striped(beetle))

### cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

Clause 21, line 27:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(striped(beetle))

### cases:clause(never striped(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

Clause 21, line 27:

?car = beetle

- cases:possible(blue(beetle))
- cases:possible(striped(beetle))

### cases:clause(accounted\_for(beetle), \[accounted\_for(beetle), never green(beetle)\])

Clause 22, line 34:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[accounted\_for(beetle), never green(beetle)\])

Clause 22, line 34:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(accounted\_for(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

Clause 23, line 38:

?car = beetle

- cases:possible(inspect(beetle))

### cases:clause(never inspect(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

Clause 23, line 38:

?car = beetle

- cases:possible(inspect(beetle))

### question 2(beetle, \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

Clause 9, line 45:

?car = beetle, `V1` = \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\]

- open green(beetle)

### open green(beetle)

Clause 59:

`A` = green(beetle), `Case` = \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `Ls` = \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\]

- cases:possible(green(beetle))
- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])
- cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], cases:open(\[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\]))
- cases:shown(\[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

### cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

Clause 41:

`L` = green(beetle), `Cs` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `M` = never green(beetle), `_#0` = ?D5

- `once(or(unify(struct('$md:green', 'beetle'), never(never(struct('$md:green', 'beetle')))), and(not_unify(struct('$md:green', 'beetle'), never(D5)), unify(never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle'))))))`
- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

Clause 42:

`Ls` = \[green(beetle)\], `Seen` = \[never green(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `All` = `all(struct('$md:green', 'beetle'))`, `Old` = `old(never(struct('$md:green', 'beetle')))`, `C` = ?E5, `_#0` = ?F5, `Arity90` = ?G5, `I` = ?H5, `L` = ?I5, `D` = ?J5, `_#1` = ?K5, `Arity91` = ?L5, `J` = ?M5, `K` = ?N5, `_#2` = ?O5, `Arity92` = ?P5, `H` = ?Q5, `S` = ?R5, `Cs0` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')])`, `Item96` = ?S5, `_#3` = ?T5, `Arity98` = ?U5, `I94` = ?V5, `H95` = ?W5, `Before97` = ?X5, `New` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')])`, `_#4` = ?Y5, `Arity99` = ?Z5, `_#5` = ?A6, `Arity100` = ?B6, `Next` = \[never green(beetle), green(beetle)\], `Met` = `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'))`, `M` = ?C6, `_#6` = ?D6, `Arity101` = ?E6, `_#7` = ?F6, `Arity102` = ?G6, `_#8` = ?H6, `_#9` = ?I6, `Arity104` = ?J6, `I103` = ?K6, `Item103` = ?L6, `Ms0` = \[never blue(beetle), never striped(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle')))`, `Item108` = ?M6, `_#10` = ?N6, `Arity110` = ?O6, `I106` = ?P6, `H107` = ?Q6, `Before109` = ?R6, `Ms` = \[never blue(beetle), never striped(beetle)\]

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

Clause 44:

`L` = never blue(beetle), `Ls` = \[never striped(beetle)\], `Seen` = \[never green(beetle), green(beetle)\], `New` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `Rest` = \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')])`, `More` = `more([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`, `C` = ?S6, `_#0` = ?T6, `Arity111` = ?U6, `I` = ?V6, `_#1` = ?W6, `Arity112` = ?X6

- cases:gather(\[never blue(beetle), never striped(beetle)\], \[never green(beetle), green(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\])
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- `univ(more([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), ['more', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `findall(S6, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), T6, U6), struct('amounts:upto', U6, V6), arg(V6, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), S6)), and(functor(more([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), W6, X6), struct('amounts:upto', X6, V6), arg(V6, more([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), S6))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`

### cases:gather(\[never blue(beetle), never striped(beetle)\], \[never green(beetle), green(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

Clause 42:

`Ls` = \[never blue(beetle), never striped(beetle)\], `Seen` = \[never green(beetle), green(beetle)\], `Cs` = \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `All` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle')))`, `Old` = `old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'))`, `C` = ?Y6, `_#0` = ?Z6, `Arity90` = ?A7, `I` = ?B7, `L` = ?C7, `D` = ?D7, `_#1` = ?E7, `Arity91` = ?F7, `J` = ?G7, `K` = ?H7, `_#2` = ?I7, `Arity92` = ?J7, `H` = ?K7, `S` = ?L7, `Cs0` = \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `All93` = `all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`, `Item96` = ?M7, `_#3` = ?N7, `Arity98` = ?O7, `I94` = ?P7, `H95` = ?Q7, `Before97` = ?R7, `New` = \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `Set` = `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`, `_#4` = ?S7, `Arity99` = ?T7, `_#5` = ?U7, `Arity100` = ?V7, `Next` = \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\], `Met` = `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle')))`, `M` = ?W7, `_#6` = ?X7, `Arity101` = ?Y7, `_#7` = ?Z7, `Arity102` = ?A8, `_#8` = ?B8, `_#9` = ?C8, `Arity104` = ?D8, `I103` = ?E8, `Item103` = ?F8, `Ms0` = \[blue(beetle), striped(beetle), never inspect(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle')))`, `Item108` = ?G8, `_#10` = ?H8, `Arity110` = ?I8, `I106` = ?J8, `H107` = ?K8, `Before109` = ?L8, `Ms` = \[blue(beetle), striped(beetle), never inspect(beetle)\]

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

Clause 44:

`L` = blue(beetle), `Ls` = \[striped(beetle), never inspect(beetle)\], `Seen` = \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\], `New` = \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `Cs` = \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`, `More` = more, `C` = ?M8, `_#0` = ?N8, `Arity111` = ?O8, `I` = ?P8, `_#1` = ?Q8, `Arity112` = ?R8

- cases:gather(\[blue(beetle), striped(beetle), never inspect(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\], "\[\]")
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(M8, or(and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), N8, O8), struct('amounts:upto', O8, P8), arg(P8, set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), M8)), and(functor('more', Q8, R8), struct('amounts:upto', R8, P8), arg(P8, 'more', M8))), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`

### cases:gather(\[blue(beetle), striped(beetle), never inspect(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\], "\[\]")

Clause 42:

`Ls` = \[blue(beetle), striped(beetle), never inspect(beetle)\], `Seen` = \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\], `Cs` = "\[\]", `All` = `all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle')))`, `Old` = `old(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle')))`, `C` = ?S8, `_#0` = ?T8, `Arity90` = ?U8, `I` = ?V8, `L` = ?W8, `D` = ?X8, `_#1` = ?Y8, `Arity91` = ?Z8, `J` = ?A9, `K` = ?B9, `_#2` = ?C9, `Arity92` = ?D9, `H` = ?E9, `S` = ?F9, `Cs0` = "\[\]", `All93` = all, `Item96` = ?G9, `_#3` = ?H9, `Arity98` = ?I9, `I94` = ?J9, `H95` = ?K9, `Before97` = ?L9, `New` = "\[\]", `Set` = set, `_#4` = ?M9, `Arity99` = ?N9, `_#5` = ?O9, `Arity100` = ?P9, `Next` = \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle), blue(beetle), striped(beetle), never inspect(beetle)\], `Met` = `met(never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:inspect', 'beetle')))`, `M` = ?Q9, `_#6` = ?R9, `Arity101` = ?S9, `_#7` = ?T9, `Arity102` = ?U9, `_#8` = ?V9, `_#9` = ?W9, `Arity104` = ?X9, `I103` = ?Y9, `Item103` = ?Z9, `Ms0` = "\[\]", `All105` = all, `Item108` = ?A10, `_#10` = ?B10, `Arity110` = ?C10, `I106` = ?D10, `H107` = ?E10, `Before109` = ?F10, `Ms` = "\[\]"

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

Clause 61:

`Ls` = \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], `Case` = \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\], `Old` = `old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle'))`, `K` = ?G10, `_#0` = ?H10, `Arity136` = ?I10, `I` = ?J10, `L` = ?K10, `M` = ?L10, `_#1` = ?M10, `C` = ?N10, `D` = ?O10, `_#2` = ?P10, `Arity137` = ?Q10, `J` = ?R10, `_#3` = ?S10, `Arity139` = ?T10, `I138` = ?U10, `Item138` = ?V10, `_#4` = ?W10, `Arity140` = ?X10, `H` = ?Y10, `N` = ?Z10, `P` = ?A11, `_#5` = ?B11, `_#6` = ?C11, `Arity142` = ?D11, `I141` = ?E11, `Item141` = ?F11, `Ks0` = \[accounted\_for(beetle)\], `All143` = `all(struct('$md:accounted_for', 'beetle'))`, `Item146` = ?G11, `_#7` = ?H11, `Arity148` = ?I11, `I144` = ?J11, `H145` = ?K11, `Before147` = ?L11, `Ks` = \[accounted\_for(beetle)\]

- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), ['old', never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')])`
- `findall_sorted(G10, and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), H10, I10), struct('amounts:upto', I10, J10), arg(J10, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), K10), once(or(unify(K10, never(L10)), and(not_unify(K10, never(M10)), unify(L10, never(K10))))), struct('cases:clause', L10, N10), univ(O10, ['c', ...N10]), functor(O10, P10, Q10), struct('amounts:upto', Q10, R10), arg(R10, O10, G10), findall(1, and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), S10, T10), struct('amounts:upto', T10, U10), arg(U10, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), V10), identical(V10, G10)), []), findall(1, and(functor(O10, W10, X10), struct('amounts:upto', X10, Y10), arg(Y10, O10, Z10), not_identical(Z10, G10), once(or(unify(Z10, never(A11)), and(not_unify(Z10, never(B11)), unify(A11, never(Z10))))), findall(1, and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), C11, D11), struct('amounts:upto', D11, E11), arg(E11, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), F11), identical(F11, A11)), []), not(struct('cases:settled', A11))), [])), [struct('$md:accounted_for', 'beetle')])`
- `univ(all(struct('$md:accounted_for', 'beetle')), ['all', struct('$md:accounted_for', 'beetle')])`
- `findall(G11, and(functor(all(struct('$md:accounted_for', 'beetle')), H11, I11), struct('amounts:upto', I11, J11), arg(J11, all(struct('$md:accounted_for', 'beetle')), G11), once(or(eq(J11, 1), and(is(K11, sub(J11, 1)), arg(K11, all(struct('$md:accounted_for', 'beetle')), L11), not_identical(G11, L11))))), [struct('$md:accounted_for', 'beetle')])`
- cases:completed(\[accounted\_for(beetle)\], \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

### cases:completed(\[accounted\_for(beetle)\], \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

Clause 63:

`K` = accounted\_for(beetle), `Ks` = "\[\]", `Ls` = \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], `Case` = \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\], `New` = `struct('new', struct('$md:accounted_for', 'beetle'))`, `Old` = `old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle'))`, `L` = ?M11, `_#0` = ?N11, `Arity150` = ?O11, `I` = ?P11, `_#1` = ?Q11, `Arity151` = ?R11, `Ms` = \[accounted\_for(beetle), never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\]

- `univ(struct('new', struct('$md:accounted_for', 'beetle')), ['new', struct('$md:accounted_for', 'beetle')])`
- `univ(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), ['old', never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')])`
- `findall(M11, or(and(functor(struct('new', struct('$md:accounted_for', 'beetle')), N11, O11), struct('amounts:upto', O11, P11), arg(P11, struct('new', struct('$md:accounted_for', 'beetle')), M11)), and(functor(old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), Q11, R11), struct('amounts:upto', R11, P11), arg(P11, old(never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), M11))), [struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')])`
- cases:shown(\[accounted\_for(beetle), never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

### cases:shown(\[accounted\_for(beetle), never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

Clause 61:

`Ls` = \[accounted\_for(beetle), never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], `Case` = \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\], `Old` = `old(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle'))`, `K` = ?S11, `_#0` = ?T11, `Arity136` = ?U11, `I` = ?V11, `L` = ?W11, `M` = ?X11, `_#1` = ?Y11, `C` = ?Z11, `D` = ?A12, `_#2` = ?B12, `Arity137` = ?C12, `J` = ?D12, `_#3` = ?E12, `Arity139` = ?F12, `I138` = ?G12, `Item138` = ?H12, `_#4` = ?I12, `Arity140` = ?J12, `H` = ?K12, `N` = ?L12, `P` = ?M12, `_#5` = ?N12, `_#6` = ?O12, `Arity142` = ?P12, `I141` = ?Q12, `Item141` = ?R12, `Ks0` = "\[\]", `All143` = all, `Item146` = ?S12, `_#7` = ?T12, `Arity148` = ?U12, `I144` = ?V12, `H145` = ?W12, `Before147` = ?X12, `Ks` = "\[\]"

- `univ(old(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), ['old', struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')])`
- `findall_sorted(S11, and(functor(old(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), T11, U11), struct('amounts:upto', U11, V11), arg(V11, old(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), W11), once(or(unify(W11, never(X11)), and(not_unify(W11, never(Y11)), unify(X11, never(W11))))), struct('cases:clause', X11, Z11), univ(A12, ['c', ...Z11]), functor(A12, B12, C12), struct('amounts:upto', C12, D12), arg(D12, A12, S11), findall(1, and(functor(old(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), E12, F12), struct('amounts:upto', F12, G12), arg(G12, old(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), H12), identical(H12, S11)), []), findall(1, and(functor(A12, I12, J12), struct('amounts:upto', J12, K12), arg(K12, A12, L12), not_identical(L12, S11), once(or(unify(L12, never(M12)), and(not_unify(L12, never(N12)), unify(M12, never(L12))))), findall(1, and(functor(old(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), O12, P12), struct('amounts:upto', P12, Q12), arg(Q12, old(struct('$md:accounted_for', 'beetle'), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), struct('$md:inspect', 'beetle')), R12), identical(R12, M12)), []), not(struct('cases:settled', M12))), [])), [])`
- `univ('all', ['all'])`
- `findall(S12, and(functor('all', T12, U12), struct('amounts:upto', U12, V12), arg(V12, 'all', S12), once(or(eq(V12, 1), and(is(W12, sub(V12, 1)), arg(W12, 'all', X12), not_identical(S12, X12))))), [])`
- cases:completed("\[\]", \[accounted\_for(beetle), never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

### question 3(beetle, \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

Clause 11, line 46:

?car = beetle, `V1` = \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\]

- open inspect(beetle)

### open inspect(beetle)

Clause 59:

`A` = inspect(beetle), `Case` = \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\], `Cs` = \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], `Ls` = \[never inspect(beetle), never blue(beetle), green(beetle)\]

- cases:possible(inspect(beetle))
- cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])
- cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], cases:open(\[never inspect(beetle), never blue(beetle), green(beetle)\]))
- cases:shown(\[never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

### cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 41:

`L` = inspect(beetle), `Cs` = \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], `M` = never inspect(beetle), `_#0` = ?Y12

- `once(or(unify(struct('$md:inspect', 'beetle'), never(never(struct('$md:inspect', 'beetle')))), and(not_unify(struct('$md:inspect', 'beetle'), never(Y12)), unify(never(struct('$md:inspect', 'beetle')), never(struct('$md:inspect', 'beetle'))))))`
- cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 42:

`Ls` = \[inspect(beetle)\], `Seen` = \[never inspect(beetle)\], `Cs` = \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], `All` = `all(struct('$md:inspect', 'beetle'))`, `Old` = `old(never(struct('$md:inspect', 'beetle')))`, `C` = ?Z12, `_#0` = ?A13, `Arity90` = ?B13, `I` = ?C13, `L` = ?D13, `D` = ?E13, `_#1` = ?F13, `Arity91` = ?G13, `J` = ?H13, `K` = ?I13, `_#2` = ?J13, `Arity92` = ?K13, `H` = ?L13, `S` = ?M13, `Cs0` = \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `All93` = `all([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`, `Item96` = ?N13, `_#3` = ?O13, `Arity98` = ?P13, `I94` = ?Q13, `H95` = ?R13, `Before97` = ?S13, `New` = \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `Set` = `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`, `_#4` = ?T13, `Arity99` = ?U13, `_#5` = ?V13, `Arity100` = ?W13, `Next` = \[never inspect(beetle), inspect(beetle)\], `Met` = `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))`, `M` = ?X13, `_#6` = ?Y13, `Arity101` = ?Z13, `_#7` = ?A14, `Arity102` = ?B14, `_#8` = ?C14, `_#9` = ?D14, `Arity104` = ?E14, `I103` = ?F14, `Item103` = ?G14, `Ms0` = \[blue(beetle), striped(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'))`, `Item108` = ?H14, `_#10` = ?I14, `Arity110` = ?J14, `I106` = ?K14, `H107` = ?L14, `Before109` = ?M14, `Ms` = \[blue(beetle), striped(beetle)\]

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

Clause 44:

`L` = blue(beetle), `Ls` = \[striped(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle)\], `New` = \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], `Cs` = \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], `Set` = `set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')])`, `C` = ?N14, `_#0` = ?O14, `Arity111` = ?P14, `I` = ?Q14, `_#1` = ?R14, `Arity112` = ?S14

- cases:gather(\[blue(beetle), striped(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])
- `univ(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), ['set', [struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- `findall(N14, or(and(functor(set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), O14, P14), struct('amounts:upto', P14, Q14), arg(Q14, set([struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))]), N14)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), R14, S14), struct('amounts:upto', S14, Q14), arg(Q14, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), N14))), [[struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`

### cases:gather(\[blue(beetle), striped(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

Clause 42:

`Ls` = \[blue(beetle), striped(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], `All` = `all(struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'))`, `Old` = `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'))`, `C` = ?T14, `_#0` = ?U14, `Arity90` = ?V14, `I` = ?W14, `L` = ?X14, `D` = ?Y14, `_#1` = ?Z14, `Arity91` = ?A15, `J` = ?B15, `K` = ?C15, `_#2` = ?D15, `Arity92` = ?E15, `H` = ?F15, `S` = ?G15, `Cs0` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')])`, `Item96` = ?H15, `_#3` = ?I15, `Arity98` = ?J15, `I94` = ?K15, `H95` = ?L15, `Before97` = ?M15, `New` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')])`, `_#4` = ?N15, `Arity99` = ?O15, `_#5` = ?P15, `Arity100` = ?Q15, `Next` = \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\], `Met` = `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'))`, `M` = ?R15, `_#6` = ?S15, `Arity101` = ?T15, `_#7` = ?U15, `Arity102` = ?V15, `_#8` = ?W15, `_#9` = ?X15, `Arity104` = ?Y15, `I103` = ?Z15, `Item103` = ?A16, `Ms0` = \[never blue(beetle), never green(beetle), never green(beetle), never striped(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle')))`, `Item108` = ?B16, `_#10` = ?C16, `Arity110` = ?D16, `I106` = ?E16, `H107` = ?F16, `Before109` = ?G16, `Ms` = \[never blue(beetle), never green(beetle), never striped(beetle)\]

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

Clause 44:

`L` = never blue(beetle), `Ls` = \[never green(beetle), never striped(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\], `New` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')])`, `More` = more, `C` = ?H16, `_#0` = ?I16, `Arity111` = ?J16, `I` = ?K16, `_#1` = ?L16, `Arity112` = ?M16

- cases:gather(\[never blue(beetle), never green(beetle), never striped(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(H16, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), I16, J16), struct('amounts:upto', J16, K16), arg(K16, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]), H16)), and(functor('more', L16, M16), struct('amounts:upto', M16, K16), arg(K16, 'more', H16))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')]])`

### cases:gather(\[never blue(beetle), never green(beetle), never striped(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\], "\[\]")

Clause 42:

`Ls` = \[never blue(beetle), never green(beetle), never striped(beetle)\], `Seen` = \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle')))`, `Old` = `old(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'))`, `C` = ?N16, `_#0` = ?O16, `Arity90` = ?P16, `I` = ?Q16, `L` = ?R16, `D` = ?S16, `_#1` = ?T16, `Arity91` = ?U16, `J` = ?V16, `K` = ?W16, `_#2` = ?X16, `Arity92` = ?Y16, `H` = ?Z16, `S` = ?A17, `Cs0` = "\[\]", `All93` = all, `Item96` = ?B17, `_#3` = ?C17, `Arity98` = ?D17, `I94` = ?E17, `H95` = ?F17, `Before97` = ?G17, `New` = "\[\]", `Set` = set, `_#4` = ?H17, `Arity99` = ?I17, `_#5` = ?J17, `Arity100` = ?K17, `Next` = \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never striped(beetle)\], `Met` = `met(never(struct('$md:inspect', 'beetle')), struct('$md:inspect', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), never(struct('$md:striped', 'beetle')))`, `M` = ?L17, `_#6` = ?M17, `Arity101` = ?N17, `_#7` = ?O17, `Arity102` = ?P17, `_#8` = ?Q17, `_#9` = ?R17, `Arity104` = ?S17, `I103` = ?T17, `Item103` = ?U17, `Ms0` = "\[\]", `All105` = all, `Item108` = ?V17, `_#10` = ?W17, `Arity110` = ?X17, `I106` = ?Y17, `H107` = ?Z17, `Before109` = ?A18, `Ms` = "\[\]"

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

Clause 61:

`Ls` = \[never inspect(beetle), never blue(beetle), green(beetle)\], `Case` = \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\], `Old` = `old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'))`, `K` = ?B18, `_#0` = ?C18, `Arity136` = ?D18, `I` = ?E18, `L` = ?F18, `M` = ?G18, `_#1` = ?H18, `C` = ?I18, `D` = ?J18, `_#2` = ?K18, `Arity137` = ?L18, `J` = ?M18, `_#3` = ?N18, `Arity139` = ?O18, `I138` = ?P18, `Item138` = ?Q18, `_#4` = ?R18, `Arity140` = ?S18, `H` = ?T18, `N` = ?U18, `P` = ?V18, `_#5` = ?W18, `_#6` = ?X18, `Arity142` = ?Y18, `I141` = ?Z18, `Item141` = ?A19, `Ks0` = \[accounted\_for(beetle)\], `All143` = `all(struct('$md:accounted_for', 'beetle'))`, `Item146` = ?B19, `_#7` = ?C19, `Arity148` = ?D19, `I144` = ?E19, `H145` = ?F19, `Before147` = ?G19, `Ks` = \[accounted\_for(beetle)\]

- `univ(old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), ['old', never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')])`
- `findall_sorted(B18, and(functor(old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), C18, D18), struct('amounts:upto', D18, E18), arg(E18, old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), F18), once(or(unify(F18, never(G18)), and(not_unify(F18, never(H18)), unify(G18, never(F18))))), struct('cases:clause', G18, I18), univ(J18, ['c', ...I18]), functor(J18, K18, L18), struct('amounts:upto', L18, M18), arg(M18, J18, B18), findall(1, and(functor(old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), N18, O18), struct('amounts:upto', O18, P18), arg(P18, old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), Q18), identical(Q18, B18)), []), findall(1, and(functor(J18, R18, S18), struct('amounts:upto', S18, T18), arg(T18, J18, U18), not_identical(U18, B18), once(or(unify(U18, never(V18)), and(not_unify(U18, never(W18)), unify(V18, never(U18))))), findall(1, and(functor(old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), X18, Y18), struct('amounts:upto', Y18, Z18), arg(Z18, old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), A19), identical(A19, V18)), []), not(struct('cases:settled', V18))), [])), [struct('$md:accounted_for', 'beetle')])`
- `univ(all(struct('$md:accounted_for', 'beetle')), ['all', struct('$md:accounted_for', 'beetle')])`
- `findall(B19, and(functor(all(struct('$md:accounted_for', 'beetle')), C19, D19), struct('amounts:upto', D19, E19), arg(E19, all(struct('$md:accounted_for', 'beetle')), B19), once(or(eq(E19, 1), and(is(F19, sub(E19, 1)), arg(F19, all(struct('$md:accounted_for', 'beetle')), G19), not_identical(B19, G19))))), [struct('$md:accounted_for', 'beetle')])`
- cases:completed(\[accounted\_for(beetle)\], \[never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

### cases:completed(\[accounted\_for(beetle)\], \[never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

Clause 63:

`K` = accounted\_for(beetle), `Ks` = "\[\]", `Ls` = \[never inspect(beetle), never blue(beetle), green(beetle)\], `Case` = \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\], `New` = `struct('new', struct('$md:accounted_for', 'beetle'))`, `Old` = `old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'))`, `L` = ?H19, `_#0` = ?I19, `Arity150` = ?J19, `I` = ?K19, `_#1` = ?L19, `Arity151` = ?M19, `Ms` = \[accounted\_for(beetle), never inspect(beetle), never blue(beetle), green(beetle)\]

- `univ(struct('new', struct('$md:accounted_for', 'beetle')), ['new', struct('$md:accounted_for', 'beetle')])`
- `univ(old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), ['old', never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')])`
- `findall(H19, or(and(functor(struct('new', struct('$md:accounted_for', 'beetle')), I19, J19), struct('amounts:upto', J19, K19), arg(K19, struct('new', struct('$md:accounted_for', 'beetle')), H19)), and(functor(old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), L19, M19), struct('amounts:upto', M19, K19), arg(K19, old(never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), H19))), [struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')])`
- cases:shown(\[accounted\_for(beetle), never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

### cases:shown(\[accounted\_for(beetle), never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

Clause 61:

`Ls` = \[accounted\_for(beetle), never inspect(beetle), never blue(beetle), green(beetle)\], `Case` = \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\], `Old` = `old(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'))`, `K` = ?N19, `_#0` = ?O19, `Arity136` = ?P19, `I` = ?Q19, `L` = ?R19, `M` = ?S19, `_#1` = ?T19, `C` = ?U19, `D` = ?V19, `_#2` = ?W19, `Arity137` = ?X19, `J` = ?Y19, `_#3` = ?Z19, `Arity139` = ?A20, `I138` = ?B20, `Item138` = ?C20, `_#4` = ?D20, `Arity140` = ?E20, `H` = ?F20, `N` = ?G20, `P` = ?H20, `_#5` = ?I20, `_#6` = ?J20, `Arity142` = ?K20, `I141` = ?L20, `Item141` = ?M20, `Ks0` = "\[\]", `All143` = all, `Item146` = ?N20, `_#7` = ?O20, `Arity148` = ?P20, `I144` = ?Q20, `H145` = ?R20, `Before147` = ?S20, `Ks` = "\[\]"

- `univ(old(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), ['old', struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')])`
- `findall_sorted(N19, and(functor(old(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), O19, P19), struct('amounts:upto', P19, Q19), arg(Q19, old(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), R19), once(or(unify(R19, never(S19)), and(not_unify(R19, never(T19)), unify(S19, never(R19))))), struct('cases:clause', S19, U19), univ(V19, ['c', ...U19]), functor(V19, W19, X19), struct('amounts:upto', X19, Y19), arg(Y19, V19, N19), findall(1, and(functor(old(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), Z19, A20), struct('amounts:upto', A20, B20), arg(B20, old(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), C20), identical(C20, N19)), []), findall(1, and(functor(V19, D20, E20), struct('amounts:upto', E20, F20), arg(F20, V19, G20), not_identical(G20, N19), once(or(unify(G20, never(H20)), and(not_unify(G20, never(I20)), unify(H20, never(G20))))), findall(1, and(functor(old(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), J20, K20), struct('amounts:upto', K20, L20), arg(L20, old(struct('$md:accounted_for', 'beetle'), never(struct('$md:inspect', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle')), M20), identical(M20, H20)), []), not(struct('cases:settled', H20))), [])), [])`
- `univ('all', ['all'])`
- `findall(N20, and(functor('all', O20, P20), struct('amounts:upto', P20, Q20), arg(Q20, 'all', N20), once(or(eq(Q20, 1), and(is(R20, sub(Q20, 1)), arg(R20, 'all', S20), not_identical(N20, S20))))), [])`
- cases:completed("\[\]", \[accounted\_for(beetle), never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

### check 1 holds(beetle)

Clause 13, line 52:

?car = beetle

- car(beetle)
- certain accounted\_for(beetle)
- not certain green(beetle)
- not certain inspect(beetle)

## Derived facts

### question 1(?T20)

- question 1(beetle)

### cases:possible(?T20)

- cases:possible(green(beetle))
- cases:possible(blue(beetle))
- cases:possible(striped(beetle))
- cases:possible(inspect(beetle))
- cases:possible(accounted\_for(beetle))

### cases:clause(?T20, ?U20)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(green(beetle), \[green(beetle), striped(beetle)\])
- cases:clause(striped(beetle), \[green(beetle), striped(beetle)\])
- cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])
- cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])
- cases:clause(never striped(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])
- cases:clause(accounted\_for(beetle), \[accounted\_for(beetle), never green(beetle)\])
- cases:clause(never green(beetle), \[accounted\_for(beetle), never green(beetle)\])
- cases:clause(accounted\_for(beetle), \[accounted\_for(beetle), never inspect(beetle)\])
- cases:clause(never inspect(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

### accounted\_for(?T20)

No answers.

### inspect(?T20)

No answers.

### cases:denial(?T20)

No answers.

### question 2(?T20, ?U20)

- question 2(beetle, \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

### question 3(?T20, ?U20)

- question 3(beetle, \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

### check 1 holds(?T20)

- check 1 holds(beetle)

### check 1 fails(?T20)

No answers.

## Calls

### question 1(?A)

- question 1(beetle)

### certain accounted\_for(?B)

- certain accounted\_for(beetle)

### cases:possible(accounted\_for(?C))

- cases:possible(accounted\_for(beetle))

### cases:relevant(accounted\_for(beetle), ?D)

- cases:relevant(accounted\_for(beetle), \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:gather(\[accounted\_for(beetle)\], \[never accounted\_for(beetle)\], ?E)

- cases:gather(\[accounted\_for(beetle)\], \[never accounted\_for(beetle)\], \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### amounts:upto(1, ?F)

- amounts:upto(1, 1)

### cases:helps(accounted\_for(beetle), ?G)

- cases:helps(accounted\_for(beetle), \[accounted\_for(beetle), never green(beetle)\])
- cases:helps(accounted\_for(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

### cases:settled(accounted\_for(beetle))

No.

### cases:clause(accounted\_for(beetle), \[accounted\_for(beetle)\])

No.

### cases:clause(accounted\_for(beetle), ?H)

- cases:clause(accounted\_for(beetle), \[accounted\_for(beetle), never green(beetle)\])
- cases:clause(accounted\_for(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

### amounts:upto(2, ?I)

- amounts:upto(2, 1)
- amounts:upto(2, 2)

### cases:settled(never green(beetle))

No.

### cases:clause(never green(beetle), \[never green(beetle)\])

No.

### cases:clause(green(beetle), ?_9)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(green(beetle), \[green(beetle), striped(beetle)\])

### cases:settled(never inspect(beetle))

No.

### cases:clause(never inspect(beetle), \[never inspect(beetle)\])

No.

### cases:clause(inspect(beetle), ?_9)

- cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

### cases:further(\[green(beetle), inspect(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle)\], \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], ?K)

- cases:further(\[green(beetle), inspect(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle)\], \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\]\], \[\[accounted\_for(beetle), never green(beetle)\], \[accounted\_for(beetle), never inspect(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:gather(\[green(beetle), inspect(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle)\], ?L)

- cases:gather(\[green(beetle), inspect(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:helps(green(beetle), ?M)

- cases:helps(green(beetle), \[green(beetle), blue(beetle)\])
- cases:helps(green(beetle), \[green(beetle), striped(beetle)\])

### cases:settled(green(beetle))

No.

### cases:clause(green(beetle), \[green(beetle)\])

No.

### cases:clause(green(beetle), ?N)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(green(beetle), \[green(beetle), striped(beetle)\])

### cases:settled(blue(beetle))

No.

### cases:clause(blue(beetle), \[blue(beetle)\])

No.

### cases:clause(never blue(beetle), ?_14)

- cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

### cases:settled(striped(beetle))

No.

### cases:clause(striped(beetle), \[striped(beetle)\])

No.

### cases:clause(never striped(beetle), ?_14)

- cases:clause(never striped(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

### cases:helps(inspect(beetle), ?M)

- cases:helps(inspect(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

### cases:settled(inspect(beetle))

No.

### cases:clause(inspect(beetle), \[inspect(beetle)\])

No.

### cases:clause(inspect(beetle), ?P)

- cases:clause(inspect(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

### amounts:upto(3, ?Q)

- amounts:upto(3, 1)
- amounts:upto(3, 2)
- amounts:upto(3, 3)

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_17)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(never striped(beetle))

No.

### cases:clause(never striped(beetle), \[never striped(beetle)\])

No.

### cases:clause(striped(beetle), ?_17)

- cases:clause(striped(beetle), \[green(beetle), striped(beetle)\])

### amounts:upto(4, ?S)

- amounts:upto(4, 1)
- amounts:upto(4, 2)
- amounts:upto(4, 3)
- amounts:upto(4, 4)

### amounts:upto(7, ?T)

- amounts:upto(7, 1)
- amounts:upto(7, 2)
- amounts:upto(7, 3)
- amounts:upto(7, 4)
- amounts:upto(7, 5)
- amounts:upto(7, 6)
- amounts:upto(7, 7)

### amounts:upto(6, ?U)

- amounts:upto(6, 1)
- amounts:upto(6, 2)
- amounts:upto(6, 3)
- amounts:upto(6, 4)
- amounts:upto(6, 5)
- amounts:upto(6, 6)

### amounts:upto(5, ?V)

- amounts:upto(5, 1)
- amounts:upto(5, 2)
- amounts:upto(5, 3)
- amounts:upto(5, 4)
- amounts:upto(5, 5)

### cases:further(\[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], ?W)

- cases:further(\[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:gather(\[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\], ?X)

- cases:gather(\[blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle)\], "\[\]")

### cases:helps(blue(beetle), ?Y)

- cases:helps(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(blue(beetle), ?Z)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(never green(beetle), ?_26)

- cases:clause(never green(beetle), \[accounted\_for(beetle), never green(beetle)\])

### cases:helps(striped(beetle), ?Y)

- cases:helps(striped(beetle), \[green(beetle), striped(beetle)\])

### cases:clause(striped(beetle), ?B1)

- cases:clause(striped(beetle), \[green(beetle), striped(beetle)\])

### cases:helps(never blue(beetle), ?Y)

- cases:helps(never blue(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

### cases:clause(never blue(beetle), ?C1)

- cases:clause(never blue(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

### cases:clause(never inspect(beetle), ?_29)

- cases:clause(never inspect(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

### cases:helps(never green(beetle), ?Y)

No answers.

### cases:clause(never green(beetle), ?E1)

- cases:clause(never green(beetle), \[accounted\_for(beetle), never green(beetle)\])

### cases:clause(never accounted\_for(beetle), ?_31)

No answers.

### cases:helps(never inspect(beetle), ?Y)

No answers.

### cases:clause(never inspect(beetle), ?G1)

- cases:clause(never inspect(beetle), \[accounted\_for(beetle), never inspect(beetle)\])

### cases:helps(never striped(beetle), ?Y)

- cases:helps(never striped(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

### cases:clause(never striped(beetle), ?H1)

- cases:clause(never striped(beetle), \[inspect(beetle), never blue(beetle), never striped(beetle)\])

### amounts:upto(0, ?I1)

No answers.

### cases:further("\[\]", \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle), blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], "\[\]", ?J1)

- cases:further("\[\]", \[never accounted\_for(beetle), accounted\_for(beetle), green(beetle), inspect(beetle), blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never inspect(beetle), never striped(beetle)\], "\[\]", "\[\]")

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

- cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, none)

### cases:step(\[never green(beetle), never inspect(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?L1)

- cases:step(\[never green(beetle), never inspect(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, none)

### cases:clash(\[never green(beetle), never inspect(beetle)\])

No.

### cases:branch(\[never green(beetle), never inspect(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?M1)

- cases:branch(\[never green(beetle), never inspect(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, none)

### cases:search(`set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?N1)

- cases:search(`set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, none)

### cases:step(\[blue(beetle), striped(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?O1)

- cases:step(\[blue(beetle), striped(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, none)

### cases:clash(\[blue(beetle), striped(beetle)\])

No.

### cases:branch(\[blue(beetle), striped(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?P1)

- cases:branch(\[blue(beetle), striped(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, none)

### cases:search(`set('c')`, ?Q1)

- cases:search(`set('c')`, none)

### cases:step("\[\]", `set('c')`, ?R1)

- cases:step("\[\]", `set('c')`, none)

### cases:record(none, \[blue(beetle), striped(beetle)\], ?S1)

- cases:record(none, \[blue(beetle), striped(beetle)\], none)

### cases:record(none, \[never green(beetle), never inspect(beetle)\], ?T1)

- cases:record(none, \[never green(beetle), never inspect(beetle)\], none)

### cases:record(none, \[never accounted\_for(beetle)\], none)

Yes.

### cases:possible(blue(?U1))

- cases:possible(blue(beetle))

### cases:possible(striped(beetle))

Yes.

### cases:possible(green(?V1))

- cases:possible(green(beetle))

### cases:possible(inspect(?W1))

- cases:possible(inspect(beetle))

### accounted\_for(?X1)

No answers.

### inspect(?Y1)

No answers.

### question 2(?Z1, ?A2)

- question 2(beetle, \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

### `open_case(struct('$md:green', B2), C2)`

- `open_case(struct('$md:green', 'beetle'), [struct('$md:accounted_for', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:inspect', 'beetle'), struct('$md:striped', 'beetle'), never(struct('$md:green', 'beetle'))])`

### cases:relevant(green(beetle), ?D2)

- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?E2)

- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:further(\[never blue(beetle), never striped(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], ?F2)

- cases:further(\[never blue(beetle), never striped(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:gather(\[never blue(beetle), never striped(beetle)\], \[never green(beetle), green(beetle)\], ?G2)

- cases:gather(\[never blue(beetle), never striped(beetle)\], \[never green(beetle), green(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:further(\[blue(beetle), striped(beetle), never inspect(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], ?H2)

- cases:further(\[blue(beetle), striped(beetle), never inspect(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\])

### cases:gather(\[blue(beetle), striped(beetle), never inspect(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\], ?I2)

- cases:gather(\[blue(beetle), striped(beetle), never inspect(beetle)\], \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle)\], "\[\]")

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle), blue(beetle), striped(beetle), never inspect(beetle)\], "\[\]", ?J2)

- cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle), never striped(beetle), blue(beetle), striped(beetle), never inspect(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], cases:open(?K2))

- cases:solve(\[\[never green(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\]\], cases:open(\[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\]))

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, cases:open(?L2))

- cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, cases:open(\[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\]))

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, cases:open(?M2))

- cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, cases:open(\[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\]))

### cases:clash(\[never green(beetle)\])

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, cases:open(?N2))

- cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, cases:open(\[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\]))

### cases:search(`set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?O2)

- cases:search(`set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, cases:open(\[blue(beetle), striped(beetle), inspect(beetle)\]))

### cases:step(\[blue(beetle), striped(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?P2)

- cases:step(\[blue(beetle), striped(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, cases:open(\[blue(beetle), striped(beetle), inspect(beetle)\]))

### cases:branch(\[blue(beetle), striped(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, ?Q2)

- cases:branch(\[blue(beetle), striped(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:striped', 'beetle')), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))))`, cases:open(\[blue(beetle), striped(beetle), inspect(beetle)\]))

### cases:search(`set(c(struct('$md:inspect', 'beetle')))`, ?R2)

- cases:search(`set(c(struct('$md:inspect', 'beetle')))`, cases:open(\[inspect(beetle)\]))

### cases:step(\[inspect(beetle)\], `set(c(struct('$md:inspect', 'beetle')))`, ?S2)

- cases:step(\[inspect(beetle)\], `set(c(struct('$md:inspect', 'beetle')))`, cases:open(\[inspect(beetle)\]))

### cases:clash(\[inspect(beetle)\])

No.

### cases:branch(\[inspect(beetle)\], `set(c(struct('$md:inspect', 'beetle')))`, ?T2)

- cases:branch(\[inspect(beetle)\], `set(c(struct('$md:inspect', 'beetle')))`, cases:open(\[inspect(beetle)\]))

### cases:search(set, ?U2)

- cases:search(set, cases:open("\[\]"))

### cases:step("\[\]", set, ?V2)

- cases:step("\[\]", set, cases:open("\[\]"))

### cases:record(cases:open("\[\]"), \[inspect(beetle)\], ?W2)

- cases:record(cases:open("\[\]"), \[inspect(beetle)\], cases:open(\[inspect(beetle)\]))

### cases:record(cases:open(\[inspect(beetle)\]), \[blue(beetle), striped(beetle)\], ?X2)

- cases:record(cases:open(\[inspect(beetle)\]), \[blue(beetle), striped(beetle)\], cases:open(\[blue(beetle), striped(beetle), inspect(beetle)\]))

### cases:record(cases:open(\[blue(beetle), striped(beetle), inspect(beetle)\]), \[never green(beetle)\], cases:open(?Y2))

- cases:record(cases:open(\[blue(beetle), striped(beetle), inspect(beetle)\]), \[never green(beetle)\], cases:open(\[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\]))

### cases:shown(\[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], ?Z2)

- cases:shown(\[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

### cases:settled(never accounted\_for(beetle))

No.

### cases:clause(never accounted\_for(beetle), \[never accounted\_for(beetle)\])

No.

### cases:completed(\[accounted\_for(beetle)\], \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], ?A3)

- cases:completed(\[accounted\_for(beetle)\], \[never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

### cases:shown(\[accounted\_for(beetle), never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], ?B3)

- cases:shown(\[accounted\_for(beetle), never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

### cases:clause(never accounted\_for(beetle), ?C3)

No answers.

### cases:completed("\[\]", \[accounted\_for(beetle), never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], ?D3)

- cases:completed("\[\]", \[accounted\_for(beetle), never green(beetle), blue(beetle), striped(beetle), inspect(beetle)\], \[accounted\_for(beetle), blue(beetle), inspect(beetle), striped(beetle), never green(beetle)\])

### question 3(?E3, ?F3)

- question 3(beetle, \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

### `open_case(struct('$md:inspect', G3), H3)`

- `open_case(struct('$md:inspect', 'beetle'), [struct('$md:accounted_for', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:inspect', 'beetle'))])`

### cases:relevant(inspect(beetle), ?I3)

- cases:relevant(inspect(beetle), \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], ?J3)

- cases:gather(\[inspect(beetle)\], \[never inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:further(\[blue(beetle), striped(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], ?K3)

- cases:further(\[blue(beetle), striped(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\]\], \[\[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:gather(\[blue(beetle), striped(beetle)\], \[never inspect(beetle), inspect(beetle)\], ?L3)

- cases:gather(\[blue(beetle), striped(beetle)\], \[never inspect(beetle), inspect(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle), never striped(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], ?M3)

- cases:further(\[never blue(beetle), never green(beetle), never striped(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\])

### cases:gather(\[never blue(beetle), never green(beetle), never striped(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\], ?N3)

- cases:gather(\[never blue(beetle), never green(beetle), never striped(beetle)\], \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle)\], "\[\]")

### cases:further("\[\]", \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never striped(beetle)\], "\[\]", ?O3)

- cases:further("\[\]", \[never inspect(beetle), inspect(beetle), blue(beetle), striped(beetle), never blue(beetle), never green(beetle), never striped(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], cases:open(?P3))

- cases:solve(\[\[never inspect(beetle)\], \[inspect(beetle), never blue(beetle), never striped(beetle)\], \[green(beetle), blue(beetle)\], \[green(beetle), striped(beetle)\]\], cases:open(\[never inspect(beetle), never blue(beetle), green(beetle)\]))

### cases:search(`set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, cases:open(?Q3))

- cases:search(`set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, cases:open(\[never inspect(beetle), never blue(beetle), green(beetle)\]))

### cases:step(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, cases:open(?R3))

- cases:step(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, cases:open(\[never inspect(beetle), never blue(beetle), green(beetle)\]))

### cases:clash(\[never inspect(beetle)\])

No.

### cases:branch(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, cases:open(?S3))

- cases:branch(\[never inspect(beetle)\], `set(c(never(struct('$md:inspect', 'beetle'))), c(struct('$md:inspect', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, cases:open(\[never inspect(beetle), never blue(beetle), green(beetle)\]))

### cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, ?T3)

- cases:search(`set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, cases:open(\[never blue(beetle), green(beetle)\]))

### cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, ?U3)

- cases:step("\[\]", `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, cases:open(\[never blue(beetle), green(beetle)\]))

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, ?V3)

- cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, cases:open(\[never blue(beetle), green(beetle)\]))

### cases:search(`set(c(struct('$md:green', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, ?W3)

- cases:search(`set(c(struct('$md:green', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, cases:open(\[green(beetle)\]))

### cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, ?X3)

- cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, cases:open(\[green(beetle)\]))

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, ?Y3)

- cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, cases:open(\[green(beetle)\]))

### cases:record(cases:open("\[\]"), \[green(beetle)\], ?Z3)

- cases:record(cases:open("\[\]"), \[green(beetle)\], cases:open(\[green(beetle)\]))

### cases:record(cases:open(\[green(beetle)\]), \[never blue(beetle)\], ?A4)

- cases:record(cases:open(\[green(beetle)\]), \[never blue(beetle)\], cases:open(\[never blue(beetle), green(beetle)\]))

### cases:otherwise(cases:open(\[never blue(beetle), green(beetle)\]), never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, ?B4)

- cases:otherwise(cases:open(\[never blue(beetle), green(beetle)\]), never blue(beetle), `set(c(never(struct('$md:blue', 'beetle')), never(struct('$md:striped', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:green', 'beetle'), struct('$md:striped', 'beetle')))`, cases:open(\[never blue(beetle), green(beetle)\]))

### cases:record(cases:open(\[never blue(beetle), green(beetle)\]), \[never inspect(beetle)\], cases:open(?C4))

- cases:record(cases:open(\[never blue(beetle), green(beetle)\]), \[never inspect(beetle)\], cases:open(\[never inspect(beetle), never blue(beetle), green(beetle)\]))

### cases:shown(\[never inspect(beetle), never blue(beetle), green(beetle)\], ?D4)

- cases:shown(\[never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

### cases:completed(\[accounted\_for(beetle)\], \[never inspect(beetle), never blue(beetle), green(beetle)\], ?E4)

- cases:completed(\[accounted\_for(beetle)\], \[never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

### cases:shown(\[accounted\_for(beetle), never inspect(beetle), never blue(beetle), green(beetle)\], ?F4)

- cases:shown(\[accounted\_for(beetle), never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

### cases:completed("\[\]", \[accounted\_for(beetle), never inspect(beetle), never blue(beetle), green(beetle)\], ?G4)

- cases:completed("\[\]", \[accounted\_for(beetle), never inspect(beetle), never blue(beetle), green(beetle)\], \[accounted\_for(beetle), green(beetle), never blue(beetle), never inspect(beetle)\])

### check 1 holds(?H4)

- check 1 holds(beetle)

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

### check 1 fails(?I4)

No answers.

### check 1 holds(beetle)

Yes.

### certain striped(beetle)

No.

### cases:relevant(striped(beetle), ?J4)

- cases:relevant(striped(beetle), \[\[green(beetle), striped(beetle)\]\])

### cases:gather(\[striped(beetle)\], \[never striped(beetle)\], ?K4)

- cases:gather(\[striped(beetle)\], \[never striped(beetle)\], \[\[green(beetle), striped(beetle)\]\])

### cases:further(\[never green(beetle)\], \[never striped(beetle), striped(beetle)\], \[\[green(beetle), striped(beetle)\]\], ?L4)

- cases:further(\[never green(beetle)\], \[never striped(beetle), striped(beetle)\], \[\[green(beetle), striped(beetle)\]\], \[\[green(beetle), striped(beetle)\]\])

### cases:gather(\[never green(beetle)\], \[never striped(beetle), striped(beetle)\], ?M4)

- cases:gather(\[never green(beetle)\], \[never striped(beetle), striped(beetle)\], "\[\]")

### cases:further("\[\]", \[never striped(beetle), striped(beetle), never green(beetle)\], "\[\]", ?N4)

- cases:further("\[\]", \[never striped(beetle), striped(beetle), never green(beetle)\], "\[\]", "\[\]")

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

### cases:search(`set(c(struct('$md:green', 'beetle')))`, ?O4)

- cases:search(`set(c(struct('$md:green', 'beetle')))`, cases:open(\[green(beetle)\]))

### cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, ?P4)

- cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, cases:open(\[green(beetle)\]))

### cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, ?Q4)

- cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')))`, cases:open(\[green(beetle)\]))

### cases:record(cases:open(\[green(beetle)\]), \[never striped(beetle)\], none)

No.
