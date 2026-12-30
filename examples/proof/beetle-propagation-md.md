# Proof in Logic Markdown

## Answers

### certain varnished(?car)

- certain varnished(beetle)

### open matte(?car)

- open matte(beetle): blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)

### open glossy(?car)

- open glossy(beetle): green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)

## Check results

### car(?car)

- [x] car(beetle)

## Steps

### question 1(beetle)

Clause 7, line 43:

?car = beetle

- certain varnished(beetle)

### certain varnished(beetle)

Clause 59:

`A` = varnished(beetle), `Cs` = \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\]

- cases:possible(varnished(beetle))
- cases:relevant(varnished(beetle), \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])
- cases:solve(\[\[never varnished(beetle)\], \[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], none)

### cases:possible(varnished(beetle))

Clause 24, line 33:

?car = beetle

- cases:possible(matte(beetle))

### cases:possible(matte(beetle))

Clause 22, line 23:

?car = beetle

- cases:possible(green(beetle))

### cases:possible(green(beetle))

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:relevant(varnished(beetle), \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 43:

`L` = varnished(beetle), `Cs` = \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `M` = never varnished(beetle), `_#0` = ?A

- `once(or(unify(struct('$md:varnished', 'beetle'), never(never(struct('$md:varnished', 'beetle')))), and(not_unify(struct('$md:varnished', 'beetle'), never(A)), unify(never(struct('$md:varnished', 'beetle')), never(struct('$md:varnished', 'beetle'))))))`
- cases:gather(\[varnished(beetle)\], \[never varnished(beetle)\], \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[varnished(beetle)\], \[never varnished(beetle)\], \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 44:

`Ls` = \[varnished(beetle)\], `Seen` = \[never varnished(beetle)\], `Cs` = \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `All` = `all(struct('$md:varnished', 'beetle'))`, `Old` = `old(never(struct('$md:varnished', 'beetle')))`, `C` = ?B, `_#0` = ?C, `Arity90` = ?D, `I` = ?E, `L` = ?F, `D` = ?G, `_#1` = ?H, `Arity91` = ?I, `J` = ?J, `K` = ?K, `_#2` = ?L, `Arity92` = ?M, `H` = ?N, `S` = ?O, `Cs0` = \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\], `All93` = `all([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))])`, `Item96` = ?P, `_#3` = ?Q, `Arity98` = ?R, `I94` = ?S, `H95` = ?T, `Before97` = ?U, `New` = \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\], `Set` = `set([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))])`, `_#4` = ?V, `Arity99` = ?W, `_#5` = ?X, `Arity100` = ?Y, `Next` = \[never varnished(beetle), varnished(beetle)\], `Met` = `met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'))`, `M` = ?Z, `_#6` = ?A1, `Arity101` = ?B1, `_#7` = ?C1, `Arity102` = ?D1, `_#8` = ?E1, `_#9` = ?F1, `Arity104` = ?G1, `I103` = ?H1, `Item103` = ?I1, `Ms0` = \[glossy(beetle), matte(beetle)\], `All105` = `all(struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'))`, `Item108` = ?J1, `_#10` = ?K1, `Arity110` = ?L1, `I106` = ?M1, `H107` = ?N1, `Before109` = ?O1, `Ms` = \[glossy(beetle), matte(beetle)\]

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

Clause 46:

`L` = glossy(beetle), `Ls` = \[matte(beetle)\], `Seen` = \[never varnished(beetle), varnished(beetle)\], `New` = \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\], `Cs` = \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `Rest` = \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))])`, `More` = `more([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `C` = ?P1, `_#0` = ?Q1, `Arity111` = ?R1, `I` = ?S1, `_#1` = ?T1, `Arity112` = ?U1

- cases:gather(\[glossy(beetle), matte(beetle)\], \[never varnished(beetle), varnished(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])
- `univ(set([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]), ['set', [struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]])`
- `univ(more([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['more', [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(P1, or(and(functor(set([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))]), P1)), and(functor(more([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), P1))), [[struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle'))], [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle'))], [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[glossy(beetle), matte(beetle)\], \[never varnished(beetle), varnished(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

Clause 44:

`Ls` = \[glossy(beetle), matte(beetle)\], `Seen` = \[never varnished(beetle), varnished(beetle)\], `Cs` = \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `All` = `all(struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'))`, `Old` = `old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'))`, `C` = ?V1, `_#0` = ?W1, `Arity90` = ?X1, `I` = ?Y1, `L` = ?Z1, `D` = ?A2, `_#1` = ?B2, `Arity91` = ?C2, `J` = ?D2, `K` = ?E2, `_#2` = ?F2, `Arity92` = ?G2, `H` = ?H2, `S` = ?I2, `Cs0` = \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\]\], `All93` = `all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])`, `Item96` = ?J2, `_#3` = ?K2, `Arity98` = ?L2, `I94` = ?M2, `H95` = ?N2, `Before97` = ?O2, `New` = \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\]\], `Set` = `set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])`, `_#4` = ?P2, `Arity99` = ?Q2, `_#5` = ?R2, `Arity100` = ?S2, `Next` = \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\], `Met` = `met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'))`, `M` = ?T2, `_#6` = ?U2, `Arity101` = ?V2, `_#7` = ?W2, `Arity102` = ?X2, `_#8` = ?Y2, `_#9` = ?Z2, `Arity104` = ?A3, `I103` = ?B3, `Item103` = ?C3, `Ms0` = \[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')))`, `Item108` = ?D3, `_#10` = ?E3, `Arity110` = ?F3, `I106` = ?G3, `H107` = ?H3, `Before109` = ?I3, `Ms` = \[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\]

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

Clause 46:

`L` = blue(beetle), `Ls` = \[green(beetle), never glossy(beetle), never matte(beetle)\], `Seen` = \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\], `New` = \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\]\], `Cs` = \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `C` = ?J3, `_#0` = ?K3, `Arity111` = ?L3, `I` = ?M3, `_#1` = ?N3, `Arity112` = ?O3

- cases:gather(\[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\]\])
- `univ(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `findall(J3, or(and(functor(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), J3)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), N3, O3), struct('amounts:upto', O3, M3), arg(M3, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), J3))), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\]\])

Clause 44:

`Ls` = \[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], `Seen` = \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\]\], `All` = `all(struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')))`, `Old` = `old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'))`, `C` = ?P3, `_#0` = ?Q3, `Arity90` = ?R3, `I` = ?S3, `L` = ?T3, `D` = ?U3, `_#1` = ?V3, `Arity91` = ?W3, `J` = ?X3, `K` = ?Y3, `_#2` = ?Z3, `Arity92` = ?A4, `H` = ?B4, `S` = ?C4, `Cs0` = \[\[green(beetle), blue(beetle)\], \[green(beetle), blue(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `Item96` = ?D4, `_#3` = ?E4, `Arity98` = ?F4, `I94` = ?G4, `H95` = ?H4, `Before97` = ?I4, `New` = \[\[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `_#4` = ?J4, `Arity99` = ?K4, `_#5` = ?L4, `Arity100` = ?M4, `Next` = \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], `Met` = `met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')))`, `M` = ?N4, `_#6` = ?O4, `Arity101` = ?P4, `_#7` = ?Q4, `Arity102` = ?R4, `_#8` = ?S4, `_#9` = ?T4, `Arity104` = ?U4, `I103` = ?V4, `Item103` = ?W4, `Ms0` = \[never blue(beetle), never green(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Item108` = ?X4, `_#10` = ?Y4, `Arity110` = ?Z4, `I106` = ?A5, `H107` = ?B5, `Before109` = ?C5, `Ms` = \[never blue(beetle), never green(beetle)\]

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

Clause 46:

`L` = never blue(beetle), `Ls` = \[never green(beetle)\], `Seen` = \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], `New` = \[\[green(beetle), blue(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `More` = more, `C` = ?D5, `_#0` = ?E5, `Arity111` = ?F5, `I` = ?G5, `_#1` = ?H5, `Arity112` = ?I5

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], "\[\]")
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ('more', ['more'])`
- `findall(D5, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), E5, F5), struct('amounts:upto', F5, G5), arg(G5, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), D5)), and(functor('more', H5, I5), struct('amounts:upto', I5, G5), arg(G5, 'more', D5))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], "\[\]")

Clause 44:

`Ls` = \[never blue(beetle), never green(beetle)\], `Seen` = \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Old` = `old(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')))`, `C` = ?J5, `_#0` = ?K5, `Arity90` = ?L5, `I` = ?M5, `L` = ?N5, `D` = ?O5, `_#1` = ?P5, `Arity91` = ?Q5, `J` = ?R5, `K` = ?S5, `_#2` = ?T5, `Arity92` = ?U5, `H` = ?V5, `S` = ?W5, `Cs0` = "\[\]", `All93` = all, `Item96` = ?X5, `_#3` = ?Y5, `Arity98` = ?Z5, `I94` = ?A6, `H95` = ?B6, `Before97` = ?C6, `New` = "\[\]", `Set` = set, `_#4` = ?D6, `Arity99` = ?E6, `_#5` = ?F6, `Arity100` = ?G6, `Next` = \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle), never blue(beetle), never green(beetle)\], `Met` = `met(never(struct('$md:varnished', 'beetle')), struct('$md:varnished', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:blue', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:matte', 'beetle')), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `M` = ?H6, `_#6` = ?I6, `Arity101` = ?J6, `_#7` = ?K6, `Arity102` = ?L6, `_#8` = ?M6, `_#9` = ?N6, `Arity104` = ?O6, `I103` = ?P6, `Item103` = ?Q6, `Ms0` = "\[\]", `All105` = all, `Item108` = ?R6, `_#10` = ?S6, `Arity110` = ?T6, `I106` = ?U6, `H107` = ?V6, `Before109` = ?W6, `Ms` = "\[\]"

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

Clause 2, line 17:

?car = beetle

- car(beetle)

### cases:possible(glossy(beetle))

Clause 23, line 27:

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

### cases:clause(matte(beetle), \[matte(beetle), never green(beetle)\])

Clause 22, line 23:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(never green(beetle), \[matte(beetle), never green(beetle)\])

Clause 22, line 23:

?car = beetle

- cases:possible(green(beetle))

### cases:clause(glossy(beetle), \[glossy(beetle), never blue(beetle)\])

Clause 23, line 27:

?car = beetle

- cases:possible(blue(beetle))

### cases:clause(never blue(beetle), \[glossy(beetle), never blue(beetle)\])

Clause 23, line 27:

?car = beetle

- cases:possible(blue(beetle))

### cases:clause(varnished(beetle), \[varnished(beetle), never matte(beetle)\])

Clause 24, line 33:

?car = beetle

- cases:possible(matte(beetle))

### cases:clause(never matte(beetle), \[varnished(beetle), never matte(beetle)\])

Clause 24, line 33:

?car = beetle

- cases:possible(matte(beetle))

### cases:clause(varnished(beetle), \[varnished(beetle), never glossy(beetle)\])

Clause 25, line 37:

?car = beetle

- cases:possible(glossy(beetle))

### cases:clause(never glossy(beetle), \[varnished(beetle), never glossy(beetle)\])

Clause 25, line 37:

?car = beetle

- cases:possible(glossy(beetle))

### question 2(beetle, \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

Clause 9, line 44:

?car = beetle, `V1` = \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\]

- open matte(beetle)

### open matte(beetle)

Clause 61:

`A` = matte(beetle), `Case` = \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\], `Cs` = \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], `Ls` = \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\]

