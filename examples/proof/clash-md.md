# Proof in Logic Markdown

## Answers

The facts and rules contradict each other, so no question has an answer.

- comes(Eli)
- comes(Noor)
- never comes(Eli)
- question 1(Eli)
- question 1(Noor)
- check 1 holds(Noor)
- false

## Steps

### comes(Eli)

Clause 4, line 23:

?guest = Eli

- accepted(Eli)

### comes(Noor)

Clause 4, line 23:

?guest = Noor

- accepted(Noor)

### never comes(Eli)

Clause 5, line 29:

?guest = Eli

- abroad(Eli)

### question 1(Eli)

Clause 6, line 35:

?guest = Eli

- certain comes(Eli)

### certain comes(Eli)

Clause 38:

`A` = comes(Eli), `Cs` = \[\[comes(Eli)\]\]

- cases:possible(comes(Eli))
- cases:relevant(comes(Eli), \[\[comes(Eli)\]\])
- cases:solve(\[\[never comes(Eli)\], \[comes(Eli)\]\], none)

### cases:possible(comes(Eli))

Clause 13:

`A1` = Eli

- comes(Eli)

### cases:relevant(comes(Eli), \[\[comes(Eli)\]\])

Clause 22:

`L` = comes(Eli), `Cs` = \[\[comes(Eli)\]\], `M` = never comes(Eli), `_#0` = ?A

- `once(or(unify(struct('$md:comes', 'Eli'), never(never(struct('$md:comes', 'Eli')))), and(not_unify(struct('$md:comes', 'Eli'), never(A)), unify(never(struct('$md:comes', 'Eli')), never(struct('$md:comes', 'Eli'))))))`
- cases:gather(\[comes(Eli)\], \[never comes(Eli)\], \[\[comes(Eli)\]\])

### cases:gather(\[comes(Eli)\], \[never comes(Eli)\], \[\[comes(Eli)\]\])

Clause 23:

`Ls` = \[comes(Eli)\], `Seen` = \[never comes(Eli)\], `Cs` = \[\[comes(Eli)\]\], `All` = `all(struct('$md:comes', 'Eli'))`, `Old` = `old(never(struct('$md:comes', 'Eli')))`, `C` = ?B, `_#0` = ?C, `Arity90` = ?D, `I` = ?E, `L` = ?F, `D` = ?G, `_#1` = ?H, `Arity91` = ?I, `J` = ?J, `K` = ?K, `_#2` = ?L, `Arity92` = ?M, `H` = ?N, `S` = ?O, `Cs0` = \[\[comes(Eli)\]\], `All93` = `all([struct('$md:comes', 'Eli')])`, `Item96` = ?P, `_#3` = ?Q, `Arity98` = ?R, `I94` = ?S, `H95` = ?T, `Before97` = ?U, `New` = \[\[comes(Eli)\]\], `Set` = `set([struct('$md:comes', 'Eli')])`, `_#4` = ?V, `Arity99` = ?W, `_#5` = ?X, `Arity100` = ?Y, `Next` = \[never comes(Eli), comes(Eli)\], `Met` = `met(never(struct('$md:comes', 'Eli')), struct('$md:comes', 'Eli'))`, `M` = ?Z, `_#6` = ?A1, `Arity101` = ?B1, `_#7` = ?C1, `Arity102` = ?D1, `_#8` = ?E1, `_#9` = ?F1, `Arity104` = ?G1, `I103` = ?H1, `Item103` = ?I1, `Ms0` = "\[\]", `All105` = all, `Item108` = ?J1, `_#10` = ?K1, `Arity110` = ?L1, `I106` = ?M1, `H107` = ?N1, `Before109` = ?O1, `Ms` = "\[\]"

