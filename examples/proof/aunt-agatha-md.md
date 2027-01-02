# Proof in Logic Markdown

## Answers

### certain killed(?who)

- certain killed(Agatha)

### certain never killed(?who)

- certain never killed(butler)
- certain never killed(Charles)

### certain richer(?who)

- certain richer(butler)

### open richer(?who)

- open richer(Agatha): richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)
- open richer(Charles): richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)

## Check results

### lives(?who)

- [x] lives(Agatha)
- [x] lives(butler)
- [x] lives(Charles)

## Steps

### question 1(Agatha)

Clause 13, line 71:

?who = Agatha

- certain killed(Agatha)

### certain killed(Agatha)

Clause 63:

`A` = killed(Agatha), `Cs` = \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\]

- cases:possible(killed(Agatha))
- cases:relevant(killed(Agatha), \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])
- cases:solve(\[\[never killed(Agatha)\], \[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], none)

### cases:possible(killed(Agatha))

Clause 4, line 19:

- true

### cases:relevant(killed(Agatha), \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 47:

`L` = killed(Agatha), `Cs` = \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `M` = never killed(Agatha), `_#0` = ?A

- `once(or(unify(struct('$md:killed', 'Agatha'), never(never(struct('$md:killed', 'Agatha')))), and(not_unify(struct('$md:killed', 'Agatha'), never(A)), unify(never(struct('$md:killed', 'Agatha')), never(struct('$md:killed', 'Agatha'))))))`
- cases:gather(\[killed(Agatha)\], \[never killed(Agatha)\], \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[killed(Agatha)\], \[never killed(Agatha)\], \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 48:

`Ls` = \[killed(Agatha)\], `Seen` = \[never killed(Agatha)\], `Cs` = \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `All` = `all(struct('$md:killed', 'Agatha'))`, `Old` = `old(never(struct('$md:killed', 'Agatha')))`, `C` = ?B, `_#0` = ?C, `Arity90` = ?D, `I` = ?E, `L` = ?F, `D` = ?G, `_#1` = ?H, `Arity91` = ?I, `J` = ?J, `K` = ?K, `_#2` = ?L, `Arity92` = ?M, `H` = ?N, `S` = ?O, `Cs0` = \[\[killed(Agatha), killed(butler), killed(Charles)\]\], `All93` = `all([struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')])`, `Item96` = ?P, `_#3` = ?Q, `Arity98` = ?R, `I94` = ?S, `H95` = ?T, `Before97` = ?U, `New` = \[\[killed(Agatha), killed(butler), killed(Charles)\]\], `Set` = `set([struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')])`, `_#4` = ?V, `Arity99` = ?W, `_#5` = ?X, `Arity100` = ?Y, `Next` = \[never killed(Agatha), killed(Agatha)\], `Met` = `met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'))`, `M` = ?Z, `_#6` = ?A1, `Arity101` = ?B1, `_#7` = ?C1, `Arity102` = ?D1, `_#8` = ?E1, `_#9` = ?F1, `Arity104` = ?G1, `I103` = ?H1, `Item103` = ?I1, `Ms0` = \[never killed(Charles), never killed(butler)\], `All105` = `all(never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')))`, `Item108` = ?J1, `_#10` = ?K1, `Arity110` = ?L1, `I106` = ?M1, `H107` = ?N1, `Before109` = ?O1, `Ms` = \[never killed(Charles), never killed(butler)\]

- `univ(all(struct('$md:killed', 'Agatha')), ['all', struct('$md:killed', 'Agatha')])`
- `univ(old(never(struct('$md:killed', 'Agatha'))), ['old', never(struct('$md:killed', 'Agatha'))])`
- `findall_sorted(B, and(functor(all(struct('$md:killed', 'Agatha')), C, D), struct('amounts:upto', D, E), arg(E, all(struct('$md:killed', 'Agatha')), F), struct('cases:helps', F, B), univ(G, ['c', ...B]), findall(1, and(functor(G, H, I), struct('amounts:upto', I, J), arg(J, G, K), functor(old(never(struct('$md:killed', 'Agatha'))), L, M), struct('amounts:upto', M, N), arg(N, old(never(struct('$md:killed', 'Agatha'))), O), identical(K, O)), [])), [[struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')]])`
- `univ(all([struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')]), ['all', [struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')]])`
- `findall(P, and(functor(all([struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')]), Q, R), struct('amounts:upto', R, S), arg(S, all([struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')]), P), once(or(eq(S, 1), and(is(T, sub(S, 1)), arg(T, all([struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')]), U), not_identical(P, U))))), [[struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')]])`
- `univ(set([struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')]), ['set', [struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')]])`
- `findall(F, or(and(functor(old(never(struct('$md:killed', 'Agatha'))), V, W), struct('amounts:upto', W, E), arg(E, old(never(struct('$md:killed', 'Agatha'))), F)), and(functor(all(struct('$md:killed', 'Agatha')), X, Y), struct('amounts:upto', Y, E), arg(E, all(struct('$md:killed', 'Agatha')), F))), [never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha')])`
- `univ(met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha')), ['met', never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha')])`
- `findall_sorted(Z, and(functor(set([struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')]), A1, B1), struct('amounts:upto', B1, E), arg(E, set([struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')]), B), univ(G, ['c', ...B]), functor(G, C1, D1), struct('amounts:upto', D1, J), arg(J, G, K), once(or(unify(K, never(Z)), and(not_unify(K, never(E1)), unify(Z, never(K))))), findall(1, and(functor(met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha')), F1, G1), struct('amounts:upto', G1, H1), arg(H1, met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha')), I1), identical(I1, Z)), [])), [never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))])`
- `univ(all(never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), ['all', never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))])`
- `findall(J1, and(functor(all(never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), K1, L1), struct('amounts:upto', L1, M1), arg(M1, all(never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), J1), once(or(eq(M1, 1), and(is(N1, sub(M1, 1)), arg(N1, all(never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), O1), not_identical(J1, O1))))), [never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))])`
- cases:further(\[never killed(Charles), never killed(butler)\], \[never killed(Agatha), killed(Agatha)\], \[\[killed(Agatha), killed(butler), killed(Charles)\]\], \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[never killed(Charles), never killed(butler)\], \[never killed(Agatha), killed(Agatha)\], \[\[killed(Agatha), killed(butler), killed(Charles)\]\], \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 50:

`L` = never killed(Charles), `Ls` = \[never killed(butler)\], `Seen` = \[never killed(Agatha), killed(Agatha)\], `New` = \[\[killed(Agatha), killed(butler), killed(Charles)\]\], `Cs` = \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Rest` = \[\[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Set` = `set([struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')])`, `More` = `more([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))], [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `C` = ?P1, `_#0` = ?Q1, `Arity111` = ?R1, `I` = ?S1, `_#1` = ?T1, `Arity112` = ?U1

- cases:gather(\[never killed(Charles), never killed(butler)\], \[never killed(Agatha), killed(Agatha)\], \[\[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])
- `univ(set([struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')]), ['set', [struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')]])`
- `univ(more([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))], [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['more', [never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))], [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `findall(P1, or(and(functor(set([struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')]), Q1, R1), struct('amounts:upto', R1, S1), arg(S1, set([struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')]), P1)), and(functor(more([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))], [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), T1, U1), struct('amounts:upto', U1, S1), arg(S1, more([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))], [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), P1))), [[struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')], [never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))], [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`

### cases:gather(\[never killed(Charles), never killed(butler)\], \[never killed(Agatha), killed(Agatha)\], \[\[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 48:

`Ls` = \[never killed(Charles), never killed(butler)\], `Seen` = \[never killed(Agatha), killed(Agatha)\], `Cs` = \[\[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `All` = `all(never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')))`, `Old` = `old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'))`, `C` = ?V1, `_#0` = ?W1, `Arity90` = ?X1, `I` = ?Y1, `L` = ?Z1, `D` = ?A2, `_#1` = ?B2, `Arity91` = ?C2, `J` = ?D2, `K` = ?E2, `_#2` = ?F2, `Arity92` = ?G2, `H` = ?H2, `S` = ?I2, `Cs0` = \[\[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\]\], `All93` = `all([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))])`, `Item96` = ?J2, `_#3` = ?K2, `Arity98` = ?L2, `I94` = ?M2, `H95` = ?N2, `Before97` = ?O2, `New` = \[\[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\]\], `Set` = `set([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))])`, `_#4` = ?P2, `Arity99` = ?Q2, `_#5` = ?R2, `Arity100` = ?S2, `Next` = \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler)\], `Met` = `met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')))`, `M` = ?T2, `_#6` = ?U2, `Arity101` = ?V2, `_#7` = ?W2, `Arity102` = ?X2, `_#8` = ?Y2, `_#9` = ?Z2, `Arity104` = ?A3, `I103` = ?B3, `Item103` = ?C3, `Ms0` = \[killed(Charles), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], `All105` = `all(struct('$md:killed', 'Charles'), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')))`, `Item108` = ?D3, `_#10` = ?E3, `Arity110` = ?F3, `I106` = ?G3, `H107` = ?H3, `Before109` = ?I3, `Ms` = \[killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\]

- `univ(all(never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), ['all', never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))])`
- `univ(old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha')), ['old', never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha')])`
- `findall_sorted(V1, and(functor(all(never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), W1, X1), struct('amounts:upto', X1, Y1), arg(Y1, all(never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), Z1), struct('cases:helps', Z1, V1), univ(A2, ['c', ...V1]), findall(1, and(functor(A2, B2, C2), struct('amounts:upto', C2, D2), arg(D2, A2, E2), functor(old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha')), F2, G2), struct('amounts:upto', G2, H2), arg(H2, old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha')), I2), identical(E2, I2)), [])), [[never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]])`
- `univ(all([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), ['all', [never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]])`
- `findall(J2, and(functor(all([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), K2, L2), struct('amounts:upto', L2, M2), arg(M2, all([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), J2), once(or(eq(M2, 1), and(is(N2, sub(M2, 1)), arg(N2, all([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), O2), not_identical(J2, O2))))), [[never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]])`
- `univ(set([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), ['set', [never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]])`
- `findall(Z1, or(and(functor(old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha')), P2, Q2), struct('amounts:upto', Q2, Y1), arg(Y1, old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha')), Z1)), and(functor(all(never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), R2, S2), struct('amounts:upto', S2, Y1), arg(Y1, all(never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), Z1))), [never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))])`
- `univ(met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), ['met', never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))])`
- `findall_sorted(T2, and(functor(set([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), U2, V2), struct('amounts:upto', V2, Y1), arg(Y1, set([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), V1), univ(A2, ['c', ...V1]), functor(A2, W2, X2), struct('amounts:upto', X2, D2), arg(D2, A2, E2), once(or(unify(E2, never(T2)), and(not_unify(E2, never(Y2)), unify(T2, never(E2))))), findall(1, and(functor(met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), Z2, A3), struct('amounts:upto', A3, B3), arg(B3, met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), C3), identical(C3, T2)), [])), [struct('$md:killed', 'Charles'), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))])`
- `univ(all(struct('$md:killed', 'Charles'), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), ['all', struct('$md:killed', 'Charles'), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))])`
- `findall(D3, and(functor(all(struct('$md:killed', 'Charles'), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), E3, F3), struct('amounts:upto', F3, G3), arg(G3, all(struct('$md:killed', 'Charles'), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), D3), once(or(eq(G3, 1), and(is(H3, sub(G3, 1)), arg(H3, all(struct('$md:killed', 'Charles'), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), I3), not_identical(D3, I3))))), [struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))])`
- cases:further(\[killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler)\], \[\[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\]\], \[\[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler)\], \[\[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\]\], \[\[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 50:

`L` = killed(Charles), `Ls` = \[killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], `Seen` = \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler)\], `New` = \[\[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\]\], `Cs` = \[\[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Rest` = \[\[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Set` = `set([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))])`, `More` = `more([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `C` = ?J3, `_#0` = ?K3, `Arity111` = ?L3, `I` = ?M3, `_#1` = ?N3, `Arity112` = ?O3

- cases:gather(\[killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler)\], \[\[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])
- `univ(set([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), ['set', [never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]])`
- `univ(more([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['more', [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `findall(J3, or(and(functor(set([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), K3, L3), struct('amounts:upto', L3, M3), arg(M3, set([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), J3)), and(functor(more([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), N3, O3), struct('amounts:upto', O3, M3), arg(M3, more([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), J3))), [[never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))], [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`

### cases:gather(\[killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler)\], \[\[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 48:

`Ls` = \[killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], `Seen` = \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler)\], `Cs` = \[\[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `All` = `all(struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')))`, `Old` = `old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')))`, `C` = ?P3, `_#0` = ?Q3, `Arity90` = ?R3, `I` = ?S3, `L` = ?T3, `D` = ?U3, `_#1` = ?V3, `Arity91` = ?W3, `J` = ?X3, `K` = ?Y3, `_#2` = ?Z3, `Arity92` = ?A4, `H` = ?B4, `S` = ?C4, `Cs0` = \[\[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\]\], `All93` = `all([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))])`, `Item96` = ?D4, `_#3` = ?E4, `Arity98` = ?F4, `I94` = ?G4, `H95` = ?H4, `Before97` = ?I4, `New` = \[\[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\]\], `Set` = `set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))])`, `_#4` = ?J4, `Arity99` = ?K4, `_#5` = ?L4, `Arity100` = ?M4, `Next` = \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], `Met` = `met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')))`, `M` = ?N4, `_#6` = ?O4, `Arity101` = ?P4, `_#7` = ?Q4, `Arity102` = ?R4, `_#8` = ?S4, `_#9` = ?T4, `Arity104` = ?U4, `I103` = ?V4, `Item103` = ?W4, `Ms0` = \[never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], `All105` = `all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'))`, `Item108` = ?X4, `_#10` = ?Y4, `Arity110` = ?Z4, `I106` = ?A5, `H107` = ?B5, `Before109` = ?C5, `Ms` = \[never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\]

- `univ(all(struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), ['all', struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))])`
- `univ(old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), ['old', never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))])`
- `findall_sorted(P3, and(functor(all(struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), Q3, R3), struct('amounts:upto', R3, S3), arg(S3, all(struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), T3), struct('cases:helps', T3, P3), univ(U3, ['c', ...P3]), findall(1, and(functor(U3, V3, W3), struct('amounts:upto', W3, X3), arg(X3, U3, Y3), functor(old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), Z3, A4), struct('amounts:upto', A4, B4), arg(B4, old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), C4), identical(Y3, C4)), [])), [[struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))]])`
- `univ(all([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))]), ['all', [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))]])`
- `findall(D4, and(functor(all([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))]), E4, F4), struct('amounts:upto', F4, G4), arg(G4, all([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))]), D4), once(or(eq(G4, 1), and(is(H4, sub(G4, 1)), arg(H4, all([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))]), I4), not_identical(D4, I4))))), [[struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))]])`
- `univ(set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))]), ['set', [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))]])`
- `findall(T3, or(and(functor(old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), J4, K4), struct('amounts:upto', K4, S3), arg(S3, old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler'))), T3)), and(functor(all(struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), L4, M4), struct('amounts:upto', M4, S3), arg(S3, all(struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), T3))), [never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))])`
- `univ(met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), ['met', never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))])`
- `findall_sorted(N4, and(functor(set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))]), O4, P4), struct('amounts:upto', P4, S3), arg(S3, set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))]), P3), univ(U3, ['c', ...P3]), functor(U3, Q4, R4), struct('amounts:upto', R4, X3), arg(X3, U3, Y3), once(or(unify(Y3, never(N4)), and(not_unify(Y3, never(S4)), unify(N4, never(Y3))))), findall(1, and(functor(met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), T4, U4), struct('amounts:upto', U4, V4), arg(V4, met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), W4), identical(W4, N4)), [])), [never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')])`
- `univ(all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), ['all', never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')])`
- `findall(X4, and(functor(all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), Y4, Z4), struct('amounts:upto', Z4, A5), arg(A5, all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), X4), once(or(eq(A5, 1), and(is(B5, sub(A5, 1)), arg(B5, all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), C5), not_identical(X4, C5))))), [never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')])`
- cases:further(\[never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], \[\[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\]\], \[\[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], \[\[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\]\], \[\[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 50:

`L` = never richer(butler), `Ls` = \[never hates(butler, butler), hates(Charles, Agatha)\], `Seen` = \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], `New` = \[\[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\]\], `Cs` = \[\[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Rest` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Set` = `set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))])`, `More` = `more([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `C` = ?D5, `_#0` = ?E5, `Arity111` = ?F5, `I` = ?G5, `_#1` = ?H5, `Arity112` = ?I5

- cases:gather(\[never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])
- `univ(set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))]), ['set', [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))]])`
- `univ(more([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['more', [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `findall(D5, or(and(functor(set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))]), E5, F5), struct('amounts:upto', F5, G5), arg(G5, set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))]), D5)), and(functor(more([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), H5, I5), struct('amounts:upto', I5, G5), arg(G5, more([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), D5))), [[struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'Charles', 'Agatha'))], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`

### cases:gather(\[never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 48:

`Ls` = \[never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], `Seen` = \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], `Cs` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `All` = `all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'))`, `Old` = `old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')))`, `C` = ?J5, `_#0` = ?K5, `Arity90` = ?L5, `I` = ?M5, `L` = ?N5, `D` = ?O5, `_#1` = ?P5, `Arity91` = ?Q5, `J` = ?R5, `K` = ?S5, `_#2` = ?T5, `Arity92` = ?U5, `H` = ?V5, `S` = ?W5, `Cs0` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], `All93` = `all([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))])`, `Item96` = ?X5, `_#3` = ?Y5, `Arity98` = ?Z5, `I94` = ?A6, `H95` = ?B6, `Before97` = ?C6, `New` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], `Set` = `set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))])`, `_#4` = ?D6, `Arity99` = ?E6, `_#5` = ?F6, `Arity100` = ?G6, `Next` = \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], `Met` = `met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'))`, `M` = ?H6, `_#6` = ?I6, `Arity101` = ?J6, `_#7` = ?K6, `Arity102` = ?L6, `_#8` = ?M6, `_#9` = ?N6, `Arity104` = ?O6, `I103` = ?P6, `Item103` = ?Q6, `Ms0` = \[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], `All105` = `all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'))`, `Item108` = ?R6, `_#10` = ?S6, `Arity110` = ?T6, `I106` = ?U6, `H107` = ?V6, `Before109` = ?W6, `Ms` = \[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\]

- `univ(all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), ['all', never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')])`
- `univ(old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), ['old', never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))])`
- `findall_sorted(J5, and(functor(all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), K5, L5), struct('amounts:upto', L5, M5), arg(M5, all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), N5), struct('cases:helps', N5, J5), univ(O5, ['c', ...J5]), findall(1, and(functor(O5, P5, Q5), struct('amounts:upto', Q5, R5), arg(R5, O5, S5), functor(old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), T5, U5), struct('amounts:upto', U5, V5), arg(V5, old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), W5), identical(S5, W5)), [])), [[never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]])`
- `univ(all([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), ['all', [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]])`
- `findall(X5, and(functor(all([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), Y5, Z5), struct('amounts:upto', Z5, A6), arg(A6, all([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), X5), once(or(eq(A6, 1), and(is(B6, sub(A6, 1)), arg(B6, all([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), C6), not_identical(X5, C6))))), [[never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]])`
- `univ(set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), ['set', [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]])`
- `findall(N5, or(and(functor(old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), D6, E6), struct('amounts:upto', E6, M5), arg(M5, old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha'))), N5)), and(functor(all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), F6, G6), struct('amounts:upto', G6, M5), arg(M5, all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), N5))), [never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')])`
- `univ(met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), ['met', never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')])`
- `findall_sorted(H6, and(functor(set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), I6, J6), struct('amounts:upto', J6, M5), arg(M5, set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), J5), univ(O5, ['c', ...J5]), functor(O5, K6, L6), struct('amounts:upto', L6, R5), arg(R5, O5, S5), once(or(unify(S5, never(H6)), and(not_unify(S5, never(M6)), unify(H6, never(S5))))), findall(1, and(functor(met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), N6, O6), struct('amounts:upto', O6, P6), arg(P6, met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), Q6), identical(Q6, H6)), [])), [struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `univ(all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), ['all', struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `findall(R6, and(functor(all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), S6, T6), struct('amounts:upto', T6, U6), arg(U6, all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), R6), once(or(eq(U6, 1), and(is(V6, sub(U6, 1)), arg(V6, all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), W6), not_identical(R6, W6))))), [struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- cases:further(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 50:

`L` = hates(butler, Agatha), `Ls` = \[hates(butler, Charles), hates(butler, butler)\], `Seen` = \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], `New` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], `Cs` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Rest` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Set` = `set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))])`, `More` = `more([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `C` = ?X6, `_#0` = ?Y6, `Arity111` = ?Z6, `I` = ?A7, `_#1` = ?B7, `Arity112` = ?C7

- cases:gather(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])
- `univ(set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), ['set', [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]])`
- `univ(more([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['more', [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `findall(X6, or(and(functor(set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), Y6, Z6), struct('amounts:upto', Z6, A7), arg(A7, set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), X6)), and(functor(more([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), B7, C7), struct('amounts:upto', C7, A7), arg(A7, more([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), X6))), [[never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`

### cases:gather(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 48:

`Ls` = \[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], `Seen` = \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], `Cs` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `All` = `all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'))`, `Old` = `old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'))`, `C` = ?D7, `_#0` = ?E7, `Arity90` = ?F7, `I` = ?G7, `L` = ?H7, `D` = ?I7, `_#1` = ?J7, `Arity91` = ?K7, `J` = ?L7, `K` = ?M7, `_#2` = ?N7, `Arity92` = ?O7, `H` = ?P7, `S` = ?Q7, `Cs0` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `All93` = `all([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `Item96` = ?R7, `_#3` = ?S7, `Arity98` = ?T7, `I94` = ?U7, `H95` = ?V7, `Before97` = ?W7, `New` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Set` = `set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `_#4` = ?X7, `Arity99` = ?Y7, `_#5` = ?Z7, `Arity100` = ?A8, `Next` = \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], `Met` = `met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'))`, `M` = ?B8, `_#6` = ?C8, `Arity101` = ?D8, `_#7` = ?E8, `Arity102` = ?F8, `_#8` = ?G8, `_#9` = ?H8, `Arity104` = ?I8, `I103` = ?J8, `Item103` = ?K8, `Ms0` = \[never hates(butler, Agatha), never hates(butler, Charles)\], `All105` = `all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles')))`, `Item108` = ?L8, `_#10` = ?M8, `Arity110` = ?N8, `I106` = ?O8, `H107` = ?P8, `Before109` = ?Q8, `Ms` = \[never hates(butler, Agatha), never hates(butler, Charles)\]

- `univ(all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), ['all', struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `univ(old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), ['old', never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')])`
- `findall_sorted(D7, and(functor(all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), E7, F7), struct('amounts:upto', F7, G7), arg(G7, all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), H7), struct('cases:helps', H7, D7), univ(I7, ['c', ...D7]), findall(1, and(functor(I7, J7, K7), struct('amounts:upto', K7, L7), arg(L7, I7, M7), functor(old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), N7, O7), struct('amounts:upto', O7, P7), arg(P7, old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), Q7), identical(M7, Q7)), [])), [[struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `univ(all([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['all', [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `findall(R7, and(functor(all([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), S7, T7), struct('amounts:upto', T7, U7), arg(U7, all([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), R7), once(or(eq(U7, 1), and(is(V7, sub(U7, 1)), arg(V7, all([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), W7), not_identical(R7, W7))))), [[struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `univ(set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['set', [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `findall(H7, or(and(functor(old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), X7, Y7), struct('amounts:upto', Y7, G7), arg(G7, old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha')), H7)), and(functor(all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), Z7, A8), struct('amounts:upto', A8, G7), arg(G7, all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), H7))), [never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `univ(met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), ['met', never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `findall_sorted(B8, and(functor(set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), C8, D8), struct('amounts:upto', D8, G7), arg(G7, set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), D7), univ(I7, ['c', ...D7]), functor(I7, E8, F8), struct('amounts:upto', F8, L7), arg(L7, I7, M7), once(or(unify(M7, never(B8)), and(not_unify(M7, never(G8)), unify(B8, never(M7))))), findall(1, and(functor(met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), H8, I8), struct('amounts:upto', I8, J8), arg(J8, met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), K8), identical(K8, B8)), [])), [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- `univ(all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), ['all', never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- `findall(L8, and(functor(all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), M8, N8), struct('amounts:upto', N8, O8), arg(O8, all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), L8), once(or(eq(O8, 1), and(is(P8, sub(O8, 1)), arg(P8, all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), Q8), not_identical(L8, Q8))))), [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- cases:further(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 50:

`L` = never hates(butler, Agatha), `Ls` = \[never hates(butler, Charles)\], `Seen` = \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], `New` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Cs` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `More` = more, `C` = ?R8, `_#0` = ?S8, `Arity111` = ?T8, `I` = ?U8, `_#1` = ?V8, `Arity112` = ?W8

- cases:gather(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], "\[\]")
- `univ(set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['set', [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `univ('more', ['more'])`
- `findall(R8, or(and(functor(set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), S8, T8), struct('amounts:upto', T8, U8), arg(U8, set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), R8)), and(functor('more', V8, W8), struct('amounts:upto', W8, U8), arg(U8, 'more', R8))), [[struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`

### cases:gather(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], "\[\]")

Clause 48:

`Ls` = \[never hates(butler, Agatha), never hates(butler, Charles)\], `Seen` = \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles')))`, `Old` = `old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'))`, `C` = ?X8, `_#0` = ?Y8, `Arity90` = ?Z8, `I` = ?A9, `L` = ?B9, `D` = ?C9, `_#1` = ?D9, `Arity91` = ?E9, `J` = ?F9, `K` = ?G9, `_#2` = ?H9, `Arity92` = ?I9, `H` = ?J9, `S` = ?K9, `Cs0` = "\[\]", `All93` = all, `Item96` = ?L9, `_#3` = ?M9, `Arity98` = ?N9, `I94` = ?O9, `H95` = ?P9, `Before97` = ?Q9, `New` = "\[\]", `Set` = set, `_#4` = ?R9, `Arity99` = ?S9, `_#5` = ?T9, `Arity100` = ?U9, `Next` = \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler), never hates(butler, Agatha), never hates(butler, Charles)\], `Met` = `met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles')))`, `M` = ?V9, `_#6` = ?W9, `Arity101` = ?X9, `_#7` = ?Y9, `Arity102` = ?Z9, `_#8` = ?A10, `_#9` = ?B10, `Arity104` = ?C10, `I103` = ?D10, `Item103` = ?E10, `Ms0` = "\[\]", `All105` = all, `Item108` = ?F10, `_#10` = ?G10, `Arity110` = ?H10, `I106` = ?I10, `H107` = ?J10, `Before109` = ?K10, `Ms` = "\[\]"

- `univ(all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), ['all', never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- `univ(old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), ['old', never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `findall_sorted(X8, and(functor(all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), Y8, Z8), struct('amounts:upto', Z8, A9), arg(A9, all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), B9), struct('cases:helps', B9, X8), univ(C9, ['c', ...X8]), findall(1, and(functor(C9, D9, E9), struct('amounts:upto', E9, F9), arg(F9, C9, G9), functor(old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), H9, I9), struct('amounts:upto', I9, J9), arg(J9, old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), K9), identical(G9, K9)), [])), [])`
- `univ('all', ['all'])`
- `findall(L9, and(functor('all', M9, N9), struct('amounts:upto', N9, O9), arg(O9, 'all', L9), once(or(eq(O9, 1), and(is(P9, sub(O9, 1)), arg(P9, 'all', Q9), not_identical(L9, Q9))))), [])`
- `univ('set', ['set'])`
- `findall(B9, or(and(functor(old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), R9, S9), struct('amounts:upto', S9, A9), arg(A9, old(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), B9)), and(functor(all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), T9, U9), struct('amounts:upto', U9, A9), arg(A9, all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), B9))), [never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- `univ(met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), ['met', never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- `findall_sorted(V9, and(functor('set', W9, X9), struct('amounts:upto', X9, A9), arg(A9, 'set', X8), univ(C9, ['c', ...X8]), functor(C9, Y9, Z9), struct('amounts:upto', Z9, F9), arg(F9, C9, G9), once(or(unify(G9, never(V9)), and(not_unify(G9, never(A10)), unify(V9, never(G9))))), findall(1, and(functor(met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), B10, C10), struct('amounts:upto', C10, D10), arg(D10, met(never(struct('$md:killed', 'Agatha')), struct('$md:killed', 'Agatha'), never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'butler')), struct('$md:killed', 'Charles'), struct('$md:killed', 'butler'), struct('$md:richer', 'Charles'), struct('$md:richer', 'butler'), never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'Charles', 'Agatha'), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), E10), identical(E10, V9)), [])), [])`
- `univ('all', ['all'])`
- `findall(F10, and(functor('all', G10, H10), struct('amounts:upto', H10, I10), arg(I10, 'all', F10), once(or(eq(I10, 1), and(is(J10, sub(I10, 1)), arg(J10, 'all', K10), not_identical(F10, K10))))), [])`
- cases:further("\[\]", \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler), never hates(butler, Agatha), never hates(butler, Charles)\], "\[\]", "\[\]")

### cases:possible(killed(butler))

Clause 4, line 19:

- true

### cases:possible(killed(Charles))

Clause 4, line 19:

- true

### cases:possible(richer(Agatha))

Clause 10, line 51:

?who = Agatha

- lives(Agatha)

### cases:possible(hates(butler, Agatha))

Clause 10, line 51:

?who = Agatha

- lives(Agatha)

### cases:possible(richer(butler))

Clause 10, line 51:

?who = butler

- lives(butler)

### cases:possible(hates(butler, butler))

Clause 10, line 51:

?who = butler

- lives(butler)

### cases:possible(richer(Charles))

Clause 10, line 51:

?who = Charles

- lives(Charles)

### cases:possible(hates(butler, Charles))

Clause 10, line 51:

?who = Charles

- lives(Charles)

### cases:possible(hates(Agatha, Agatha))

Clause 29, line 23:

?killer = Agatha

- cases:possible(killed(Agatha))

### cases:possible(hates(Charles, Agatha))

Clause 29, line 23:

?killer = Charles

- cases:possible(killed(Charles))

### cases:possible(hates(Agatha, Charles))

Clause 34:

`A1` = Agatha, `A2` = Charles

- hates(Agatha, Charles)

### hates(Agatha, Charles)

Clause 9, line 45:

- lives(Charles)

### cases:possible(hates(Charles, Charles))

Clause 31, line 35:

?who = Charles

- cases:possible(hates(Agatha, Charles))

### cases:clause(killed(Agatha), \[killed(Agatha), killed(butler), killed(Charles)\])

Clause 4, line 19:

- true

### cases:clause(killed(butler), \[killed(Agatha), killed(butler), killed(Charles)\])

Clause 4, line 19:

- true

### cases:clause(killed(Charles), \[killed(Agatha), killed(butler), killed(Charles)\])

Clause 4, line 19:

- true

### cases:clause(richer(Agatha), \[richer(Agatha), hates(butler, Agatha)\])

Clause 10, line 51:

?who = Agatha

- lives(Agatha)

### cases:clause(hates(butler, Agatha), \[richer(Agatha), hates(butler, Agatha)\])

Clause 10, line 51:

?who = Agatha

- lives(Agatha)

### cases:clause(richer(butler), \[richer(butler), hates(butler, butler)\])

Clause 10, line 51:

?who = butler

- lives(butler)

### cases:clause(hates(butler, butler), \[richer(butler), hates(butler, butler)\])

Clause 10, line 51:

?who = butler

- lives(butler)

### cases:clause(richer(Charles), \[richer(Charles), hates(butler, Charles)\])

Clause 10, line 51:

?who = Charles

- lives(Charles)

### cases:clause(hates(butler, Charles), \[richer(Charles), hates(butler, Charles)\])

Clause 10, line 51:

?who = Charles

- lives(Charles)

### cases:clause(hates(Agatha, Agatha), \[hates(Agatha, Agatha), never killed(Agatha)\])

Clause 29, line 23:

?killer = Agatha

- cases:possible(killed(Agatha))

### cases:clause(never killed(Agatha), \[hates(Agatha, Agatha), never killed(Agatha)\])

Clause 29, line 23:

?killer = Agatha

- cases:possible(killed(Agatha))

### cases:clause(hates(butler, Agatha), \[hates(butler, Agatha), never killed(butler)\])

Clause 29, line 23:

?killer = butler

- cases:possible(killed(butler))

### cases:clause(never killed(butler), \[hates(butler, Agatha), never killed(butler)\])

Clause 29, line 23:

?killer = butler

- cases:possible(killed(butler))

### cases:clause(hates(Charles, Agatha), \[hates(Charles, Agatha), never killed(Charles)\])

Clause 29, line 23:

?killer = Charles

- cases:possible(killed(Charles))

### cases:clause(never killed(Charles), \[hates(Charles, Agatha), never killed(Charles)\])

Clause 29, line 23:

?killer = Charles

- cases:possible(killed(Charles))

### cases:clause(never richer(Agatha), \[never richer(Agatha), never killed(Agatha)\])

Clause 30, line 29:

?killer = Agatha

- cases:possible(killed(Agatha))

### cases:clause(never killed(Agatha), \[never richer(Agatha), never killed(Agatha)\])

Clause 30, line 29:

?killer = Agatha

- cases:possible(killed(Agatha))

### cases:clause(never richer(butler), \[never richer(butler), never killed(butler)\])

Clause 30, line 29:

?killer = butler

- cases:possible(killed(butler))

### cases:clause(never killed(butler), \[never richer(butler), never killed(butler)\])

Clause 30, line 29:

?killer = butler

- cases:possible(killed(butler))

### cases:clause(never richer(Charles), \[never richer(Charles), never killed(Charles)\])

Clause 30, line 29:

?killer = Charles

- cases:possible(killed(Charles))

### cases:clause(never killed(Charles), \[never richer(Charles), never killed(Charles)\])

Clause 30, line 29:

?killer = Charles

- cases:possible(killed(Charles))

### cases:clause(never hates(Charles, Agatha), \[never hates(Charles, Agatha), never hates(Agatha, Agatha)\])

Clause 31, line 35:

?who = Agatha

- cases:possible(hates(Agatha, Agatha))

### cases:clause(never hates(Agatha, Agatha), \[never hates(Charles, Agatha), never hates(Agatha, Agatha)\])

Clause 31, line 35:

?who = Agatha

- cases:possible(hates(Agatha, Agatha))

### cases:clause(hates(butler, Agatha), \[hates(butler, Agatha), never hates(Agatha, Agatha)\])

Clause 32, line 57:

?who = Agatha

- cases:possible(hates(Agatha, Agatha))

### cases:clause(never hates(Agatha, Agatha), \[hates(butler, Agatha), never hates(Agatha, Agatha)\])

Clause 32, line 57:

?who = Agatha

- cases:possible(hates(Agatha, Agatha))

### cases:clause(never hates(butler, Agatha), \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\])

Clause 33, line 63:

?who = butler

- cases:possible(hates(butler, Agatha))
- cases:possible(hates(butler, butler))
- cases:possible(hates(butler, Charles))

### cases:clause(never hates(butler, butler), \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\])

Clause 33, line 63:

?who = butler

- cases:possible(hates(butler, Agatha))
- cases:possible(hates(butler, butler))
- cases:possible(hates(butler, Charles))

### cases:clause(never hates(butler, Charles), \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\])

Clause 33, line 63:

?who = butler

- cases:possible(hates(butler, Agatha))
- cases:possible(hates(butler, butler))
- cases:possible(hates(butler, Charles))

### hates(Agatha, Agatha)

Clause 34:

`A1` = Agatha, `A2` = Agatha

- hates(Agatha, Agatha)

### hates(Agatha, Agatha)

Clause 8, line 41:

- lives(Agatha)

### hates(Agatha, Charles)

Clause 34:

`A1` = Agatha, `A2` = Charles

- hates(Agatha, Charles)

### hates(butler, Agatha)

Clause 34:

`A1` = butler, `A2` = Agatha

- hates(butler, Agatha)

### hates(butler, Agatha)

Clause 11, line 57:

?who = Agatha

- hates(Agatha, Agatha)

### hates(butler, Charles)

Clause 34:

`A1` = butler, `A2` = Charles

- hates(butler, Charles)

### hates(butler, Charles)

Clause 11, line 57:

?who = Charles

- hates(Agatha, Charles)

### cases:clause(never hates(Charles, Charles), \[never hates(Charles, Charles), never hates(Agatha, Charles)\])

Clause 31, line 35:

?who = Charles

- cases:possible(hates(Agatha, Charles))

### cases:clause(never hates(Agatha, Charles), \[never hates(Charles, Charles), never hates(Agatha, Charles)\])

Clause 31, line 35:

?who = Charles

- cases:possible(hates(Agatha, Charles))

### cases:clause(hates(butler, Charles), \[hates(butler, Charles), never hates(Agatha, Charles)\])

Clause 32, line 57:

?who = Charles

- cases:possible(hates(Agatha, Charles))

### cases:clause(never hates(Agatha, Charles), \[hates(butler, Charles), never hates(Agatha, Charles)\])

Clause 32, line 57:

?who = Charles

- cases:possible(hates(Agatha, Charles))

### never hates(Charles, Agatha)

Clause 35:

`A1` = Charles, `A2` = Agatha

- never hates(Charles, Agatha)

### never hates(Charles, Agatha)

Clause 7, line 35:

?who = Agatha

- hates(Agatha, Agatha)

### never hates(Charles, Charles)

Clause 35:

`A1` = Charles, `A2` = Charles

- never hates(Charles, Charles)

### never hates(Charles, Charles)

Clause 7, line 35:

?who = Charles

- hates(Agatha, Charles)

### cases:denial(richer(Agatha))

Clause 30, line 29:

?killer = Agatha

- cases:possible(killed(Agatha))

### cases:denial(richer(butler))

Clause 30, line 29:

?killer = butler

- cases:possible(killed(butler))

### cases:denial(richer(Charles))

Clause 30, line 29:

?killer = Charles

- cases:possible(killed(Charles))

### cases:denial(hates(Charles, Agatha))

Clause 31, line 35:

?who = Agatha

- cases:possible(hates(Agatha, Agatha))

### cases:denial(hates(butler, Agatha))

Clause 33, line 63:

?who = butler

- cases:possible(hates(butler, Agatha))
- cases:possible(hates(butler, butler))
- cases:possible(hates(butler, Charles))

### cases:denial(hates(Charles, Charles))

Clause 31, line 35:

?who = Charles

- cases:possible(hates(Agatha, Charles))

### question 2(butler)

Clause 15, line 72:

?who = butler

- certain never killed(butler)

### certain never killed(butler)

Clause 64:

`A` = killed(butler), `Cs` = \[\[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\]

- cases:possible(killed(butler))
- cases:relevant(never killed(butler), \[\[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])
- cases:solve(\[\[killed(butler)\], \[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], none)

### cases:relevant(never killed(butler), \[\[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 47:

`L` = never killed(butler), `Cs` = \[\[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `M` = killed(butler), `_#0` = ?L10

- `once(or(unify(never(struct('$md:killed', 'butler')), never(struct('$md:killed', 'butler'))), and(not_unify(never(struct('$md:killed', 'butler')), never(L10)), unify(struct('$md:killed', 'butler'), never(never(struct('$md:killed', 'butler')))))))`
- cases:gather(\[never killed(butler)\], \[killed(butler)\], \[\[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[never killed(butler)\], \[killed(butler)\], \[\[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 48:

`Ls` = \[never killed(butler)\], `Seen` = \[killed(butler)\], `Cs` = \[\[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `All` = `all(never(struct('$md:killed', 'butler')))`, `Old` = `old(struct('$md:killed', 'butler'))`, `C` = ?M10, `_#0` = ?N10, `Arity90` = ?O10, `I` = ?P10, `L` = ?Q10, `D` = ?R10, `_#1` = ?S10, `Arity91` = ?T10, `J` = ?U10, `K` = ?V10, `_#2` = ?W10, `Arity92` = ?X10, `H` = ?Y10, `S` = ?Z10, `Cs0` = \[\[never richer(butler), never killed(butler)\]\], `All93` = `all([never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))])`, `Item96` = ?A11, `_#3` = ?B11, `Arity98` = ?C11, `I94` = ?D11, `H95` = ?E11, `Before97` = ?F11, `New` = \[\[never richer(butler), never killed(butler)\]\], `Set` = `set([never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))])`, `_#4` = ?G11, `Arity99` = ?H11, `_#5` = ?I11, `Arity100` = ?J11, `Next` = \[killed(butler), never killed(butler)\], `Met` = `met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')))`, `M` = ?K11, `_#6` = ?L11, `Arity101` = ?M11, `_#7` = ?N11, `Arity102` = ?O11, `_#8` = ?P11, `_#9` = ?Q11, `Arity104` = ?R11, `I103` = ?S11, `Item103` = ?T11, `Ms0` = \[richer(butler)\], `All105` = `all(struct('$md:richer', 'butler'))`, `Item108` = ?U11, `_#10` = ?V11, `Arity110` = ?W11, `I106` = ?X11, `H107` = ?Y11, `Before109` = ?Z11, `Ms` = \[richer(butler)\]

- `univ(all(never(struct('$md:killed', 'butler'))), ['all', never(struct('$md:killed', 'butler'))])`
- `univ(old(struct('$md:killed', 'butler')), ['old', struct('$md:killed', 'butler')])`
- `findall_sorted(M10, and(functor(all(never(struct('$md:killed', 'butler'))), N10, O10), struct('amounts:upto', O10, P10), arg(P10, all(never(struct('$md:killed', 'butler'))), Q10), struct('cases:helps', Q10, M10), univ(R10, ['c', ...M10]), findall(1, and(functor(R10, S10, T10), struct('amounts:upto', T10, U10), arg(U10, R10, V10), functor(old(struct('$md:killed', 'butler')), W10, X10), struct('amounts:upto', X10, Y10), arg(Y10, old(struct('$md:killed', 'butler')), Z10), identical(V10, Z10)), [])), [[never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))]])`
- `univ(all([never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))]), ['all', [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))]])`
- `findall(A11, and(functor(all([never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))]), B11, C11), struct('amounts:upto', C11, D11), arg(D11, all([never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))]), A11), once(or(eq(D11, 1), and(is(E11, sub(D11, 1)), arg(E11, all([never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))]), F11), not_identical(A11, F11))))), [[never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))]])`
- `univ(set([never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))]), ['set', [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))]])`
- `findall(Q10, or(and(functor(old(struct('$md:killed', 'butler')), G11, H11), struct('amounts:upto', H11, P10), arg(P10, old(struct('$md:killed', 'butler')), Q10)), and(functor(all(never(struct('$md:killed', 'butler'))), I11, J11), struct('amounts:upto', J11, P10), arg(P10, all(never(struct('$md:killed', 'butler'))), Q10))), [struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler'))])`
- `univ(met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler'))), ['met', struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler'))])`
- `findall_sorted(K11, and(functor(set([never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))]), L11, M11), struct('amounts:upto', M11, P10), arg(P10, set([never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))]), M10), univ(R10, ['c', ...M10]), functor(R10, N11, O11), struct('amounts:upto', O11, U10), arg(U10, R10, V10), once(or(unify(V10, never(K11)), and(not_unify(V10, never(P11)), unify(K11, never(V10))))), findall(1, and(functor(met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler'))), Q11, R11), struct('amounts:upto', R11, S11), arg(S11, met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler'))), T11), identical(T11, K11)), [])), [struct('$md:richer', 'butler')])`
- `univ(all(struct('$md:richer', 'butler')), ['all', struct('$md:richer', 'butler')])`
- `findall(U11, and(functor(all(struct('$md:richer', 'butler')), V11, W11), struct('amounts:upto', W11, X11), arg(X11, all(struct('$md:richer', 'butler')), U11), once(or(eq(X11, 1), and(is(Y11, sub(X11, 1)), arg(Y11, all(struct('$md:richer', 'butler')), Z11), not_identical(U11, Z11))))), [struct('$md:richer', 'butler')])`
- cases:further(\[richer(butler)\], \[killed(butler), never killed(butler)\], \[\[never richer(butler), never killed(butler)\]\], \[\[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[richer(butler)\], \[killed(butler), never killed(butler)\], \[\[never richer(butler), never killed(butler)\]\], \[\[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 50:

`L` = richer(butler), `Ls` = "\[\]", `Seen` = \[killed(butler), never killed(butler)\], `New` = \[\[never richer(butler), never killed(butler)\]\], `Cs` = \[\[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Rest` = \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Set` = `set([never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))])`, `More` = `more([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `C` = ?A12, `_#0` = ?B12, `Arity111` = ?C12, `I` = ?D12, `_#1` = ?E12, `Arity112` = ?F12

- cases:gather(\[richer(butler)\], \[killed(butler), never killed(butler)\], \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])
- `univ(set([never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))]), ['set', [never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))]])`
- `univ(more([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['more', [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `findall(A12, or(and(functor(set([never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))]), B12, C12), struct('amounts:upto', C12, D12), arg(D12, set([never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))]), A12)), and(functor(more([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), E12, F12), struct('amounts:upto', F12, D12), arg(D12, more([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), A12))), [[never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))], [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`

### cases:gather(\[richer(butler)\], \[killed(butler), never killed(butler)\], \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 48:

`Ls` = \[richer(butler)\], `Seen` = \[killed(butler), never killed(butler)\], `Cs` = \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `All` = `all(struct('$md:richer', 'butler'))`, `Old` = `old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')))`, `C` = ?G12, `_#0` = ?H12, `Arity90` = ?I12, `I` = ?J12, `L` = ?K12, `D` = ?L12, `_#1` = ?M12, `Arity91` = ?N12, `J` = ?O12, `K` = ?P12, `_#2` = ?Q12, `Arity92` = ?R12, `H` = ?S12, `S` = ?T12, `Cs0` = \[\[richer(butler), hates(butler, butler)\]\], `All93` = `all([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')])`, `Item96` = ?U12, `_#3` = ?V12, `Arity98` = ?W12, `I94` = ?X12, `H95` = ?Y12, `Before97` = ?Z12, `New` = \[\[richer(butler), hates(butler, butler)\]\], `Set` = `set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')])`, `_#4` = ?A13, `Arity99` = ?B13, `_#5` = ?C13, `Arity100` = ?D13, `Next` = \[killed(butler), never killed(butler), richer(butler)\], `Met` = `met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'))`, `M` = ?E13, `_#6` = ?F13, `Arity101` = ?G13, `_#7` = ?H13, `Arity102` = ?I13, `_#8` = ?J13, `_#9` = ?K13, `Arity104` = ?L13, `I103` = ?M13, `Item103` = ?N13, `Ms0` = \[never richer(butler), never hates(butler, butler)\], `All105` = `all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')))`, `Item108` = ?O13, `_#10` = ?P13, `Arity110` = ?Q13, `I106` = ?R13, `H107` = ?S13, `Before109` = ?T13, `Ms` = \[never richer(butler), never hates(butler, butler)\]

- `univ(all(struct('$md:richer', 'butler')), ['all', struct('$md:richer', 'butler')])`
- `univ(old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler'))), ['old', struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler'))])`
- `findall_sorted(G12, and(functor(all(struct('$md:richer', 'butler')), H12, I12), struct('amounts:upto', I12, J12), arg(J12, all(struct('$md:richer', 'butler')), K12), struct('cases:helps', K12, G12), univ(L12, ['c', ...G12]), findall(1, and(functor(L12, M12, N12), struct('amounts:upto', N12, O12), arg(O12, L12, P12), functor(old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler'))), Q12, R12), struct('amounts:upto', R12, S12), arg(S12, old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler'))), T12), identical(P12, T12)), [])), [[struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]])`
- `univ(all([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), ['all', [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]])`
- `findall(U12, and(functor(all([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), V12, W12), struct('amounts:upto', W12, X12), arg(X12, all([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), U12), once(or(eq(X12, 1), and(is(Y12, sub(X12, 1)), arg(Y12, all([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), Z12), not_identical(U12, Z12))))), [[struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]])`
- `univ(set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), ['set', [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]])`
- `findall(K12, or(and(functor(old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler'))), A13, B13), struct('amounts:upto', B13, J12), arg(J12, old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler'))), K12)), and(functor(all(struct('$md:richer', 'butler')), C13, D13), struct('amounts:upto', D13, J12), arg(J12, all(struct('$md:richer', 'butler')), K12))), [struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler')])`
- `univ(met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler')), ['met', struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler')])`
- `findall_sorted(E13, and(functor(set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), F13, G13), struct('amounts:upto', G13, J12), arg(J12, set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), G12), univ(L12, ['c', ...G12]), functor(L12, H13, I13), struct('amounts:upto', I13, O12), arg(O12, L12, P12), once(or(unify(P12, never(E13)), and(not_unify(P12, never(J13)), unify(E13, never(P12))))), findall(1, and(functor(met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler')), K13, L13), struct('amounts:upto', L13, M13), arg(M13, met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler')), N13), identical(N13, E13)), [])), [never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))])`
- `univ(all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), ['all', never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))])`
- `findall(O13, and(functor(all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), P13, Q13), struct('amounts:upto', Q13, R13), arg(R13, all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), O13), once(or(eq(R13, 1), and(is(S13, sub(R13, 1)), arg(S13, all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), T13), not_identical(O13, T13))))), [never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))])`
- cases:further(\[never richer(butler), never hates(butler, butler)\], \[killed(butler), never killed(butler), richer(butler)\], \[\[richer(butler), hates(butler, butler)\]\], \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[never richer(butler), never hates(butler, butler)\], \[killed(butler), never killed(butler), richer(butler)\], \[\[richer(butler), hates(butler, butler)\]\], \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 50:

`L` = never richer(butler), `Ls` = \[never hates(butler, butler)\], `Seen` = \[killed(butler), never killed(butler), richer(butler)\], `New` = \[\[richer(butler), hates(butler, butler)\]\], `Cs` = \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Rest` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Set` = `set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')])`, `More` = `more([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `C` = ?U13, `_#0` = ?V13, `Arity111` = ?W13, `I` = ?X13, `_#1` = ?Y13, `Arity112` = ?Z13

- cases:gather(\[never richer(butler), never hates(butler, butler)\], \[killed(butler), never killed(butler), richer(butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])
- `univ(set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), ['set', [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]])`
- `univ(more([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['more', [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `findall(U13, or(and(functor(set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), V13, W13), struct('amounts:upto', W13, X13), arg(X13, set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), U13)), and(functor(more([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), Y13, Z13), struct('amounts:upto', Z13, X13), arg(X13, more([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), U13))), [[struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`

### cases:gather(\[never richer(butler), never hates(butler, butler)\], \[killed(butler), never killed(butler), richer(butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 48:

`Ls` = \[never richer(butler), never hates(butler, butler)\], `Seen` = \[killed(butler), never killed(butler), richer(butler)\], `Cs` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `All` = `all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')))`, `Old` = `old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'))`, `C` = ?A14, `_#0` = ?B14, `Arity90` = ?C14, `I` = ?D14, `L` = ?E14, `D` = ?F14, `_#1` = ?G14, `Arity91` = ?H14, `J` = ?I14, `K` = ?J14, `_#2` = ?K14, `Arity92` = ?L14, `H` = ?M14, `S` = ?N14, `Cs0` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], `All93` = `all([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))])`, `Item96` = ?O14, `_#3` = ?P14, `Arity98` = ?Q14, `I94` = ?R14, `H95` = ?S14, `Before97` = ?T14, `New` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], `Set` = `set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))])`, `_#4` = ?U14, `Arity99` = ?V14, `_#5` = ?W14, `Arity100` = ?X14, `Next` = \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler)\], `Met` = `met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')))`, `M` = ?Y14, `_#6` = ?Z14, `Arity101` = ?A15, `_#7` = ?B15, `Arity102` = ?C15, `_#8` = ?D15, `_#9` = ?E15, `Arity104` = ?F15, `I103` = ?G15, `Item103` = ?H15, `Ms0` = \[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], `All105` = `all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'))`, `Item108` = ?I15, `_#10` = ?J15, `Arity110` = ?K15, `I106` = ?L15, `H107` = ?M15, `Before109` = ?N15, `Ms` = \[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\]

- `univ(all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), ['all', never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))])`
- `univ(old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler')), ['old', struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler')])`
- `findall_sorted(A14, and(functor(all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), B14, C14), struct('amounts:upto', C14, D14), arg(D14, all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), E14), struct('cases:helps', E14, A14), univ(F14, ['c', ...A14]), findall(1, and(functor(F14, G14, H14), struct('amounts:upto', H14, I14), arg(I14, F14, J14), functor(old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler')), K14, L14), struct('amounts:upto', L14, M14), arg(M14, old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler')), N14), identical(J14, N14)), [])), [[never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]])`
- `univ(all([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), ['all', [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]])`
- `findall(O14, and(functor(all([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), P14, Q14), struct('amounts:upto', Q14, R14), arg(R14, all([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), O14), once(or(eq(R14, 1), and(is(S14, sub(R14, 1)), arg(S14, all([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), T14), not_identical(O14, T14))))), [[never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]])`
- `univ(set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), ['set', [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]])`
- `findall(E14, or(and(functor(old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler')), U14, V14), struct('amounts:upto', V14, D14), arg(D14, old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler')), E14)), and(functor(all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), W14, X14), struct('amounts:upto', X14, D14), arg(D14, all(never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), E14))), [struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))])`
- `univ(met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), ['met', struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))])`
- `findall_sorted(Y14, and(functor(set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), Z14, A15), struct('amounts:upto', A15, D14), arg(D14, set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), A14), univ(F14, ['c', ...A14]), functor(F14, B15, C15), struct('amounts:upto', C15, I14), arg(I14, F14, J14), once(or(unify(J14, never(Y14)), and(not_unify(J14, never(D15)), unify(Y14, never(J14))))), findall(1, and(functor(met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), E15, F15), struct('amounts:upto', F15, G15), arg(G15, met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), H15), identical(H15, Y14)), [])), [struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `univ(all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), ['all', struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `findall(I15, and(functor(all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), J15, K15), struct('amounts:upto', K15, L15), arg(L15, all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), I15), once(or(eq(L15, 1), and(is(M15, sub(L15, 1)), arg(M15, all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), N15), not_identical(I15, N15))))), [struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- cases:further(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 50:

`L` = hates(butler, Agatha), `Ls` = \[hates(butler, Charles), hates(butler, butler)\], `Seen` = \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler)\], `New` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], `Cs` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Rest` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Set` = `set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))])`, `More` = `more([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `C` = ?O15, `_#0` = ?P15, `Arity111` = ?Q15, `I` = ?R15, `_#1` = ?S15, `Arity112` = ?T15

- cases:gather(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])
- `univ(set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), ['set', [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]])`
- `univ(more([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['more', [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `findall(O15, or(and(functor(set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), P15, Q15), struct('amounts:upto', Q15, R15), arg(R15, set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), O15)), and(functor(more([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), S15, T15), struct('amounts:upto', T15, R15), arg(R15, more([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), O15))), [[never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`

### cases:gather(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 48:

`Ls` = \[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], `Seen` = \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler)\], `Cs` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `All` = `all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'))`, `Old` = `old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')))`, `C` = ?U15, `_#0` = ?V15, `Arity90` = ?W15, `I` = ?X15, `L` = ?Y15, `D` = ?Z15, `_#1` = ?A16, `Arity91` = ?B16, `J` = ?C16, `K` = ?D16, `_#2` = ?E16, `Arity92` = ?F16, `H` = ?G16, `S` = ?H16, `Cs0` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `All93` = `all([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `Item96` = ?I16, `_#3` = ?J16, `Arity98` = ?K16, `I94` = ?L16, `H95` = ?M16, `Before97` = ?N16, `New` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Set` = `set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `_#4` = ?O16, `Arity99` = ?P16, `_#5` = ?Q16, `Arity100` = ?R16, `Next` = \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], `Met` = `met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'))`, `M` = ?S16, `_#6` = ?T16, `Arity101` = ?U16, `_#7` = ?V16, `Arity102` = ?W16, `_#8` = ?X16, `_#9` = ?Y16, `Arity104` = ?Z16, `I103` = ?A17, `Item103` = ?B17, `Ms0` = \[never hates(butler, Agatha), never hates(butler, Charles)\], `All105` = `all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles')))`, `Item108` = ?C17, `_#10` = ?D17, `Arity110` = ?E17, `I106` = ?F17, `H107` = ?G17, `Before109` = ?H17, `Ms` = \[never hates(butler, Agatha), never hates(butler, Charles)\]

- `univ(all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), ['all', struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `univ(old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), ['old', struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))])`
- `findall_sorted(U15, and(functor(all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), V15, W15), struct('amounts:upto', W15, X15), arg(X15, all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), Y15), struct('cases:helps', Y15, U15), univ(Z15, ['c', ...U15]), findall(1, and(functor(Z15, A16, B16), struct('amounts:upto', B16, C16), arg(C16, Z15, D16), functor(old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), E16, F16), struct('amounts:upto', F16, G16), arg(G16, old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), H16), identical(D16, H16)), [])), [[struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `univ(all([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['all', [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `findall(I16, and(functor(all([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), J16, K16), struct('amounts:upto', K16, L16), arg(L16, all([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), I16), once(or(eq(L16, 1), and(is(M16, sub(L16, 1)), arg(M16, all([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), N16), not_identical(I16, N16))))), [[struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `univ(set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['set', [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `findall(Y15, or(and(functor(old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), O16, P16), struct('amounts:upto', P16, X15), arg(X15, old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler'))), Y15)), and(functor(all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), Q16, R16), struct('amounts:upto', R16, X15), arg(X15, all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), Y15))), [struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `univ(met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), ['met', struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `findall_sorted(S16, and(functor(set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), T16, U16), struct('amounts:upto', U16, X15), arg(X15, set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), U15), univ(Z15, ['c', ...U15]), functor(Z15, V16, W16), struct('amounts:upto', W16, C16), arg(C16, Z15, D16), once(or(unify(D16, never(S16)), and(not_unify(D16, never(X16)), unify(S16, never(D16))))), findall(1, and(functor(met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), Y16, Z16), struct('amounts:upto', Z16, A17), arg(A17, met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), B17), identical(B17, S16)), [])), [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- `univ(all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), ['all', never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- `findall(C17, and(functor(all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), D17, E17), struct('amounts:upto', E17, F17), arg(F17, all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), C17), once(or(eq(F17, 1), and(is(G17, sub(F17, 1)), arg(G17, all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), H17), not_identical(C17, H17))))), [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- cases:further(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 50:

`L` = never hates(butler, Agatha), `Ls` = \[never hates(butler, Charles)\], `Seen` = \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], `New` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Cs` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `More` = more, `C` = ?I17, `_#0` = ?J17, `Arity111` = ?K17, `I` = ?L17, `_#1` = ?M17, `Arity112` = ?N17

- cases:gather(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], "\[\]")
- `univ(set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['set', [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `univ('more', ['more'])`
- `findall(I17, or(and(functor(set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), J17, K17), struct('amounts:upto', K17, L17), arg(L17, set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), I17)), and(functor('more', M17, N17), struct('amounts:upto', N17, L17), arg(L17, 'more', I17))), [[struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`

### cases:gather(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], "\[\]")

Clause 48:

`Ls` = \[never hates(butler, Agatha), never hates(butler, Charles)\], `Seen` = \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles')))`, `Old` = `old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'))`, `C` = ?O17, `_#0` = ?P17, `Arity90` = ?Q17, `I` = ?R17, `L` = ?S17, `D` = ?T17, `_#1` = ?U17, `Arity91` = ?V17, `J` = ?W17, `K` = ?X17, `_#2` = ?Y17, `Arity92` = ?Z17, `H` = ?A18, `S` = ?B18, `Cs0` = "\[\]", `All93` = all, `Item96` = ?C18, `_#3` = ?D18, `Arity98` = ?E18, `I94` = ?F18, `H95` = ?G18, `Before97` = ?H18, `New` = "\[\]", `Set` = set, `_#4` = ?I18, `Arity99` = ?J18, `_#5` = ?K18, `Arity100` = ?L18, `Next` = \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler), never hates(butler, Agatha), never hates(butler, Charles)\], `Met` = `met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles')))`, `M` = ?M18, `_#6` = ?N18, `Arity101` = ?O18, `_#7` = ?P18, `Arity102` = ?Q18, `_#8` = ?R18, `_#9` = ?S18, `Arity104` = ?T18, `I103` = ?U18, `Item103` = ?V18, `Ms0` = "\[\]", `All105` = all, `Item108` = ?W18, `_#10` = ?X18, `Arity110` = ?Y18, `I106` = ?Z18, `H107` = ?A19, `Before109` = ?B19, `Ms` = "\[\]"

- `univ(all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), ['all', never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- `univ(old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), ['old', struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `findall_sorted(O17, and(functor(all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), P17, Q17), struct('amounts:upto', Q17, R17), arg(R17, all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), S17), struct('cases:helps', S17, O17), univ(T17, ['c', ...O17]), findall(1, and(functor(T17, U17, V17), struct('amounts:upto', V17, W17), arg(W17, T17, X17), functor(old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), Y17, Z17), struct('amounts:upto', Z17, A18), arg(A18, old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), B18), identical(X17, B18)), [])), [])`
- `univ('all', ['all'])`
- `findall(C18, and(functor('all', D18, E18), struct('amounts:upto', E18, F18), arg(F18, 'all', C18), once(or(eq(F18, 1), and(is(G18, sub(F18, 1)), arg(G18, 'all', H18), not_identical(C18, H18))))), [])`
- `univ('set', ['set'])`
- `findall(S17, or(and(functor(old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), I18, J18), struct('amounts:upto', J18, R17), arg(R17, old(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), S17)), and(functor(all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), K18, L18), struct('amounts:upto', L18, R17), arg(R17, all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), S17))), [struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- `univ(met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), ['met', struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- `findall_sorted(M18, and(functor('set', N18, O18), struct('amounts:upto', O18, R17), arg(R17, 'set', O17), univ(T17, ['c', ...O17]), functor(T17, P18, Q18), struct('amounts:upto', Q18, W17), arg(W17, T17, X17), once(or(unify(X17, never(M18)), and(not_unify(X17, never(R18)), unify(M18, never(X17))))), findall(1, and(functor(met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), S18, T18), struct('amounts:upto', T18, U18), arg(U18, met(struct('$md:killed', 'butler'), never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:richer', 'butler')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), V18), identical(V18, M18)), [])), [])`
- `univ('all', ['all'])`
- `findall(W18, and(functor('all', X18, Y18), struct('amounts:upto', Y18, Z18), arg(Z18, 'all', W18), once(or(eq(Z18, 1), and(is(A19, sub(Z18, 1)), arg(A19, 'all', B19), not_identical(W18, B19))))), [])`
- cases:further("\[\]", \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler), never hates(butler, Agatha), never hates(butler, Charles)\], "\[\]", "\[\]")

### question 2(Charles)

Clause 15, line 72:

?who = Charles

- certain never killed(Charles)

### certain never killed(Charles)

Clause 64:

`A` = killed(Charles), `Cs` = \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\]

- cases:possible(killed(Charles))
- cases:relevant(never killed(Charles), \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\])
- cases:solve(\[\[killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\], none)

### cases:relevant(never killed(Charles), \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\])

Clause 47:

`L` = never killed(Charles), `Cs` = \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\], `M` = killed(Charles), `_#0` = ?C19

- `once(or(unify(never(struct('$md:killed', 'Charles')), never(struct('$md:killed', 'Charles'))), and(not_unify(never(struct('$md:killed', 'Charles')), never(C19)), unify(struct('$md:killed', 'Charles'), never(never(struct('$md:killed', 'Charles')))))))`
- cases:gather(\[never killed(Charles)\], \[killed(Charles)\], \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\])

### cases:gather(\[never killed(Charles)\], \[killed(Charles)\], \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\])

Clause 48:

`Ls` = \[never killed(Charles)\], `Seen` = \[killed(Charles)\], `Cs` = \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\], `All` = `all(never(struct('$md:killed', 'Charles')))`, `Old` = `old(struct('$md:killed', 'Charles'))`, `C` = ?D19, `_#0` = ?E19, `Arity90` = ?F19, `I` = ?G19, `L` = ?H19, `D` = ?I19, `_#1` = ?J19, `Arity91` = ?K19, `J` = ?L19, `K` = ?M19, `_#2` = ?N19, `Arity92` = ?O19, `H` = ?P19, `S` = ?Q19, `Cs0` = \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\]\], `All93` = `all([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))])`, `Item96` = ?R19, `_#3` = ?S19, `Arity98` = ?T19, `I94` = ?U19, `H95` = ?V19, `Before97` = ?W19, `New` = \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\]\], `Set` = `set([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))])`, `_#4` = ?X19, `Arity99` = ?Y19, `_#5` = ?Z19, `Arity100` = ?A20, `Next` = \[killed(Charles), never killed(Charles)\], `Met` = `met(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')))`, `M` = ?B20, `_#6` = ?C20, `Arity101` = ?D20, `_#7` = ?E20, `Arity102` = ?F20, `_#8` = ?G20, `_#9` = ?H20, `Arity104` = ?I20, `I103` = ?J20, `Item103` = ?K20, `Ms0` = \[richer(Charles), never hates(Charles, Agatha)\], `All105` = `all(struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha')))`, `Item108` = ?L20, `_#10` = ?M20, `Arity110` = ?N20, `I106` = ?O20, `H107` = ?P20, `Before109` = ?Q20, `Ms` = \[richer(Charles), never hates(Charles, Agatha)\]

- `univ(all(never(struct('$md:killed', 'Charles'))), ['all', never(struct('$md:killed', 'Charles'))])`
- `univ(old(struct('$md:killed', 'Charles')), ['old', struct('$md:killed', 'Charles')])`
- `findall_sorted(D19, and(functor(all(never(struct('$md:killed', 'Charles'))), E19, F19), struct('amounts:upto', F19, G19), arg(G19, all(never(struct('$md:killed', 'Charles'))), H19), struct('cases:helps', H19, D19), univ(I19, ['c', ...D19]), findall(1, and(functor(I19, J19, K19), struct('amounts:upto', K19, L19), arg(L19, I19, M19), functor(old(struct('$md:killed', 'Charles')), N19, O19), struct('amounts:upto', O19, P19), arg(P19, old(struct('$md:killed', 'Charles')), Q19), identical(M19, Q19)), [])), [[never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]])`
- `univ(all([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), ['all', [never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]])`
- `findall(R19, and(functor(all([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), S19, T19), struct('amounts:upto', T19, U19), arg(U19, all([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), R19), once(or(eq(U19, 1), and(is(V19, sub(U19, 1)), arg(V19, all([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), W19), not_identical(R19, W19))))), [[never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]])`
- `univ(set([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), ['set', [never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]])`
- `findall(H19, or(and(functor(old(struct('$md:killed', 'Charles')), X19, Y19), struct('amounts:upto', Y19, G19), arg(G19, old(struct('$md:killed', 'Charles')), H19)), and(functor(all(never(struct('$md:killed', 'Charles'))), Z19, A20), struct('amounts:upto', A20, G19), arg(G19, all(never(struct('$md:killed', 'Charles'))), H19))), [struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles'))])`
- `univ(met(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles'))), ['met', struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles'))])`
- `findall_sorted(B20, and(functor(set([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), C20, D20), struct('amounts:upto', D20, G19), arg(G19, set([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), D19), univ(I19, ['c', ...D19]), functor(I19, E20, F20), struct('amounts:upto', F20, L19), arg(L19, I19, M19), once(or(unify(M19, never(B20)), and(not_unify(M19, never(G20)), unify(B20, never(M19))))), findall(1, and(functor(met(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles'))), H20, I20), struct('amounts:upto', I20, J20), arg(J20, met(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles'))), K20), identical(K20, B20)), [])), [struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))])`
- `univ(all(struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), ['all', struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))])`
- `findall(L20, and(functor(all(struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), M20, N20), struct('amounts:upto', N20, O20), arg(O20, all(struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), L20), once(or(eq(O20, 1), and(is(P20, sub(O20, 1)), arg(P20, all(struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), Q20), not_identical(L20, Q20))))), [struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))])`
- cases:further(\[richer(Charles), never hates(Charles, Agatha)\], \[killed(Charles), never killed(Charles)\], \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\]\], \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\])

### cases:further(\[richer(Charles), never hates(Charles, Agatha)\], \[killed(Charles), never killed(Charles)\], \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\]\], \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\])

Clause 50:

`L` = richer(Charles), `Ls` = \[never hates(Charles, Agatha)\], `Seen` = \[killed(Charles), never killed(Charles)\], `New` = \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\]\], `Cs` = \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\], `Rest` = \[\[never hates(Charles, Agatha)\]\], `Set` = `set([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))])`, `More` = `more([never(struct('$md:hates', 'Charles', 'Agatha'))])`, `C` = ?R20, `_#0` = ?S20, `Arity111` = ?T20, `I` = ?U20, `_#1` = ?V20, `Arity112` = ?W20

- cases:gather(\[richer(Charles), never hates(Charles, Agatha)\], \[killed(Charles), never killed(Charles)\], \[\[never hates(Charles, Agatha)\]\])
- `univ(set([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), ['set', [never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]])`
- `univ(more([never(struct('$md:hates', 'Charles', 'Agatha'))]), ['more', [never(struct('$md:hates', 'Charles', 'Agatha'))]])`
- `findall(R20, or(and(functor(set([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), S20, T20), struct('amounts:upto', T20, U20), arg(U20, set([never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))]), R20)), and(functor(more([never(struct('$md:hates', 'Charles', 'Agatha'))]), V20, W20), struct('amounts:upto', W20, U20), arg(U20, more([never(struct('$md:hates', 'Charles', 'Agatha'))]), R20))), [[never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))], [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))], [never(struct('$md:hates', 'Charles', 'Agatha'))]])`

### cases:gather(\[richer(Charles), never hates(Charles, Agatha)\], \[killed(Charles), never killed(Charles)\], \[\[never hates(Charles, Agatha)\]\])

Clause 48:

`Ls` = \[richer(Charles), never hates(Charles, Agatha)\], `Seen` = \[killed(Charles), never killed(Charles)\], `Cs` = \[\[never hates(Charles, Agatha)\]\], `All` = `all(struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha')))`, `Old` = `old(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')))`, `C` = ?X20, `_#0` = ?Y20, `Arity90` = ?Z20, `I` = ?A21, `L` = ?B21, `D` = ?C21, `_#1` = ?D21, `Arity91` = ?E21, `J` = ?F21, `K` = ?G21, `_#2` = ?H21, `Arity92` = ?I21, `H` = ?J21, `S` = ?K21, `Cs0` = \[\[never hates(Charles, Agatha)\]\], `All93` = `all([never(struct('$md:hates', 'Charles', 'Agatha'))])`, `Item96` = ?L21, `_#3` = ?M21, `Arity98` = ?N21, `I94` = ?O21, `H95` = ?P21, `Before97` = ?Q21, `New` = \[\[never hates(Charles, Agatha)\]\], `Set` = `set([never(struct('$md:hates', 'Charles', 'Agatha'))])`, `_#4` = ?R21, `Arity99` = ?S21, `_#5` = ?T21, `Arity100` = ?U21, `Next` = \[killed(Charles), never killed(Charles), richer(Charles), never hates(Charles, Agatha)\], `Met` = `met(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha')))`, `M` = ?V21, `_#6` = ?W21, `Arity101` = ?X21, `_#7` = ?Y21, `Arity102` = ?Z21, `_#8` = ?A22, `_#9` = ?B22, `Arity104` = ?C22, `I103` = ?D22, `Item103` = ?E22, `Ms0` = \[hates(Charles, Agatha)\], `All105` = `all(struct('$md:hates', 'Charles', 'Agatha'))`, `Item108` = ?F22, `_#10` = ?G22, `Arity110` = ?H22, `I106` = ?I22, `H107` = ?J22, `Before109` = ?K22, `Ms` = \[hates(Charles, Agatha)\]

- `univ(all(struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), ['all', struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))])`
- `univ(old(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles'))), ['old', struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles'))])`
- `findall_sorted(X20, and(functor(all(struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), Y20, Z20), struct('amounts:upto', Z20, A21), arg(A21, all(struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), B21), struct('cases:helps', B21, X20), univ(C21, ['c', ...X20]), findall(1, and(functor(C21, D21, E21), struct('amounts:upto', E21, F21), arg(F21, C21, G21), functor(old(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles'))), H21, I21), struct('amounts:upto', I21, J21), arg(J21, old(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles'))), K21), identical(G21, K21)), [])), [[never(struct('$md:hates', 'Charles', 'Agatha'))]])`
- `univ(all([never(struct('$md:hates', 'Charles', 'Agatha'))]), ['all', [never(struct('$md:hates', 'Charles', 'Agatha'))]])`
- `findall(L21, and(functor(all([never(struct('$md:hates', 'Charles', 'Agatha'))]), M21, N21), struct('amounts:upto', N21, O21), arg(O21, all([never(struct('$md:hates', 'Charles', 'Agatha'))]), L21), once(or(eq(O21, 1), and(is(P21, sub(O21, 1)), arg(P21, all([never(struct('$md:hates', 'Charles', 'Agatha'))]), Q21), not_identical(L21, Q21))))), [[never(struct('$md:hates', 'Charles', 'Agatha'))]])`
- `univ(set([never(struct('$md:hates', 'Charles', 'Agatha'))]), ['set', [never(struct('$md:hates', 'Charles', 'Agatha'))]])`
- `findall(B21, or(and(functor(old(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles'))), R21, S21), struct('amounts:upto', S21, A21), arg(A21, old(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles'))), B21)), and(functor(all(struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), T21, U21), struct('amounts:upto', U21, A21), arg(A21, all(struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), B21))), [struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))])`
- `univ(met(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), ['met', struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))])`
- `findall_sorted(V21, and(functor(set([never(struct('$md:hates', 'Charles', 'Agatha'))]), W21, X21), struct('amounts:upto', X21, A21), arg(A21, set([never(struct('$md:hates', 'Charles', 'Agatha'))]), X20), univ(C21, ['c', ...X20]), functor(C21, Y21, Z21), struct('amounts:upto', Z21, F21), arg(F21, C21, G21), once(or(unify(G21, never(V21)), and(not_unify(G21, never(A22)), unify(V21, never(G21))))), findall(1, and(functor(met(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), B22, C22), struct('amounts:upto', C22, D22), arg(D22, met(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), E22), identical(E22, V21)), [])), [struct('$md:hates', 'Charles', 'Agatha')])`
- `univ(all(struct('$md:hates', 'Charles', 'Agatha')), ['all', struct('$md:hates', 'Charles', 'Agatha')])`
- `findall(F22, and(functor(all(struct('$md:hates', 'Charles', 'Agatha')), G22, H22), struct('amounts:upto', H22, I22), arg(I22, all(struct('$md:hates', 'Charles', 'Agatha')), F22), once(or(eq(I22, 1), and(is(J22, sub(I22, 1)), arg(J22, all(struct('$md:hates', 'Charles', 'Agatha')), K22), not_identical(F22, K22))))), [struct('$md:hates', 'Charles', 'Agatha')])`
- cases:further(\[hates(Charles, Agatha)\], \[killed(Charles), never killed(Charles), richer(Charles), never hates(Charles, Agatha)\], \[\[never hates(Charles, Agatha)\]\], \[\[never hates(Charles, Agatha)\]\])

### cases:further(\[hates(Charles, Agatha)\], \[killed(Charles), never killed(Charles), richer(Charles), never hates(Charles, Agatha)\], \[\[never hates(Charles, Agatha)\]\], \[\[never hates(Charles, Agatha)\]\])

Clause 50:

`L` = hates(Charles, Agatha), `Ls` = "\[\]", `Seen` = \[killed(Charles), never killed(Charles), richer(Charles), never hates(Charles, Agatha)\], `New` = \[\[never hates(Charles, Agatha)\]\], `Cs` = \[\[never hates(Charles, Agatha)\]\], `Rest` = "\[\]", `Set` = `set([never(struct('$md:hates', 'Charles', 'Agatha'))])`, `More` = more, `C` = ?L22, `_#0` = ?M22, `Arity111` = ?N22, `I` = ?O22, `_#1` = ?P22, `Arity112` = ?Q22

- cases:gather(\[hates(Charles, Agatha)\], \[killed(Charles), never killed(Charles), richer(Charles), never hates(Charles, Agatha)\], "\[\]")
- `univ(set([never(struct('$md:hates', 'Charles', 'Agatha'))]), ['set', [never(struct('$md:hates', 'Charles', 'Agatha'))]])`
- `univ('more', ['more'])`
- `findall(L22, or(and(functor(set([never(struct('$md:hates', 'Charles', 'Agatha'))]), M22, N22), struct('amounts:upto', N22, O22), arg(O22, set([never(struct('$md:hates', 'Charles', 'Agatha'))]), L22)), and(functor('more', P22, Q22), struct('amounts:upto', Q22, O22), arg(O22, 'more', L22))), [[never(struct('$md:hates', 'Charles', 'Agatha'))]])`

### cases:gather(\[hates(Charles, Agatha)\], \[killed(Charles), never killed(Charles), richer(Charles), never hates(Charles, Agatha)\], "\[\]")

Clause 48:

`Ls` = \[hates(Charles, Agatha)\], `Seen` = \[killed(Charles), never killed(Charles), richer(Charles), never hates(Charles, Agatha)\], `Cs` = "\[\]", `All` = `all(struct('$md:hates', 'Charles', 'Agatha'))`, `Old` = `old(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha')))`, `C` = ?R22, `_#0` = ?S22, `Arity90` = ?T22, `I` = ?U22, `L` = ?V22, `D` = ?W22, `_#1` = ?X22, `Arity91` = ?Y22, `J` = ?Z22, `K` = ?A23, `_#2` = ?B23, `Arity92` = ?C23, `H` = ?D23, `S` = ?E23, `Cs0` = "\[\]", `All93` = all, `Item96` = ?F23, `_#3` = ?G23, `Arity98` = ?H23, `I94` = ?I23, `H95` = ?J23, `Before97` = ?K23, `New` = "\[\]", `Set` = set, `_#4` = ?L23, `Arity99` = ?M23, `_#5` = ?N23, `Arity100` = ?O23, `Next` = \[killed(Charles), never killed(Charles), richer(Charles), never hates(Charles, Agatha), hates(Charles, Agatha)\], `Met` = `met(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha')), struct('$md:hates', 'Charles', 'Agatha'))`, `M` = ?P23, `_#6` = ?Q23, `Arity101` = ?R23, `_#7` = ?S23, `Arity102` = ?T23, `_#8` = ?U23, `_#9` = ?V23, `Arity104` = ?W23, `I103` = ?X23, `Item103` = ?Y23, `Ms0` = "\[\]", `All105` = all, `Item108` = ?Z23, `_#10` = ?A24, `Arity110` = ?B24, `I106` = ?C24, `H107` = ?D24, `Before109` = ?E24, `Ms` = "\[\]"

- `univ(all(struct('$md:hates', 'Charles', 'Agatha')), ['all', struct('$md:hates', 'Charles', 'Agatha')])`
- `univ(old(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), ['old', struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))])`
- `findall_sorted(R22, and(functor(all(struct('$md:hates', 'Charles', 'Agatha')), S22, T22), struct('amounts:upto', T22, U22), arg(U22, all(struct('$md:hates', 'Charles', 'Agatha')), V22), struct('cases:helps', V22, R22), univ(W22, ['c', ...R22]), findall(1, and(functor(W22, X22, Y22), struct('amounts:upto', Y22, Z22), arg(Z22, W22, A23), functor(old(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), B23, C23), struct('amounts:upto', C23, D23), arg(D23, old(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), E23), identical(A23, E23)), [])), [])`
- `univ('all', ['all'])`
- `findall(F23, and(functor('all', G23, H23), struct('amounts:upto', H23, I23), arg(I23, 'all', F23), once(or(eq(I23, 1), and(is(J23, sub(I23, 1)), arg(J23, 'all', K23), not_identical(F23, K23))))), [])`
- `univ('set', ['set'])`
- `findall(V22, or(and(functor(old(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), L23, M23), struct('amounts:upto', M23, U22), arg(U22, old(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha'))), V22)), and(functor(all(struct('$md:hates', 'Charles', 'Agatha')), N23, O23), struct('amounts:upto', O23, U22), arg(U22, all(struct('$md:hates', 'Charles', 'Agatha')), V22))), [struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha')), struct('$md:hates', 'Charles', 'Agatha')])`
- `univ(met(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha')), struct('$md:hates', 'Charles', 'Agatha')), ['met', struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha')), struct('$md:hates', 'Charles', 'Agatha')])`
- `findall_sorted(P23, and(functor('set', Q23, R23), struct('amounts:upto', R23, U22), arg(U22, 'set', R22), univ(W22, ['c', ...R22]), functor(W22, S23, T23), struct('amounts:upto', T23, Z22), arg(Z22, W22, A23), once(or(unify(A23, never(P23)), and(not_unify(A23, never(U23)), unify(P23, never(A23))))), findall(1, and(functor(met(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha')), struct('$md:hates', 'Charles', 'Agatha')), V23, W23), struct('amounts:upto', W23, X23), arg(X23, met(struct('$md:killed', 'Charles'), never(struct('$md:killed', 'Charles')), struct('$md:richer', 'Charles'), never(struct('$md:hates', 'Charles', 'Agatha')), struct('$md:hates', 'Charles', 'Agatha')), Y23), identical(Y23, P23)), [])), [])`
- `univ('all', ['all'])`
- `findall(Z23, and(functor('all', A24, B24), struct('amounts:upto', B24, C24), arg(C24, 'all', Z23), once(or(eq(C24, 1), and(is(D24, sub(C24, 1)), arg(D24, 'all', E24), not_identical(Z23, E24))))), [])`
- cases:further("\[\]", \[killed(Charles), never killed(Charles), richer(Charles), never hates(Charles, Agatha), hates(Charles, Agatha)\], "\[\]", "\[\]")

### question 3(butler)

Clause 17, line 73:

?who = butler

- certain richer(butler)

### certain richer(butler)

Clause 63:

`A` = richer(butler), `Cs` = \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\]

- cases:possible(richer(butler))
- cases:relevant(richer(butler), \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])
- cases:solve(\[\[never richer(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], none)

### cases:relevant(richer(butler), \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 47:

`L` = richer(butler), `Cs` = \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `M` = never richer(butler), `_#0` = ?F24

- `once(or(unify(struct('$md:richer', 'butler'), never(never(struct('$md:richer', 'butler')))), and(not_unify(struct('$md:richer', 'butler'), never(F24)), unify(never(struct('$md:richer', 'butler')), never(struct('$md:richer', 'butler'))))))`
- cases:gather(\[richer(butler)\], \[never richer(butler)\], \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[richer(butler)\], \[never richer(butler)\], \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 48:

`Ls` = \[richer(butler)\], `Seen` = \[never richer(butler)\], `Cs` = \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `All` = `all(struct('$md:richer', 'butler'))`, `Old` = `old(never(struct('$md:richer', 'butler')))`, `C` = ?G24, `_#0` = ?H24, `Arity90` = ?I24, `I` = ?J24, `L` = ?K24, `D` = ?L24, `_#1` = ?M24, `Arity91` = ?N24, `J` = ?O24, `K` = ?P24, `_#2` = ?Q24, `Arity92` = ?R24, `H` = ?S24, `S` = ?T24, `Cs0` = \[\[richer(butler), hates(butler, butler)\]\], `All93` = `all([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')])`, `Item96` = ?U24, `_#3` = ?V24, `Arity98` = ?W24, `I94` = ?X24, `H95` = ?Y24, `Before97` = ?Z24, `New` = \[\[richer(butler), hates(butler, butler)\]\], `Set` = `set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')])`, `_#4` = ?A25, `Arity99` = ?B25, `_#5` = ?C25, `Arity100` = ?D25, `Next` = \[never richer(butler), richer(butler)\], `Met` = `met(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'))`, `M` = ?E25, `_#6` = ?F25, `Arity101` = ?G25, `_#7` = ?H25, `Arity102` = ?I25, `_#8` = ?J25, `_#9` = ?K25, `Arity104` = ?L25, `I103` = ?M25, `Item103` = ?N25, `Ms0` = \[never hates(butler, butler)\], `All105` = `all(never(struct('$md:hates', 'butler', 'butler')))`, `Item108` = ?O25, `_#10` = ?P25, `Arity110` = ?Q25, `I106` = ?R25, `H107` = ?S25, `Before109` = ?T25, `Ms` = \[never hates(butler, butler)\]

- `univ(all(struct('$md:richer', 'butler')), ['all', struct('$md:richer', 'butler')])`
- `univ(old(never(struct('$md:richer', 'butler'))), ['old', never(struct('$md:richer', 'butler'))])`
- `findall_sorted(G24, and(functor(all(struct('$md:richer', 'butler')), H24, I24), struct('amounts:upto', I24, J24), arg(J24, all(struct('$md:richer', 'butler')), K24), struct('cases:helps', K24, G24), univ(L24, ['c', ...G24]), findall(1, and(functor(L24, M24, N24), struct('amounts:upto', N24, O24), arg(O24, L24, P24), functor(old(never(struct('$md:richer', 'butler'))), Q24, R24), struct('amounts:upto', R24, S24), arg(S24, old(never(struct('$md:richer', 'butler'))), T24), identical(P24, T24)), [])), [[struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]])`
- `univ(all([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), ['all', [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]])`
- `findall(U24, and(functor(all([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), V24, W24), struct('amounts:upto', W24, X24), arg(X24, all([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), U24), once(or(eq(X24, 1), and(is(Y24, sub(X24, 1)), arg(Y24, all([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), Z24), not_identical(U24, Z24))))), [[struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]])`
- `univ(set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), ['set', [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]])`
- `findall(K24, or(and(functor(old(never(struct('$md:richer', 'butler'))), A25, B25), struct('amounts:upto', B25, J24), arg(J24, old(never(struct('$md:richer', 'butler'))), K24)), and(functor(all(struct('$md:richer', 'butler')), C25, D25), struct('amounts:upto', D25, J24), arg(J24, all(struct('$md:richer', 'butler')), K24))), [never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler')])`
- `univ(met(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler')), ['met', never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler')])`
- `findall_sorted(E25, and(functor(set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), F25, G25), struct('amounts:upto', G25, J24), arg(J24, set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), G24), univ(L24, ['c', ...G24]), functor(L24, H25, I25), struct('amounts:upto', I25, O24), arg(O24, L24, P24), once(or(unify(P24, never(E25)), and(not_unify(P24, never(J25)), unify(E25, never(P24))))), findall(1, and(functor(met(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler')), K25, L25), struct('amounts:upto', L25, M25), arg(M25, met(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler')), N25), identical(N25, E25)), [])), [never(struct('$md:hates', 'butler', 'butler'))])`
- `univ(all(never(struct('$md:hates', 'butler', 'butler'))), ['all', never(struct('$md:hates', 'butler', 'butler'))])`
- `findall(O25, and(functor(all(never(struct('$md:hates', 'butler', 'butler'))), P25, Q25), struct('amounts:upto', Q25, R25), arg(R25, all(never(struct('$md:hates', 'butler', 'butler'))), O25), once(or(eq(R25, 1), and(is(S25, sub(R25, 1)), arg(S25, all(never(struct('$md:hates', 'butler', 'butler'))), T25), not_identical(O25, T25))))), [never(struct('$md:hates', 'butler', 'butler'))])`
- cases:further(\[never hates(butler, butler)\], \[never richer(butler), richer(butler)\], \[\[richer(butler), hates(butler, butler)\]\], \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[never hates(butler, butler)\], \[never richer(butler), richer(butler)\], \[\[richer(butler), hates(butler, butler)\]\], \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 50:

`L` = never hates(butler, butler), `Ls` = "\[\]", `Seen` = \[never richer(butler), richer(butler)\], `New` = \[\[richer(butler), hates(butler, butler)\]\], `Cs` = \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Rest` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Set` = `set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')])`, `More` = `more([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `C` = ?U25, `_#0` = ?V25, `Arity111` = ?W25, `I` = ?X25, `_#1` = ?Y25, `Arity112` = ?Z25

- cases:gather(\[never hates(butler, butler)\], \[never richer(butler), richer(butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])
- `univ(set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), ['set', [struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]])`
- `univ(more([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['more', [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `findall(U25, or(and(functor(set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), V25, W25), struct('amounts:upto', W25, X25), arg(X25, set([struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')]), U25)), and(functor(more([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), Y25, Z25), struct('amounts:upto', Z25, X25), arg(X25, more([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), U25))), [[struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')], [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`

### cases:gather(\[never hates(butler, butler)\], \[never richer(butler), richer(butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 48:

`Ls` = \[never hates(butler, butler)\], `Seen` = \[never richer(butler), richer(butler)\], `Cs` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `All` = `all(never(struct('$md:hates', 'butler', 'butler')))`, `Old` = `old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'))`, `C` = ?A26, `_#0` = ?B26, `Arity90` = ?C26, `I` = ?D26, `L` = ?E26, `D` = ?F26, `_#1` = ?G26, `Arity91` = ?H26, `J` = ?I26, `K` = ?J26, `_#2` = ?K26, `Arity92` = ?L26, `H` = ?M26, `S` = ?N26, `Cs0` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], `All93` = `all([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))])`, `Item96` = ?O26, `_#3` = ?P26, `Arity98` = ?Q26, `I94` = ?R26, `H95` = ?S26, `Before97` = ?T26, `New` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], `Set` = `set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))])`, `_#4` = ?U26, `Arity99` = ?V26, `_#5` = ?W26, `Arity100` = ?X26, `Next` = \[never richer(butler), richer(butler), never hates(butler, butler)\], `Met` = `met(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')))`, `M` = ?Y26, `_#6` = ?Z26, `Arity101` = ?A27, `_#7` = ?B27, `Arity102` = ?C27, `_#8` = ?D27, `_#9` = ?E27, `Arity104` = ?F27, `I103` = ?G27, `Item103` = ?H27, `Ms0` = \[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], `All105` = `all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'))`, `Item108` = ?I27, `_#10` = ?J27, `Arity110` = ?K27, `I106` = ?L27, `H107` = ?M27, `Before109` = ?N27, `Ms` = \[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\]

- `univ(all(never(struct('$md:hates', 'butler', 'butler'))), ['all', never(struct('$md:hates', 'butler', 'butler'))])`
- `univ(old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler')), ['old', never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler')])`
- `findall_sorted(A26, and(functor(all(never(struct('$md:hates', 'butler', 'butler'))), B26, C26), struct('amounts:upto', C26, D26), arg(D26, all(never(struct('$md:hates', 'butler', 'butler'))), E26), struct('cases:helps', E26, A26), univ(F26, ['c', ...A26]), findall(1, and(functor(F26, G26, H26), struct('amounts:upto', H26, I26), arg(I26, F26, J26), functor(old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler')), K26, L26), struct('amounts:upto', L26, M26), arg(M26, old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler')), N26), identical(J26, N26)), [])), [[never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]])`
- `univ(all([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), ['all', [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]])`
- `findall(O26, and(functor(all([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), P26, Q26), struct('amounts:upto', Q26, R26), arg(R26, all([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), O26), once(or(eq(R26, 1), and(is(S26, sub(R26, 1)), arg(S26, all([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), T26), not_identical(O26, T26))))), [[never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]])`
- `univ(set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), ['set', [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]])`
- `findall(E26, or(and(functor(old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler')), U26, V26), struct('amounts:upto', V26, D26), arg(D26, old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler')), E26)), and(functor(all(never(struct('$md:hates', 'butler', 'butler'))), W26, X26), struct('amounts:upto', X26, D26), arg(D26, all(never(struct('$md:hates', 'butler', 'butler'))), E26))), [never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler'))])`
- `univ(met(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler'))), ['met', never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler'))])`
- `findall_sorted(Y26, and(functor(set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), Z26, A27), struct('amounts:upto', A27, D26), arg(D26, set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), A26), univ(F26, ['c', ...A26]), functor(F26, B27, C27), struct('amounts:upto', C27, I26), arg(I26, F26, J26), once(or(unify(J26, never(Y26)), and(not_unify(J26, never(D27)), unify(Y26, never(J26))))), findall(1, and(functor(met(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler'))), E27, F27), struct('amounts:upto', F27, G27), arg(G27, met(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler'))), H27), identical(H27, Y26)), [])), [struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `univ(all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), ['all', struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `findall(I27, and(functor(all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), J27, K27), struct('amounts:upto', K27, L27), arg(L27, all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), I27), once(or(eq(L27, 1), and(is(M27, sub(L27, 1)), arg(M27, all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), N27), not_identical(I27, N27))))), [struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- cases:further(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never richer(butler), richer(butler), never hates(butler, butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never richer(butler), richer(butler), never hates(butler, butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 50:

`L` = hates(butler, Agatha), `Ls` = \[hates(butler, Charles), hates(butler, butler)\], `Seen` = \[never richer(butler), richer(butler), never hates(butler, butler)\], `New` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], `Cs` = \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Rest` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Set` = `set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))])`, `More` = `more([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `C` = ?O27, `_#0` = ?P27, `Arity111` = ?Q27, `I` = ?R27, `_#1` = ?S27, `Arity112` = ?T27

- cases:gather(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never richer(butler), richer(butler), never hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])
- `univ(set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), ['set', [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]])`
- `univ(more([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['more', [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `findall(O27, or(and(functor(set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), P27, Q27), struct('amounts:upto', Q27, R27), arg(R27, set([never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))]), O27)), and(functor(more([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), S27, T27), struct('amounts:upto', T27, R27), arg(R27, more([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), O27))), [[never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))], [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`

### cases:gather(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never richer(butler), richer(butler), never hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 48:

`Ls` = \[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], `Seen` = \[never richer(butler), richer(butler), never hates(butler, butler)\], `Cs` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `All` = `all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'))`, `Old` = `old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')))`, `C` = ?U27, `_#0` = ?V27, `Arity90` = ?W27, `I` = ?X27, `L` = ?Y27, `D` = ?Z27, `_#1` = ?A28, `Arity91` = ?B28, `J` = ?C28, `K` = ?D28, `_#2` = ?E28, `Arity92` = ?F28, `H` = ?G28, `S` = ?H28, `Cs0` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `All93` = `all([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `Item96` = ?I28, `_#3` = ?J28, `Arity98` = ?K28, `I94` = ?L28, `H95` = ?M28, `Before97` = ?N28, `New` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Set` = `set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `_#4` = ?O28, `Arity99` = ?P28, `_#5` = ?Q28, `Arity100` = ?R28, `Next` = \[never richer(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], `Met` = `met(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'))`, `M` = ?S28, `_#6` = ?T28, `Arity101` = ?U28, `_#7` = ?V28, `Arity102` = ?W28, `_#8` = ?X28, `_#9` = ?Y28, `Arity104` = ?Z28, `I103` = ?A29, `Item103` = ?B29, `Ms0` = \[never hates(butler, Agatha), never hates(butler, Charles)\], `All105` = `all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles')))`, `Item108` = ?C29, `_#10` = ?D29, `Arity110` = ?E29, `I106` = ?F29, `H107` = ?G29, `Before109` = ?H29, `Ms` = \[never hates(butler, Agatha), never hates(butler, Charles)\]

- `univ(all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), ['all', struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `univ(old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler'))), ['old', never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler'))])`
- `findall_sorted(U27, and(functor(all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), V27, W27), struct('amounts:upto', W27, X27), arg(X27, all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), Y27), struct('cases:helps', Y27, U27), univ(Z27, ['c', ...U27]), findall(1, and(functor(Z27, A28, B28), struct('amounts:upto', B28, C28), arg(C28, Z27, D28), functor(old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler'))), E28, F28), struct('amounts:upto', F28, G28), arg(G28, old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler'))), H28), identical(D28, H28)), [])), [[struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `univ(all([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['all', [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `findall(I28, and(functor(all([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), J28, K28), struct('amounts:upto', K28, L28), arg(L28, all([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), I28), once(or(eq(L28, 1), and(is(M28, sub(L28, 1)), arg(M28, all([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), N28), not_identical(I28, N28))))), [[struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `univ(set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['set', [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `findall(Y27, or(and(functor(old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler'))), O28, P28), struct('amounts:upto', P28, X27), arg(X27, old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler'))), Y27)), and(functor(all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), Q28, R28), struct('amounts:upto', R28, X27), arg(X27, all(struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), Y27))), [never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `univ(met(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), ['met', never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `findall_sorted(S28, and(functor(set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), T28, U28), struct('amounts:upto', U28, X27), arg(X27, set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), U27), univ(Z27, ['c', ...U27]), functor(Z27, V28, W28), struct('amounts:upto', W28, C28), arg(C28, Z27, D28), once(or(unify(D28, never(S28)), and(not_unify(D28, never(X28)), unify(S28, never(D28))))), findall(1, and(functor(met(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), Y28, Z28), struct('amounts:upto', Z28, A29), arg(A29, met(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), B29), identical(B29, S28)), [])), [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- `univ(all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), ['all', never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- `findall(C29, and(functor(all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), D29, E29), struct('amounts:upto', E29, F29), arg(F29, all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), C29), once(or(eq(F29, 1), and(is(G29, sub(F29, 1)), arg(G29, all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), H29), not_identical(C29, H29))))), [never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- cases:further(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never richer(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never richer(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

Clause 50:

`L` = never hates(butler, Agatha), `Ls` = \[never hates(butler, Charles)\], `Seen` = \[never richer(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], `New` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Cs` = \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], `Rest` = "\[\]", `Set` = `set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')])`, `More` = more, `C` = ?I29, `_#0` = ?J29, `Arity111` = ?K29, `I` = ?L29, `_#1` = ?M29, `Arity112` = ?N29

- cases:gather(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never richer(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], "\[\]")
- `univ(set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), ['set', [struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`
- `univ('more', ['more'])`
- `findall(I29, or(and(functor(set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), J29, K29), struct('amounts:upto', K29, L29), arg(L29, set([struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]), I29)), and(functor('more', M29, N29), struct('amounts:upto', N29, L29), arg(L29, 'more', I29))), [[struct('$md:hates', 'butler', 'Agatha')], [struct('$md:hates', 'butler', 'Charles')]])`

### cases:gather(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never richer(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], "\[\]")

Clause 48:

`Ls` = \[never hates(butler, Agatha), never hates(butler, Charles)\], `Seen` = \[never richer(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], `Cs` = "\[\]", `All` = `all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles')))`, `Old` = `old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'))`, `C` = ?O29, `_#0` = ?P29, `Arity90` = ?Q29, `I` = ?R29, `L` = ?S29, `D` = ?T29, `_#1` = ?U29, `Arity91` = ?V29, `J` = ?W29, `K` = ?X29, `_#2` = ?Y29, `Arity92` = ?Z29, `H` = ?A30, `S` = ?B30, `Cs0` = "\[\]", `All93` = all, `Item96` = ?C30, `_#3` = ?D30, `Arity98` = ?E30, `I94` = ?F30, `H95` = ?G30, `Before97` = ?H30, `New` = "\[\]", `Set` = set, `_#4` = ?I30, `Arity99` = ?J30, `_#5` = ?K30, `Arity100` = ?L30, `Next` = \[never richer(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler), never hates(butler, Agatha), never hates(butler, Charles)\], `Met` = `met(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles')))`, `M` = ?M30, `_#6` = ?N30, `Arity101` = ?O30, `_#7` = ?P30, `Arity102` = ?Q30, `_#8` = ?R30, `_#9` = ?S30, `Arity104` = ?T30, `I103` = ?U30, `Item103` = ?V30, `Ms0` = "\[\]", `All105` = all, `Item108` = ?W30, `_#10` = ?X30, `Arity110` = ?Y30, `I106` = ?Z30, `H107` = ?A31, `Before109` = ?B31, `Ms` = "\[\]"

- `univ(all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), ['all', never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- `univ(old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), ['old', never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')])`
- `findall_sorted(O29, and(functor(all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), P29, Q29), struct('amounts:upto', Q29, R29), arg(R29, all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), S29), struct('cases:helps', S29, O29), univ(T29, ['c', ...O29]), findall(1, and(functor(T29, U29, V29), struct('amounts:upto', V29, W29), arg(W29, T29, X29), functor(old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), Y29, Z29), struct('amounts:upto', Z29, A30), arg(A30, old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), B30), identical(X29, B30)), [])), [])`
- `univ('all', ['all'])`
- `findall(C30, and(functor('all', D30, E30), struct('amounts:upto', E30, F30), arg(F30, 'all', C30), once(or(eq(F30, 1), and(is(G30, sub(F30, 1)), arg(G30, 'all', H30), not_identical(C30, H30))))), [])`
- `univ('set', ['set'])`
- `findall(S29, or(and(functor(old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), I30, J30), struct('amounts:upto', J30, R29), arg(R29, old(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler')), S29)), and(functor(all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), K30, L30), struct('amounts:upto', L30, R29), arg(R29, all(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), S29))), [never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- `univ(met(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), ['met', never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))])`
- `findall_sorted(M30, and(functor('set', N30, O30), struct('amounts:upto', O30, R29), arg(R29, 'set', O29), univ(T29, ['c', ...O29]), functor(T29, P30, Q30), struct('amounts:upto', Q30, W29), arg(W29, T29, X29), once(or(unify(X29, never(M30)), and(not_unify(X29, never(R30)), unify(M30, never(X29))))), findall(1, and(functor(met(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), S30, T30), struct('amounts:upto', T30, U30), arg(U30, met(never(struct('$md:richer', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), struct('$md:hates', 'butler', 'Charles'), struct('$md:hates', 'butler', 'butler'), never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Charles'))), V30), identical(V30, M30)), [])), [])`
- `univ('all', ['all'])`
- `findall(W30, and(functor('all', X30, Y30), struct('amounts:upto', Y30, Z30), arg(Z30, 'all', W30), once(or(eq(Z30, 1), and(is(A31, sub(Z30, 1)), arg(A31, 'all', B31), not_identical(W30, B31))))), [])`
- cases:further("\[\]", \[never richer(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler), never hates(butler, Agatha), never hates(butler, Charles)\], "\[\]", "\[\]")

### question 4(Agatha, \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

Clause 19, line 74:

?who = Agatha, `V1` = \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\]

- open richer(Agatha)

### open richer(Agatha)

Clause 65:

`A` = richer(Agatha), `Case` = \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\], `Cs` = "\[\]", `Ls` = \[never richer(Agatha)\]

- cases:possible(richer(Agatha))
- cases:relevant(richer(Agatha), "\[\]")
- cases:solve(\[\[never richer(Agatha)\]\], cases:open(\[never richer(Agatha)\]))
- cases:shown(\[never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:relevant(richer(Agatha), "\[\]")

Clause 47:

`L` = richer(Agatha), `Cs` = "\[\]", `M` = never richer(Agatha), `_#0` = ?C31

- `once(or(unify(struct('$md:richer', 'Agatha'), never(never(struct('$md:richer', 'Agatha')))), and(not_unify(struct('$md:richer', 'Agatha'), never(C31)), unify(never(struct('$md:richer', 'Agatha')), never(struct('$md:richer', 'Agatha'))))))`
- cases:gather(\[richer(Agatha)\], \[never richer(Agatha)\], "\[\]")

### cases:gather(\[richer(Agatha)\], \[never richer(Agatha)\], "\[\]")

Clause 48:

`Ls` = \[richer(Agatha)\], `Seen` = \[never richer(Agatha)\], `Cs` = "\[\]", `All` = `all(struct('$md:richer', 'Agatha'))`, `Old` = `old(never(struct('$md:richer', 'Agatha')))`, `C` = ?D31, `_#0` = ?E31, `Arity90` = ?F31, `I` = ?G31, `L` = ?H31, `D` = ?I31, `_#1` = ?J31, `Arity91` = ?K31, `J` = ?L31, `K` = ?M31, `_#2` = ?N31, `Arity92` = ?O31, `H` = ?P31, `S` = ?Q31, `Cs0` = "\[\]", `All93` = all, `Item96` = ?R31, `_#3` = ?S31, `Arity98` = ?T31, `I94` = ?U31, `H95` = ?V31, `Before97` = ?W31, `New` = "\[\]", `Set` = set, `_#4` = ?X31, `Arity99` = ?Y31, `_#5` = ?Z31, `Arity100` = ?A32, `Next` = \[never richer(Agatha), richer(Agatha)\], `Met` = `met(never(struct('$md:richer', 'Agatha')), struct('$md:richer', 'Agatha'))`, `M` = ?B32, `_#6` = ?C32, `Arity101` = ?D32, `_#7` = ?E32, `Arity102` = ?F32, `_#8` = ?G32, `_#9` = ?H32, `Arity104` = ?I32, `I103` = ?J32, `Item103` = ?K32, `Ms0` = "\[\]", `All105` = all, `Item108` = ?L32, `_#10` = ?M32, `Arity110` = ?N32, `I106` = ?O32, `H107` = ?P32, `Before109` = ?Q32, `Ms` = "\[\]"

- `univ(all(struct('$md:richer', 'Agatha')), ['all', struct('$md:richer', 'Agatha')])`
- `univ(old(never(struct('$md:richer', 'Agatha'))), ['old', never(struct('$md:richer', 'Agatha'))])`
- `findall_sorted(D31, and(functor(all(struct('$md:richer', 'Agatha')), E31, F31), struct('amounts:upto', F31, G31), arg(G31, all(struct('$md:richer', 'Agatha')), H31), struct('cases:helps', H31, D31), univ(I31, ['c', ...D31]), findall(1, and(functor(I31, J31, K31), struct('amounts:upto', K31, L31), arg(L31, I31, M31), functor(old(never(struct('$md:richer', 'Agatha'))), N31, O31), struct('amounts:upto', O31, P31), arg(P31, old(never(struct('$md:richer', 'Agatha'))), Q31), identical(M31, Q31)), [])), [])`
- `univ('all', ['all'])`
- `findall(R31, and(functor('all', S31, T31), struct('amounts:upto', T31, U31), arg(U31, 'all', R31), once(or(eq(U31, 1), and(is(V31, sub(U31, 1)), arg(V31, 'all', W31), not_identical(R31, W31))))), [])`
- `univ('set', ['set'])`
- `findall(H31, or(and(functor(old(never(struct('$md:richer', 'Agatha'))), X31, Y31), struct('amounts:upto', Y31, G31), arg(G31, old(never(struct('$md:richer', 'Agatha'))), H31)), and(functor(all(struct('$md:richer', 'Agatha')), Z31, A32), struct('amounts:upto', A32, G31), arg(G31, all(struct('$md:richer', 'Agatha')), H31))), [never(struct('$md:richer', 'Agatha')), struct('$md:richer', 'Agatha')])`
- `univ(met(never(struct('$md:richer', 'Agatha')), struct('$md:richer', 'Agatha')), ['met', never(struct('$md:richer', 'Agatha')), struct('$md:richer', 'Agatha')])`
- `findall_sorted(B32, and(functor('set', C32, D32), struct('amounts:upto', D32, G31), arg(G31, 'set', D31), univ(I31, ['c', ...D31]), functor(I31, E32, F32), struct('amounts:upto', F32, L31), arg(L31, I31, M31), once(or(unify(M31, never(B32)), and(not_unify(M31, never(G32)), unify(B32, never(M31))))), findall(1, and(functor(met(never(struct('$md:richer', 'Agatha')), struct('$md:richer', 'Agatha')), H32, I32), struct('amounts:upto', I32, J32), arg(J32, met(never(struct('$md:richer', 'Agatha')), struct('$md:richer', 'Agatha')), K32), identical(K32, B32)), [])), [])`
- `univ('all', ['all'])`
- `findall(L32, and(functor('all', M32, N32), struct('amounts:upto', N32, O32), arg(O32, 'all', L32), once(or(eq(O32, 1), and(is(P32, sub(O32, 1)), arg(P32, 'all', Q32), not_identical(L32, Q32))))), [])`
- cases:further("\[\]", \[never richer(Agatha), richer(Agatha)\], "\[\]", "\[\]")

### cases:shown(\[never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

Clause 67:

`Ls` = \[never richer(Agatha)\], `Case` = \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\], `Old` = `old(never(struct('$md:richer', 'Agatha')))`, `K` = ?R32, `_#0` = ?S32, `Arity136` = ?T32, `I` = ?U32, `L` = ?V32, `M` = ?W32, `_#1` = ?X32, `C` = ?Y32, `D` = ?Z32, `_#2` = ?A33, `Arity137` = ?B33, `J` = ?C33, `_#3` = ?D33, `Arity139` = ?E33, `I138` = ?F33, `Item138` = ?G33, `_#4` = ?H33, `Arity140` = ?I33, `H` = ?J33, `N` = ?K33, `P` = ?L33, `_#5` = ?M33, `_#6` = ?N33, `Arity142` = ?O33, `I141` = ?P33, `Item141` = ?Q33, `Ks0` = \[hates(butler, Agatha)\], `All143` = `all(struct('$md:hates', 'butler', 'Agatha'))`, `Item146` = ?R33, `_#7` = ?S33, `Arity148` = ?T33, `I144` = ?U33, `H145` = ?V33, `Before147` = ?W33, `Ks` = \[hates(butler, Agatha)\]

- `univ(old(never(struct('$md:richer', 'Agatha'))), ['old', never(struct('$md:richer', 'Agatha'))])`
- `findall_sorted(R32, and(functor(old(never(struct('$md:richer', 'Agatha'))), S32, T32), struct('amounts:upto', T32, U32), arg(U32, old(never(struct('$md:richer', 'Agatha'))), V32), once(or(unify(V32, never(W32)), and(not_unify(V32, never(X32)), unify(W32, never(V32))))), struct('cases:clause', W32, Y32), univ(Z32, ['c', ...Y32]), functor(Z32, A33, B33), struct('amounts:upto', B33, C33), arg(C33, Z32, R32), findall(1, and(functor(old(never(struct('$md:richer', 'Agatha'))), D33, E33), struct('amounts:upto', E33, F33), arg(F33, old(never(struct('$md:richer', 'Agatha'))), G33), identical(G33, R32)), []), findall(1, and(functor(Z32, H33, I33), struct('amounts:upto', I33, J33), arg(J33, Z32, K33), not_identical(K33, R32), once(or(unify(K33, never(L33)), and(not_unify(K33, never(M33)), unify(L33, never(K33))))), findall(1, and(functor(old(never(struct('$md:richer', 'Agatha'))), N33, O33), struct('amounts:upto', O33, P33), arg(P33, old(never(struct('$md:richer', 'Agatha'))), Q33), identical(Q33, L33)), []), not(struct('cases:settled', L33))), [])), [struct('$md:hates', 'butler', 'Agatha')])`
- `univ(all(struct('$md:hates', 'butler', 'Agatha')), ['all', struct('$md:hates', 'butler', 'Agatha')])`
- `findall(R33, and(functor(all(struct('$md:hates', 'butler', 'Agatha')), S33, T33), struct('amounts:upto', T33, U33), arg(U33, all(struct('$md:hates', 'butler', 'Agatha')), R33), once(or(eq(U33, 1), and(is(V33, sub(U33, 1)), arg(V33, all(struct('$md:hates', 'butler', 'Agatha')), W33), not_identical(R33, W33))))), [struct('$md:hates', 'butler', 'Agatha')])`
- cases:completed(\[hates(butler, Agatha)\], \[never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:completed(\[hates(butler, Agatha)\], \[never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

Clause 69:

`K` = hates(butler, Agatha), `Ks` = "\[\]", `Ls` = \[never richer(Agatha)\], `Case` = \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\], `New` = `struct('new', struct('$md:hates', 'butler', 'Agatha'))`, `Old` = `old(never(struct('$md:richer', 'Agatha')))`, `L` = ?X33, `_#0` = ?Y33, `Arity150` = ?Z33, `I` = ?A34, `_#1` = ?B34, `Arity151` = ?C34, `Ms` = \[hates(butler, Agatha), never richer(Agatha)\]

- `univ(struct('new', struct('$md:hates', 'butler', 'Agatha')), ['new', struct('$md:hates', 'butler', 'Agatha')])`
- `univ(old(never(struct('$md:richer', 'Agatha'))), ['old', never(struct('$md:richer', 'Agatha'))])`
- `findall(X33, or(and(functor(struct('new', struct('$md:hates', 'butler', 'Agatha')), Y33, Z33), struct('amounts:upto', Z33, A34), arg(A34, struct('new', struct('$md:hates', 'butler', 'Agatha')), X33)), and(functor(old(never(struct('$md:richer', 'Agatha'))), B34, C34), struct('amounts:upto', C34, A34), arg(A34, old(never(struct('$md:richer', 'Agatha'))), X33))), [struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))])`
- cases:shown(\[hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:shown(\[hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

Clause 67:

`Ls` = \[hates(butler, Agatha), never richer(Agatha)\], `Case` = \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\], `Old` = `old(struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha')))`, `K` = ?D34, `_#0` = ?E34, `Arity136` = ?F34, `I` = ?G34, `L` = ?H34, `M` = ?I34, `_#1` = ?J34, `C` = ?K34, `D` = ?L34, `_#2` = ?M34, `Arity137` = ?N34, `J` = ?O34, `_#3` = ?P34, `Arity139` = ?Q34, `I138` = ?R34, `Item138` = ?S34, `_#4` = ?T34, `Arity140` = ?U34, `H` = ?V34, `N` = ?W34, `P` = ?X34, `_#5` = ?Y34, `_#6` = ?Z34, `Arity142` = ?A35, `I141` = ?B35, `Item141` = ?C35, `Ks0` = \[never hates(butler, butler)\], `All143` = `all(never(struct('$md:hates', 'butler', 'butler')))`, `Item146` = ?D35, `_#7` = ?E35, `Arity148` = ?F35, `I144` = ?G35, `H145` = ?H35, `Before147` = ?I35, `Ks` = \[never hates(butler, butler)\]

- `univ(old(struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), ['old', struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))])`
- `findall_sorted(D34, and(functor(old(struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), E34, F34), struct('amounts:upto', F34, G34), arg(G34, old(struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), H34), once(or(unify(H34, never(I34)), and(not_unify(H34, never(J34)), unify(I34, never(H34))))), struct('cases:clause', I34, K34), univ(L34, ['c', ...K34]), functor(L34, M34, N34), struct('amounts:upto', N34, O34), arg(O34, L34, D34), findall(1, and(functor(old(struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), P34, Q34), struct('amounts:upto', Q34, R34), arg(R34, old(struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), S34), identical(S34, D34)), []), findall(1, and(functor(L34, T34, U34), struct('amounts:upto', U34, V34), arg(V34, L34, W34), not_identical(W34, D34), once(or(unify(W34, never(X34)), and(not_unify(W34, never(Y34)), unify(X34, never(W34))))), findall(1, and(functor(old(struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), Z34, A35), struct('amounts:upto', A35, B35), arg(B35, old(struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), C35), identical(C35, X34)), []), not(struct('cases:settled', X34))), [])), [never(struct('$md:hates', 'butler', 'butler'))])`
- `univ(all(never(struct('$md:hates', 'butler', 'butler'))), ['all', never(struct('$md:hates', 'butler', 'butler'))])`
- `findall(D35, and(functor(all(never(struct('$md:hates', 'butler', 'butler'))), E35, F35), struct('amounts:upto', F35, G35), arg(G35, all(never(struct('$md:hates', 'butler', 'butler'))), D35), once(or(eq(G35, 1), and(is(H35, sub(G35, 1)), arg(H35, all(never(struct('$md:hates', 'butler', 'butler'))), I35), not_identical(D35, I35))))), [never(struct('$md:hates', 'butler', 'butler'))])`
- cases:completed(\[never hates(butler, butler)\], \[hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:completed(\[never hates(butler, butler)\], \[hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

Clause 69:

`K` = never hates(butler, butler), `Ks` = "\[\]", `Ls` = \[hates(butler, Agatha), never richer(Agatha)\], `Case` = \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\], `New` = `struct('new', never(struct('$md:hates', 'butler', 'butler')))`, `Old` = `old(struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha')))`, `L` = ?J35, `_#0` = ?K35, `Arity150` = ?L35, `I` = ?M35, `_#1` = ?N35, `Arity151` = ?O35, `Ms` = \[never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\]

- `univ(struct('new', never(struct('$md:hates', 'butler', 'butler'))), ['new', never(struct('$md:hates', 'butler', 'butler'))])`
- `univ(old(struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), ['old', struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))])`
- `findall(J35, or(and(functor(struct('new', never(struct('$md:hates', 'butler', 'butler'))), K35, L35), struct('amounts:upto', L35, M35), arg(M35, struct('new', never(struct('$md:hates', 'butler', 'butler'))), J35)), and(functor(old(struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), N35, O35), struct('amounts:upto', O35, M35), arg(M35, old(struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), J35))), [never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))])`
- cases:shown(\[never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:shown(\[never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

Clause 67:

`Ls` = \[never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], `Case` = \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\], `Old` = `old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha')))`, `K` = ?P35, `_#0` = ?Q35, `Arity136` = ?R35, `I` = ?S35, `L` = ?T35, `M` = ?U35, `_#1` = ?V35, `C` = ?W35, `D` = ?X35, `_#2` = ?Y35, `Arity137` = ?Z35, `J` = ?A36, `_#3` = ?B36, `Arity139` = ?C36, `I138` = ?D36, `Item138` = ?E36, `_#4` = ?F36, `Arity140` = ?G36, `H` = ?H36, `N` = ?I36, `P` = ?J36, `_#5` = ?K36, `_#6` = ?L36, `Arity142` = ?M36, `I141` = ?N36, `Item141` = ?O36, `Ks0` = \[richer(butler)\], `All143` = `all(struct('$md:richer', 'butler'))`, `Item146` = ?P36, `_#7` = ?Q36, `Arity148` = ?R36, `I144` = ?S36, `H145` = ?T36, `Before147` = ?U36, `Ks` = \[richer(butler)\]

- `univ(old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), ['old', never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))])`
- `findall_sorted(P35, and(functor(old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), Q35, R35), struct('amounts:upto', R35, S35), arg(S35, old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), T35), once(or(unify(T35, never(U35)), and(not_unify(T35, never(V35)), unify(U35, never(T35))))), struct('cases:clause', U35, W35), univ(X35, ['c', ...W35]), functor(X35, Y35, Z35), struct('amounts:upto', Z35, A36), arg(A36, X35, P35), findall(1, and(functor(old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), B36, C36), struct('amounts:upto', C36, D36), arg(D36, old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), E36), identical(E36, P35)), []), findall(1, and(functor(X35, F36, G36), struct('amounts:upto', G36, H36), arg(H36, X35, I36), not_identical(I36, P35), once(or(unify(I36, never(J36)), and(not_unify(I36, never(K36)), unify(J36, never(I36))))), findall(1, and(functor(old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), L36, M36), struct('amounts:upto', M36, N36), arg(N36, old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), O36), identical(O36, J36)), []), not(struct('cases:settled', J36))), [])), [struct('$md:richer', 'butler')])`
- `univ(all(struct('$md:richer', 'butler')), ['all', struct('$md:richer', 'butler')])`
- `findall(P36, and(functor(all(struct('$md:richer', 'butler')), Q36, R36), struct('amounts:upto', R36, S36), arg(S36, all(struct('$md:richer', 'butler')), P36), once(or(eq(S36, 1), and(is(T36, sub(S36, 1)), arg(T36, all(struct('$md:richer', 'butler')), U36), not_identical(P36, U36))))), [struct('$md:richer', 'butler')])`
- cases:completed(\[richer(butler)\], \[never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:completed(\[richer(butler)\], \[never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

Clause 69:

`K` = richer(butler), `Ks` = "\[\]", `Ls` = \[never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], `Case` = \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\], `New` = `struct('new', struct('$md:richer', 'butler'))`, `Old` = `old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha')))`, `L` = ?V36, `_#0` = ?W36, `Arity150` = ?X36, `I` = ?Y36, `_#1` = ?Z36, `Arity151` = ?A37, `Ms` = \[richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\]

- `univ(struct('new', struct('$md:richer', 'butler')), ['new', struct('$md:richer', 'butler')])`
- `univ(old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), ['old', never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))])`
- `findall(V36, or(and(functor(struct('new', struct('$md:richer', 'butler')), W36, X36), struct('amounts:upto', X36, Y36), arg(Y36, struct('new', struct('$md:richer', 'butler')), V36)), and(functor(old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), Z36, A37), struct('amounts:upto', A37, Y36), arg(Y36, old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), V36))), [struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))])`
- cases:shown(\[richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:shown(\[richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

Clause 67:

`Ls` = \[richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], `Case` = \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\], `Old` = `old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha')))`, `K` = ?B37, `_#0` = ?C37, `Arity136` = ?D37, `I` = ?E37, `L` = ?F37, `M` = ?G37, `_#1` = ?H37, `C` = ?I37, `D` = ?J37, `_#2` = ?K37, `Arity137` = ?L37, `J` = ?M37, `_#3` = ?N37, `Arity139` = ?O37, `I138` = ?P37, `Item138` = ?Q37, `_#4` = ?R37, `Arity140` = ?S37, `H` = ?T37, `N` = ?U37, `P` = ?V37, `_#5` = ?W37, `_#6` = ?X37, `Arity142` = ?Y37, `I141` = ?Z37, `Item141` = ?A38, `Ks0` = \[never killed(butler)\], `All143` = `all(never(struct('$md:killed', 'butler')))`, `Item146` = ?B38, `_#7` = ?C38, `Arity148` = ?D38, `I144` = ?E38, `H145` = ?F38, `Before147` = ?G38, `Ks` = \[never killed(butler)\]

- `univ(old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), ['old', struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))])`
- `findall_sorted(B37, and(functor(old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), C37, D37), struct('amounts:upto', D37, E37), arg(E37, old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), F37), once(or(unify(F37, never(G37)), and(not_unify(F37, never(H37)), unify(G37, never(F37))))), struct('cases:clause', G37, I37), univ(J37, ['c', ...I37]), functor(J37, K37, L37), struct('amounts:upto', L37, M37), arg(M37, J37, B37), findall(1, and(functor(old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), N37, O37), struct('amounts:upto', O37, P37), arg(P37, old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), Q37), identical(Q37, B37)), []), findall(1, and(functor(J37, R37, S37), struct('amounts:upto', S37, T37), arg(T37, J37, U37), not_identical(U37, B37), once(or(unify(U37, never(V37)), and(not_unify(U37, never(W37)), unify(V37, never(U37))))), findall(1, and(functor(old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), X37, Y37), struct('amounts:upto', Y37, Z37), arg(Z37, old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), A38), identical(A38, V37)), []), not(struct('cases:settled', V37))), [])), [never(struct('$md:killed', 'butler'))])`
- `univ(all(never(struct('$md:killed', 'butler'))), ['all', never(struct('$md:killed', 'butler'))])`
- `findall(B38, and(functor(all(never(struct('$md:killed', 'butler'))), C38, D38), struct('amounts:upto', D38, E38), arg(E38, all(never(struct('$md:killed', 'butler'))), B38), once(or(eq(E38, 1), and(is(F38, sub(E38, 1)), arg(F38, all(never(struct('$md:killed', 'butler'))), G38), not_identical(B38, G38))))), [never(struct('$md:killed', 'butler'))])`
- cases:completed(\[never killed(butler)\], \[richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:completed(\[never killed(butler)\], \[richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

Clause 69:

`K` = never killed(butler), `Ks` = "\[\]", `Ls` = \[richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], `Case` = \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\], `New` = `struct('new', never(struct('$md:killed', 'butler')))`, `Old` = `old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha')))`, `L` = ?H38, `_#0` = ?I38, `Arity150` = ?J38, `I` = ?K38, `_#1` = ?L38, `Arity151` = ?M38, `Ms` = \[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\]

- `univ(struct('new', never(struct('$md:killed', 'butler'))), ['new', never(struct('$md:killed', 'butler'))])`
- `univ(old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), ['old', struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))])`
- `findall(H38, or(and(functor(struct('new', never(struct('$md:killed', 'butler'))), I38, J38), struct('amounts:upto', J38, K38), arg(K38, struct('new', never(struct('$md:killed', 'butler'))), H38)), and(functor(old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), L38, M38), struct('amounts:upto', M38, K38), arg(K38, old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), H38))), [never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))])`
- cases:shown(\[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:shown(\[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

Clause 67:

`Ls` = \[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], `Case` = \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\], `Old` = `old(never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha')))`, `K` = ?N38, `_#0` = ?O38, `Arity136` = ?P38, `I` = ?Q38, `L` = ?R38, `M` = ?S38, `_#1` = ?T38, `C` = ?U38, `D` = ?V38, `_#2` = ?W38, `Arity137` = ?X38, `J` = ?Y38, `_#3` = ?Z38, `Arity139` = ?A39, `I138` = ?B39, `Item138` = ?C39, `_#4` = ?D39, `Arity140` = ?E39, `H` = ?F39, `N` = ?G39, `P` = ?H39, `_#5` = ?I39, `_#6` = ?J39, `Arity142` = ?K39, `I141` = ?L39, `Item141` = ?M39, `Ks0` = "\[\]", `All143` = all, `Item146` = ?N39, `_#7` = ?O39, `Arity148` = ?P39, `I144` = ?Q39, `H145` = ?R39, `Before147` = ?S39, `Ks` = "\[\]"

- `univ(old(never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), ['old', never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))])`
- `findall_sorted(N38, and(functor(old(never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), O38, P38), struct('amounts:upto', P38, Q38), arg(Q38, old(never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), R38), once(or(unify(R38, never(S38)), and(not_unify(R38, never(T38)), unify(S38, never(R38))))), struct('cases:clause', S38, U38), univ(V38, ['c', ...U38]), functor(V38, W38, X38), struct('amounts:upto', X38, Y38), arg(Y38, V38, N38), findall(1, and(functor(old(never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), Z38, A39), struct('amounts:upto', A39, B39), arg(B39, old(never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), C39), identical(C39, N38)), []), findall(1, and(functor(V38, D39, E39), struct('amounts:upto', E39, F39), arg(F39, V38, G39), not_identical(G39, N38), once(or(unify(G39, never(H39)), and(not_unify(G39, never(I39)), unify(H39, never(G39))))), findall(1, and(functor(old(never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), J39, K39), struct('amounts:upto', K39, L39), arg(L39, old(never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha'), never(struct('$md:richer', 'Agatha'))), M39), identical(M39, H39)), []), not(struct('cases:settled', H39))), [])), [])`
- `univ('all', ['all'])`
- `findall(N39, and(functor('all', O39, P39), struct('amounts:upto', P39, Q39), arg(Q39, 'all', N39), once(or(eq(Q39, 1), and(is(R39, sub(Q39, 1)), arg(R39, 'all', S39), not_identical(N39, S39))))), [])`
- cases:completed("\[\]", \[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### question 4(Charles, \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

Clause 19, line 74:

?who = Charles, `V1` = \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\]

- open richer(Charles)

### open richer(Charles)

Clause 65:

`A` = richer(Charles), `Case` = \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\], `Cs` = "\[\]", `Ls` = \[never richer(Charles)\]

- cases:possible(richer(Charles))
- cases:relevant(richer(Charles), "\[\]")
- cases:solve(\[\[never richer(Charles)\]\], cases:open(\[never richer(Charles)\]))
- cases:shown(\[never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:relevant(richer(Charles), "\[\]")

Clause 47:

`L` = richer(Charles), `Cs` = "\[\]", `M` = never richer(Charles), `_#0` = ?T39

- `once(or(unify(struct('$md:richer', 'Charles'), never(never(struct('$md:richer', 'Charles')))), and(not_unify(struct('$md:richer', 'Charles'), never(T39)), unify(never(struct('$md:richer', 'Charles')), never(struct('$md:richer', 'Charles'))))))`
- cases:gather(\[richer(Charles)\], \[never richer(Charles)\], "\[\]")

### cases:gather(\[richer(Charles)\], \[never richer(Charles)\], "\[\]")

Clause 48:

`Ls` = \[richer(Charles)\], `Seen` = \[never richer(Charles)\], `Cs` = "\[\]", `All` = `all(struct('$md:richer', 'Charles'))`, `Old` = `old(never(struct('$md:richer', 'Charles')))`, `C` = ?U39, `_#0` = ?V39, `Arity90` = ?W39, `I` = ?X39, `L` = ?Y39, `D` = ?Z39, `_#1` = ?A40, `Arity91` = ?B40, `J` = ?C40, `K` = ?D40, `_#2` = ?E40, `Arity92` = ?F40, `H` = ?G40, `S` = ?H40, `Cs0` = "\[\]", `All93` = all, `Item96` = ?I40, `_#3` = ?J40, `Arity98` = ?K40, `I94` = ?L40, `H95` = ?M40, `Before97` = ?N40, `New` = "\[\]", `Set` = set, `_#4` = ?O40, `Arity99` = ?P40, `_#5` = ?Q40, `Arity100` = ?R40, `Next` = \[never richer(Charles), richer(Charles)\], `Met` = `met(never(struct('$md:richer', 'Charles')), struct('$md:richer', 'Charles'))`, `M` = ?S40, `_#6` = ?T40, `Arity101` = ?U40, `_#7` = ?V40, `Arity102` = ?W40, `_#8` = ?X40, `_#9` = ?Y40, `Arity104` = ?Z40, `I103` = ?A41, `Item103` = ?B41, `Ms0` = "\[\]", `All105` = all, `Item108` = ?C41, `_#10` = ?D41, `Arity110` = ?E41, `I106` = ?F41, `H107` = ?G41, `Before109` = ?H41, `Ms` = "\[\]"

- `univ(all(struct('$md:richer', 'Charles')), ['all', struct('$md:richer', 'Charles')])`
- `univ(old(never(struct('$md:richer', 'Charles'))), ['old', never(struct('$md:richer', 'Charles'))])`
- `findall_sorted(U39, and(functor(all(struct('$md:richer', 'Charles')), V39, W39), struct('amounts:upto', W39, X39), arg(X39, all(struct('$md:richer', 'Charles')), Y39), struct('cases:helps', Y39, U39), univ(Z39, ['c', ...U39]), findall(1, and(functor(Z39, A40, B40), struct('amounts:upto', B40, C40), arg(C40, Z39, D40), functor(old(never(struct('$md:richer', 'Charles'))), E40, F40), struct('amounts:upto', F40, G40), arg(G40, old(never(struct('$md:richer', 'Charles'))), H40), identical(D40, H40)), [])), [])`
- `univ('all', ['all'])`
- `findall(I40, and(functor('all', J40, K40), struct('amounts:upto', K40, L40), arg(L40, 'all', I40), once(or(eq(L40, 1), and(is(M40, sub(L40, 1)), arg(M40, 'all', N40), not_identical(I40, N40))))), [])`
- `univ('set', ['set'])`
- `findall(Y39, or(and(functor(old(never(struct('$md:richer', 'Charles'))), O40, P40), struct('amounts:upto', P40, X39), arg(X39, old(never(struct('$md:richer', 'Charles'))), Y39)), and(functor(all(struct('$md:richer', 'Charles')), Q40, R40), struct('amounts:upto', R40, X39), arg(X39, all(struct('$md:richer', 'Charles')), Y39))), [never(struct('$md:richer', 'Charles')), struct('$md:richer', 'Charles')])`
- `univ(met(never(struct('$md:richer', 'Charles')), struct('$md:richer', 'Charles')), ['met', never(struct('$md:richer', 'Charles')), struct('$md:richer', 'Charles')])`
- `findall_sorted(S40, and(functor('set', T40, U40), struct('amounts:upto', U40, X39), arg(X39, 'set', U39), univ(Z39, ['c', ...U39]), functor(Z39, V40, W40), struct('amounts:upto', W40, C40), arg(C40, Z39, D40), once(or(unify(D40, never(S40)), and(not_unify(D40, never(X40)), unify(S40, never(D40))))), findall(1, and(functor(met(never(struct('$md:richer', 'Charles')), struct('$md:richer', 'Charles')), Y40, Z40), struct('amounts:upto', Z40, A41), arg(A41, met(never(struct('$md:richer', 'Charles')), struct('$md:richer', 'Charles')), B41), identical(B41, S40)), [])), [])`
- `univ('all', ['all'])`
- `findall(C41, and(functor('all', D41, E41), struct('amounts:upto', E41, F41), arg(F41, 'all', C41), once(or(eq(F41, 1), and(is(G41, sub(F41, 1)), arg(G41, 'all', H41), not_identical(C41, H41))))), [])`
- cases:further("\[\]", \[never richer(Charles), richer(Charles)\], "\[\]", "\[\]")

### cases:shown(\[never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

Clause 67:

`Ls` = \[never richer(Charles)\], `Case` = \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\], `Old` = `old(never(struct('$md:richer', 'Charles')))`, `K` = ?I41, `_#0` = ?J41, `Arity136` = ?K41, `I` = ?L41, `L` = ?M41, `M` = ?N41, `_#1` = ?O41, `C` = ?P41, `D` = ?Q41, `_#2` = ?R41, `Arity137` = ?S41, `J` = ?T41, `_#3` = ?U41, `Arity139` = ?V41, `I138` = ?W41, `Item138` = ?X41, `_#4` = ?Y41, `Arity140` = ?Z41, `H` = ?A42, `N` = ?B42, `P` = ?C42, `_#5` = ?D42, `_#6` = ?E42, `Arity142` = ?F42, `I141` = ?G42, `Item141` = ?H42, `Ks0` = \[hates(butler, Charles)\], `All143` = `all(struct('$md:hates', 'butler', 'Charles'))`, `Item146` = ?I42, `_#7` = ?J42, `Arity148` = ?K42, `I144` = ?L42, `H145` = ?M42, `Before147` = ?N42, `Ks` = \[hates(butler, Charles)\]

- `univ(old(never(struct('$md:richer', 'Charles'))), ['old', never(struct('$md:richer', 'Charles'))])`
- `findall_sorted(I41, and(functor(old(never(struct('$md:richer', 'Charles'))), J41, K41), struct('amounts:upto', K41, L41), arg(L41, old(never(struct('$md:richer', 'Charles'))), M41), once(or(unify(M41, never(N41)), and(not_unify(M41, never(O41)), unify(N41, never(M41))))), struct('cases:clause', N41, P41), univ(Q41, ['c', ...P41]), functor(Q41, R41, S41), struct('amounts:upto', S41, T41), arg(T41, Q41, I41), findall(1, and(functor(old(never(struct('$md:richer', 'Charles'))), U41, V41), struct('amounts:upto', V41, W41), arg(W41, old(never(struct('$md:richer', 'Charles'))), X41), identical(X41, I41)), []), findall(1, and(functor(Q41, Y41, Z41), struct('amounts:upto', Z41, A42), arg(A42, Q41, B42), not_identical(B42, I41), once(or(unify(B42, never(C42)), and(not_unify(B42, never(D42)), unify(C42, never(B42))))), findall(1, and(functor(old(never(struct('$md:richer', 'Charles'))), E42, F42), struct('amounts:upto', F42, G42), arg(G42, old(never(struct('$md:richer', 'Charles'))), H42), identical(H42, C42)), []), not(struct('cases:settled', C42))), [])), [struct('$md:hates', 'butler', 'Charles')])`
- `univ(all(struct('$md:hates', 'butler', 'Charles')), ['all', struct('$md:hates', 'butler', 'Charles')])`
- `findall(I42, and(functor(all(struct('$md:hates', 'butler', 'Charles')), J42, K42), struct('amounts:upto', K42, L42), arg(L42, all(struct('$md:hates', 'butler', 'Charles')), I42), once(or(eq(L42, 1), and(is(M42, sub(L42, 1)), arg(M42, all(struct('$md:hates', 'butler', 'Charles')), N42), not_identical(I42, N42))))), [struct('$md:hates', 'butler', 'Charles')])`
- cases:completed(\[hates(butler, Charles)\], \[never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:completed(\[hates(butler, Charles)\], \[never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

Clause 69:

`K` = hates(butler, Charles), `Ks` = "\[\]", `Ls` = \[never richer(Charles)\], `Case` = \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\], `New` = `struct('new', struct('$md:hates', 'butler', 'Charles'))`, `Old` = `old(never(struct('$md:richer', 'Charles')))`, `L` = ?O42, `_#0` = ?P42, `Arity150` = ?Q42, `I` = ?R42, `_#1` = ?S42, `Arity151` = ?T42, `Ms` = \[hates(butler, Charles), never richer(Charles)\]

- `univ(struct('new', struct('$md:hates', 'butler', 'Charles')), ['new', struct('$md:hates', 'butler', 'Charles')])`
- `univ(old(never(struct('$md:richer', 'Charles'))), ['old', never(struct('$md:richer', 'Charles'))])`
- `findall(O42, or(and(functor(struct('new', struct('$md:hates', 'butler', 'Charles')), P42, Q42), struct('amounts:upto', Q42, R42), arg(R42, struct('new', struct('$md:hates', 'butler', 'Charles')), O42)), and(functor(old(never(struct('$md:richer', 'Charles'))), S42, T42), struct('amounts:upto', T42, R42), arg(R42, old(never(struct('$md:richer', 'Charles'))), O42))), [struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))])`
- cases:shown(\[hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:shown(\[hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

Clause 67:

`Ls` = \[hates(butler, Charles), never richer(Charles)\], `Case` = \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\], `Old` = `old(struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles')))`, `K` = ?U42, `_#0` = ?V42, `Arity136` = ?W42, `I` = ?X42, `L` = ?Y42, `M` = ?Z42, `_#1` = ?A43, `C` = ?B43, `D` = ?C43, `_#2` = ?D43, `Arity137` = ?E43, `J` = ?F43, `_#3` = ?G43, `Arity139` = ?H43, `I138` = ?I43, `Item138` = ?J43, `_#4` = ?K43, `Arity140` = ?L43, `H` = ?M43, `N` = ?N43, `P` = ?O43, `_#5` = ?P43, `_#6` = ?Q43, `Arity142` = ?R43, `I141` = ?S43, `Item141` = ?T43, `Ks0` = \[never hates(butler, butler)\], `All143` = `all(never(struct('$md:hates', 'butler', 'butler')))`, `Item146` = ?U43, `_#7` = ?V43, `Arity148` = ?W43, `I144` = ?X43, `H145` = ?Y43, `Before147` = ?Z43, `Ks` = \[never hates(butler, butler)\]

- `univ(old(struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), ['old', struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))])`
- `findall_sorted(U42, and(functor(old(struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), V42, W42), struct('amounts:upto', W42, X42), arg(X42, old(struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), Y42), once(or(unify(Y42, never(Z42)), and(not_unify(Y42, never(A43)), unify(Z42, never(Y42))))), struct('cases:clause', Z42, B43), univ(C43, ['c', ...B43]), functor(C43, D43, E43), struct('amounts:upto', E43, F43), arg(F43, C43, U42), findall(1, and(functor(old(struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), G43, H43), struct('amounts:upto', H43, I43), arg(I43, old(struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), J43), identical(J43, U42)), []), findall(1, and(functor(C43, K43, L43), struct('amounts:upto', L43, M43), arg(M43, C43, N43), not_identical(N43, U42), once(or(unify(N43, never(O43)), and(not_unify(N43, never(P43)), unify(O43, never(N43))))), findall(1, and(functor(old(struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), Q43, R43), struct('amounts:upto', R43, S43), arg(S43, old(struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), T43), identical(T43, O43)), []), not(struct('cases:settled', O43))), [])), [never(struct('$md:hates', 'butler', 'butler'))])`
- `univ(all(never(struct('$md:hates', 'butler', 'butler'))), ['all', never(struct('$md:hates', 'butler', 'butler'))])`
- `findall(U43, and(functor(all(never(struct('$md:hates', 'butler', 'butler'))), V43, W43), struct('amounts:upto', W43, X43), arg(X43, all(never(struct('$md:hates', 'butler', 'butler'))), U43), once(or(eq(X43, 1), and(is(Y43, sub(X43, 1)), arg(Y43, all(never(struct('$md:hates', 'butler', 'butler'))), Z43), not_identical(U43, Z43))))), [never(struct('$md:hates', 'butler', 'butler'))])`
- cases:completed(\[never hates(butler, butler)\], \[hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:completed(\[never hates(butler, butler)\], \[hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

Clause 69:

`K` = never hates(butler, butler), `Ks` = "\[\]", `Ls` = \[hates(butler, Charles), never richer(Charles)\], `Case` = \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\], `New` = `struct('new', never(struct('$md:hates', 'butler', 'butler')))`, `Old` = `old(struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles')))`, `L` = ?A44, `_#0` = ?B44, `Arity150` = ?C44, `I` = ?D44, `_#1` = ?E44, `Arity151` = ?F44, `Ms` = \[never hates(butler, butler), hates(butler, Charles), never richer(Charles)\]

- `univ(struct('new', never(struct('$md:hates', 'butler', 'butler'))), ['new', never(struct('$md:hates', 'butler', 'butler'))])`
- `univ(old(struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), ['old', struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))])`
- `findall(A44, or(and(functor(struct('new', never(struct('$md:hates', 'butler', 'butler'))), B44, C44), struct('amounts:upto', C44, D44), arg(D44, struct('new', never(struct('$md:hates', 'butler', 'butler'))), A44)), and(functor(old(struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), E44, F44), struct('amounts:upto', F44, D44), arg(D44, old(struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), A44))), [never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))])`
- cases:shown(\[never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:shown(\[never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

Clause 67:

`Ls` = \[never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], `Case` = \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\], `Old` = `old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles')))`, `K` = ?G44, `_#0` = ?H44, `Arity136` = ?I44, `I` = ?J44, `L` = ?K44, `M` = ?L44, `_#1` = ?M44, `C` = ?N44, `D` = ?O44, `_#2` = ?P44, `Arity137` = ?Q44, `J` = ?R44, `_#3` = ?S44, `Arity139` = ?T44, `I138` = ?U44, `Item138` = ?V44, `_#4` = ?W44, `Arity140` = ?X44, `H` = ?Y44, `N` = ?Z44, `P` = ?A45, `_#5` = ?B45, `_#6` = ?C45, `Arity142` = ?D45, `I141` = ?E45, `Item141` = ?F45, `Ks0` = \[richer(butler)\], `All143` = `all(struct('$md:richer', 'butler'))`, `Item146` = ?G45, `_#7` = ?H45, `Arity148` = ?I45, `I144` = ?J45, `H145` = ?K45, `Before147` = ?L45, `Ks` = \[richer(butler)\]

- `univ(old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), ['old', never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))])`
- `findall_sorted(G44, and(functor(old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), H44, I44), struct('amounts:upto', I44, J44), arg(J44, old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), K44), once(or(unify(K44, never(L44)), and(not_unify(K44, never(M44)), unify(L44, never(K44))))), struct('cases:clause', L44, N44), univ(O44, ['c', ...N44]), functor(O44, P44, Q44), struct('amounts:upto', Q44, R44), arg(R44, O44, G44), findall(1, and(functor(old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), S44, T44), struct('amounts:upto', T44, U44), arg(U44, old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), V44), identical(V44, G44)), []), findall(1, and(functor(O44, W44, X44), struct('amounts:upto', X44, Y44), arg(Y44, O44, Z44), not_identical(Z44, G44), once(or(unify(Z44, never(A45)), and(not_unify(Z44, never(B45)), unify(A45, never(Z44))))), findall(1, and(functor(old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), C45, D45), struct('amounts:upto', D45, E45), arg(E45, old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), F45), identical(F45, A45)), []), not(struct('cases:settled', A45))), [])), [struct('$md:richer', 'butler')])`
- `univ(all(struct('$md:richer', 'butler')), ['all', struct('$md:richer', 'butler')])`
- `findall(G45, and(functor(all(struct('$md:richer', 'butler')), H45, I45), struct('amounts:upto', I45, J45), arg(J45, all(struct('$md:richer', 'butler')), G45), once(or(eq(J45, 1), and(is(K45, sub(J45, 1)), arg(K45, all(struct('$md:richer', 'butler')), L45), not_identical(G45, L45))))), [struct('$md:richer', 'butler')])`
- cases:completed(\[richer(butler)\], \[never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:completed(\[richer(butler)\], \[never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

Clause 69:

`K` = richer(butler), `Ks` = "\[\]", `Ls` = \[never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], `Case` = \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\], `New` = `struct('new', struct('$md:richer', 'butler'))`, `Old` = `old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles')))`, `L` = ?M45, `_#0` = ?N45, `Arity150` = ?O45, `I` = ?P45, `_#1` = ?Q45, `Arity151` = ?R45, `Ms` = \[richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\]

- `univ(struct('new', struct('$md:richer', 'butler')), ['new', struct('$md:richer', 'butler')])`
- `univ(old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), ['old', never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))])`
- `findall(M45, or(and(functor(struct('new', struct('$md:richer', 'butler')), N45, O45), struct('amounts:upto', O45, P45), arg(P45, struct('new', struct('$md:richer', 'butler')), M45)), and(functor(old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), Q45, R45), struct('amounts:upto', R45, P45), arg(P45, old(never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), M45))), [struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))])`
- cases:shown(\[richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:shown(\[richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

Clause 67:

`Ls` = \[richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], `Case` = \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\], `Old` = `old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles')))`, `K` = ?S45, `_#0` = ?T45, `Arity136` = ?U45, `I` = ?V45, `L` = ?W45, `M` = ?X45, `_#1` = ?Y45, `C` = ?Z45, `D` = ?A46, `_#2` = ?B46, `Arity137` = ?C46, `J` = ?D46, `_#3` = ?E46, `Arity139` = ?F46, `I138` = ?G46, `Item138` = ?H46, `_#4` = ?I46, `Arity140` = ?J46, `H` = ?K46, `N` = ?L46, `P` = ?M46, `_#5` = ?N46, `_#6` = ?O46, `Arity142` = ?P46, `I141` = ?Q46, `Item141` = ?R46, `Ks0` = \[never killed(butler)\], `All143` = `all(never(struct('$md:killed', 'butler')))`, `Item146` = ?S46, `_#7` = ?T46, `Arity148` = ?U46, `I144` = ?V46, `H145` = ?W46, `Before147` = ?X46, `Ks` = \[never killed(butler)\]

- `univ(old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), ['old', struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))])`
- `findall_sorted(S45, and(functor(old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), T45, U45), struct('amounts:upto', U45, V45), arg(V45, old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), W45), once(or(unify(W45, never(X45)), and(not_unify(W45, never(Y45)), unify(X45, never(W45))))), struct('cases:clause', X45, Z45), univ(A46, ['c', ...Z45]), functor(A46, B46, C46), struct('amounts:upto', C46, D46), arg(D46, A46, S45), findall(1, and(functor(old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), E46, F46), struct('amounts:upto', F46, G46), arg(G46, old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), H46), identical(H46, S45)), []), findall(1, and(functor(A46, I46, J46), struct('amounts:upto', J46, K46), arg(K46, A46, L46), not_identical(L46, S45), once(or(unify(L46, never(M46)), and(not_unify(L46, never(N46)), unify(M46, never(L46))))), findall(1, and(functor(old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), O46, P46), struct('amounts:upto', P46, Q46), arg(Q46, old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), R46), identical(R46, M46)), []), not(struct('cases:settled', M46))), [])), [never(struct('$md:killed', 'butler'))])`
- `univ(all(never(struct('$md:killed', 'butler'))), ['all', never(struct('$md:killed', 'butler'))])`
- `findall(S46, and(functor(all(never(struct('$md:killed', 'butler'))), T46, U46), struct('amounts:upto', U46, V46), arg(V46, all(never(struct('$md:killed', 'butler'))), S46), once(or(eq(V46, 1), and(is(W46, sub(V46, 1)), arg(W46, all(never(struct('$md:killed', 'butler'))), X46), not_identical(S46, X46))))), [never(struct('$md:killed', 'butler'))])`
- cases:completed(\[never killed(butler)\], \[richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:completed(\[never killed(butler)\], \[richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

Clause 69:

`K` = never killed(butler), `Ks` = "\[\]", `Ls` = \[richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], `Case` = \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\], `New` = `struct('new', never(struct('$md:killed', 'butler')))`, `Old` = `old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles')))`, `L` = ?Y46, `_#0` = ?Z46, `Arity150` = ?A47, `I` = ?B47, `_#1` = ?C47, `Arity151` = ?D47, `Ms` = \[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\]

- `univ(struct('new', never(struct('$md:killed', 'butler'))), ['new', never(struct('$md:killed', 'butler'))])`
- `univ(old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), ['old', struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))])`
- `findall(Y46, or(and(functor(struct('new', never(struct('$md:killed', 'butler'))), Z46, A47), struct('amounts:upto', A47, B47), arg(B47, struct('new', never(struct('$md:killed', 'butler'))), Y46)), and(functor(old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), C47, D47), struct('amounts:upto', D47, B47), arg(B47, old(struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), Y46))), [never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))])`
- cases:shown(\[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:shown(\[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

Clause 67:

`Ls` = \[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], `Case` = \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\], `Old` = `old(never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles')))`, `K` = ?E47, `_#0` = ?F47, `Arity136` = ?G47, `I` = ?H47, `L` = ?I47, `M` = ?J47, `_#1` = ?K47, `C` = ?L47, `D` = ?M47, `_#2` = ?N47, `Arity137` = ?O47, `J` = ?P47, `_#3` = ?Q47, `Arity139` = ?R47, `I138` = ?S47, `Item138` = ?T47, `_#4` = ?U47, `Arity140` = ?V47, `H` = ?W47, `N` = ?X47, `P` = ?Y47, `_#5` = ?Z47, `_#6` = ?A48, `Arity142` = ?B48, `I141` = ?C48, `Item141` = ?D48, `Ks0` = "\[\]", `All143` = all, `Item146` = ?E48, `_#7` = ?F48, `Arity148` = ?G48, `I144` = ?H48, `H145` = ?I48, `Before147` = ?J48, `Ks` = "\[\]"

- `univ(old(never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), ['old', never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))])`
- `findall_sorted(E47, and(functor(old(never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), F47, G47), struct('amounts:upto', G47, H47), arg(H47, old(never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), I47), once(or(unify(I47, never(J47)), and(not_unify(I47, never(K47)), unify(J47, never(I47))))), struct('cases:clause', J47, L47), univ(M47, ['c', ...L47]), functor(M47, N47, O47), struct('amounts:upto', O47, P47), arg(P47, M47, E47), findall(1, and(functor(old(never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), Q47, R47), struct('amounts:upto', R47, S47), arg(S47, old(never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), T47), identical(T47, E47)), []), findall(1, and(functor(M47, U47, V47), struct('amounts:upto', V47, W47), arg(W47, M47, X47), not_identical(X47, E47), once(or(unify(X47, never(Y47)), and(not_unify(X47, never(Z47)), unify(Y47, never(X47))))), findall(1, and(functor(old(never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), A48, B48), struct('amounts:upto', B48, C48), arg(C48, old(never(struct('$md:killed', 'butler')), struct('$md:richer', 'butler'), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles'), never(struct('$md:richer', 'Charles'))), D48), identical(D48, Y47)), []), not(struct('cases:settled', Y47))), [])), [])`
- `univ('all', ['all'])`
- `findall(E48, and(functor('all', F48, G48), struct('amounts:upto', G48, H48), arg(H48, 'all', E48), once(or(eq(H48, 1), and(is(I48, sub(H48, 1)), arg(I48, 'all', J48), not_identical(E48, J48))))), [])`
- cases:completed("\[\]", \[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### check 1 holds(Agatha)

Clause 21, line 78:

?who = Agatha

- lives(Agatha)
- certain hates(butler, Agatha)
- certain richer(butler)
- certain never hates(Charles, Agatha)

### certain hates(butler, Agatha)

Clause 63:

`A` = hates(butler, Agatha), `Cs` = \[\[hates(butler, Agatha)\]\]

- cases:possible(hates(butler, Agatha))
- cases:relevant(hates(butler, Agatha), \[\[hates(butler, Agatha)\]\])
- cases:solve(\[\[never hates(butler, Agatha)\], \[hates(butler, Agatha)\]\], none)

### cases:relevant(hates(butler, Agatha), \[\[hates(butler, Agatha)\]\])

Clause 47:

`L` = hates(butler, Agatha), `Cs` = \[\[hates(butler, Agatha)\]\], `M` = never hates(butler, Agatha), `_#0` = ?K48

- `once(or(unify(struct('$md:hates', 'butler', 'Agatha'), never(never(struct('$md:hates', 'butler', 'Agatha')))), and(not_unify(struct('$md:hates', 'butler', 'Agatha'), never(K48)), unify(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'Agatha'))))))`
- cases:gather(\[hates(butler, Agatha)\], \[never hates(butler, Agatha)\], \[\[hates(butler, Agatha)\]\])

### cases:gather(\[hates(butler, Agatha)\], \[never hates(butler, Agatha)\], \[\[hates(butler, Agatha)\]\])

Clause 48:

`Ls` = \[hates(butler, Agatha)\], `Seen` = \[never hates(butler, Agatha)\], `Cs` = \[\[hates(butler, Agatha)\]\], `All` = `all(struct('$md:hates', 'butler', 'Agatha'))`, `Old` = `old(never(struct('$md:hates', 'butler', 'Agatha')))`, `C` = ?L48, `_#0` = ?M48, `Arity90` = ?N48, `I` = ?O48, `L` = ?P48, `D` = ?Q48, `_#1` = ?R48, `Arity91` = ?S48, `J` = ?T48, `K` = ?U48, `_#2` = ?V48, `Arity92` = ?W48, `H` = ?X48, `S` = ?Y48, `Cs0` = \[\[hates(butler, Agatha)\]\], `All93` = `all([struct('$md:hates', 'butler', 'Agatha')])`, `Item96` = ?Z48, `_#3` = ?A49, `Arity98` = ?B49, `I94` = ?C49, `H95` = ?D49, `Before97` = ?E49, `New` = \[\[hates(butler, Agatha)\]\], `Set` = `set([struct('$md:hates', 'butler', 'Agatha')])`, `_#4` = ?F49, `Arity99` = ?G49, `_#5` = ?H49, `Arity100` = ?I49, `Next` = \[never hates(butler, Agatha), hates(butler, Agatha)\], `Met` = `met(never(struct('$md:hates', 'butler', 'Agatha')), struct('$md:hates', 'butler', 'Agatha'))`, `M` = ?J49, `_#6` = ?K49, `Arity101` = ?L49, `_#7` = ?M49, `Arity102` = ?N49, `_#8` = ?O49, `_#9` = ?P49, `Arity104` = ?Q49, `I103` = ?R49, `Item103` = ?S49, `Ms0` = "\[\]", `All105` = all, `Item108` = ?T49, `_#10` = ?U49, `Arity110` = ?V49, `I106` = ?W49, `H107` = ?X49, `Before109` = ?Y49, `Ms` = "\[\]"

- `univ(all(struct('$md:hates', 'butler', 'Agatha')), ['all', struct('$md:hates', 'butler', 'Agatha')])`
- `univ(old(never(struct('$md:hates', 'butler', 'Agatha'))), ['old', never(struct('$md:hates', 'butler', 'Agatha'))])`
- `findall_sorted(L48, and(functor(all(struct('$md:hates', 'butler', 'Agatha')), M48, N48), struct('amounts:upto', N48, O48), arg(O48, all(struct('$md:hates', 'butler', 'Agatha')), P48), struct('cases:helps', P48, L48), univ(Q48, ['c', ...L48]), findall(1, and(functor(Q48, R48, S48), struct('amounts:upto', S48, T48), arg(T48, Q48, U48), functor(old(never(struct('$md:hates', 'butler', 'Agatha'))), V48, W48), struct('amounts:upto', W48, X48), arg(X48, old(never(struct('$md:hates', 'butler', 'Agatha'))), Y48), identical(U48, Y48)), [])), [[struct('$md:hates', 'butler', 'Agatha')]])`
- `univ(all([struct('$md:hates', 'butler', 'Agatha')]), ['all', [struct('$md:hates', 'butler', 'Agatha')]])`
- `findall(Z48, and(functor(all([struct('$md:hates', 'butler', 'Agatha')]), A49, B49), struct('amounts:upto', B49, C49), arg(C49, all([struct('$md:hates', 'butler', 'Agatha')]), Z48), once(or(eq(C49, 1), and(is(D49, sub(C49, 1)), arg(D49, all([struct('$md:hates', 'butler', 'Agatha')]), E49), not_identical(Z48, E49))))), [[struct('$md:hates', 'butler', 'Agatha')]])`
- `univ(set([struct('$md:hates', 'butler', 'Agatha')]), ['set', [struct('$md:hates', 'butler', 'Agatha')]])`
- `findall(P48, or(and(functor(old(never(struct('$md:hates', 'butler', 'Agatha'))), F49, G49), struct('amounts:upto', G49, O48), arg(O48, old(never(struct('$md:hates', 'butler', 'Agatha'))), P48)), and(functor(all(struct('$md:hates', 'butler', 'Agatha')), H49, I49), struct('amounts:upto', I49, O48), arg(O48, all(struct('$md:hates', 'butler', 'Agatha')), P48))), [never(struct('$md:hates', 'butler', 'Agatha')), struct('$md:hates', 'butler', 'Agatha')])`
- `univ(met(never(struct('$md:hates', 'butler', 'Agatha')), struct('$md:hates', 'butler', 'Agatha')), ['met', never(struct('$md:hates', 'butler', 'Agatha')), struct('$md:hates', 'butler', 'Agatha')])`
- `findall_sorted(J49, and(functor(set([struct('$md:hates', 'butler', 'Agatha')]), K49, L49), struct('amounts:upto', L49, O48), arg(O48, set([struct('$md:hates', 'butler', 'Agatha')]), L48), univ(Q48, ['c', ...L48]), functor(Q48, M49, N49), struct('amounts:upto', N49, T48), arg(T48, Q48, U48), once(or(unify(U48, never(J49)), and(not_unify(U48, never(O49)), unify(J49, never(U48))))), findall(1, and(functor(met(never(struct('$md:hates', 'butler', 'Agatha')), struct('$md:hates', 'butler', 'Agatha')), P49, Q49), struct('amounts:upto', Q49, R49), arg(R49, met(never(struct('$md:hates', 'butler', 'Agatha')), struct('$md:hates', 'butler', 'Agatha')), S49), identical(S49, J49)), [])), [])`
- `univ('all', ['all'])`
- `findall(T49, and(functor('all', U49, V49), struct('amounts:upto', V49, W49), arg(W49, 'all', T49), once(or(eq(W49, 1), and(is(X49, sub(W49, 1)), arg(X49, 'all', Y49), not_identical(T49, Y49))))), [])`
- cases:further("\[\]", \[never hates(butler, Agatha), hates(butler, Agatha)\], \[\[hates(butler, Agatha)\]\], \[\[hates(butler, Agatha)\]\])

### certain never hates(Charles, Agatha)

Clause 64:

`A` = hates(Charles, Agatha), `Cs` = \[\[never hates(Charles, Agatha)\]\]

- cases:possible(hates(Charles, Agatha))
- cases:relevant(never hates(Charles, Agatha), \[\[never hates(Charles, Agatha)\]\])
- cases:solve(\[\[hates(Charles, Agatha)\], \[never hates(Charles, Agatha)\]\], none)

### cases:relevant(never hates(Charles, Agatha), \[\[never hates(Charles, Agatha)\]\])

Clause 47:

`L` = never hates(Charles, Agatha), `Cs` = \[\[never hates(Charles, Agatha)\]\], `M` = hates(Charles, Agatha), `_#0` = ?Z49

- `once(or(unify(never(struct('$md:hates', 'Charles', 'Agatha')), never(struct('$md:hates', 'Charles', 'Agatha'))), and(not_unify(never(struct('$md:hates', 'Charles', 'Agatha')), never(Z49)), unify(struct('$md:hates', 'Charles', 'Agatha'), never(never(struct('$md:hates', 'Charles', 'Agatha')))))))`
- cases:gather(\[never hates(Charles, Agatha)\], \[hates(Charles, Agatha)\], \[\[never hates(Charles, Agatha)\]\])

### cases:gather(\[never hates(Charles, Agatha)\], \[hates(Charles, Agatha)\], \[\[never hates(Charles, Agatha)\]\])

Clause 48:

`Ls` = \[never hates(Charles, Agatha)\], `Seen` = \[hates(Charles, Agatha)\], `Cs` = \[\[never hates(Charles, Agatha)\]\], `All` = `all(never(struct('$md:hates', 'Charles', 'Agatha')))`, `Old` = `old(struct('$md:hates', 'Charles', 'Agatha'))`, `C` = ?A50, `_#0` = ?B50, `Arity90` = ?C50, `I` = ?D50, `L` = ?E50, `D` = ?F50, `_#1` = ?G50, `Arity91` = ?H50, `J` = ?I50, `K` = ?J50, `_#2` = ?K50, `Arity92` = ?L50, `H` = ?M50, `S` = ?N50, `Cs0` = \[\[never hates(Charles, Agatha)\]\], `All93` = `all([never(struct('$md:hates', 'Charles', 'Agatha'))])`, `Item96` = ?O50, `_#3` = ?P50, `Arity98` = ?Q50, `I94` = ?R50, `H95` = ?S50, `Before97` = ?T50, `New` = \[\[never hates(Charles, Agatha)\]\], `Set` = `set([never(struct('$md:hates', 'Charles', 'Agatha'))])`, `_#4` = ?U50, `Arity99` = ?V50, `_#5` = ?W50, `Arity100` = ?X50, `Next` = \[hates(Charles, Agatha), never hates(Charles, Agatha)\], `Met` = `met(struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:hates', 'Charles', 'Agatha')))`, `M` = ?Y50, `_#6` = ?Z50, `Arity101` = ?A51, `_#7` = ?B51, `Arity102` = ?C51, `_#8` = ?D51, `_#9` = ?E51, `Arity104` = ?F51, `I103` = ?G51, `Item103` = ?H51, `Ms0` = "\[\]", `All105` = all, `Item108` = ?I51, `_#10` = ?J51, `Arity110` = ?K51, `I106` = ?L51, `H107` = ?M51, `Before109` = ?N51, `Ms` = "\[\]"

- `univ(all(never(struct('$md:hates', 'Charles', 'Agatha'))), ['all', never(struct('$md:hates', 'Charles', 'Agatha'))])`
- `univ(old(struct('$md:hates', 'Charles', 'Agatha')), ['old', struct('$md:hates', 'Charles', 'Agatha')])`
- `findall_sorted(A50, and(functor(all(never(struct('$md:hates', 'Charles', 'Agatha'))), B50, C50), struct('amounts:upto', C50, D50), arg(D50, all(never(struct('$md:hates', 'Charles', 'Agatha'))), E50), struct('cases:helps', E50, A50), univ(F50, ['c', ...A50]), findall(1, and(functor(F50, G50, H50), struct('amounts:upto', H50, I50), arg(I50, F50, J50), functor(old(struct('$md:hates', 'Charles', 'Agatha')), K50, L50), struct('amounts:upto', L50, M50), arg(M50, old(struct('$md:hates', 'Charles', 'Agatha')), N50), identical(J50, N50)), [])), [[never(struct('$md:hates', 'Charles', 'Agatha'))]])`
- `univ(all([never(struct('$md:hates', 'Charles', 'Agatha'))]), ['all', [never(struct('$md:hates', 'Charles', 'Agatha'))]])`
- `findall(O50, and(functor(all([never(struct('$md:hates', 'Charles', 'Agatha'))]), P50, Q50), struct('amounts:upto', Q50, R50), arg(R50, all([never(struct('$md:hates', 'Charles', 'Agatha'))]), O50), once(or(eq(R50, 1), and(is(S50, sub(R50, 1)), arg(S50, all([never(struct('$md:hates', 'Charles', 'Agatha'))]), T50), not_identical(O50, T50))))), [[never(struct('$md:hates', 'Charles', 'Agatha'))]])`
- `univ(set([never(struct('$md:hates', 'Charles', 'Agatha'))]), ['set', [never(struct('$md:hates', 'Charles', 'Agatha'))]])`
- `findall(E50, or(and(functor(old(struct('$md:hates', 'Charles', 'Agatha')), U50, V50), struct('amounts:upto', V50, D50), arg(D50, old(struct('$md:hates', 'Charles', 'Agatha')), E50)), and(functor(all(never(struct('$md:hates', 'Charles', 'Agatha'))), W50, X50), struct('amounts:upto', X50, D50), arg(D50, all(never(struct('$md:hates', 'Charles', 'Agatha'))), E50))), [struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:hates', 'Charles', 'Agatha'))])`
- `univ(met(struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:hates', 'Charles', 'Agatha'))), ['met', struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:hates', 'Charles', 'Agatha'))])`
- `findall_sorted(Y50, and(functor(set([never(struct('$md:hates', 'Charles', 'Agatha'))]), Z50, A51), struct('amounts:upto', A51, D50), arg(D50, set([never(struct('$md:hates', 'Charles', 'Agatha'))]), A50), univ(F50, ['c', ...A50]), functor(F50, B51, C51), struct('amounts:upto', C51, I50), arg(I50, F50, J50), once(or(unify(J50, never(Y50)), and(not_unify(J50, never(D51)), unify(Y50, never(J50))))), findall(1, and(functor(met(struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:hates', 'Charles', 'Agatha'))), E51, F51), struct('amounts:upto', F51, G51), arg(G51, met(struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:hates', 'Charles', 'Agatha'))), H51), identical(H51, Y50)), [])), [])`
- `univ('all', ['all'])`
- `findall(I51, and(functor('all', J51, K51), struct('amounts:upto', K51, L51), arg(L51, 'all', I51), once(or(eq(L51, 1), and(is(M51, sub(L51, 1)), arg(M51, 'all', N51), not_identical(I51, N51))))), [])`
- cases:further("\[\]", \[hates(Charles, Agatha), never hates(Charles, Agatha)\], \[\[never hates(Charles, Agatha)\]\], \[\[never hates(Charles, Agatha)\]\])

### check 1 holds(butler)

Clause 21, line 78:

?who = butler

- lives(butler)
- certain hates(butler, Agatha)
- certain richer(butler)
- certain never hates(Charles, Agatha)

### check 1 holds(Charles)

Clause 21, line 78:

?who = Charles

- lives(Charles)
- certain hates(butler, Agatha)
- certain richer(butler)
- certain never hates(Charles, Agatha)

## Derived facts

### question 1(?O51)

- question 1(Agatha)

### cases:possible(?O51)

- cases:possible(killed(Agatha))
- cases:possible(killed(butler))
- cases:possible(killed(Charles))
- cases:possible(richer(Agatha))
- cases:possible(hates(butler, Agatha))
- cases:possible(richer(butler))
- cases:possible(hates(butler, butler))
- cases:possible(richer(Charles))
- cases:possible(hates(butler, Charles))
- cases:possible(hates(Agatha, Agatha))
- cases:possible(hates(Charles, Agatha))
- cases:possible(hates(Agatha, Charles))
- cases:possible(hates(Charles, Charles))

### cases:clause(?O51, ?P51)

- cases:clause(killed(Agatha), \[killed(Agatha), killed(butler), killed(Charles)\])
- cases:clause(killed(butler), \[killed(Agatha), killed(butler), killed(Charles)\])
- cases:clause(killed(Charles), \[killed(Agatha), killed(butler), killed(Charles)\])
- cases:clause(richer(Agatha), \[richer(Agatha), hates(butler, Agatha)\])
- cases:clause(hates(butler, Agatha), \[richer(Agatha), hates(butler, Agatha)\])
- cases:clause(richer(butler), \[richer(butler), hates(butler, butler)\])
- cases:clause(hates(butler, butler), \[richer(butler), hates(butler, butler)\])
- cases:clause(richer(Charles), \[richer(Charles), hates(butler, Charles)\])
- cases:clause(hates(butler, Charles), \[richer(Charles), hates(butler, Charles)\])
- cases:clause(hates(Agatha, Agatha), \[hates(Agatha, Agatha), never killed(Agatha)\])
- cases:clause(never killed(Agatha), \[hates(Agatha, Agatha), never killed(Agatha)\])
- cases:clause(hates(butler, Agatha), \[hates(butler, Agatha), never killed(butler)\])
- cases:clause(never killed(butler), \[hates(butler, Agatha), never killed(butler)\])
- cases:clause(hates(Charles, Agatha), \[hates(Charles, Agatha), never killed(Charles)\])
- cases:clause(never killed(Charles), \[hates(Charles, Agatha), never killed(Charles)\])
- cases:clause(never richer(Agatha), \[never richer(Agatha), never killed(Agatha)\])
- cases:clause(never killed(Agatha), \[never richer(Agatha), never killed(Agatha)\])
- cases:clause(never richer(butler), \[never richer(butler), never killed(butler)\])
- cases:clause(never killed(butler), \[never richer(butler), never killed(butler)\])
- cases:clause(never richer(Charles), \[never richer(Charles), never killed(Charles)\])
- cases:clause(never killed(Charles), \[never richer(Charles), never killed(Charles)\])
- cases:clause(never hates(Charles, Agatha), \[never hates(Charles, Agatha), never hates(Agatha, Agatha)\])
- cases:clause(never hates(Agatha, Agatha), \[never hates(Charles, Agatha), never hates(Agatha, Agatha)\])
- cases:clause(hates(butler, Agatha), \[hates(butler, Agatha), never hates(Agatha, Agatha)\])
- cases:clause(never hates(Agatha, Agatha), \[hates(butler, Agatha), never hates(Agatha, Agatha)\])
- cases:clause(never hates(butler, Agatha), \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\])
- cases:clause(never hates(butler, butler), \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\])
- cases:clause(never hates(butler, Charles), \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\])
- cases:clause(hates(Agatha, Agatha), \[hates(Agatha, Agatha)\])
- cases:clause(hates(Agatha, Charles), \[hates(Agatha, Charles)\])
- cases:clause(hates(butler, Agatha), \[hates(butler, Agatha)\])
- cases:clause(hates(butler, Charles), \[hates(butler, Charles)\])
- cases:clause(never hates(Charles, Charles), \[never hates(Charles, Charles), never hates(Agatha, Charles)\])
- cases:clause(never hates(Agatha, Charles), \[never hates(Charles, Charles), never hates(Agatha, Charles)\])
- cases:clause(hates(butler, Charles), \[hates(butler, Charles), never hates(Agatha, Charles)\])
- cases:clause(never hates(Agatha, Charles), \[hates(butler, Charles), never hates(Agatha, Charles)\])
- cases:clause(never hates(Charles, Agatha), \[never hates(Charles, Agatha)\])
- cases:clause(never hates(Charles, Charles), \[never hates(Charles, Charles)\])

### hates(?O51, ?P51)

- hates(Agatha, Agatha)
- hates(Agatha, Charles)
- hates(butler, Agatha)
- hates(butler, Charles)

### never ?O51

- never hates(Charles, Agatha)
- never hates(Charles, Charles)

### cases:denial(?O51)

- cases:denial(richer(Agatha))
- cases:denial(richer(butler))
- cases:denial(richer(Charles))
- cases:denial(hates(Charles, Agatha))
- cases:denial(hates(butler, Agatha))
- cases:denial(hates(Charles, Charles))

### question 2(?O51)

- question 2(butler)
- question 2(Charles)

### question 3(?O51)

- question 3(butler)

### question 4(?O51, ?P51)

- question 4(Agatha, \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])
- question 4(Charles, \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### check 1 holds(?O51)

- check 1 holds(Agatha)
- check 1 holds(butler)
- check 1 holds(Charles)

### check 1 fails(?O51)

No answers.

## Calls

### question 1(?A)

- question 1(Agatha)

### certain killed(?B)

- certain killed(Agatha)

### cases:possible(killed(?C))

- cases:possible(killed(Agatha))
- cases:possible(killed(butler))
- cases:possible(killed(Charles))

### cases:relevant(killed(Agatha), ?D)

- cases:relevant(killed(Agatha), \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[killed(Agatha)\], \[never killed(Agatha)\], ?E)

- cases:gather(\[killed(Agatha)\], \[never killed(Agatha)\], \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### amounts:upto(1, ?F)

- amounts:upto(1, 1)

### cases:helps(killed(Agatha), ?G)

- cases:helps(killed(Agatha), \[killed(Agatha), killed(butler), killed(Charles)\])

### cases:settled(killed(Agatha))

No.

### cases:clause(killed(Agatha), \[killed(Agatha)\])

No.

### cases:clause(killed(Agatha), ?H)

- cases:clause(killed(Agatha), \[killed(Agatha), killed(butler), killed(Charles)\])

### amounts:upto(3, ?I)

- amounts:upto(3, 1)
- amounts:upto(3, 2)
- amounts:upto(3, 3)

### amounts:upto(2, ?J)

- amounts:upto(2, 1)
- amounts:upto(2, 2)

### cases:settled(killed(butler))

No.

### cases:clause(killed(butler), \[killed(butler)\])

No.

### cases:clause(never killed(butler), ?_10)

- cases:clause(never killed(butler), \[hates(butler, Agatha), never killed(butler)\])
- cases:clause(never killed(butler), \[never richer(butler), never killed(butler)\])

### cases:settled(killed(Charles))

No.

### cases:clause(killed(Charles), \[killed(Charles)\])

No.

### cases:clause(never killed(Charles), ?_10)

- cases:clause(never killed(Charles), \[hates(Charles, Agatha), never killed(Charles)\])
- cases:clause(never killed(Charles), \[never richer(Charles), never killed(Charles)\])

### cases:further(\[never killed(Charles), never killed(butler)\], \[never killed(Agatha), killed(Agatha)\], \[\[killed(Agatha), killed(butler), killed(Charles)\]\], ?L)

- cases:further(\[never killed(Charles), never killed(butler)\], \[never killed(Agatha), killed(Agatha)\], \[\[killed(Agatha), killed(butler), killed(Charles)\]\], \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[never killed(Charles), never killed(butler)\], \[never killed(Agatha), killed(Agatha)\], ?M)

- cases:gather(\[never killed(Charles), never killed(butler)\], \[never killed(Agatha), killed(Agatha)\], \[\[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:helps(never killed(Charles), ?N)

- cases:helps(never killed(Charles), \[hates(Charles, Agatha), never killed(Charles)\])
- cases:helps(never killed(Charles), \[never richer(Charles), never killed(Charles)\])

### cases:settled(never killed(Charles))

No.

### cases:clause(never killed(Charles), \[never killed(Charles)\])

No.

### cases:clause(never killed(Charles), ?O)

- cases:clause(never killed(Charles), \[hates(Charles, Agatha), never killed(Charles)\])
- cases:clause(never killed(Charles), \[never richer(Charles), never killed(Charles)\])

### cases:settled(hates(Charles, Agatha))

No.

### cases:clause(hates(Charles, Agatha), \[hates(Charles, Agatha)\])

No.

### cases:clause(never hates(Charles, Agatha), ?_15)

- cases:clause(never hates(Charles, Agatha), \[never hates(Charles, Agatha), never hates(Agatha, Agatha)\])
- cases:clause(never hates(Charles, Agatha), \[never hates(Charles, Agatha)\])

### cases:settled(never richer(Charles))

No.

### cases:clause(never richer(Charles), \[never richer(Charles)\])

No.

### cases:clause(richer(Charles), ?_15)

- cases:clause(richer(Charles), \[richer(Charles), hates(butler, Charles)\])

### cases:helps(never killed(butler), ?N)

- cases:helps(never killed(butler), \[never richer(butler), never killed(butler)\])

### cases:settled(never killed(butler))

No.

### cases:clause(never killed(butler), \[never killed(butler)\])

No.

### cases:clause(never killed(butler), ?Q)

- cases:clause(never killed(butler), \[hates(butler, Agatha), never killed(butler)\])
- cases:clause(never killed(butler), \[never richer(butler), never killed(butler)\])

### cases:settled(hates(butler, Agatha))

Yes.

### cases:clause(hates(butler, Agatha), \[hates(butler, Agatha)\])

Yes.

### cases:clause(never hates(butler, Agatha), ?_17)

- cases:clause(never hates(butler, Agatha), \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\])

### cases:settled(never richer(butler))

No.

### cases:clause(never richer(butler), \[never richer(butler)\])

No.

### cases:clause(richer(butler), ?_17)

- cases:clause(richer(butler), \[richer(butler), hates(butler, butler)\])

### amounts:upto(4, ?S)

- amounts:upto(4, 1)
- amounts:upto(4, 2)
- amounts:upto(4, 3)
- amounts:upto(4, 4)

### amounts:upto(6, ?T)

- amounts:upto(6, 1)
- amounts:upto(6, 2)
- amounts:upto(6, 3)
- amounts:upto(6, 4)
- amounts:upto(6, 5)
- amounts:upto(6, 6)

### amounts:upto(5, ?U)

- amounts:upto(5, 1)
- amounts:upto(5, 2)
- amounts:upto(5, 3)
- amounts:upto(5, 4)
- amounts:upto(5, 5)

### cases:further(\[killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler)\], \[\[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\]\], ?V)

- cases:further(\[killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler)\], \[\[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\]\], \[\[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler)\], ?W)

- cases:gather(\[killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler)\], \[\[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:helps(killed(Charles), ?X)

- cases:helps(killed(Charles), \[killed(Agatha), killed(butler), killed(Charles)\])

### cases:clause(killed(Charles), ?Y)

- cases:clause(killed(Charles), \[killed(Agatha), killed(butler), killed(Charles)\])

### cases:clause(never killed(Agatha), ?_25)

- cases:clause(never killed(Agatha), \[hates(Agatha, Agatha), never killed(Agatha)\])
- cases:clause(never killed(Agatha), \[never richer(Agatha), never killed(Agatha)\])

### cases:helps(killed(butler), ?X)

- cases:helps(killed(butler), \[killed(Agatha), killed(butler), killed(Charles)\])

### cases:clause(killed(butler), ?A1)

- cases:clause(killed(butler), \[killed(Agatha), killed(butler), killed(Charles)\])

### cases:helps(richer(Charles), ?X)

No answers.

### cases:settled(richer(Charles))

No.

### cases:clause(richer(Charles), \[richer(Charles)\])

No.

### cases:clause(richer(Charles), ?B1)

- cases:clause(richer(Charles), \[richer(Charles), hates(butler, Charles)\])

### cases:settled(hates(butler, Charles))

Yes.

### cases:clause(hates(butler, Charles), \[hates(butler, Charles)\])

Yes.

### cases:clause(never hates(butler, Charles), ?_28)

- cases:clause(never hates(butler, Charles), \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\])

### cases:helps(richer(butler), ?X)

- cases:helps(richer(butler), \[richer(butler), hates(butler, butler)\])

### cases:settled(richer(butler))

No.

### cases:clause(richer(butler), \[richer(butler)\])

No.

### cases:clause(richer(butler), ?D1)

- cases:clause(richer(butler), \[richer(butler), hates(butler, butler)\])

### cases:settled(hates(butler, butler))

No.

### cases:clause(hates(butler, butler), \[hates(butler, butler)\])

No.

### cases:clause(never hates(butler, butler), ?_30)

- cases:clause(never hates(butler, butler), \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\])

### cases:helps(never hates(Charles, Agatha), ?X)

- cases:helps(never hates(Charles, Agatha), \[never hates(Charles, Agatha)\])

### cases:settled(never hates(Charles, Agatha))

Yes.

### cases:clause(never hates(Charles, Agatha), \[never hates(Charles, Agatha)\])

Yes.

### amounts:upto(9, ?F1)

- amounts:upto(9, 1)
- amounts:upto(9, 2)
- amounts:upto(9, 3)
- amounts:upto(9, 4)
- amounts:upto(9, 5)
- amounts:upto(9, 6)
- amounts:upto(9, 7)
- amounts:upto(9, 8)
- amounts:upto(9, 9)

### amounts:upto(8, ?G1)

- amounts:upto(8, 1)
- amounts:upto(8, 2)
- amounts:upto(8, 3)
- amounts:upto(8, 4)
- amounts:upto(8, 5)
- amounts:upto(8, 6)
- amounts:upto(8, 7)
- amounts:upto(8, 8)

### amounts:upto(7, ?H1)

- amounts:upto(7, 1)
- amounts:upto(7, 2)
- amounts:upto(7, 3)
- amounts:upto(7, 4)
- amounts:upto(7, 5)
- amounts:upto(7, 6)
- amounts:upto(7, 7)

### cases:further(\[never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], \[\[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\]\], ?I1)

- cases:further(\[never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], \[\[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\]\], \[\[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], ?J1)

- cases:gather(\[never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:helps(never richer(butler), ?K1)

- cases:helps(never richer(butler), \[never richer(butler), never killed(butler)\])

### cases:clause(never richer(butler), ?L1)

- cases:clause(never richer(butler), \[never richer(butler), never killed(butler)\])

### cases:clause(killed(butler), ?_38)

- cases:clause(killed(butler), \[killed(Agatha), killed(butler), killed(Charles)\])

### cases:helps(never hates(butler, butler), ?K1)

- cases:helps(never hates(butler, butler), \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\])

### cases:settled(never hates(butler, butler))

No.

### cases:clause(never hates(butler, butler), \[never hates(butler, butler)\])

No.

### cases:clause(never hates(butler, butler), ?N1)

- cases:clause(never hates(butler, butler), \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\])

### cases:settled(never hates(butler, Agatha))

No.

### cases:clause(never hates(butler, Agatha), \[never hates(butler, Agatha)\])

No.

### cases:clause(hates(butler, Agatha), ?_40)

- cases:clause(hates(butler, Agatha), \[richer(Agatha), hates(butler, Agatha)\])
- cases:clause(hates(butler, Agatha), \[hates(butler, Agatha), never killed(butler)\])
- cases:clause(hates(butler, Agatha), \[hates(butler, Agatha), never hates(Agatha, Agatha)\])
- cases:clause(hates(butler, Agatha), \[hates(butler, Agatha)\])

### cases:settled(never hates(butler, Charles))

No.

### cases:clause(never hates(butler, Charles), \[never hates(butler, Charles)\])

No.

### cases:clause(hates(butler, Charles), ?_40)

- cases:clause(hates(butler, Charles), \[richer(Charles), hates(butler, Charles)\])
- cases:clause(hates(butler, Charles), \[hates(butler, Charles)\])
- cases:clause(hates(butler, Charles), \[hates(butler, Charles), never hates(Agatha, Charles)\])

### cases:helps(hates(Charles, Agatha), ?K1)

- cases:helps(hates(Charles, Agatha), \[hates(Charles, Agatha), never killed(Charles)\])

### cases:clause(hates(Charles, Agatha), ?P1)

- cases:clause(hates(Charles, Agatha), \[hates(Charles, Agatha), never killed(Charles)\])

### cases:clause(killed(Charles), ?_42)

- cases:clause(killed(Charles), \[killed(Agatha), killed(butler), killed(Charles)\])

### amounts:upto(12, ?R1)

- amounts:upto(12, 1)
- amounts:upto(12, 2)
- amounts:upto(12, 3)
- amounts:upto(12, 4)
- amounts:upto(12, 5)
- amounts:upto(12, 6)
- amounts:upto(12, 7)
- amounts:upto(12, 8)
- amounts:upto(12, 9)
- amounts:upto(12, 10)
- amounts:upto(12, 11)
- amounts:upto(12, 12)

### amounts:upto(11, ?S1)

- amounts:upto(11, 1)
- amounts:upto(11, 2)
- amounts:upto(11, 3)
- amounts:upto(11, 4)
- amounts:upto(11, 5)
- amounts:upto(11, 6)
- amounts:upto(11, 7)
- amounts:upto(11, 8)
- amounts:upto(11, 9)
- amounts:upto(11, 10)
- amounts:upto(11, 11)

### amounts:upto(10, ?T1)

- amounts:upto(10, 1)
- amounts:upto(10, 2)
- amounts:upto(10, 3)
- amounts:upto(10, 4)
- amounts:upto(10, 5)
- amounts:upto(10, 6)
- amounts:upto(10, 7)
- amounts:upto(10, 8)
- amounts:upto(10, 9)
- amounts:upto(10, 10)

### cases:further(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], ?U1)

- cases:further(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], ?V1)

- cases:gather(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:helps(hates(butler, Agatha), ?W1)

- cases:helps(hates(butler, Agatha), \[hates(butler, Agatha)\])

### cases:helps(hates(butler, Charles), ?W1)

- cases:helps(hates(butler, Charles), \[hates(butler, Charles)\])

### cases:helps(hates(butler, butler), ?W1)

- cases:helps(hates(butler, butler), \[richer(butler), hates(butler, butler)\])

### cases:clause(hates(butler, butler), ?X1)

- cases:clause(hates(butler, butler), \[richer(butler), hates(butler, butler)\])

### cases:clause(never richer(butler), ?_50)

- cases:clause(never richer(butler), \[never richer(butler), never killed(butler)\])

### amounts:upto(15, ?Z1)

- amounts:upto(15, 1)
- amounts:upto(15, 2)
- amounts:upto(15, 3)
- amounts:upto(15, 4)
- amounts:upto(15, 5)
- amounts:upto(15, 6)
- amounts:upto(15, 7)
- amounts:upto(15, 8)
- amounts:upto(15, 9)
- amounts:upto(15, 10)
- amounts:upto(15, 11)
- amounts:upto(15, 12)
- amounts:upto(15, 13)
- amounts:upto(15, 14)
- amounts:upto(15, 15)

### amounts:upto(14, ?A2)

- amounts:upto(14, 1)
- amounts:upto(14, 2)
- amounts:upto(14, 3)
- amounts:upto(14, 4)
- amounts:upto(14, 5)
- amounts:upto(14, 6)
- amounts:upto(14, 7)
- amounts:upto(14, 8)
- amounts:upto(14, 9)
- amounts:upto(14, 10)
- amounts:upto(14, 11)
- amounts:upto(14, 12)
- amounts:upto(14, 13)
- amounts:upto(14, 14)

### amounts:upto(13, ?B2)

- amounts:upto(13, 1)
- amounts:upto(13, 2)
- amounts:upto(13, 3)
- amounts:upto(13, 4)
- amounts:upto(13, 5)
- amounts:upto(13, 6)
- amounts:upto(13, 7)
- amounts:upto(13, 8)
- amounts:upto(13, 9)
- amounts:upto(13, 10)
- amounts:upto(13, 11)
- amounts:upto(13, 12)
- amounts:upto(13, 13)

### cases:further(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], ?C2)

- cases:further(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], ?D2)

- cases:gather(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], "\[\]")

### cases:helps(never hates(butler, Agatha), ?E2)

- cases:helps(never hates(butler, Agatha), \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\])

### cases:clause(never hates(butler, Agatha), ?F2)

- cases:clause(never hates(butler, Agatha), \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\])

### cases:clause(hates(butler, butler), ?_58)

- cases:clause(hates(butler, butler), \[richer(butler), hates(butler, butler)\])

### cases:helps(never hates(butler, Charles), ?E2)

- cases:helps(never hates(butler, Charles), \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\])

### cases:clause(never hates(butler, Charles), ?H2)

- cases:clause(never hates(butler, Charles), \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\])

### amounts:upto(0, ?I2)

No answers.

### cases:further("\[\]", \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler), never hates(butler, Agatha), never hates(butler, Charles)\], "\[\]", ?J2)

- cases:further("\[\]", \[never killed(Agatha), killed(Agatha), never killed(Charles), never killed(butler), killed(Charles), killed(butler), richer(Charles), richer(butler), never hates(Charles, Agatha), never richer(butler), never hates(butler, butler), hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler), never hates(butler, Agatha), never hates(butler, Charles)\], "\[\]", "\[\]")

### cases:solve(\[\[never killed(Agatha)\], \[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[never richer(butler), never killed(butler)\], \[hates(Charles, Agatha), never killed(Charles)\], \[richer(butler), hates(butler, butler)\], \[never hates(Charles, Agatha)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:killed', 'Agatha'))), c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'Charles', 'Agatha'))), c(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))), c(struct('$md:hates', 'butler', 'Agatha')), c(struct('$md:hates', 'butler', 'Charles')))`, none)

Yes.

### cases:step(\[never killed(Agatha), never hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles)\], `set(c(never(struct('$md:killed', 'Agatha'))), c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'Charles', 'Agatha'))), c(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))), c(struct('$md:hates', 'butler', 'Agatha')), c(struct('$md:hates', 'butler', 'Charles')))`, none)

Yes.

### cases:clash(\[never killed(Agatha), never hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles)\])

No.

### cases:branch(\[never killed(Agatha), never hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles)\], `set(c(never(struct('$md:killed', 'Agatha'))), c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'Charles', 'Agatha'))), c(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))), c(struct('$md:hates', 'butler', 'Agatha')), c(struct('$md:hates', 'butler', 'Charles')))`, none)

Yes.

### cases:search(`set(c(struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(never(struct('$md:killed', 'Charles'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, ?K2)

- cases:search(`set(c(struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(never(struct('$md:killed', 'Charles'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, none)

### cases:step(\[never killed(Charles), never hates(butler, butler)\], `set(c(struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(never(struct('$md:killed', 'Charles'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, ?L2)

- cases:step(\[never killed(Charles), never hates(butler, butler)\], `set(c(struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(never(struct('$md:killed', 'Charles'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, none)

### cases:clash(\[never killed(Charles), never hates(butler, butler)\])

No.

### cases:branch(\[never killed(Charles), never hates(butler, butler)\], `set(c(struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(never(struct('$md:killed', 'Charles'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, ?M2)

- cases:branch(\[never killed(Charles), never hates(butler, butler)\], `set(c(struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(never(struct('$md:killed', 'Charles'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, none)

### cases:search(`set(c(struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler')))`, ?N2)

- cases:search(`set(c(struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler')))`, none)

### cases:step(\[killed(butler), richer(butler)\], `set(c(struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler')))`, ?O2)

- cases:step(\[killed(butler), richer(butler)\], `set(c(struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler')))`, none)

### cases:clash(\[killed(butler), richer(butler)\])

No.

### cases:branch(\[killed(butler), richer(butler)\], `set(c(struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler')))`, ?P2)

- cases:branch(\[killed(butler), richer(butler)\], `set(c(struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler')))`, none)

### cases:search(`set('c')`, ?Q2)

- cases:search(`set('c')`, none)

### cases:step("\[\]", `set('c')`, ?R2)

- cases:step("\[\]", `set('c')`, none)

### cases:record(none, \[killed(butler), richer(butler)\], ?S2)

- cases:record(none, \[killed(butler), richer(butler)\], none)

### cases:record(none, \[never killed(Charles), never hates(butler, butler)\], ?T2)

- cases:record(none, \[never killed(Charles), never hates(butler, butler)\], none)

### cases:record(none, \[never killed(Agatha), never hates(Charles, Agatha), hates(butler, Agatha), hates(butler, Charles)\], none)

Yes.

### cases:relevant(killed(butler), ?D)

- cases:relevant(killed(butler), \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Agatha), never killed(Agatha)\], \[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\])

### cases:gather(\[killed(butler)\], \[never killed(butler)\], ?U2)

- cases:gather(\[killed(butler)\], \[never killed(butler)\], \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Agatha), never killed(Agatha)\], \[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\])

### cases:further(\[never killed(Agatha), never killed(Charles)\], \[never killed(butler), killed(butler)\], \[\[killed(Agatha), killed(butler), killed(Charles)\]\], ?V2)

- cases:further(\[never killed(Agatha), never killed(Charles)\], \[never killed(butler), killed(butler)\], \[\[killed(Agatha), killed(butler), killed(Charles)\]\], \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Agatha), never killed(Agatha)\], \[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\])

### cases:gather(\[never killed(Agatha), never killed(Charles)\], \[never killed(butler), killed(butler)\], ?W2)

- cases:gather(\[never killed(Agatha), never killed(Charles)\], \[never killed(butler), killed(butler)\], \[\[never richer(Agatha), never killed(Agatha)\], \[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\])

### cases:helps(never killed(Agatha), ?X2)

- cases:helps(never killed(Agatha), \[never richer(Agatha), never killed(Agatha)\])

### cases:settled(never killed(Agatha))

No.

### cases:clause(never killed(Agatha), \[never killed(Agatha)\])

No.

### cases:clause(never killed(Agatha), ?Y2)

- cases:clause(never killed(Agatha), \[hates(Agatha, Agatha), never killed(Agatha)\])
- cases:clause(never killed(Agatha), \[never richer(Agatha), never killed(Agatha)\])

### cases:settled(hates(Agatha, Agatha))

Yes.

### cases:clause(hates(Agatha, Agatha), \[hates(Agatha, Agatha)\])

Yes.

### cases:clause(never hates(Agatha, Agatha), ?_77)

- cases:clause(never hates(Agatha, Agatha), \[never hates(Charles, Agatha), never hates(Agatha, Agatha)\])
- cases:clause(never hates(Agatha, Agatha), \[hates(butler, Agatha), never hates(Agatha, Agatha)\])

### cases:settled(never richer(Agatha))

No.

### cases:clause(never richer(Agatha), \[never richer(Agatha)\])

No.

### cases:clause(richer(Agatha), ?_77)

- cases:clause(richer(Agatha), \[richer(Agatha), hates(butler, Agatha)\])

### cases:further(\[killed(Agatha), killed(Charles), richer(Agatha), richer(Charles), never hates(Charles, Agatha)\], \[never killed(butler), killed(butler), never killed(Agatha), never killed(Charles)\], \[\[never richer(Agatha), never killed(Agatha)\], \[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\]\], ?A3)

- cases:further(\[killed(Agatha), killed(Charles), richer(Agatha), richer(Charles), never hates(Charles, Agatha)\], \[never killed(butler), killed(butler), never killed(Agatha), never killed(Charles)\], \[\[never richer(Agatha), never killed(Agatha)\], \[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\]\], \[\[never richer(Agatha), never killed(Agatha)\], \[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\])

### cases:gather(\[killed(Agatha), killed(Charles), richer(Agatha), richer(Charles), never hates(Charles, Agatha)\], \[never killed(butler), killed(butler), never killed(Agatha), never killed(Charles)\], ?B3)

- cases:gather(\[killed(Agatha), killed(Charles), richer(Agatha), richer(Charles), never hates(Charles, Agatha)\], \[never killed(butler), killed(butler), never killed(Agatha), never killed(Charles)\], \[\[never hates(Charles, Agatha)\]\])

### cases:helps(richer(Agatha), ?C3)

No answers.

### cases:settled(richer(Agatha))

No.

### cases:clause(richer(Agatha), \[richer(Agatha)\])

No.

### cases:clause(richer(Agatha), ?D3)

- cases:clause(richer(Agatha), \[richer(Agatha), hates(butler, Agatha)\])

### cases:further(\[hates(Charles, Agatha)\], \[never killed(butler), killed(butler), never killed(Agatha), never killed(Charles), killed(Agatha), killed(Charles), richer(Agatha), richer(Charles), never hates(Charles, Agatha)\], \[\[never hates(Charles, Agatha)\]\], ?E3)

- cases:further(\[hates(Charles, Agatha)\], \[never killed(butler), killed(butler), never killed(Agatha), never killed(Charles), killed(Agatha), killed(Charles), richer(Agatha), richer(Charles), never hates(Charles, Agatha)\], \[\[never hates(Charles, Agatha)\]\], \[\[never hates(Charles, Agatha)\]\])

### cases:gather(\[hates(Charles, Agatha)\], \[never killed(butler), killed(butler), never killed(Agatha), never killed(Charles), killed(Agatha), killed(Charles), richer(Agatha), richer(Charles), never hates(Charles, Agatha)\], ?F3)

- cases:gather(\[hates(Charles, Agatha)\], \[never killed(butler), killed(butler), never killed(Agatha), never killed(Charles), killed(Agatha), killed(Charles), richer(Agatha), richer(Charles), never hates(Charles, Agatha)\], "\[\]")

### cases:further("\[\]", \[never killed(butler), killed(butler), never killed(Agatha), never killed(Charles), killed(Agatha), killed(Charles), richer(Agatha), richer(Charles), never hates(Charles, Agatha), hates(Charles, Agatha)\], "\[\]", ?G3)

- cases:further("\[\]", \[never killed(butler), killed(butler), never killed(Agatha), never killed(Charles), killed(Agatha), killed(Charles), richer(Agatha), richer(Charles), never hates(Charles, Agatha), hates(Charles, Agatha)\], "\[\]", "\[\]")

### cases:solve(\[\[never killed(butler)\], \[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Agatha), never killed(Agatha)\], \[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:killed', 'butler'))), c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:hates', 'Charles', 'Agatha'))))`, none)

No.

### cases:step(\[never killed(butler), never hates(Charles, Agatha)\], `set(c(never(struct('$md:killed', 'butler'))), c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:hates', 'Charles', 'Agatha'))))`, none)

No.

### cases:clash(\[never killed(butler), never hates(Charles, Agatha)\])

No.

### cases:branch(\[never killed(butler), never hates(Charles, Agatha)\], `set(c(never(struct('$md:killed', 'butler'))), c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:hates', 'Charles', 'Agatha'))))`, none)

No.

### cases:search(`set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:killed', 'Charles'))))`, ?H3)

- cases:search(`set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:killed', 'Charles'))))`, cases:open(\[never killed(Charles), killed(Agatha), never richer(Agatha)\]))

### cases:step(\[never killed(Charles)\], `set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:killed', 'Charles'))))`, ?I3)

- cases:step(\[never killed(Charles)\], `set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:killed', 'Charles'))))`, cases:open(\[never killed(Charles), killed(Agatha), never richer(Agatha)\]))

### cases:clash(\[never killed(Charles)\])

No.

### cases:branch(\[never killed(Charles)\], `set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:killed', 'Charles'))))`, ?J3)

- cases:branch(\[never killed(Charles)\], `set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:killed', 'Charles'))))`, cases:open(\[never killed(Charles), killed(Agatha), never richer(Agatha)\]))

### cases:search(`set(c(struct('$md:killed', 'Agatha')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))))`, ?K3)

- cases:search(`set(c(struct('$md:killed', 'Agatha')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))))`, cases:open(\[killed(Agatha), never richer(Agatha)\]))

### cases:step(\[killed(Agatha)\], `set(c(struct('$md:killed', 'Agatha')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))))`, ?L3)

- cases:step(\[killed(Agatha)\], `set(c(struct('$md:killed', 'Agatha')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))))`, cases:open(\[killed(Agatha), never richer(Agatha)\]))

### cases:clash(\[killed(Agatha)\])

No.

### cases:branch(\[killed(Agatha)\], `set(c(struct('$md:killed', 'Agatha')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))))`, ?M3)

- cases:branch(\[killed(Agatha)\], `set(c(struct('$md:killed', 'Agatha')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))))`, cases:open(\[killed(Agatha), never richer(Agatha)\]))

### cases:search(`set(c(never(struct('$md:richer', 'Agatha'))))`, ?N3)

- cases:search(`set(c(never(struct('$md:richer', 'Agatha'))))`, cases:open(\[never richer(Agatha)\]))

### cases:step(\[never richer(Agatha)\], `set(c(never(struct('$md:richer', 'Agatha'))))`, ?O3)

- cases:step(\[never richer(Agatha)\], `set(c(never(struct('$md:richer', 'Agatha'))))`, cases:open(\[never richer(Agatha)\]))

### cases:clash(\[never richer(Agatha)\])

No.

### cases:branch(\[never richer(Agatha)\], `set(c(never(struct('$md:richer', 'Agatha'))))`, ?P3)

- cases:branch(\[never richer(Agatha)\], `set(c(never(struct('$md:richer', 'Agatha'))))`, cases:open(\[never richer(Agatha)\]))

### cases:search(set, ?Q3)

- cases:search(set, cases:open("\[\]"))

### cases:step("\[\]", set, ?R3)

- cases:step("\[\]", set, cases:open("\[\]"))

### cases:record(cases:open("\[\]"), \[never richer(Agatha)\], ?S3)

- cases:record(cases:open("\[\]"), \[never richer(Agatha)\], cases:open(\[never richer(Agatha)\]))

### cases:record(cases:open(\[never richer(Agatha)\]), \[killed(Agatha)\], ?T3)

- cases:record(cases:open(\[never richer(Agatha)\]), \[killed(Agatha)\], cases:open(\[killed(Agatha), never richer(Agatha)\]))

### cases:record(cases:open(\[killed(Agatha), never richer(Agatha)\]), \[never killed(Charles)\], ?U3)

- cases:record(cases:open(\[killed(Agatha), never richer(Agatha)\]), \[never killed(Charles)\], cases:open(\[never killed(Charles), killed(Agatha), never richer(Agatha)\]))

### cases:record(cases:open(\[never killed(Charles), killed(Agatha), never richer(Agatha)\]), \[never killed(butler), never hates(Charles, Agatha)\], none)

No.

### cases:relevant(killed(Charles), ?D)

- cases:relevant(killed(Charles), \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Agatha), never killed(Agatha)\], \[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[killed(Charles)\], \[never killed(Charles)\], ?V3)

- cases:gather(\[killed(Charles)\], \[never killed(Charles)\], \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Agatha), never killed(Agatha)\], \[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[never killed(Agatha), never killed(butler)\], \[never killed(Charles), killed(Charles)\], \[\[killed(Agatha), killed(butler), killed(Charles)\]\], ?W3)

- cases:further(\[never killed(Agatha), never killed(butler)\], \[never killed(Charles), killed(Charles)\], \[\[killed(Agatha), killed(butler), killed(Charles)\]\], \[\[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Agatha), never killed(Agatha)\], \[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[never killed(Agatha), never killed(butler)\], \[never killed(Charles), killed(Charles)\], ?X3)

- cases:gather(\[never killed(Agatha), never killed(butler)\], \[never killed(Charles), killed(Charles)\], \[\[never richer(Agatha), never killed(Agatha)\], \[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[killed(Agatha), killed(butler), richer(Agatha), richer(butler)\], \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler)\], \[\[never richer(Agatha), never killed(Agatha)\], \[never richer(butler), never killed(butler)\]\], ?Y3)

- cases:further(\[killed(Agatha), killed(butler), richer(Agatha), richer(butler)\], \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler)\], \[\[never richer(Agatha), never killed(Agatha)\], \[never richer(butler), never killed(butler)\]\], \[\[never richer(Agatha), never killed(Agatha)\], \[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[killed(Agatha), killed(butler), richer(Agatha), richer(butler)\], \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler)\], ?Z3)

- cases:gather(\[killed(Agatha), killed(butler), richer(Agatha), richer(butler)\], \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler)\], \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[never richer(butler), never hates(butler, butler)\], \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler), killed(Agatha), killed(butler), richer(Agatha), richer(butler)\], \[\[richer(butler), hates(butler, butler)\]\], ?A4)

- cases:further(\[never richer(butler), never hates(butler, butler)\], \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler), killed(Agatha), killed(butler), richer(Agatha), richer(butler)\], \[\[richer(butler), hates(butler, butler)\]\], \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[never richer(butler), never hates(butler, butler)\], \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler), killed(Agatha), killed(butler), richer(Agatha), richer(butler)\], ?B4)

- cases:gather(\[never richer(butler), never hates(butler, butler)\], \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler), killed(Agatha), killed(butler), richer(Agatha), richer(butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler), killed(Agatha), killed(butler), richer(Agatha), richer(butler), never richer(butler), never hates(butler, butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], ?C4)

- cases:further(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler), killed(Agatha), killed(butler), richer(Agatha), richer(butler), never richer(butler), never hates(butler, butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler), killed(Agatha), killed(butler), richer(Agatha), richer(butler), never richer(butler), never hates(butler, butler)\], ?D4)

- cases:gather(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler), killed(Agatha), killed(butler), richer(Agatha), richer(butler), never richer(butler), never hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler), killed(Agatha), killed(butler), richer(Agatha), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], ?E4)

- cases:further(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler), killed(Agatha), killed(butler), richer(Agatha), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler), killed(Agatha), killed(butler), richer(Agatha), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], ?F4)

- cases:gather(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler), killed(Agatha), killed(butler), richer(Agatha), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], "\[\]")

### cases:further("\[\]", \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler), killed(Agatha), killed(butler), richer(Agatha), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler), never hates(butler, Agatha), never hates(butler, Charles)\], "\[\]", ?G4)

- cases:further("\[\]", \[never killed(Charles), killed(Charles), never killed(Agatha), never killed(butler), killed(Agatha), killed(butler), richer(Agatha), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler), never hates(butler, Agatha), never hates(butler, Charles)\], "\[\]", "\[\]")

### cases:solve(\[\[never killed(Charles)\], \[killed(Agatha), killed(butler), killed(Charles)\], \[never richer(Agatha), never killed(Agatha)\], \[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:killed', 'Charles'))), c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))), c(struct('$md:hates', 'butler', 'Agatha')), c(struct('$md:hates', 'butler', 'Charles')))`, none)

No.

### cases:step(\[never killed(Charles), hates(butler, Agatha), hates(butler, Charles)\], `set(c(never(struct('$md:killed', 'Charles'))), c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))), c(struct('$md:hates', 'butler', 'Agatha')), c(struct('$md:hates', 'butler', 'Charles')))`, none)

No.

### cases:clash(\[never killed(Charles), hates(butler, Agatha), hates(butler, Charles)\])

No.

### cases:branch(\[never killed(Charles), hates(butler, Agatha), hates(butler, Charles)\], `set(c(never(struct('$md:killed', 'Charles'))), c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler'), struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))), c(struct('$md:hates', 'butler', 'Agatha')), c(struct('$md:hates', 'butler', 'Charles')))`, none)

No.

### cases:search(`set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, ?H4)

- cases:search(`set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, cases:open(\[never hates(butler, butler), richer(butler), never killed(butler), killed(Agatha), never richer(Agatha)\]))

### cases:step(\[never hates(butler, butler)\], `set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, ?I4)

- cases:step(\[never hates(butler, butler)\], `set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, cases:open(\[never hates(butler, butler), richer(butler), never killed(butler), killed(Agatha), never richer(Agatha)\]))

### cases:clash(\[never hates(butler, butler)\])

No.

### cases:branch(\[never hates(butler, butler)\], `set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, ?J4)

- cases:branch(\[never hates(butler, butler)\], `set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, cases:open(\[never hates(butler, butler), richer(butler), never killed(butler), killed(Agatha), never richer(Agatha)\]))

### cases:search(`set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler')))`, ?K4)

- cases:search(`set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler')))`, cases:open(\[richer(butler), never killed(butler), killed(Agatha), never richer(Agatha)\]))

### cases:step(\[richer(butler)\], `set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler')))`, ?L4)

- cases:step(\[richer(butler)\], `set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler')))`, cases:open(\[richer(butler), never killed(butler), killed(Agatha), never richer(Agatha)\]))

### cases:clash(\[richer(butler)\])

No.

### cases:branch(\[richer(butler)\], `set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler')))`, ?M4)

- cases:branch(\[richer(butler)\], `set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler')))`, cases:open(\[richer(butler), never killed(butler), killed(Agatha), never richer(Agatha)\]))

### cases:search(`set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:killed', 'butler'))))`, ?N4)

- cases:search(`set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:killed', 'butler'))))`, cases:open(\[never killed(butler), killed(Agatha), never richer(Agatha)\]))

### cases:step(\[never killed(butler)\], `set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:killed', 'butler'))))`, ?O4)

- cases:step(\[never killed(butler)\], `set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:killed', 'butler'))))`, cases:open(\[never killed(butler), killed(Agatha), never richer(Agatha)\]))

### cases:clash(\[never killed(butler)\])

No.

### cases:branch(\[never killed(butler)\], `set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:killed', 'butler'))))`, ?P4)

- cases:branch(\[never killed(butler)\], `set(c(struct('$md:killed', 'Agatha'), struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))), c(never(struct('$md:killed', 'butler'))))`, cases:open(\[never killed(butler), killed(Agatha), never richer(Agatha)\]))

### cases:record(cases:open(\[killed(Agatha), never richer(Agatha)\]), \[never killed(butler)\], ?Q4)

- cases:record(cases:open(\[killed(Agatha), never richer(Agatha)\]), \[never killed(butler)\], cases:open(\[never killed(butler), killed(Agatha), never richer(Agatha)\]))

### cases:record(cases:open(\[never killed(butler), killed(Agatha), never richer(Agatha)\]), \[richer(butler)\], ?R4)

- cases:record(cases:open(\[never killed(butler), killed(Agatha), never richer(Agatha)\]), \[richer(butler)\], cases:open(\[richer(butler), never killed(butler), killed(Agatha), never richer(Agatha)\]))

### cases:record(cases:open(\[richer(butler), never killed(butler), killed(Agatha), never richer(Agatha)\]), \[never hates(butler, butler)\], ?S4)

- cases:record(cases:open(\[richer(butler), never killed(butler), killed(Agatha), never richer(Agatha)\]), \[never hates(butler, butler)\], cases:open(\[never hates(butler, butler), richer(butler), never killed(butler), killed(Agatha), never richer(Agatha)\]))

### cases:record(cases:open(\[never hates(butler, butler), richer(butler), never killed(butler), killed(Agatha), never richer(Agatha)\]), \[never killed(Charles), hates(butler, Agatha), hates(butler, Charles)\], none)

No.

### cases:possible(hates(Agatha, ?T4))

- cases:possible(hates(Agatha, Agatha))
- cases:possible(hates(Agatha, Charles))

### cases:possible(hates(?U4, Agatha))

- cases:possible(hates(butler, Agatha))
- cases:possible(hates(Agatha, Agatha))
- cases:possible(hates(Charles, Agatha))

### cases:possible(hates(butler, butler))

Yes.

### cases:possible(hates(butler, Charles))

Yes.

### cases:possible(hates(Agatha, butler))

No.

### cases:possible(hates(Charles, butler))

No.

### hates(?V4, ?W4)

- hates(Agatha, Agatha)
- hates(Agatha, Charles)
- hates(butler, Agatha)
- hates(butler, Charles)

### never hates(?X4, ?Y4)

- never hates(Charles, Agatha)
- never hates(Charles, Charles)

### never killed(?Z4)

No answers.

### never richer(?A5)

No answers.

### hates(Agatha, ?B5)

- hates(Agatha, Agatha)
- hates(Agatha, Charles)

### question 2(?C5)

- question 2(butler)
- question 2(Charles)

### certain never killed(?D5)

- certain never killed(butler)
- certain never killed(Charles)

### cases:possible(never killed(?E5))

No answers.

### cases:relevant(never killed(Agatha), ?F5)

- cases:relevant(never killed(Agatha), \[\[never richer(Agatha), never killed(Agatha)\]\])

### cases:gather(\[never killed(Agatha)\], \[killed(Agatha)\], ?G5)

- cases:gather(\[never killed(Agatha)\], \[killed(Agatha)\], \[\[never richer(Agatha), never killed(Agatha)\]\])

### cases:further(\[richer(Agatha)\], \[killed(Agatha), never killed(Agatha)\], \[\[never richer(Agatha), never killed(Agatha)\]\], ?H5)

- cases:further(\[richer(Agatha)\], \[killed(Agatha), never killed(Agatha)\], \[\[never richer(Agatha), never killed(Agatha)\]\], \[\[never richer(Agatha), never killed(Agatha)\]\])

### cases:gather(\[richer(Agatha)\], \[killed(Agatha), never killed(Agatha)\], ?I5)

- cases:gather(\[richer(Agatha)\], \[killed(Agatha), never killed(Agatha)\], "\[\]")

### cases:further("\[\]", \[killed(Agatha), never killed(Agatha), richer(Agatha)\], "\[\]", ?J5)

- cases:further("\[\]", \[killed(Agatha), never killed(Agatha), richer(Agatha)\], "\[\]", "\[\]")

### cases:solve(\[\[killed(Agatha)\], \[never richer(Agatha), never killed(Agatha)\]\], none)

No.

### cases:search(`set(c(struct('$md:killed', 'Agatha')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))))`, none)

No.

### cases:step(\[killed(Agatha)\], `set(c(struct('$md:killed', 'Agatha')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))))`, none)

No.

### cases:branch(\[killed(Agatha)\], `set(c(struct('$md:killed', 'Agatha')), c(never(struct('$md:richer', 'Agatha')), never(struct('$md:killed', 'Agatha'))))`, none)

No.

### cases:record(cases:open(\[never richer(Agatha)\]), \[killed(Agatha)\], none)

No.

### cases:relevant(never killed(butler), ?F5)

- cases:relevant(never killed(butler), \[\[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[never killed(butler)\], \[killed(butler)\], ?K5)

- cases:gather(\[never killed(butler)\], \[killed(butler)\], \[\[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[richer(butler)\], \[killed(butler), never killed(butler)\], \[\[never richer(butler), never killed(butler)\]\], ?L5)

- cases:further(\[richer(butler)\], \[killed(butler), never killed(butler)\], \[\[never richer(butler), never killed(butler)\]\], \[\[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[richer(butler)\], \[killed(butler), never killed(butler)\], ?M5)

- cases:gather(\[richer(butler)\], \[killed(butler), never killed(butler)\], \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[never richer(butler), never hates(butler, butler)\], \[killed(butler), never killed(butler), richer(butler)\], \[\[richer(butler), hates(butler, butler)\]\], ?N5)

- cases:further(\[never richer(butler), never hates(butler, butler)\], \[killed(butler), never killed(butler), richer(butler)\], \[\[richer(butler), hates(butler, butler)\]\], \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[never richer(butler), never hates(butler, butler)\], \[killed(butler), never killed(butler), richer(butler)\], ?O5)

- cases:gather(\[never richer(butler), never hates(butler, butler)\], \[killed(butler), never killed(butler), richer(butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], ?P5)

- cases:further(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler)\], ?Q5)

- cases:gather(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], ?R5)

- cases:further(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], ?S5)

- cases:gather(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], "\[\]")

### cases:further("\[\]", \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler), never hates(butler, Agatha), never hates(butler, Charles)\], "\[\]", ?T5)

- cases:further("\[\]", \[killed(butler), never killed(butler), richer(butler), never richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler), never hates(butler, Agatha), never hates(butler, Charles)\], "\[\]", "\[\]")

### cases:solve(\[\[killed(butler)\], \[never richer(butler), never killed(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], none)

Yes.

### cases:search(`set(c(struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))), c(struct('$md:hates', 'butler', 'Agatha')), c(struct('$md:hates', 'butler', 'Charles')))`, none)

Yes.

### cases:step(\[killed(butler), hates(butler, Agatha), hates(butler, Charles)\], `set(c(struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))), c(struct('$md:hates', 'butler', 'Agatha')), c(struct('$md:hates', 'butler', 'Charles')))`, none)

Yes.

### cases:clash(\[killed(butler), hates(butler, Agatha), hates(butler, Charles)\])

No.

### cases:branch(\[killed(butler), hates(butler, Agatha), hates(butler, Charles)\], `set(c(struct('$md:killed', 'butler')), c(never(struct('$md:richer', 'butler')), never(struct('$md:killed', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))), c(struct('$md:hates', 'butler', 'Agatha')), c(struct('$md:hates', 'butler', 'Charles')))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:richer', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, ?U5)

- cases:search(`set(c(never(struct('$md:richer', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, none)

### cases:step(\[never richer(butler), never hates(butler, butler)\], `set(c(never(struct('$md:richer', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, ?V5)

- cases:step(\[never richer(butler), never hates(butler, butler)\], `set(c(never(struct('$md:richer', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, none)

### cases:clash(\[never richer(butler), never hates(butler, butler)\])

No.

### cases:branch(\[never richer(butler), never hates(butler, butler)\], `set(c(never(struct('$md:richer', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, ?W5)

- cases:branch(\[never richer(butler), never hates(butler, butler)\], `set(c(never(struct('$md:richer', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, none)

### cases:record(none, \[never richer(butler), never hates(butler, butler)\], ?X5)

- cases:record(none, \[never richer(butler), never hates(butler, butler)\], none)

### cases:record(none, \[killed(butler), hates(butler, Agatha), hates(butler, Charles)\], none)

Yes.

### cases:relevant(never killed(Charles), ?F5)

- cases:relevant(never killed(Charles), \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\])

### cases:gather(\[never killed(Charles)\], \[killed(Charles)\], ?Y5)

- cases:gather(\[never killed(Charles)\], \[killed(Charles)\], \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\])

### cases:further(\[richer(Charles), never hates(Charles, Agatha)\], \[killed(Charles), never killed(Charles)\], \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\]\], ?Z5)

- cases:further(\[richer(Charles), never hates(Charles, Agatha)\], \[killed(Charles), never killed(Charles)\], \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\]\], \[\[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\])

### cases:gather(\[richer(Charles), never hates(Charles, Agatha)\], \[killed(Charles), never killed(Charles)\], ?A6)

- cases:gather(\[richer(Charles), never hates(Charles, Agatha)\], \[killed(Charles), never killed(Charles)\], \[\[never hates(Charles, Agatha)\]\])

### cases:further(\[hates(Charles, Agatha)\], \[killed(Charles), never killed(Charles), richer(Charles), never hates(Charles, Agatha)\], \[\[never hates(Charles, Agatha)\]\], ?B6)

- cases:further(\[hates(Charles, Agatha)\], \[killed(Charles), never killed(Charles), richer(Charles), never hates(Charles, Agatha)\], \[\[never hates(Charles, Agatha)\]\], \[\[never hates(Charles, Agatha)\]\])

### cases:gather(\[hates(Charles, Agatha)\], \[killed(Charles), never killed(Charles), richer(Charles), never hates(Charles, Agatha)\], ?C6)

- cases:gather(\[hates(Charles, Agatha)\], \[killed(Charles), never killed(Charles), richer(Charles), never hates(Charles, Agatha)\], "\[\]")

### cases:further("\[\]", \[killed(Charles), never killed(Charles), richer(Charles), never hates(Charles, Agatha), hates(Charles, Agatha)\], "\[\]", ?D6)

- cases:further("\[\]", \[killed(Charles), never killed(Charles), richer(Charles), never hates(Charles, Agatha), hates(Charles, Agatha)\], "\[\]", "\[\]")

### cases:solve(\[\[killed(Charles)\], \[never richer(Charles), never killed(Charles)\], \[hates(Charles, Agatha), never killed(Charles)\], \[never hates(Charles, Agatha)\]\], none)

Yes.

### cases:search(`set(c(struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:hates', 'Charles', 'Agatha'))))`, none)

Yes.

### cases:step(\[killed(Charles), never hates(Charles, Agatha)\], `set(c(struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:hates', 'Charles', 'Agatha'))))`, none)

Yes.

### cases:clash(\[killed(Charles), never hates(Charles, Agatha)\])

No.

### cases:branch(\[killed(Charles), never hates(Charles, Agatha)\], `set(c(struct('$md:killed', 'Charles')), c(never(struct('$md:richer', 'Charles')), never(struct('$md:killed', 'Charles'))), c(struct('$md:hates', 'Charles', 'Agatha'), never(struct('$md:killed', 'Charles'))), c(never(struct('$md:hates', 'Charles', 'Agatha'))))`, none)

Yes.

### cases:search(`set(c(never(struct('$md:richer', 'Charles'))), 'c')`, ?E6)

- cases:search(`set(c(never(struct('$md:richer', 'Charles'))), 'c')`, none)

### cases:step(\[never richer(Charles)\], `set(c(never(struct('$md:richer', 'Charles'))), 'c')`, ?F6)

- cases:step(\[never richer(Charles)\], `set(c(never(struct('$md:richer', 'Charles'))), 'c')`, none)

### cases:clash(\[never richer(Charles)\])

No.

### cases:record(none, \[killed(Charles), never hates(Charles, Agatha)\], none)

Yes.

### question 3(?G6)

- question 3(butler)

### certain richer(?H6)

- certain richer(butler)

### cases:possible(richer(?I6))

- cases:possible(richer(Agatha))
- cases:possible(richer(butler))
- cases:possible(richer(Charles))

### cases:relevant(richer(Agatha), ?J6)

- cases:relevant(richer(Agatha), "\[\]")

### cases:gather(\[richer(Agatha)\], \[never richer(Agatha)\], ?K6)

- cases:gather(\[richer(Agatha)\], \[never richer(Agatha)\], "\[\]")

### cases:further("\[\]", \[never richer(Agatha), richer(Agatha)\], "\[\]", ?L6)

- cases:further("\[\]", \[never richer(Agatha), richer(Agatha)\], "\[\]", "\[\]")

### cases:solve(\[\[never richer(Agatha)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:richer', 'Agatha'))))`, none)

No.

### cases:step(\[never richer(Agatha)\], `set(c(never(struct('$md:richer', 'Agatha'))))`, none)

No.

### cases:branch(\[never richer(Agatha)\], `set(c(never(struct('$md:richer', 'Agatha'))))`, none)

No.

### cases:record(cases:open("\[\]"), \[never richer(Agatha)\], none)

No.

### cases:relevant(richer(butler), ?J6)

- cases:relevant(richer(butler), \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[richer(butler)\], \[never richer(butler)\], ?M6)

- cases:gather(\[richer(butler)\], \[never richer(butler)\], \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[never hates(butler, butler)\], \[never richer(butler), richer(butler)\], \[\[richer(butler), hates(butler, butler)\]\], ?N6)

- cases:further(\[never hates(butler, butler)\], \[never richer(butler), richer(butler)\], \[\[richer(butler), hates(butler, butler)\]\], \[\[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[never hates(butler, butler)\], \[never richer(butler), richer(butler)\], ?O6)

- cases:gather(\[never hates(butler, butler)\], \[never richer(butler), richer(butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never richer(butler), richer(butler), never hates(butler, butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], ?P6)

- cases:further(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never richer(butler), richer(butler), never hates(butler, butler)\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\]\], \[\[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never richer(butler), richer(butler), never hates(butler, butler)\], ?Q6)

- cases:gather(\[hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[never richer(butler), richer(butler), never hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:further(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never richer(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], ?R6)

- cases:further(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never richer(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], \[\[hates(butler, Agatha)\], \[hates(butler, Charles)\]\])

### cases:gather(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never richer(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], ?S6)

- cases:gather(\[never hates(butler, Agatha), never hates(butler, Charles)\], \[never richer(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler)\], "\[\]")

### cases:further("\[\]", \[never richer(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler), never hates(butler, Agatha), never hates(butler, Charles)\], "\[\]", ?T6)

- cases:further("\[\]", \[never richer(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), hates(butler, Charles), hates(butler, butler), never hates(butler, Agatha), never hates(butler, Charles)\], "\[\]", "\[\]")

### cases:solve(\[\[never richer(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:richer', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))), c(struct('$md:hates', 'butler', 'Agatha')), c(struct('$md:hates', 'butler', 'Charles')))`, none)

Yes.

### cases:step(\[never richer(butler), hates(butler, Agatha), hates(butler, Charles)\], `set(c(never(struct('$md:richer', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))), c(struct('$md:hates', 'butler', 'Agatha')), c(struct('$md:hates', 'butler', 'Charles')))`, none)

Yes.

### cases:clash(\[never richer(butler), hates(butler, Agatha), hates(butler, Charles)\])

No.

### cases:branch(\[never richer(butler), hates(butler, Agatha), hates(butler, Charles)\], `set(c(never(struct('$md:richer', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))), c(struct('$md:hates', 'butler', 'Agatha')), c(struct('$md:hates', 'butler', 'Charles')))`, none)

Yes.

### cases:search(`set(c(struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, ?U6)

- cases:search(`set(c(struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, none)

### cases:step(\[never hates(butler, butler), hates(butler, butler)\], `set(c(struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, ?V6)

- cases:step(\[never hates(butler, butler), hates(butler, butler)\], `set(c(struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'butler'))))`, none)

### cases:clash(\[never hates(butler, butler), hates(butler, butler)\])

Yes.

### cases:record(none, \[never richer(butler), hates(butler, Agatha), hates(butler, Charles)\], none)

Yes.

### cases:relevant(richer(Charles), ?J6)

- cases:relevant(richer(Charles), "\[\]")

### cases:gather(\[richer(Charles)\], \[never richer(Charles)\], ?W6)

- cases:gather(\[richer(Charles)\], \[never richer(Charles)\], "\[\]")

### cases:further("\[\]", \[never richer(Charles), richer(Charles)\], "\[\]", ?X6)

- cases:further("\[\]", \[never richer(Charles), richer(Charles)\], "\[\]", "\[\]")

### cases:solve(\[\[never richer(Charles)\]\], none)

No.

### cases:search(`set(c(never(struct('$md:richer', 'Charles'))))`, none)

No.

### cases:step(\[never richer(Charles)\], `set(c(never(struct('$md:richer', 'Charles'))))`, none)

No.

### cases:branch(\[never richer(Charles)\], `set(c(never(struct('$md:richer', 'Charles'))))`, none)

No.

### cases:record(cases:open("\[\]"), \[never richer(Charles)\], none)

No.

### question 4(?Y6, ?Z6)

- question 4(Agatha, \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])
- question 4(Charles, \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### `open_case(struct('$md:richer', A7), B7)`

- `open_case(struct('$md:richer', 'Agatha'), [struct('$md:richer', 'butler'), never(struct('$md:killed', 'butler')), never(struct('$md:richer', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Agatha')])`
- `open_case(struct('$md:richer', 'Charles'), [struct('$md:richer', 'butler'), never(struct('$md:killed', 'butler')), never(struct('$md:richer', 'Charles')), never(struct('$md:hates', 'butler', 'butler')), struct('$md:hates', 'butler', 'Charles')])`

### cases:solve(\[\[never richer(Agatha)\]\], cases:open(?C7))

- cases:solve(\[\[never richer(Agatha)\]\], cases:open(\[never richer(Agatha)\]))

### cases:search(`set(c(never(struct('$md:richer', 'Agatha'))))`, cases:open(?D7))

- cases:search(`set(c(never(struct('$md:richer', 'Agatha'))))`, cases:open(\[never richer(Agatha)\]))

### cases:step(\[never richer(Agatha)\], `set(c(never(struct('$md:richer', 'Agatha'))))`, cases:open(?E7))

- cases:step(\[never richer(Agatha)\], `set(c(never(struct('$md:richer', 'Agatha'))))`, cases:open(\[never richer(Agatha)\]))

### cases:branch(\[never richer(Agatha)\], `set(c(never(struct('$md:richer', 'Agatha'))))`, cases:open(?F7))

- cases:branch(\[never richer(Agatha)\], `set(c(never(struct('$md:richer', 'Agatha'))))`, cases:open(\[never richer(Agatha)\]))

### cases:record(cases:open("\[\]"), \[never richer(Agatha)\], cases:open(?G7))

- cases:record(cases:open("\[\]"), \[never richer(Agatha)\], cases:open(\[never richer(Agatha)\]))

### cases:shown(\[never richer(Agatha)\], ?H7)

- cases:shown(\[never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:completed(\[hates(butler, Agatha)\], \[never richer(Agatha)\], ?I7)

- cases:completed(\[hates(butler, Agatha)\], \[never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:shown(\[hates(butler, Agatha), never richer(Agatha)\], ?J7)

- cases:shown(\[hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:completed(\[never hates(butler, butler)\], \[hates(butler, Agatha), never richer(Agatha)\], ?K7)

- cases:completed(\[never hates(butler, butler)\], \[hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:shown(\[never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], ?L7)

- cases:shown(\[never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:completed(\[richer(butler)\], \[never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], ?M7)

- cases:completed(\[richer(butler)\], \[never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:shown(\[richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], ?N7)

- cases:shown(\[richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:completed(\[never killed(butler)\], \[richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], ?O7)

- cases:completed(\[never killed(butler)\], \[richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:shown(\[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], ?P7)

- cases:shown(\[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:completed("\[\]", \[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], ?Q7)

- cases:completed("\[\]", \[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Agatha), never richer(Agatha)\], \[richer(butler), never killed(butler), never richer(Agatha), never hates(butler, butler), hates(butler, Agatha)\])

### cases:solve(\[\[never richer(butler)\], \[richer(butler), hates(butler, butler)\], \[never hates(butler, Agatha), never hates(butler, butler), never hates(butler, Charles)\], \[hates(butler, Agatha)\], \[hates(butler, Charles)\]\], cases:open(?C7))

No answers.

### cases:search(`set(c(never(struct('$md:richer', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))), c(struct('$md:hates', 'butler', 'Agatha')), c(struct('$md:hates', 'butler', 'Charles')))`, cases:open(?R7))

No answers.

### cases:step(\[never richer(butler), hates(butler, Agatha), hates(butler, Charles)\], `set(c(never(struct('$md:richer', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))), c(struct('$md:hates', 'butler', 'Agatha')), c(struct('$md:hates', 'butler', 'Charles')))`, cases:open(?S7))

No answers.

### cases:branch(\[never richer(butler), hates(butler, Agatha), hates(butler, Charles)\], `set(c(never(struct('$md:richer', 'butler'))), c(struct('$md:richer', 'butler'), struct('$md:hates', 'butler', 'butler')), c(never(struct('$md:hates', 'butler', 'Agatha')), never(struct('$md:hates', 'butler', 'butler')), never(struct('$md:hates', 'butler', 'Charles'))), c(struct('$md:hates', 'butler', 'Agatha')), c(struct('$md:hates', 'butler', 'Charles')))`, cases:open(?T7))

No answers.

### cases:record(none, \[never richer(butler), hates(butler, Agatha), hates(butler, Charles)\], cases:open(?U7))

No answers.

### cases:solve(\[\[never richer(Charles)\]\], cases:open(?C7))

- cases:solve(\[\[never richer(Charles)\]\], cases:open(\[never richer(Charles)\]))

### cases:search(`set(c(never(struct('$md:richer', 'Charles'))))`, cases:open(?V7))

- cases:search(`set(c(never(struct('$md:richer', 'Charles'))))`, cases:open(\[never richer(Charles)\]))

### cases:step(\[never richer(Charles)\], `set(c(never(struct('$md:richer', 'Charles'))))`, cases:open(?W7))

- cases:step(\[never richer(Charles)\], `set(c(never(struct('$md:richer', 'Charles'))))`, cases:open(\[never richer(Charles)\]))

### cases:branch(\[never richer(Charles)\], `set(c(never(struct('$md:richer', 'Charles'))))`, cases:open(?X7))

- cases:branch(\[never richer(Charles)\], `set(c(never(struct('$md:richer', 'Charles'))))`, cases:open(\[never richer(Charles)\]))

### cases:record(cases:open("\[\]"), \[never richer(Charles)\], cases:open(?Y7))

- cases:record(cases:open("\[\]"), \[never richer(Charles)\], cases:open(\[never richer(Charles)\]))

### cases:shown(\[never richer(Charles)\], ?H7)

- cases:shown(\[never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:completed(\[hates(butler, Charles)\], \[never richer(Charles)\], ?Z7)

- cases:completed(\[hates(butler, Charles)\], \[never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:shown(\[hates(butler, Charles), never richer(Charles)\], ?A8)

- cases:shown(\[hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:completed(\[never hates(butler, butler)\], \[hates(butler, Charles), never richer(Charles)\], ?B8)

- cases:completed(\[never hates(butler, butler)\], \[hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:shown(\[never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], ?C8)

- cases:shown(\[never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:completed(\[richer(butler)\], \[never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], ?D8)

- cases:completed(\[richer(butler)\], \[never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:shown(\[richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], ?E8)

- cases:shown(\[richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:completed(\[never killed(butler)\], \[richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], ?F8)

- cases:completed(\[never killed(butler)\], \[richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:shown(\[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], ?G8)

- cases:shown(\[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### cases:completed("\[\]", \[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], ?H8)

- cases:completed("\[\]", \[never killed(butler), richer(butler), never hates(butler, butler), hates(butler, Charles), never richer(Charles)\], \[richer(butler), never killed(butler), never richer(Charles), never hates(butler, butler), hates(butler, Charles)\])

### check 1 holds(?I8)

- check 1 holds(Agatha)
- check 1 holds(butler)
- check 1 holds(Charles)

### certain hates(butler, Agatha)

Yes.

### cases:possible(hates(butler, Agatha))

Yes.

### cases:relevant(hates(butler, Agatha), ?J8)

- cases:relevant(hates(butler, Agatha), \[\[hates(butler, Agatha)\]\])

### cases:gather(\[hates(butler, Agatha)\], \[never hates(butler, Agatha)\], ?K8)

- cases:gather(\[hates(butler, Agatha)\], \[never hates(butler, Agatha)\], \[\[hates(butler, Agatha)\]\])

### cases:further("\[\]", \[never hates(butler, Agatha), hates(butler, Agatha)\], \[\[hates(butler, Agatha)\]\], ?L8)

- cases:further("\[\]", \[never hates(butler, Agatha), hates(butler, Agatha)\], \[\[hates(butler, Agatha)\]\], \[\[hates(butler, Agatha)\]\])

### cases:solve(\[\[never hates(butler, Agatha)\], \[hates(butler, Agatha)\]\], none)

Yes.

### cases:search(`set(c(never(struct('$md:hates', 'butler', 'Agatha'))), c(struct('$md:hates', 'butler', 'Agatha')))`, none)

Yes.

### cases:step(\[never hates(butler, Agatha), hates(butler, Agatha)\], `set(c(never(struct('$md:hates', 'butler', 'Agatha'))), c(struct('$md:hates', 'butler', 'Agatha')))`, none)

Yes.

### cases:clash(\[never hates(butler, Agatha), hates(butler, Agatha)\])

Yes.

### certain richer(butler)

Yes.

### cases:possible(richer(butler))

Yes.

### certain never hates(Charles, Agatha)

Yes.

### cases:possible(never hates(Charles, Agatha))

No.

### cases:possible(hates(Charles, Agatha))

Yes.

### cases:relevant(never hates(Charles, Agatha), ?M8)

- cases:relevant(never hates(Charles, Agatha), \[\[never hates(Charles, Agatha)\]\])

### cases:gather(\[never hates(Charles, Agatha)\], \[hates(Charles, Agatha)\], ?N8)

- cases:gather(\[never hates(Charles, Agatha)\], \[hates(Charles, Agatha)\], \[\[never hates(Charles, Agatha)\]\])

### cases:further("\[\]", \[hates(Charles, Agatha), never hates(Charles, Agatha)\], \[\[never hates(Charles, Agatha)\]\], ?O8)

- cases:further("\[\]", \[hates(Charles, Agatha), never hates(Charles, Agatha)\], \[\[never hates(Charles, Agatha)\]\], \[\[never hates(Charles, Agatha)\]\])

### cases:solve(\[\[hates(Charles, Agatha)\], \[never hates(Charles, Agatha)\]\], none)

Yes.

### cases:search(`set(c(struct('$md:hates', 'Charles', 'Agatha')), c(never(struct('$md:hates', 'Charles', 'Agatha'))))`, none)

Yes.

### cases:step(\[never hates(Charles, Agatha), hates(Charles, Agatha)\], `set(c(struct('$md:hates', 'Charles', 'Agatha')), c(never(struct('$md:hates', 'Charles', 'Agatha'))))`, none)

Yes.

### cases:clash(\[never hates(Charles, Agatha), hates(Charles, Agatha)\])

Yes.

### check 1 fails(?P8)

No answers.

### check 1 holds(Agatha)

Yes.

### check 1 holds(butler)

Yes.

### check 1 holds(Charles)

Yes.

### certain killed(Agatha)

Yes.

### cases:possible(killed(Agatha))

Yes.

### certain never killed(butler)

Yes.

### cases:possible(never killed(butler))

No.

### cases:possible(killed(butler))

Yes.

### certain never killed(Charles)

Yes.

### cases:possible(never killed(Charles))

No.

### cases:possible(killed(Charles))

Yes.

### certain richer(Agatha)

No.

### cases:possible(richer(Agatha))

Yes.