- cases:possible(matte(beetle))
- cases:relevant(matte(beetle), \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])
- cases:solve(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], cases:open(\[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\]))
- cases:shown(\[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

### cases:relevant(matte(beetle), \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

Clause 43:

`L` = matte(beetle), `Cs` = \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], `M` = never matte(beetle), `_#0` = ?X6

- `once(or(unify(struct('$md:matte', 'beetle'), never(never(struct('$md:matte', 'beetle')))), and(not_unify(struct('$md:matte', 'beetle'), never(X6)), unify(never(struct('$md:matte', 'beetle')), never(struct('$md:matte', 'beetle'))))))`
- cases:gather(\[matte(beetle)\], \[never matte(beetle)\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:gather(\[matte(beetle)\], \[never matte(beetle)\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

Clause 44:

`Ls` = \[matte(beetle)\], `Seen` = \[never matte(beetle)\], `Cs` = \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], `All` = `all(struct('$md:matte', 'beetle'))`, `Old` = `old(never(struct('$md:matte', 'beetle')))`, `C` = ?Y6, `_#0` = ?Z6, `Arity90` = ?A7, `I` = ?B7, `L` = ?C7, `D` = ?D7, `_#1` = ?E7, `Arity91` = ?F7, `J` = ?G7, `K` = ?H7, `_#2` = ?I7, `Arity92` = ?J7, `H` = ?K7, `S` = ?L7, `Cs0` = \[\[matte(beetle), never green(beetle)\]\], `All93` = `all([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])`, `Item96` = ?M7, `_#3` = ?N7, `Arity98` = ?O7, `I94` = ?P7, `H95` = ?Q7, `Before97` = ?R7, `New` = \[\[matte(beetle), never green(beetle)\]\], `Set` = `set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])`, `_#4` = ?S7, `Arity99` = ?T7, `_#5` = ?U7, `Arity100` = ?V7, `Next` = \[never matte(beetle), matte(beetle)\], `Met` = `met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'))`, `M` = ?W7, `_#6` = ?X7, `Arity101` = ?Y7, `_#7` = ?Z7, `Arity102` = ?A8, `_#8` = ?B8, `_#9` = ?C8, `Arity104` = ?D8, `I103` = ?E8, `Item103` = ?F8, `Ms0` = \[green(beetle)\], `All105` = `all(struct('$md:green', 'beetle'))`, `Item108` = ?G8, `_#10` = ?H8, `Arity110` = ?I8, `I106` = ?J8, `H107` = ?K8, `Before109` = ?L8, `Ms` = \[green(beetle)\]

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

Clause 46:

`L` = green(beetle), `Ls` = "\[\]", `Seen` = \[never matte(beetle), matte(beetle)\], `New` = \[\[matte(beetle), never green(beetle)\]\], `Cs` = \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], `Set` = `set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `C` = ?M8, `_#0` = ?N8, `Arity111` = ?O8, `I` = ?P8, `_#1` = ?Q8, `Arity112` = ?R8

- cases:gather(\[green(beetle)\], \[never matte(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])
- `univ(set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(M8, or(and(functor(set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), N8, O8), struct('amounts:upto', O8, P8), arg(P8, set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), M8)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), Q8, R8), struct('amounts:upto', R8, P8), arg(P8, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), M8))), [[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`

### cases:gather(\[green(beetle)\], \[never matte(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

Clause 44:

`Ls` = \[green(beetle)\], `Seen` = \[never matte(beetle), matte(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], `All` = `all(struct('$md:green', 'beetle'))`, `Old` = `old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'))`, `C` = ?S8, `_#0` = ?T8, `Arity90` = ?U8, `I` = ?V8, `L` = ?W8, `D` = ?X8, `_#1` = ?Y8, `Arity91` = ?Z8, `J` = ?A9, `K` = ?B9, `_#2` = ?C9, `Arity92` = ?D9, `H` = ?E9, `S` = ?F9, `Cs0` = \[\[green(beetle), blue(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `Item96` = ?G9, `_#3` = ?H9, `Arity98` = ?I9, `I94` = ?J9, `H95` = ?K9, `Before97` = ?L9, `New` = \[\[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `_#4` = ?M9, `Arity99` = ?N9, `_#5` = ?O9, `Arity100` = ?P9, `Next` = \[never matte(beetle), matte(beetle), green(beetle)\], `Met` = `met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'))`, `M` = ?Q9, `_#6` = ?R9, `Arity101` = ?S9, `_#7` = ?T9, `Arity102` = ?U9, `_#8` = ?V9, `_#9` = ?W9, `Arity104` = ?X9, `I103` = ?Y9, `Item103` = ?Z9, `Ms0` = \[never blue(beetle), never green(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Item108` = ?A10, `_#10` = ?B10, `Arity110` = ?C10, `I106` = ?D10, `H107` = ?E10, `Before109` = ?F10, `Ms` = \[never blue(beetle), never green(beetle)\]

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

Clause 46:

`L` = never blue(beetle), `Ls` = \[never green(beetle)\], `Seen` = \[never matte(beetle), matte(beetle), green(beetle)\], `New` = \[\[green(beetle), blue(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], `Rest` = \[\[glossy(beetle), never blue(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `More` = `more([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `C` = ?G10, `_#0` = ?H10, `Arity111` = ?I10, `I` = ?J10, `_#1` = ?K10, `Arity112` = ?L10

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never matte(beetle), matte(beetle), green(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\])
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(more([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['more', [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `findall(G10, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), H10, I10), struct('amounts:upto', I10, J10), arg(J10, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), G10)), and(functor(more([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), K10, L10), struct('amounts:upto', L10, J10), arg(J10, more([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), G10))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never matte(beetle), matte(beetle), green(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\])

Clause 44:

`Ls` = \[never blue(beetle), never green(beetle)\], `Seen` = \[never matte(beetle), matte(beetle), green(beetle)\], `Cs` = \[\[glossy(beetle), never blue(beetle)\]\], `All` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Old` = `old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'))`, `C` = ?M10, `_#0` = ?N10, `Arity90` = ?O10, `I` = ?P10, `L` = ?Q10, `D` = ?R10, `_#1` = ?S10, `Arity91` = ?T10, `J` = ?U10, `K` = ?V10, `_#2` = ?W10, `Arity92` = ?X10, `H` = ?Y10, `S` = ?Z10, `Cs0` = \[\[glossy(beetle), never blue(beetle)\]\], `All93` = `all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `Item96` = ?A11, `_#3` = ?B11, `Arity98` = ?C11, `I94` = ?D11, `H95` = ?E11, `Before97` = ?F11, `New` = \[\[glossy(beetle), never blue(beetle)\]\], `Set` = `set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `_#4` = ?G11, `Arity99` = ?H11, `_#5` = ?I11, `Arity100` = ?J11, `Next` = \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\], `Met` = `met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `M` = ?K11, `_#6` = ?L11, `Arity101` = ?M11, `_#7` = ?N11, `Arity102` = ?O11, `_#8` = ?P11, `_#9` = ?Q11, `Arity104` = ?R11, `I103` = ?S11, `Item103` = ?T11, `Ms0` = \[blue(beetle), never glossy(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle')))`, `Item108` = ?U11, `_#10` = ?V11, `Arity110` = ?W11, `I106` = ?X11, `H107` = ?Y11, `Before109` = ?Z11, `Ms` = \[blue(beetle), never glossy(beetle)\]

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

Clause 46:

`L` = blue(beetle), `Ls` = \[never glossy(beetle)\], `Seen` = \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\], `New` = \[\[glossy(beetle), never blue(beetle)\]\], `Cs` = \[\[glossy(beetle), never blue(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `More` = more, `C` = ?A12, `_#0` = ?B12, `Arity111` = ?C12, `I` = ?D12, `_#1` = ?E12, `Arity112` = ?F12

- cases:gather(\[blue(beetle), never glossy(beetle)\], \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]")
- `univ(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(A12, or(and(functor(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), B12, C12), struct('amounts:upto', C12, D12), arg(D12, set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), A12)), and(functor('more', E12, F12), struct('amounts:upto', F12, D12), arg(D12, 'more', A12))), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`

### cases:gather(\[blue(beetle), never glossy(beetle)\], \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]")

Clause 44:

`Ls` = \[blue(beetle), never glossy(beetle)\], `Seen` = \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\], `Cs` = "\[\]", `All` = `all(struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle')))`, `Old` = `old(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `C` = ?G12, `_#0` = ?H12, `Arity90` = ?I12, `I` = ?J12, `L` = ?K12, `D` = ?L12, `_#1` = ?M12, `Arity91` = ?N12, `J` = ?O12, `K` = ?P12, `_#2` = ?Q12, `Arity92` = ?R12, `H` = ?S12, `S` = ?T12, `Cs0` = "\[\]", `All93` = all, `Item96` = ?U12, `_#3` = ?V12, `Arity98` = ?W12, `I94` = ?X12, `H95` = ?Y12, `Before97` = ?Z12, `New` = "\[\]", `Set` = set, `_#4` = ?A13, `Arity99` = ?B13, `_#5` = ?C13, `Arity100` = ?D13, `Next` = \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle), blue(beetle), never glossy(beetle)\], `Met` = `met(never(struct('$md:matte', 'beetle')), struct('$md:matte', 'beetle'), struct('$md:green', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), never(struct('$md:glossy', 'beetle')))`, `M` = ?E13, `_#6` = ?F13, `Arity101` = ?G13, `_#7` = ?H13, `Arity102` = ?I13, `_#8` = ?J13, `_#9` = ?K13, `Arity104` = ?L13, `I103` = ?M13, `Item103` = ?N13, `Ms0` = "\[\]", `All105` = all, `Item108` = ?O13, `_#10` = ?P13, `Arity110` = ?Q13, `I106` = ?R13, `H107` = ?S13, `Before109` = ?T13, `Ms` = "\[\]"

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

Clause 63:

`Ls` = \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], `Case` = \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\], `Old` = `old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'))`, `K` = ?U13, `_#0` = ?V13, `Arity136` = ?W13, `I` = ?X13, `L` = ?Y13, `M` = ?Z13, `_#1` = ?A14, `C` = ?B14, `D` = ?C14, `_#2` = ?D14, `Arity137` = ?E14, `J` = ?F14, `_#3` = ?G14, `Arity139` = ?H14, `I138` = ?I14, `Item138` = ?J14, `_#4` = ?K14, `Arity140` = ?L14, `H` = ?M14, `N` = ?N14, `P` = ?O14, `_#5` = ?P14, `_#6` = ?Q14, `Arity142` = ?R14, `I141` = ?S14, `Item141` = ?T14, `Ks0` = \[varnished(beetle)\], `All143` = `all(struct('$md:varnished', 'beetle'))`, `Item146` = ?U14, `_#7` = ?V14, `Arity148` = ?W14, `I144` = ?X14, `H145` = ?Y14, `Before147` = ?Z14, `Ks` = \[varnished(beetle)\]

- `univ(old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), ['old', never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')])`
- `findall_sorted(U13, and(functor(old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), V13, W13), struct('amounts:upto', W13, X13), arg(X13, old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), Y13), once(or(unify(Y13, never(Z13)), and(not_unify(Y13, never(A14)), unify(Z13, never(Y13))))), struct('cases:clause', Z13, B14), univ(C14, ['c', ...B14]), functor(C14, D14, E14), struct('amounts:upto', E14, F14), arg(F14, C14, U13), findall(1, and(functor(old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), G14, H14), struct('amounts:upto', H14, I14), arg(I14, old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), J14), identical(J14, U13)), []), findall(1, and(functor(C14, K14, L14), struct('amounts:upto', L14, M14), arg(M14, C14, N14), not_identical(N14, U13), once(or(unify(N14, never(O14)), and(not_unify(N14, never(P14)), unify(O14, never(N14))))), findall(1, and(functor(old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), Q14, R14), struct('amounts:upto', R14, S14), arg(S14, old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), T14), identical(T14, O14)), []), not(struct('cases:settled', O14))), [])), [struct('$md:varnished', 'beetle')])`
- `univ(all(struct('$md:varnished', 'beetle')), ['all', struct('$md:varnished', 'beetle')])`
- `findall(U14, and(functor(all(struct('$md:varnished', 'beetle')), V14, W14), struct('amounts:upto', W14, X14), arg(X14, all(struct('$md:varnished', 'beetle')), U14), once(or(eq(X14, 1), and(is(Y14, sub(X14, 1)), arg(Y14, all(struct('$md:varnished', 'beetle')), Z14), not_identical(U14, Z14))))), [struct('$md:varnished', 'beetle')])`
- cases:completed(\[varnished(beetle)\], \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

### cases:completed(\[varnished(beetle)\], \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

Clause 65:

`K` = varnished(beetle), `Ks` = "\[\]", `Ls` = \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], `Case` = \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\], `New` = `struct('new', struct('$md:varnished', 'beetle'))`, `Old` = `old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'))`, `L` = ?A15, `_#0` = ?B15, `Arity150` = ?C15, `I` = ?D15, `_#1` = ?E15, `Arity151` = ?F15, `Ms` = \[varnished(beetle), never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\]

- `univ(struct('new', struct('$md:varnished', 'beetle')), ['new', struct('$md:varnished', 'beetle')])`
- `univ(old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), ['old', never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')])`
- `findall(A15, or(and(functor(struct('new', struct('$md:varnished', 'beetle')), B15, C15), struct('amounts:upto', C15, D15), arg(D15, struct('new', struct('$md:varnished', 'beetle')), A15)), and(functor(old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), E15, F15), struct('amounts:upto', F15, D15), arg(D15, old(never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), A15))), [struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')])`
- cases:shown(\[varnished(beetle), never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

### cases:shown(\[varnished(beetle), never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

Clause 63:

`Ls` = \[varnished(beetle), never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], `Case` = \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\], `Old` = `old(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'))`, `K` = ?G15, `_#0` = ?H15, `Arity136` = ?I15, `I` = ?J15, `L` = ?K15, `M` = ?L15, `_#1` = ?M15, `C` = ?N15, `D` = ?O15, `_#2` = ?P15, `Arity137` = ?Q15, `J` = ?R15, `_#3` = ?S15, `Arity139` = ?T15, `I138` = ?U15, `Item138` = ?V15, `_#4` = ?W15, `Arity140` = ?X15, `H` = ?Y15, `N` = ?Z15, `P` = ?A16, `_#5` = ?B16, `_#6` = ?C16, `Arity142` = ?D16, `I141` = ?E16, `Item141` = ?F16, `Ks0` = "\[\]", `All143` = all, `Item146` = ?G16, `_#7` = ?H16, `Arity148` = ?I16, `I144` = ?J16, `H145` = ?K16, `Before147` = ?L16, `Ks` = "\[\]"

- `univ(old(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), ['old', struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')])`
- `findall_sorted(G15, and(functor(old(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), H15, I15), struct('amounts:upto', I15, J15), arg(J15, old(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), K15), once(or(unify(K15, never(L15)), and(not_unify(K15, never(M15)), unify(L15, never(K15))))), struct('cases:clause', L15, N15), univ(O15, ['c', ...N15]), functor(O15, P15, Q15), struct('amounts:upto', Q15, R15), arg(R15, O15, G15), findall(1, and(functor(old(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), S15, T15), struct('amounts:upto', T15, U15), arg(U15, old(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), V15), identical(V15, G15)), []), findall(1, and(functor(O15, W15, X15), struct('amounts:upto', X15, Y15), arg(Y15, O15, Z15), not_identical(Z15, G15), once(or(unify(Z15, never(A16)), and(not_unify(Z15, never(B16)), unify(A16, never(Z15))))), findall(1, and(functor(old(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), C16, D16), struct('amounts:upto', D16, E16), arg(E16, old(struct('$md:varnished', 'beetle'), never(struct('$md:matte', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle')), F16), identical(F16, A16)), []), not(struct('cases:settled', A16))), [])), [])`
- `univ('all', ['all'])`
- `findall(G16, and(functor('all', H16, I16), struct('amounts:upto', I16, J16), arg(J16, 'all', G16), once(or(eq(J16, 1), and(is(K16, sub(J16, 1)), arg(K16, 'all', L16), not_identical(G16, L16))))), [])`
- cases:completed("\[\]", \[varnished(beetle), never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

### question 3(beetle, \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

Clause 11, line 45:

?car = beetle, `V1` = \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\]

- open glossy(beetle)

### open glossy(beetle)

Clause 61:

`A` = glossy(beetle), `Case` = \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\], `Cs` = \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], `Ls` = \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\]

- cases:possible(glossy(beetle))
- cases:relevant(glossy(beetle), \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])
- cases:solve(\[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], cases:open(\[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\]))
- cases:shown(\[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

### cases:relevant(glossy(beetle), \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

Clause 43:

`L` = glossy(beetle), `Cs` = \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], `M` = never glossy(beetle), `_#0` = ?M16

- `once(or(unify(struct('$md:glossy', 'beetle'), never(never(struct('$md:glossy', 'beetle')))), and(not_unify(struct('$md:glossy', 'beetle'), never(M16)), unify(never(struct('$md:glossy', 'beetle')), never(struct('$md:glossy', 'beetle'))))))`
- cases:gather(\[glossy(beetle)\], \[never glossy(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

### cases:gather(\[glossy(beetle)\], \[never glossy(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

Clause 44:

`Ls` = \[glossy(beetle)\], `Seen` = \[never glossy(beetle)\], `Cs` = \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], `All` = `all(struct('$md:glossy', 'beetle'))`, `Old` = `old(never(struct('$md:glossy', 'beetle')))`, `C` = ?N16, `_#0` = ?O16, `Arity90` = ?P16, `I` = ?Q16, `L` = ?R16, `D` = ?S16, `_#1` = ?T16, `Arity91` = ?U16, `J` = ?V16, `K` = ?W16, `_#2` = ?X16, `Arity92` = ?Y16, `H` = ?Z16, `S` = ?A17, `Cs0` = \[\[glossy(beetle), never blue(beetle)\]\], `All93` = `all([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `Item96` = ?B17, `_#3` = ?C17, `Arity98` = ?D17, `I94` = ?E17, `H95` = ?F17, `Before97` = ?G17, `New` = \[\[glossy(beetle), never blue(beetle)\]\], `Set` = `set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `_#4` = ?H17, `Arity99` = ?I17, `_#5` = ?J17, `Arity100` = ?K17, `Next` = \[never glossy(beetle), glossy(beetle)\], `Met` = `met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'))`, `M` = ?L17, `_#6` = ?M17, `Arity101` = ?N17, `_#7` = ?O17, `Arity102` = ?P17, `_#8` = ?Q17, `_#9` = ?R17, `Arity104` = ?S17, `I103` = ?T17, `Item103` = ?U17, `Ms0` = \[blue(beetle)\], `All105` = `all(struct('$md:blue', 'beetle'))`, `Item108` = ?V17, `_#10` = ?W17, `Arity110` = ?X17, `I106` = ?Y17, `H107` = ?Z17, `Before109` = ?A18, `Ms` = \[blue(beetle)\]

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

Clause 46:

`L` = blue(beetle), `Ls` = "\[\]", `Seen` = \[never glossy(beetle), glossy(beetle)\], `New` = \[\[glossy(beetle), never blue(beetle)\]\], `Cs` = \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], `Rest` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], `Set` = `set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))])`, `More` = `more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])`, `C` = ?B18, `_#0` = ?C18, `Arity111` = ?D18, `I` = ?E18, `_#1` = ?F18, `Arity112` = ?G18

- cases:gather(\[blue(beetle)\], \[never glossy(beetle), glossy(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])
- `univ(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), ['set', [struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]])`
- `univ(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), ['more', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(B18, or(and(functor(set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), C18, D18), struct('amounts:upto', D18, E18), arg(E18, set([struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))]), B18)), and(functor(more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), F18, G18), struct('amounts:upto', G18, E18), arg(E18, more([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), B18))), [[struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))], [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`

### cases:gather(\[blue(beetle)\], \[never glossy(beetle), glossy(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

Clause 44:

`Ls` = \[blue(beetle)\], `Seen` = \[never glossy(beetle), glossy(beetle)\], `Cs` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], `All` = `all(struct('$md:blue', 'beetle'))`, `Old` = `old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'))`, `C` = ?H18, `_#0` = ?I18, `Arity90` = ?J18, `I` = ?K18, `L` = ?L18, `D` = ?M18, `_#1` = ?N18, `Arity91` = ?O18, `J` = ?P18, `K` = ?Q18, `_#2` = ?R18, `Arity92` = ?S18, `H` = ?T18, `S` = ?U18, `Cs0` = \[\[green(beetle), blue(beetle)\]\], `All93` = `all([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `Item96` = ?V18, `_#3` = ?W18, `Arity98` = ?X18, `I94` = ?Y18, `H95` = ?Z18, `Before97` = ?A19, `New` = \[\[green(beetle), blue(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `_#4` = ?B19, `Arity99` = ?C19, `_#5` = ?D19, `Arity100` = ?E19, `Next` = \[never glossy(beetle), glossy(beetle), blue(beetle)\], `Met` = `met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'))`, `M` = ?F19, `_#6` = ?G19, `Arity101` = ?H19, `_#7` = ?I19, `Arity102` = ?J19, `_#8` = ?K19, `_#9` = ?L19, `Arity104` = ?M19, `I103` = ?N19, `Item103` = ?O19, `Ms0` = \[never blue(beetle), never green(beetle)\], `All105` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Item108` = ?P19, `_#10` = ?Q19, `Arity110` = ?R19, `I106` = ?S19, `H107` = ?T19, `Before109` = ?U19, `Ms` = \[never blue(beetle), never green(beetle)\]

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

Clause 46:

`L` = never blue(beetle), `Ls` = \[never green(beetle)\], `Seen` = \[never glossy(beetle), glossy(beetle), blue(beetle)\], `New` = \[\[green(beetle), blue(beetle)\]\], `Cs` = \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], `Rest` = \[\[matte(beetle), never green(beetle)\]\], `Set` = `set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')])`, `More` = `more([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])`, `C` = ?V19, `_#0` = ?W19, `Arity111` = ?X19, `I` = ?Y19, `_#1` = ?Z19, `Arity112` = ?A20

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle)\], \[\[matte(beetle), never green(beetle)\]\])
- `univ(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), ['set', [struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]])`
- `univ(more([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), ['more', [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `findall(V19, or(and(functor(set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), W19, X19), struct('amounts:upto', X19, Y19), arg(Y19, set([struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')]), V19)), and(functor(more([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), Z19, A20), struct('amounts:upto', A20, Y19), arg(Y19, more([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), V19))), [[struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')], [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle)\], \[\[matte(beetle), never green(beetle)\]\])

Clause 44:

`Ls` = \[never blue(beetle), never green(beetle)\], `Seen` = \[never glossy(beetle), glossy(beetle), blue(beetle)\], `Cs` = \[\[matte(beetle), never green(beetle)\]\], `All` = `all(never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `Old` = `old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'))`, `C` = ?B20, `_#0` = ?C20, `Arity90` = ?D20, `I` = ?E20, `L` = ?F20, `D` = ?G20, `_#1` = ?H20, `Arity91` = ?I20, `J` = ?J20, `K` = ?K20, `_#2` = ?L20, `Arity92` = ?M20, `H` = ?N20, `S` = ?O20, `Cs0` = \[\[matte(beetle), never green(beetle)\]\], `All93` = `all([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])`, `Item96` = ?P20, `_#3` = ?Q20, `Arity98` = ?R20, `I94` = ?S20, `H95` = ?T20, `Before97` = ?U20, `New` = \[\[matte(beetle), never green(beetle)\]\], `Set` = `set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])`, `_#4` = ?V20, `Arity99` = ?W20, `_#5` = ?X20, `Arity100` = ?Y20, `Next` = \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\], `Met` = `met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `M` = ?Z20, `_#6` = ?A21, `Arity101` = ?B21, `_#7` = ?C21, `Arity102` = ?D21, `_#8` = ?E21, `_#9` = ?F21, `Arity104` = ?G21, `I103` = ?H21, `Item103` = ?I21, `Ms0` = \[green(beetle), never matte(beetle)\], `All105` = `all(struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')))`, `Item108` = ?J21, `_#10` = ?K21, `Arity110` = ?L21, `I106` = ?M21, `H107` = ?N21, `Before109` = ?O21, `Ms` = \[green(beetle), never matte(beetle)\]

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

Clause 46:

`L` = green(beetle), `Ls` = \[never matte(beetle)\], `Seen` = \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\], `New` = \[\[matte(beetle), never green(beetle)\]\], `Cs` = \[\[matte(beetle), never green(beetle)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))])`, `More` = more, `C` = ?P21, `_#0` = ?Q21, `Arity111` = ?R21, `I` = ?S21, `_#1` = ?T21, `Arity112` = ?U21

- cases:gather(\[green(beetle), never matte(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\], "\[\]")
- `univ(set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), ['set', [struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`
- `univ('more', ['more'])`
- `findall(P21, or(and(functor(set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), Q21, R21), struct('amounts:upto', R21, S21), arg(S21, set([struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]), P21)), and(functor('more', T21, U21), struct('amounts:upto', U21, S21), arg(S21, 'more', P21))), [[struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))]])`

### cases:gather(\[green(beetle), never matte(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\], "\[\]")

Clause 44:

`Ls` = \[green(beetle), never matte(beetle)\], `Seen` = \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\], `Cs` = "\[\]", `All` = `all(struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')))`, `Old` = `old(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')))`, `C` = ?V21, `_#0` = ?W21, `Arity90` = ?X21, `I` = ?Y21, `L` = ?Z21, `D` = ?A22, `_#1` = ?B22, `Arity91` = ?C22, `J` = ?D22, `K` = ?E22, `_#2` = ?F22, `Arity92` = ?G22, `H` = ?H22, `S` = ?I22, `Cs0` = "\[\]", `All93` = all, `Item96` = ?J22, `_#3` = ?K22, `Arity98` = ?L22, `I94` = ?M22, `H95` = ?N22, `Before97` = ?O22, `New` = "\[\]", `Set` = set, `_#4` = ?P22, `Arity99` = ?Q22, `_#5` = ?R22, `Arity100` = ?S22, `Next` = \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle), green(beetle), never matte(beetle)\], `Met` = `met(never(struct('$md:glossy', 'beetle')), struct('$md:glossy', 'beetle'), struct('$md:blue', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:green', 'beetle')), struct('$md:green', 'beetle'), never(struct('$md:matte', 'beetle')))`, `M` = ?T22, `_#6` = ?U22, `Arity101` = ?V22, `_#7` = ?W22, `Arity102` = ?X22, `_#8` = ?Y22, `_#9` = ?Z22, `Arity104` = ?A23, `I103` = ?B23, `Item103` = ?C23, `Ms0` = "\[\]", `All105` = all, `Item108` = ?D23, `_#10` = ?E23, `Arity110` = ?F23, `I106` = ?G23, `H107` = ?H23, `Before109` = ?I23, `Ms` = "\[\]"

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

Clause 63:

`Ls` = \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], `Case` = \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\], `Old` = `old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))`, `K` = ?J23, `_#0` = ?K23, `Arity136` = ?L23, `I` = ?M23, `L` = ?N23, `M` = ?O23, `_#1` = ?P23, `C` = ?Q23, `D` = ?R23, `_#2` = ?S23, `Arity137` = ?T23, `J` = ?U23, `_#3` = ?V23, `Arity139` = ?W23, `I138` = ?X23, `Item138` = ?Y23, `_#4` = ?Z23, `Arity140` = ?A24, `H` = ?B24, `N` = ?C24, `P` = ?D24, `_#5` = ?E24, `_#6` = ?F24, `Arity142` = ?G24, `I141` = ?H24, `Item141` = ?I24, `Ks0` = \[varnished(beetle)\], `All143` = `all(struct('$md:varnished', 'beetle'))`, `Item146` = ?J24, `_#7` = ?K24, `Arity148` = ?L24, `I144` = ?M24, `H145` = ?N24, `Before147` = ?O24, `Ks` = \[varnished(beetle)\]

- `univ(old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), ['old', never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall_sorted(J23, and(functor(old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), K23, L23), struct('amounts:upto', L23, M23), arg(M23, old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), N23), once(or(unify(N23, never(O23)), and(not_unify(N23, never(P23)), unify(O23, never(N23))))), struct('cases:clause', O23, Q23), univ(R23, ['c', ...Q23]), functor(R23, S23, T23), struct('amounts:upto', T23, U23), arg(U23, R23, J23), findall(1, and(functor(old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), V23, W23), struct('amounts:upto', W23, X23), arg(X23, old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), Y23), identical(Y23, J23)), []), findall(1, and(functor(R23, Z23, A24), struct('amounts:upto', A24, B24), arg(B24, R23, C24), not_identical(C24, J23), once(or(unify(C24, never(D24)), and(not_unify(C24, never(E24)), unify(D24, never(C24))))), findall(1, and(functor(old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), F24, G24), struct('amounts:upto', G24, H24), arg(H24, old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), I24), identical(I24, D24)), []), not(struct('cases:settled', D24))), [])), [struct('$md:varnished', 'beetle')])`
- `univ(all(struct('$md:varnished', 'beetle')), ['all', struct('$md:varnished', 'beetle')])`
- `findall(J24, and(functor(all(struct('$md:varnished', 'beetle')), K24, L24), struct('amounts:upto', L24, M24), arg(M24, all(struct('$md:varnished', 'beetle')), J24), once(or(eq(M24, 1), and(is(N24, sub(M24, 1)), arg(N24, all(struct('$md:varnished', 'beetle')), O24), not_identical(J24, O24))))), [struct('$md:varnished', 'beetle')])`
- cases:completed(\[varnished(beetle)\], \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

### cases:completed(\[varnished(beetle)\], \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

Clause 65:

`K` = varnished(beetle), `Ks` = "\[\]", `Ls` = \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], `Case` = \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\], `New` = `struct('new', struct('$md:varnished', 'beetle'))`, `Old` = `old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))`, `L` = ?P24, `_#0` = ?Q24, `Arity150` = ?R24, `I` = ?S24, `_#1` = ?T24, `Arity151` = ?U24, `Ms` = \[varnished(beetle), never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\]

- `univ(struct('new', struct('$md:varnished', 'beetle')), ['new', struct('$md:varnished', 'beetle')])`
- `univ(old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), ['old', never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall(P24, or(and(functor(struct('new', struct('$md:varnished', 'beetle')), Q24, R24), struct('amounts:upto', R24, S24), arg(S24, struct('new', struct('$md:varnished', 'beetle')), P24)), and(functor(old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), T24, U24), struct('amounts:upto', U24, S24), arg(S24, old(never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), P24))), [struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- cases:shown(\[varnished(beetle), never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

### cases:shown(\[varnished(beetle), never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

Clause 63:

`Ls` = \[varnished(beetle), never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], `Case` = \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\], `Old` = `old(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'))`, `K` = ?V24, `_#0` = ?W24, `Arity136` = ?X24, `I` = ?Y24, `L` = ?Z24, `M` = ?A25, `_#1` = ?B25, `C` = ?C25, `D` = ?D25, `_#2` = ?E25, `Arity137` = ?F25, `J` = ?G25, `_#3` = ?H25, `Arity139` = ?I25, `I138` = ?J25, `Item138` = ?K25, `_#4` = ?L25, `Arity140` = ?M25, `H` = ?N25, `N` = ?O25, `P` = ?P25, `_#5` = ?Q25, `_#6` = ?R25, `Arity142` = ?S25, `I141` = ?T25, `Item141` = ?U25, `Ks0` = "\[\]", `All143` = all, `Item146` = ?V25, `_#7` = ?W25, `Arity148` = ?X25, `I144` = ?Y25, `H145` = ?Z25, `Before147` = ?A26, `Ks` = "\[\]"

- `univ(old(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), ['old', struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')])`
- `findall_sorted(V24, and(functor(old(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), W24, X24), struct('amounts:upto', X24, Y24), arg(Y24, old(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), Z24), once(or(unify(Z24, never(A25)), and(not_unify(Z24, never(B25)), unify(A25, never(Z24))))), struct('cases:clause', A25, C25), univ(D25, ['c', ...C25]), functor(D25, E25, F25), struct('amounts:upto', F25, G25), arg(G25, D25, V24), findall(1, and(functor(old(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), H25, I25), struct('amounts:upto', I25, J25), arg(J25, old(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), K25), identical(K25, V24)), []), findall(1, and(functor(D25, L25, M25), struct('amounts:upto', M25, N25), arg(N25, D25, O25), not_identical(O25, V24), once(or(unify(O25, never(P25)), and(not_unify(O25, never(Q25)), unify(P25, never(O25))))), findall(1, and(functor(old(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), R25, S25), struct('amounts:upto', S25, T25), arg(T25, old(struct('$md:varnished', 'beetle'), never(struct('$md:glossy', 'beetle')), never(struct('$md:blue', 'beetle')), struct('$md:green', 'beetle'), struct('$md:matte', 'beetle')), U25), identical(U25, P25)), []), not(struct('cases:settled', P25))), [])), [])`
- `univ('all', ['all'])`
- `findall(V25, and(functor('all', W25, X25), struct('amounts:upto', X25, Y25), arg(Y25, 'all', V25), once(or(eq(Y25, 1), and(is(Z25, sub(Y25, 1)), arg(Z25, 'all', A26), not_identical(V25, A26))))), [])`
- cases:completed("\[\]", \[varnished(beetle), never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

### check 1 holds(beetle)

Clause 13, line 51:

?car = beetle

- car(beetle)
- certain varnished(beetle)
- not certain matte(beetle)
- not certain never matte(beetle)

## Derived facts

### question 1(?B26)

- question 1(beetle)

### cases:possible(?B26)

- cases:possible(green(beetle))
- cases:possible(blue(beetle))
- cases:possible(matte(beetle))
- cases:possible(glossy(beetle))
- cases:possible(varnished(beetle))

### cases:clause(?B26, ?C26)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])
- cases:clause(matte(beetle), \[matte(beetle), never green(beetle)\])
- cases:clause(never green(beetle), \[matte(beetle), never green(beetle)\])
- cases:clause(glossy(beetle), \[glossy(beetle), never blue(beetle)\])
- cases:clause(never blue(beetle), \[glossy(beetle), never blue(beetle)\])
- cases:clause(varnished(beetle), \[varnished(beetle), never matte(beetle)\])
- cases:clause(never matte(beetle), \[varnished(beetle), never matte(beetle)\])
- cases:clause(varnished(beetle), \[varnished(beetle), never glossy(beetle)\])
- cases:clause(never glossy(beetle), \[varnished(beetle), never glossy(beetle)\])

### glossy(?B26)

No answers.

### matte(?B26)

No answers.

### varnished(?B26)

No answers.

### question 2(?B26, ?C26)

- question 2(beetle, \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

### question 3(?B26, ?C26)

- question 3(beetle, \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

### check 1 holds(?B26)

- check 1 holds(beetle)

### check 1 fails(?B26)

No answers.

## Calls

### question 1(?A)

- question 1(beetle)

### certain varnished(?B)

- certain varnished(beetle)

### cases:possible(varnished(?C))

- cases:possible(varnished(beetle))

### cases:relevant(varnished(beetle), ?D)

- cases:relevant(varnished(beetle), \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[varnished(beetle)\], \[never varnished(beetle)\], ?E)

- cases:gather(\[varnished(beetle)\], \[never varnished(beetle)\], \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### amounts:upto(1, ?F)

- amounts:upto(1, 1)

### cases:helps(varnished(beetle), ?G)

- cases:helps(varnished(beetle), \[varnished(beetle), never matte(beetle)\])
- cases:helps(varnished(beetle), \[varnished(beetle), never glossy(beetle)\])

### cases:settled(varnished(beetle))

No.

### cases:clause(varnished(beetle), \[varnished(beetle)\])

No.

### cases:clause(varnished(beetle), ?H)

- cases:clause(varnished(beetle), \[varnished(beetle), never matte(beetle)\])
- cases:clause(varnished(beetle), \[varnished(beetle), never glossy(beetle)\])

### amounts:upto(2, ?I)

- amounts:upto(2, 1)
- amounts:upto(2, 2)

### cases:settled(never matte(beetle))

No.

### cases:clause(never matte(beetle), \[never matte(beetle)\])

No.

### cases:clause(matte(beetle), ?_9)

- cases:clause(matte(beetle), \[matte(beetle), never green(beetle)\])

### cases:settled(never glossy(beetle))

No.

### cases:clause(never glossy(beetle), \[never glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?_9)

- cases:clause(glossy(beetle), \[glossy(beetle), never blue(beetle)\])

### cases:further(\[glossy(beetle), matte(beetle)\], \[never varnished(beetle), varnished(beetle)\], \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\], ?K)

- cases:further(\[glossy(beetle), matte(beetle)\], \[never varnished(beetle), varnished(beetle)\], \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\]\], \[\[varnished(beetle), never glossy(beetle)\], \[varnished(beetle), never matte(beetle)\], \[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[glossy(beetle), matte(beetle)\], \[never varnished(beetle), varnished(beetle)\], ?L)

- cases:gather(\[glossy(beetle), matte(beetle)\], \[never varnished(beetle), varnished(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:helps(glossy(beetle), ?M)

- cases:helps(glossy(beetle), \[glossy(beetle), never blue(beetle)\])

### cases:settled(glossy(beetle))

No.

### cases:clause(glossy(beetle), \[glossy(beetle)\])

No.

### cases:clause(glossy(beetle), ?N)

- cases:clause(glossy(beetle), \[glossy(beetle), never blue(beetle)\])

### cases:settled(never blue(beetle))

No.

### cases:clause(never blue(beetle), \[never blue(beetle)\])

No.

### cases:clause(blue(beetle), ?_14)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:helps(matte(beetle), ?M)

- cases:helps(matte(beetle), \[matte(beetle), never green(beetle)\])

### cases:settled(matte(beetle))

No.

### cases:clause(matte(beetle), \[matte(beetle)\])

No.

### cases:clause(matte(beetle), ?P)

- cases:clause(matte(beetle), \[matte(beetle), never green(beetle)\])

### cases:settled(never green(beetle))

No.

### cases:clause(never green(beetle), \[never green(beetle)\])

No.

### cases:clause(green(beetle), ?_16)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### amounts:upto(4, ?R)

- amounts:upto(4, 1)
- amounts:upto(4, 2)
- amounts:upto(4, 3)
- amounts:upto(4, 4)

### amounts:upto(3, ?S)

- amounts:upto(3, 1)
- amounts:upto(3, 2)
- amounts:upto(3, 3)

### cases:further(\[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\]\], ?T)

- cases:further(\[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\]\], \[\[glossy(beetle), never blue(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\]\])

### cases:gather(\[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\], ?U)

- cases:gather(\[blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\]\])

### cases:helps(blue(beetle), ?V)

- cases:helps(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(blue(beetle))

No.

### cases:clause(blue(beetle), \[blue(beetle)\])

No.

### cases:clause(blue(beetle), ?W)

- cases:clause(blue(beetle), \[green(beetle), blue(beetle)\])

### cases:settled(green(beetle))

No.

### cases:clause(green(beetle), \[green(beetle)\])

No.

### cases:clause(never green(beetle), ?_23)

- cases:clause(never green(beetle), \[matte(beetle), never green(beetle)\])

### cases:helps(green(beetle), ?V)

- cases:helps(green(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(green(beetle), ?Y)

- cases:clause(green(beetle), \[green(beetle), blue(beetle)\])

### cases:clause(never blue(beetle), ?_25)

- cases:clause(never blue(beetle), \[glossy(beetle), never blue(beetle)\])

### cases:helps(never glossy(beetle), ?V)

No answers.

### cases:clause(never glossy(beetle), ?A1)

- cases:clause(never glossy(beetle), \[varnished(beetle), never glossy(beetle)\])

### cases:clause(never varnished(beetle), ?_27)

No answers.

### cases:helps(never matte(beetle), ?V)

No answers.

### cases:clause(never matte(beetle), ?C1)

- cases:clause(never matte(beetle), \[varnished(beetle), never matte(beetle)\])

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

### cases:further(\[never blue(beetle), never green(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?H1)

- cases:further(\[never blue(beetle), never green(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\]\])

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], ?I1)

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle)\], "\[\]")

### cases:helps(never blue(beetle), ?J1)

- cases:helps(never blue(beetle), \[glossy(beetle), never blue(beetle)\])

### cases:clause(never blue(beetle), ?K1)

- cases:clause(never blue(beetle), \[glossy(beetle), never blue(beetle)\])

### cases:clause(never glossy(beetle), ?_37)

- cases:clause(never glossy(beetle), \[varnished(beetle), never glossy(beetle)\])

### cases:helps(never green(beetle), ?J1)

- cases:helps(never green(beetle), \[matte(beetle), never green(beetle)\])

### cases:clause(never green(beetle), ?M1)

- cases:clause(never green(beetle), \[matte(beetle), never green(beetle)\])

### cases:clause(never matte(beetle), ?_39)

- cases:clause(never matte(beetle), \[varnished(beetle), never matte(beetle)\])

### amounts:upto(0, ?O1)

No answers.

### cases:further("\[\]", \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle), never blue(beetle), never green(beetle)\], "\[\]", ?P1)

- cases:further("\[\]", \[never varnished(beetle), varnished(beetle), glossy(beetle), matte(beetle), blue(beetle), green(beetle), never glossy(beetle), never matte(beetle), never blue(beetle), never green(beetle)\], "\[\]", "\[\]")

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

- cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

### cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?R1)

- cases:step(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

### cases:clash(\[never glossy(beetle), never matte(beetle)\])

No.

### cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?S1)

- cases:branch(\[never glossy(beetle), never matte(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(never(struct('$md:matte', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?T1)

- cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

### cases:step(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?U1)

- cases:step(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

### cases:clash(\[never blue(beetle), never green(beetle)\])

No.

### cases:branch(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, ?V1)

- cases:branch(\[never blue(beetle), never green(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')))`, none)

### cases:search(`set('c')`, ?W1)

- cases:search(`set('c')`, none)

### cases:step("\[\]", `set('c')`, ?X1)

- cases:step("\[\]", `set('c')`, none)

### cases:record(none, \[never blue(beetle), never green(beetle)\], ?Y1)

- cases:record(none, \[never blue(beetle), never green(beetle)\], none)

### cases:record(none, \[never glossy(beetle), never matte(beetle)\], ?Z1)

- cases:record(none, \[never glossy(beetle), never matte(beetle)\], none)

### cases:record(none, \[never varnished(beetle)\], none)

Yes.

### cases:possible(green(?A2))

- cases:possible(green(beetle))

### cases:possible(blue(?B2))

- cases:possible(blue(beetle))

### cases:possible(matte(?C2))

- cases:possible(matte(beetle))

### cases:possible(glossy(?D2))

- cases:possible(glossy(beetle))

### glossy(?E2)

No answers.

### matte(?F2)

No answers.

### varnished(?G2)

No answers.

### question 2(?H2, ?I2)

- question 2(beetle, \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

### `open_case(struct('$md:matte', J2), K2)`

- `open_case(struct('$md:matte', 'beetle'), [struct('$md:blue', 'beetle'), struct('$md:glossy', 'beetle'), struct('$md:varnished', 'beetle'), never(struct('$md:green', 'beetle')), never(struct('$md:matte', 'beetle'))])`

### cases:relevant(matte(beetle), ?L2)

- cases:relevant(matte(beetle), \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:gather(\[matte(beetle)\], \[never matte(beetle)\], ?M2)

- cases:gather(\[matte(beetle)\], \[never matte(beetle)\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:further(\[green(beetle)\], \[never matte(beetle), matte(beetle)\], \[\[matte(beetle), never green(beetle)\]\], ?N2)

- cases:further(\[green(beetle)\], \[never matte(beetle), matte(beetle)\], \[\[matte(beetle), never green(beetle)\]\], \[\[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never matte(beetle), matte(beetle)\], ?O2)

- cases:gather(\[green(beetle)\], \[never matte(beetle), matte(beetle)\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle)\], \[never matte(beetle), matte(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?P2)

- cases:further(\[never blue(beetle), never green(beetle)\], \[never matte(beetle), matte(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never matte(beetle), matte(beetle), green(beetle)\], ?Q2)

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never matte(beetle), matte(beetle), green(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\])

### cases:further(\[blue(beetle), never glossy(beetle)\], \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\], ?R2)

- cases:further(\[blue(beetle), never glossy(beetle)\], \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\], \[\[glossy(beetle), never blue(beetle)\]\])

### cases:gather(\[blue(beetle), never glossy(beetle)\], \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\], ?S2)

- cases:gather(\[blue(beetle), never glossy(beetle)\], \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle)\], "\[\]")

### cases:further("\[\]", \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle), blue(beetle), never glossy(beetle)\], "\[\]", ?T2)

- cases:further("\[\]", \[never matte(beetle), matte(beetle), green(beetle), never blue(beetle), never green(beetle), blue(beetle), never glossy(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], cases:open(?U2))

- cases:solve(\[\[never matte(beetle)\], \[matte(beetle), never green(beetle)\], \[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\], cases:open(\[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\]))

### cases:search(`set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(?V2))

- cases:search(`set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(\[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\]))

### cases:step(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(?W2))

- cases:step(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(\[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\]))

### cases:clash(\[never matte(beetle)\])

No.

### cases:branch(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(?X2))

- cases:branch(\[never matte(beetle)\], `set(c(never(struct('$md:matte', 'beetle'))), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(\[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\]))

### cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?Y2)

- cases:search(`set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(\[never green(beetle), blue(beetle), glossy(beetle)\]))

### cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?Z2)

- cases:step(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(\[never green(beetle), blue(beetle), glossy(beetle)\]))

### cases:clash(\[never green(beetle)\])

No.

### cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?A3)

- cases:branch(\[never green(beetle)\], `set(c(never(struct('$md:green', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(\[never green(beetle), blue(beetle), glossy(beetle)\]))

### cases:search(`set(c(struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?B3)

- cases:search(`set(c(struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(\[blue(beetle), glossy(beetle)\]))

### cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?C3)

- cases:step(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(\[blue(beetle), glossy(beetle)\]))

### cases:clash(\[blue(beetle)\])

No.

### cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, ?D3)

- cases:branch(\[blue(beetle)\], `set(c(struct('$md:blue', 'beetle')), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))))`, cases:open(\[blue(beetle), glossy(beetle)\]))

### cases:search(`set(c(struct('$md:glossy', 'beetle')))`, ?E3)

- cases:search(`set(c(struct('$md:glossy', 'beetle')))`, cases:open(\[glossy(beetle)\]))

### cases:step(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, ?F3)

- cases:step(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, cases:open(\[glossy(beetle)\]))

### cases:clash(\[glossy(beetle)\])

No.

### cases:branch(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, ?G3)

- cases:branch(\[glossy(beetle)\], `set(c(struct('$md:glossy', 'beetle')))`, cases:open(\[glossy(beetle)\]))

### cases:search(set, ?H3)

- cases:search(set, cases:open("\[\]"))

### cases:step("\[\]", set, ?I3)

- cases:step("\[\]", set, cases:open("\[\]"))

### cases:record(cases:open("\[\]"), \[glossy(beetle)\], ?J3)

- cases:record(cases:open("\[\]"), \[glossy(beetle)\], cases:open(\[glossy(beetle)\]))

### cases:record(cases:open(\[glossy(beetle)\]), \[blue(beetle)\], ?K3)

- cases:record(cases:open(\[glossy(beetle)\]), \[blue(beetle)\], cases:open(\[blue(beetle), glossy(beetle)\]))

### cases:record(cases:open(\[blue(beetle), glossy(beetle)\]), \[never green(beetle)\], ?L3)

- cases:record(cases:open(\[blue(beetle), glossy(beetle)\]), \[never green(beetle)\], cases:open(\[never green(beetle), blue(beetle), glossy(beetle)\]))

### cases:record(cases:open(\[never green(beetle), blue(beetle), glossy(beetle)\]), \[never matte(beetle)\], cases:open(?M3))

- cases:record(cases:open(\[never green(beetle), blue(beetle), glossy(beetle)\]), \[never matte(beetle)\], cases:open(\[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\]))

### cases:shown(\[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], ?N3)

- cases:shown(\[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

### cases:settled(never varnished(beetle))

No.

### cases:clause(never varnished(beetle), \[never varnished(beetle)\])

No.

### cases:completed(\[varnished(beetle)\], \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], ?O3)

- cases:completed(\[varnished(beetle)\], \[never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

### cases:shown(\[varnished(beetle), never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], ?P3)

- cases:shown(\[varnished(beetle), never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

### cases:clause(never varnished(beetle), ?Q3)

No answers.

### cases:completed("\[\]", \[varnished(beetle), never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], ?R3)

- cases:completed("\[\]", \[varnished(beetle), never matte(beetle), never green(beetle), blue(beetle), glossy(beetle)\], \[blue(beetle), glossy(beetle), varnished(beetle), never green(beetle), never matte(beetle)\])

### question 3(?S3, ?T3)

- question 3(beetle, \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

### `open_case(struct('$md:glossy', U3), V3)`

- `open_case(struct('$md:glossy', 'beetle'), [struct('$md:green', 'beetle'), struct('$md:matte', 'beetle'), struct('$md:varnished', 'beetle'), never(struct('$md:blue', 'beetle')), never(struct('$md:glossy', 'beetle'))])`

### cases:relevant(glossy(beetle), ?W3)

- cases:relevant(glossy(beetle), \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

### cases:gather(\[glossy(beetle)\], \[never glossy(beetle)\], ?X3)

- cases:gather(\[glossy(beetle)\], \[never glossy(beetle)\], \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

### cases:further(\[blue(beetle)\], \[never glossy(beetle), glossy(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\], ?Y3)

- cases:further(\[blue(beetle)\], \[never glossy(beetle), glossy(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\], \[\[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

### cases:gather(\[blue(beetle)\], \[never glossy(beetle), glossy(beetle)\], ?Z3)

- cases:gather(\[blue(beetle)\], \[never glossy(beetle), glossy(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

### cases:further(\[never blue(beetle), never green(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?A4)

- cases:further(\[never blue(beetle), never green(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

### cases:gather(\[never blue(beetle), never green(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle)\], ?B4)

- cases:gather(\[never blue(beetle), never green(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle)\], \[\[matte(beetle), never green(beetle)\]\])

### cases:further(\[green(beetle), never matte(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\], \[\[matte(beetle), never green(beetle)\]\], ?C4)

- cases:further(\[green(beetle), never matte(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\], \[\[matte(beetle), never green(beetle)\]\], \[\[matte(beetle), never green(beetle)\]\])

### cases:gather(\[green(beetle), never matte(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\], ?D4)

- cases:gather(\[green(beetle), never matte(beetle)\], \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle)\], "\[\]")

### cases:further("\[\]", \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle), green(beetle), never matte(beetle)\], "\[\]", ?E4)

- cases:further("\[\]", \[never glossy(beetle), glossy(beetle), blue(beetle), never blue(beetle), never green(beetle), green(beetle), never matte(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], cases:open(?F4))

- cases:solve(\[\[never glossy(beetle)\], \[glossy(beetle), never blue(beetle)\], \[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\], cases:open(\[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\]))

### cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(?G4))

- cases:search(`set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(\[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\]))

### cases:step(\[never glossy(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(?H4))

- cases:step(\[never glossy(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(\[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\]))

### cases:clash(\[never glossy(beetle)\])

No.

### cases:branch(\[never glossy(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(?I4))

- cases:branch(\[never glossy(beetle)\], `set(c(never(struct('$md:glossy', 'beetle'))), c(struct('$md:glossy', 'beetle'), never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(\[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\]))

### cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?J4)

- cases:search(`set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(\[never blue(beetle), green(beetle), matte(beetle)\]))

### cases:step(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?K4)

- cases:step(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(\[never blue(beetle), green(beetle), matte(beetle)\]))

### cases:clash(\[never blue(beetle)\])

No.

### cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?L4)

- cases:branch(\[never blue(beetle)\], `set(c(never(struct('$md:blue', 'beetle'))), c(struct('$md:green', 'beetle'), struct('$md:blue', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(\[never blue(beetle), green(beetle), matte(beetle)\]))

### cases:search(`set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?M4)

- cases:search(`set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(\[green(beetle), matte(beetle)\]))

### cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?N4)

- cases:step(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(\[green(beetle), matte(beetle)\]))

### cases:clash(\[green(beetle)\])

No.

### cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, ?O4)

- cases:branch(\[green(beetle)\], `set(c(struct('$md:green', 'beetle')), c(struct('$md:matte', 'beetle'), never(struct('$md:green', 'beetle'))))`, cases:open(\[green(beetle), matte(beetle)\]))

### cases:search(`set(c(struct('$md:matte', 'beetle')))`, ?P4)

- cases:search(`set(c(struct('$md:matte', 'beetle')))`, cases:open(\[matte(beetle)\]))

### cases:step(\[matte(beetle)\], `set(c(struct('$md:matte', 'beetle')))`, ?Q4)

- cases:step(\[matte(beetle)\], `set(c(struct('$md:matte', 'beetle')))`, cases:open(\[matte(beetle)\]))

### cases:clash(\[matte(beetle)\])

No.

### cases:branch(\[matte(beetle)\], `set(c(struct('$md:matte', 'beetle')))`, ?R4)

- cases:branch(\[matte(beetle)\], `set(c(struct('$md:matte', 'beetle')))`, cases:open(\[matte(beetle)\]))

### cases:record(cases:open("\[\]"), \[matte(beetle)\], ?S4)

- cases:record(cases:open("\[\]"), \[matte(beetle)\], cases:open(\[matte(beetle)\]))

### cases:record(cases:open(\[matte(beetle)\]), \[green(beetle)\], ?T4)

- cases:record(cases:open(\[matte(beetle)\]), \[green(beetle)\], cases:open(\[green(beetle), matte(beetle)\]))

### cases:record(cases:open(\[green(beetle), matte(beetle)\]), \[never blue(beetle)\], ?U4)

- cases:record(cases:open(\[green(beetle), matte(beetle)\]), \[never blue(beetle)\], cases:open(\[never blue(beetle), green(beetle), matte(beetle)\]))

### cases:record(cases:open(\[never blue(beetle), green(beetle), matte(beetle)\]), \[never glossy(beetle)\], cases:open(?V4))

- cases:record(cases:open(\[never blue(beetle), green(beetle), matte(beetle)\]), \[never glossy(beetle)\], cases:open(\[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\]))

### cases:shown(\[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], ?W4)

- cases:shown(\[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

### cases:completed(\[varnished(beetle)\], \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], ?X4)

- cases:completed(\[varnished(beetle)\], \[never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

### cases:shown(\[varnished(beetle), never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], ?Y4)

- cases:shown(\[varnished(beetle), never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

### cases:completed("\[\]", \[varnished(beetle), never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], ?Z4)

- cases:completed("\[\]", \[varnished(beetle), never glossy(beetle), never blue(beetle), green(beetle), matte(beetle)\], \[green(beetle), matte(beetle), varnished(beetle), never blue(beetle), never glossy(beetle)\])

### check 1 holds(?A5)

- check 1 holds(beetle)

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

### certain never matte(beetle)

No.

### cases:possible(never matte(beetle))

No.

### cases:relevant(never matte(beetle), ?B5)

- cases:relevant(never matte(beetle), "\[\]")

### cases:gather(\[never matte(beetle)\], \[matte(beetle)\], ?C5)

- cases:gather(\[never matte(beetle)\], \[matte(beetle)\], "\[\]")

### cases:further("\[\]", \[matte(beetle), never matte(beetle)\], "\[\]", ?D5)

- cases:further("\[\]", \[matte(beetle), never matte(beetle)\], "\[\]", "\[\]")

### cases:solve(\[\[matte(beetle)\]\], none)

No.

### cases:search(`set(c(struct('$md:matte', 'beetle')))`, none)

No.

### cases:step(\[matte(beetle)\], `set(c(struct('$md:matte', 'beetle')))`, none)

No.

### cases:branch(\[matte(beetle)\], `set(c(struct('$md:matte', 'beetle')))`, none)

No.

### cases:record(cases:open("\[\]"), \[matte(beetle)\], none)

No.

### check 1 fails(?E5)

No answers.

### check 1 holds(beetle)

Yes.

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

### cases:relevant(green(beetle), ?F5)

- cases:relevant(green(beetle), \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:gather(\[green(beetle)\], \[never green(beetle)\], ?G5)

- cases:gather(\[green(beetle)\], \[never green(beetle)\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?H5)

- cases:further(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[glossy(beetle), never blue(beetle)\]\])

### cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], ?I5)

- cases:gather(\[never blue(beetle)\], \[never green(beetle), green(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\])

### cases:further(\[blue(beetle), never glossy(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\], ?J5)

- cases:further(\[blue(beetle), never glossy(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], \[\[glossy(beetle), never blue(beetle)\]\], \[\[glossy(beetle), never blue(beetle)\]\])

### cases:gather(\[blue(beetle), never glossy(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], ?K5)

- cases:gather(\[blue(beetle), never glossy(beetle)\], \[never green(beetle), green(beetle), never blue(beetle)\], "\[\]")

### cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never glossy(beetle)\], "\[\]", ?L5)

- cases:further("\[\]", \[never green(beetle), green(beetle), never blue(beetle), blue(beetle), never glossy(beetle)\], "\[\]", "\[\]")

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

### cases:relevant(blue(beetle), ?M5)

- cases:relevant(blue(beetle), \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

### cases:gather(\[blue(beetle)\], \[never blue(beetle)\], ?N5)

- cases:gather(\[blue(beetle)\], \[never blue(beetle)\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

### cases:further(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], ?O5)

- cases:further(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[green(beetle), blue(beetle)\]\], \[\[green(beetle), blue(beetle)\], \[matte(beetle), never green(beetle)\]\])

### cases:gather(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], ?P5)

- cases:gather(\[never green(beetle)\], \[never blue(beetle), blue(beetle)\], \[\[matte(beetle), never green(beetle)\]\])

### cases:further(\[green(beetle), never matte(beetle)\], \[never blue(beetle), blue(beetle), never green(beetle)\], \[\[matte(beetle), never green(beetle)\]\], ?Q5)

- cases:further(\[green(beetle), never matte(beetle)\], \[never blue(beetle), blue(beetle), never green(beetle)\], \[\[matte(beetle), never green(beetle)\]\], \[\[matte(beetle), never green(beetle)\]\])

### cases:gather(\[green(beetle), never matte(beetle)\], \[never blue(beetle), blue(beetle), never green(beetle)\], ?R5)

- cases:gather(\[green(beetle), never matte(beetle)\], \[never blue(beetle), blue(beetle), never green(beetle)\], "\[\]")

### cases:further("\[\]", \[never blue(beetle), blue(beetle), never green(beetle), green(beetle), never matte(beetle)\], "\[\]", ?S5)

- cases:further("\[\]", \[never blue(beetle), blue(beetle), never green(beetle), green(beetle), never matte(beetle)\], "\[\]", "\[\]")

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