- `univ(all(struct('$md:comes', 'Eli')), ['all', struct('$md:comes', 'Eli')])`
- `univ(old(never(struct('$md:comes', 'Eli'))), ['old', never(struct('$md:comes', 'Eli'))])`
- `findall_sorted(B, and(functor(all(struct('$md:comes', 'Eli')), C, D), struct('amounts:upto', D, E), arg(E, all(struct('$md:comes', 'Eli')), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(never(struct('$md:comes', 'Eli'))), L, M), struct('amounts:upto', M, N), arg(N, old(never(struct('$md:comes', 'Eli'))), O), identical(K, O)), [])), [[struct('$md:comes', 'Eli')]])`
- `univ(all([struct('$md:comes', 'Eli')]), ['all', [struct('$md:comes', 'Eli')]])`
- `findall(P, and(functor(all([struct('$md:comes', 'Eli')]), Q, R), struct('amounts:upto', R, S), arg(S, all([struct('$md:comes', 'Eli')]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([struct('$md:comes', 'Eli')]), U), not_identical(P, U))))), [[struct('$md:comes', 'Eli')]])`
- `univ(set([struct('$md:comes', 'Eli')]), ['set', [struct('$md:comes', 'Eli')]])`
- `findall(F, or(and(functor(old(never(struct('$md:comes', 'Eli'))), V, W), struct('amounts:upto', W, E), arg(E, old(never(struct('$md:comes', 'Eli'))), F)), and(functor(all(struct('$md:comes', 'Eli')), X, Y), struct('amounts:upto', Y, E), arg(E, all(struct('$md:comes', 'Eli')), F))), [never(struct('$md:comes', 'Eli')), struct('$md:comes', 'Eli')])`
- `univ(met(never(struct('$md:comes', 'Eli')), struct('$md:comes', 'Eli')), ['met', never(struct('$md:comes', 'Eli')), struct('$md:comes', 'Eli')])`
- `findall_sorted(Z, and(functor(set([struct('$md:comes', 'Eli')]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([struct('$md:comes', 'Eli')]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(never(struct('$md:comes', 'Eli')), struct('$md:comes', 'Eli')), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(never(struct('$md:comes', 'Eli')), struct('$md:comes', 'Eli')), I1), identical(I1, Z)), [])), [])`
- `univ('all', ['all'])`
- `findall(J1, and(functor('all', K1, L1), struct('amounts:upto', L1, M1), arg(M1, 'all', J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, 'all', O1), not_identical(J1, O1))))), [])`
- cases:further("\[\]", \[never comes(Eli), comes(Eli)\], \[\[comes(Eli)\]\], \[\[comes(Eli)\]\])

### question 1(Noor)

Clause 6, line 35:

?guest = Noor

- certain comes(Noor)

### certain comes(Noor)

Clause 38:

`A` = comes(Noor), `Cs` = \[\[comes(Noor)\]\]

- cases:possible(comes(Noor))
- cases:relevant(comes(Noor), \[\[comes(Noor)\]\])
- cases:solve(\[\[never comes(Noor)\], \[comes(Noor)\]\], none)

### cases:possible(comes(Noor))

Clause 13:

`A1` = Noor

- comes(Noor)

### cases:relevant(comes(Noor), \[\[comes(Noor)\]\])

Clause 22:

`L` = comes(Noor), `Cs` = \[\[comes(Noor)\]\], `M` = never comes(Noor), `_#0` = ?P1

- `once(or(unify(struct('$md:comes', 'Noor'), never(never(struct('$md:comes', 'Noor')))), and(not_unify(struct('$md:comes', 'Noor'), never(P1)), unify(never(struct('$md:comes', 'Noor')), never(struct('$md:comes', 'Noor'))))))`
- cases:gather(\[comes(Noor)\], \[never comes(Noor)\], \[\[comes(Noor)\]\])

### cases:gather(\[comes(Noor)\], \[never comes(Noor)\], \[\[comes(Noor)\]\])

Clause 23:

`Ls` = \[comes(Noor)\], `Seen` = \[never comes(Noor)\], `Cs` = \[\[comes(Noor)\]\], `All` = `all(struct('$md:comes', 'Noor'))`, `Old` = `old(never(struct('$md:comes', 'Noor')))`, `C` = ?Q1, `_#0` = ?R1, `Arity90` = ?S1, `I` = ?T1, `L` = ?U1, `D` = ?V1, `_#1` = ?W1, `Arity91` = ?X1, `J` = ?Y1, `K` = ?Z1, `_#2` = ?A2, `Arity92` = ?B2, `H` = ?C2, `S` = ?D2, `Cs0` = \[\[comes(Noor)\]\], `All93` = `all([struct('$md:comes', 'Noor')])`, `Item96` = ?E2, `_#3` = ?F2, `Arity98` = ?G2, `I94` = ?H2, `H95` = ?I2, `Before97` = ?J2, `New` = \[\[comes(Noor)\]\], `Set` = `set([struct('$md:comes', 'Noor')])`, `_#4` = ?K2, `Arity99` = ?L2, `_#5` = ?M2, `Arity100` = ?N2, `Next` = \[never comes(Noor), comes(Noor)\], `Met` = `met(never(struct('$md:comes', 'Noor')), struct('$md:comes', 'Noor'))`, `M` = ?O2, `_#6` = ?P2, `Arity101` = ?Q2, `_#7` = ?R2, `Arity102` = ?S2, `_#8` = ?T2, `_#9` = ?U2, `Arity104` = ?V2, `I103` = ?W2, `Item103` = ?X2, `Ms0` = "\[\]", `All105` = all, `Item108` = ?Y2, `_#10` = ?Z2, `Arity110` = ?A3, `I106` = ?B3, `H107` = ?C3, `Before109` = ?D3, `Ms` = "\[\]"

- `univ(all(struct('$md:comes', 'Noor')), ['all', struct('$md:comes', 'Noor')])`
- `univ(old(never(struct('$md:comes', 'Noor'))), ['old', never(struct('$md:comes', 'Noor'))])`
- `findall_sorted(Q1, and(functor(all(struct('$md:comes', 'Noor')), R1, S1), struct('amounts:upto', S1, T1), arg(T1, all(struct('$md:comes', 'Noor')), U1), struct('cases:helps', U1, Q1), univ(V1, ['c', ...Q1]), findall(1, and(functor(V1, W1, X1), struct('amounts:upto', X1, Y1), arg(Y1, V1, Z1), functor(old(never(struct('$md:comes', 'Noor'))), A2, B2), struct('amounts:upto', B2, C2), arg(C2, old(never(struct('$md:comes', 'Noor'))), D2), identical(Z1, D2)), [])), [[struct('$md:comes', 'Noor')]])`
- `univ(all([struct('$md:comes', 'Noor')]), ['all', [struct('$md:comes', 'Noor')]])`
- `findall(E2, and(functor(all([struct('$md:comes', 'Noor')]), F2, G2), struct('amounts:upto', G2, H2), arg(H2, all([struct('$md:comes', 'Noor')]), E2), once(or(eq(H2, 1), and(is(I2, sub(H2, 1)), arg(I2, all([struct('$md:comes', 'Noor')]), J2), not_identical(E2, J2))))), [[struct('$md:comes', 'Noor')]])`
- `univ(set([struct('$md:comes', 'Noor')]), ['set', [struct('$md:comes', 'Noor')]])`
- `findall(U1, or(and(functor(old(never(struct('$md:comes', 'Noor'))), K2, L2), struct('amounts:upto', L2, T1), arg(T1, old(never(struct('$md:comes', 'Noor'))), U1)), and(functor(all(struct('$md:comes', 'Noor')), M2, N2), struct('amounts:upto', N2, T1), arg(T1, all(struct('$md:comes', 'Noor')), U1))), [never(struct('$md:comes', 'Noor')), struct('$md:comes', 'Noor')])`
- `univ(met(never(struct('$md:comes', 'Noor')), struct('$md:comes', 'Noor')), ['met', never(struct('$md:comes', 'Noor')), struct('$md:comes', 'Noor')])`
- `findall_sorted(O2, and(functor(set([struct('$md:comes', 'Noor')]), P2, Q2), struct('amounts:upto', Q2, T1), arg(T1, set([struct('$md:comes', 'Noor')]), Q1), univ(V1, ['c', ...Q1]), functor(V1, R2, S2), struct('amounts:upto', S2, Y1), arg(Y1, V1, Z1), once(or(unify(Z1, never(O2)), and(not_unify(Z1, never(T2)), unify(O2, never(Z1))))), findall(1, and(functor(met(never(struct('$md:comes', 'Noor')), struct('$md:comes', 'Noor')), U2, V2), struct('amounts:upto', V2, W2), arg(W2, met(never(struct('$md:comes', 'Noor')), struct('$md:comes', 'Noor')), X2), identical(X2, O2)), [])), [])`
- `univ('all', ['all'])`
- `findall(Y2, and(functor('all', Z2, A3), struct('amounts:upto', A3, B3), arg(B3, 'all', Y2), once(or(eq(B3, 1), and(is(C3, sub(B3, 1)), arg(C3, 'all', D3), not_identical(Y2, D3))))), [])`
- cases:further("\[\]", \[never comes(Noor), comes(Noor)\], \[\[comes(Noor)\]\], \[\[comes(Noor)\]\])

### check 1 holds(Noor)

Clause 8, line 41:

?guest = Noor

- certain comes(Noor)
- not abroad(Noor)

### false

Clause 15:

`A` = comes(Eli), `Cs` = \[\[never comes(Eli)\], \[comes(Eli)\]\]

- cases:denial(comes(Eli))
- cases:connected(comes(Eli), \[\[never comes(Eli)\], \[comes(Eli)\]\])
- cases:solve(\[\[never comes(Eli)\], \[comes(Eli)\]\], none)

### cases:denial(comes(Eli))

Clause 14:

`A1` = Eli

- never comes(Eli)

### cases:connected(comes(Eli), \[\[never comes(Eli)\], \[comes(Eli)\]\])

Clause 21:

`A` = comes(Eli), `Cs` = \[\[never comes(Eli)\], \[comes(Eli)\]\]

- cases:gather(\[never comes(Eli)\], "\[\]", \[\[never comes(Eli)\], \[comes(Eli)\]\])

### cases:gather(\[never comes(Eli)\], "\[\]", \[\[never comes(Eli)\], \[comes(Eli)\]\])

Clause 23:

`Ls` = \[never comes(Eli)\], `Seen` = "\[\]", `Cs` = \[\[never comes(Eli)\], \[comes(Eli)\]\], `All` = `all(never(struct('$md:comes', 'Eli')))`, `Old` = old, `C` = ?E3, `_#0` = ?F3, `Arity90` = ?G3, `I` = ?H3, `L` = ?I3, `D` = ?J3, `_#1` = ?K3, `Arity91` = ?L3, `J` = ?M3, `K` = ?N3, `_#2` = ?O3, `Arity92` = ?P3, `H` = ?Q3, `S` = ?R3, `Cs0` = \[\[never comes(Eli)\]\], `All93` = `all([never(struct('$md:comes', 'Eli'))])`, `Item96` = ?S3, `_#3` = ?T3, `Arity98` = ?U3, `I94` = ?V3, `H95` = ?W3, `Before97` = ?X3, `New` = \[\[never comes(Eli)\]\], `Set` = `set([never(struct('$md:comes', 'Eli'))])`, `_#4` = ?Y3, `Arity99` = ?Z3, `_#5` = ?A4, `Arity100` = ?B4, `Next` = \[never comes(Eli)\], `Met` = `met(never(struct('$md:comes', 'Eli')))`, `M` = ?C4, `_#6` = ?D4, `Arity101` = ?E4, `_#7` = ?F4, `Arity102` = ?G4, `_#8` = ?H4, `_#9` = ?I4, `Arity104` = ?J4, `I103` = ?K4, `Item103` = ?L4, `Ms0` = \[comes(Eli)\], `All105` = `all(struct('$md:comes', 'Eli'))`, `Item108` = ?M4, `_#10` = ?N4, `Arity110` = ?O4, `I106` = ?P4, `H107` = ?Q4, `Before109` = ?R4, `Ms` = \[comes(Eli)\]

- `univ(all(never(struct('$md:comes', 'Eli'))), ['all', never(struct('$md:comes', 'Eli'))])`
- `univ('old', ['old'])`
- `findall_sorted(E3, and(functor(all(never(struct('$md:comes', 'Eli'))), F3, G3), struct('amounts:upto', G3, H3), arg(H3, all(never(struct('$md:comes', 'Eli'))), I3), struct('cases:helps', I3, E3), univ(J3, ['c', ...E3]), findall(1, and(functor(J3, K3, L3), struct('amounts:upto', L3, M3), arg(M3, J3, N3), functor('old', O3, P3), struct('amounts:upto', P3, Q3), arg(Q3, 'old', R3), identical(N3, R3)), [])), [[never(struct('$md:comes', 'Eli'))]])`
- `univ(all([never(struct('$md:comes', 'Eli'))]), ['all', [never(struct('$md:comes', 'Eli'))]])`
- `findall(S3, and(functor(all([never(struct('$md:comes', 'Eli'))]), T3, U3), struct('amounts:upto', U3, V3), arg(V3, all([never(struct('$md:comes', 'Eli'))]), S3), once(or(eq(V3, 1), and(is(W3, sub(V3, 1)), arg(W3, all([never(struct('$md:comes', 'Eli'))]), X3), not_identical(S3, X3))))), [[never(struct('$md:comes', 'Eli'))]])`
- `univ(set([never(struct('$md:comes', 'Eli'))]), ['set', [never(struct('$md:comes', 'Eli'))]])`
- `findall(I3, or(and(functor('old', Y3, Z3), struct('amounts:upto', Z3, H3), arg(H3, 'old', I3)), and(functor(all(never(struct('$md:comes', 'Eli'))), A4, B4), struct('amounts:upto', B4, H3), arg(H3, all(never(struct('$md:comes', 'Eli'))), I3))), [never(struct('$md:comes', 'Eli'))])`
- `univ(met(never(struct('$md:comes', 'Eli'))), ['met', never(struct('$md:comes', 'Eli'))])`
- `findall_sorted(C4, and(functor(set([never(struct('$md:comes', 'Eli'))]), D4, E4), struct('amounts:upto', E4, H3), arg(H3, set([never(struct('$md:comes', 'Eli'))]), E3), univ(J3, ['c', ...E3]), functor(J3, F4, G4), struct('amounts:upto', G4, M3), arg(M3, J3, N3), once(or(unify(N3, never(C4)), and(not_unify(N3, never(H4)), unify(C4, never(N3))))), findall(1, and(functor(met(never(struct('$md:comes', 'Eli'))), I4, J4), struct('amounts:upto', J4, K4), arg(K4, met(never(struct('$md:comes', 'Eli'))), L4), identical(L4, C4)), [])), [struct('$md:comes', 'Eli')])`
- `univ(all(struct('$md:comes', 'Eli')), ['all', struct('$md:comes', 'Eli')])`
- `findall(M4, and(functor(all(struct('$md:comes', 'Eli')), N4, O4), struct('amounts:upto', O4, P4), arg(P4, all(struct('$md:comes', 'Eli')), M4), once(or(eq(P4, 1), and(is(Q4, sub(P4, 1)), arg(Q4, all(struct('$md:comes', 'Eli')), R4), not_identical(M4, R4))))), [struct('$md:comes', 'Eli')])`
- cases:further(\[comes(Eli)\], \[never comes(Eli)\], \[\[never comes(Eli)\]\], \[\[never comes(Eli)\], \[comes(Eli)\]\])

### cases:further(\[comes(Eli)\], \[never comes(Eli)\], \[\[never comes(Eli)\]\], \[\[never comes(Eli)\], \[comes(Eli)\]\])

Clause 25:

`L` = comes(Eli), `Ls` = "\[\]", `Seen` = \[never comes(Eli)\], `New` = \[\[never comes(Eli)\]\], `Cs` = \[\[never comes(Eli)\], \[comes(Eli)\]\], `Rest` = \[\[comes(Eli)\]\], `Set` = `set([never(struct('$md:comes', 'Eli'))])`, `More` = `more([struct('$md:comes', 'Eli')])`, `C` = ?S4, `_#0` = ?T4, `Arity111` = ?U4, `I` = ?V4, `_#1` = ?W4, `Arity112` = ?X4

- cases:gather(\[comes(Eli)\], \[never comes(Eli)\], \[\[comes(Eli)\]\])
- `univ(set([never(struct('$md:comes', 'Eli'))]), ['set', [never(struct('$md:comes', 'Eli'))]])`
- `univ(more([struct('$md:comes', 'Eli')]), ['more', [struct('$md:comes', 'Eli')]])`
- `findall(S4, or(and(functor(set([never(struct('$md:comes', 'Eli'))]), T4, U4), struct('amounts:upto', U4, V4), arg(V4, set([never(struct('$md:comes', 'Eli'))]), S4)), and(functor(more([struct('$md:comes', 'Eli')]), W4, X4), struct('amounts:upto', X4, V4), arg(V4, more([struct('$md:comes', 'Eli')]), S4))), [[never(struct('$md:comes', 'Eli'))], [struct('$md:comes', 'Eli')]])`

## Derived facts

### cases:clause(?Y4, ?Z4)

- cases:clause(comes(Eli), \[comes(Eli)\])
- cases:clause(comes(Noor), \[comes(Noor)\])
- cases:clause(never comes(Eli), \[never comes(Eli)\])

### comes(?Y4)

- comes(Eli)
- comes(Noor)

### never ?Y4

- never comes(Eli)

## Calls

### amounts:upto(1, ?A)

- amounts:upto(1, 1)

### cases:helps(comes(Eli), ?B)

- cases:helps(comes(Eli), \[comes(Eli)\])

### cases:settled(comes(Eli))

Yes.

### cases:clause(comes(Eli), \[comes(Eli)\])

Yes.

### amounts:upto(2, ?C)

- amounts:upto(2, 1)
- amounts:upto(2, 2)

### amounts:upto(0, ?D)

No answers.

### cases:further("\[\]", \[never comes(Eli), comes(Eli)\], \[\[comes(Eli)\]\], ?E)

- cases:further("\[\]", \[never comes(Eli), comes(Eli)\], \[\[comes(Eli)\]\], \[\[comes(Eli)\]\])

### cases:solve(\[\[never comes(Eli)\], \[comes(Eli)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:comes', 'Eli'))), c(struct('$md:comes', 'Eli')))`, none)

Yes.

### cases:step(\[comes(Eli), never comes(Eli)\], `set(c(never(struct('$md:comes', 'Eli'))), c(struct('$md:comes', 'Eli')))`, none)

Yes.

### cases:clash(\[comes(Eli), never comes(Eli)\])

Yes.

### cases:helps(comes(Noor), ?F)

- cases:helps(comes(Noor), \[comes(Noor)\])

### cases:settled(comes(Noor))

Yes.

### cases:clause(comes(Noor), \[comes(Noor)\])

Yes.

### cases:further("\[\]", \[never comes(Noor), comes(Noor)\], \[\[comes(Noor)\]\], ?G)

- cases:further("\[\]", \[never comes(Noor), comes(Noor)\], \[\[comes(Noor)\]\], \[\[comes(Noor)\]\])

### cases:solve(\[\[never comes(Noor)\], \[comes(Noor)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:comes', 'Noor'))), c(struct('$md:comes', 'Noor')))`, none)

Yes.

### cases:step(\[comes(Noor), never comes(Noor)\], `set(c(never(struct('$md:comes', 'Noor'))), c(struct('$md:comes', 'Noor')))`, none)

Yes.

### cases:clash(\[comes(Noor), never comes(Noor)\])

Yes.

### comes(?H)

- comes(Eli)
- comes(Noor)

### never comes(?I)

- never comes(Eli)

### cases:helps(never comes(Eli), ?J)

- cases:helps(never comes(Eli), \[never comes(Eli)\])

### cases:settled(never comes(Eli))

Yes.

### cases:clause(never comes(Eli), \[never comes(Eli)\])

Yes.
